package com.sasylearn.abcspelling;

import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.net.ConnectivityManager;
import android.net.NetworkCapabilities;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import android.widget.Toast;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.text.SimpleDateFormat;
import java.util.Arrays;
import java.util.Date;
import java.util.Locale;
import org.json.JSONArray;
import org.json.JSONObject;

final class Updates {
    private static final String REPO = "sasydasari143-eng/abc-spelling";
    private static final String LATEST = "https://api.github.com/repos/" + REPO + "/releases/latest";
    private static final int INSTALL_SETTINGS = 42;
    private static final long MAX_APK_BYTES = 80L * 1024 * 1024;
    private final MainActivity activity;
    private final SharedPreferences preferences;
    private boolean busy;
    private boolean foreground;
    private boolean waitingToInstall;
    private Release available;

    Updates(MainActivity activity) {
        this.activity = activity;
        preferences = activity.getSharedPreferences("release-updates", 0);
    }

    void resume() {
        foreground = true;
        if (available != null) {
            showAvailable();
        } else {
            check(false);
        }
    }

    void pause() { foreground = false; }

    private boolean online() {
        ConnectivityManager manager = (ConnectivityManager) activity.getSystemService(MainActivity.CONNECTIVITY_SERVICE);
        NetworkCapabilities capabilities = manager.getNetworkCapabilities(manager.getActiveNetwork());
        return capabilities != null && capabilities.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET)
            && capabilities.hasCapability(NetworkCapabilities.NET_CAPABILITY_VALIDATED);
    }

    void check(boolean manual) {
        String today = new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date());
        if (busy || (!manual && today.equals(preferences.getString("checked", "")))) return;
        if (!online()) {
            if (manual) toast("You’re offline. Connect to the internet and try again.");
            return;
        }
        busy = true;
        new Thread(() -> {
            try {
                Release release = findRelease();
                activity.runOnUiThread(() -> {
                    busy = false;
                    preferences.edit().putString("checked", today).apply();
                    available = release;
                    if (release != null) showAvailable();
                    else if (manual && foreground) toast("ABC Spelling is up to date.");
                });
            } catch (Exception error) {
                activity.runOnUiThread(() -> {
                    busy = false;
                    if (manual && foreground) toast("Couldn’t find a matching Release APK on GitHub. Please try again later.");
                });
            }
        }, "release-check").start();
    }

    private Release findRelease() throws Exception {
        HttpURLConnection connection = connect(LATEST);
        try {
            if (connection.getResponseCode() == 404) return null;
            JSONObject release;
            try (InputStream input = connection.getInputStream(); ByteArrayOutputStream output = new ByteArrayOutputStream()) {
                copy(input, output, 1024 * 1024);
                release = new JSONObject(output.toString("UTF-8"));
            }
            PackageInfo installed = activity.getPackageManager().getPackageInfo(activity.getPackageName(), 0);
            return downloadableUpdate(release, installed.versionName);
        } finally {
            connection.disconnect();
        }
    }

    static String releaseUrl(String tag) {
        if (!tag.matches("[vV]?[0-9]+(?:\\.[0-9]+)*")) return null;
        String version = tag.replaceFirst("^[vV]", "");
        return "https://github.com/" + REPO + "/releases/download/" + tag
                + "/ABC-Spelling-" + version + "-Release.apk";
    }

    static Release downloadableUpdate(JSONObject metadata, String installed) throws Exception {
        if (metadata.optBoolean("draft") || metadata.optBoolean("prerelease")) return null;
        String tag = metadata.optString("tag_name");
        String url = releaseUrl(tag);
        if (url == null) return null;
        String version = tag.replaceFirst("^[vV]", "");
        if (compareVersions(version, installed) <= 0) return null;
        String name = url.substring(url.lastIndexOf('/') + 1);
        JSONArray assets = metadata.optJSONArray("assets");
        if (assets != null) {
            for (int i = 0; i < assets.length(); i++) {
                JSONObject asset = assets.optJSONObject(i);
                if (asset != null && "uploaded".equals(asset.optString("state"))
                        && name.equals(asset.optString("name"))
                        && url.equals(asset.optString("browser_download_url"))) {
                    return new Release(version, url);
                }
            }
        }
        throw new IOException("Release APK unavailable");
    }

    static int compareVersions(String first, String second) {
        String[] a = first.split("\\."), b = second.split("\\.");
        for (int i = 0; i < Math.max(a.length, b.length); i++) {
            int left = i < a.length ? Integer.parseInt(a[i]) : 0;
            int right = i < b.length ? Integer.parseInt(b[i]) : 0;
            if (left != right) return Integer.compare(left, right);
        }
        return 0;
    }

    private void showAvailable() {
        if (!foreground || available == null || activity.isFinishing() || activity.isDestroyed()) return;
        Release release = available;
        available = null;
        new AlertDialog.Builder(activity).setTitle("Update available")
            .setMessage("ABC Spelling " + release.version + " is ready to install.")
            .setNegativeButton("Later", null)
            .setPositiveButton("Download", (dialog, which) -> download(release)).show();
    }

    private void download(Release release) {
        if (busy) return;
        if (!online()) {
            toast("You’re offline. Connect to the internet and try again.");
            return;
        }
        busy = true;
        toast("Downloading ABC Spelling " + release.version + "…");
        new Thread(() -> {
            File destination = UpdateFileProvider.file(activity);
            File partial = new File(activity.getCacheDir(), "update-part.apk");
            try {
                HttpURLConnection connection = connect(release.url);
                try (InputStream input = connection.getInputStream(); FileOutputStream output = new FileOutputStream(partial)) {
                    copy(input, output, MAX_APK_BYTES);
                } finally {
                    connection.disconnect();
                }
                if (!matchesInstalledApp(partial) || !partial.renameTo(destination)) {
                    throw new IOException("Update verification failed");
                }
                activity.runOnUiThread(() -> {
                    busy = false;
                    if (foreground) offerInstallation();
                    else waitingToInstall = true;
                });
            } catch (Exception error) {
                partial.delete();
                activity.runOnUiThread(() -> {
                    busy = false;
                    if (foreground) toast("Couldn’t verify or download the update. Please try again.");
                });
            }
        }, "release-download").start();
    }

    @SuppressWarnings("deprecation")
    private boolean matchesInstalledApp(File file) throws PackageManager.NameNotFoundException {
        PackageManager manager = activity.getPackageManager();
        PackageInfo current = manager.getPackageInfo(activity.getPackageName(), PackageManager.GET_SIGNATURES);
        PackageInfo update = manager.getPackageArchiveInfo(file.getAbsolutePath(), PackageManager.GET_SIGNATURES);
        return update != null && current.packageName.equals(update.packageName)
            && update.versionCode > current.versionCode && current.signatures != null
            && Arrays.equals(current.signatures, update.signatures);
    }

    void offerInstallation() {
        waitingToInstall = false;
        if (Build.VERSION.SDK_INT >= 26 && !activity.getPackageManager().canRequestPackageInstalls()) {
            new AlertDialog.Builder(activity).setTitle("Allow app installation")
                .setMessage("In Android settings, allow ABC Spelling to install this update. Android will ask you to confirm the installation.")
                .setNegativeButton("Cancel", null)
                .setPositiveButton("Open settings", (dialog, which) -> {
                    try {
                        activity.startActivityForResult(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                            Uri.parse("package:" + activity.getPackageName())), INSTALL_SETTINGS);
                    } catch (ActivityNotFoundException error) {
                        toast("Open Android settings to allow app installation.");
                    }
                }).show();
        } else {
            launchInstaller();
        }
    }

    void onActivityResult(int requestCode) {
        if (requestCode == INSTALL_SETTINGS && Build.VERSION.SDK_INT >= 26
            && activity.getPackageManager().canRequestPackageInstalls()) launchInstaller();
    }

    void checkPendingInstallation() {
        if (waitingToInstall) offerInstallation();
    }

    private void launchInstaller() {
        Uri uri = Uri.parse("content://" + activity.getPackageName() + ".updates/" + UpdateFileProvider.NAME);
        Intent intent = new Intent(Intent.ACTION_VIEW).setDataAndType(uri, UpdateFileProvider.TYPE)
            .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        try {
            activity.startActivity(intent);
        } catch (ActivityNotFoundException error) {
            toast("Android’s package installer is unavailable.");
        }
    }

    private static HttpURLConnection connect(String url) throws IOException {
        HttpURLConnection connection = (HttpURLConnection) new URL(url).openConnection();
        connection.setConnectTimeout(12000);
        connection.setReadTimeout(15000);
        connection.setRequestProperty("User-Agent", "ABC-Spelling-Android");
        return connection;
    }

    private static void copy(InputStream input, OutputStream output, long limit) throws IOException {
        byte[] bytes = new byte[16384];
        long total = 0;
        for (int count; (count = input.read(bytes)) != -1; ) {
            total += count;
            if (total > limit) throw new IOException("Response too large");
            output.write(bytes, 0, count);
        }
    }

    private void toast(String message) {
        Toast.makeText(activity, message, Toast.LENGTH_LONG).show();
    }

    private static final class Release {
        final String version;
        final String url;

        Release(String version, String url) {
            this.version = version;
            this.url = url;
        }
    }
}
