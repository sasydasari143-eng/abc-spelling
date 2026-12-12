package com.sasylearn.abcspelling;

import android.app.Activity;
import android.graphics.Color;
import android.content.Intent;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import java.util.Locale;

public final class MainActivity extends Activity {
    private WebView game;
    private TextToSpeech speech;
    private boolean speechReady;
    private Updates updates;
    private int speechSequence;

    private void talking(String id, boolean active) {
        runOnUiThread(() -> {
            if (speech != null && id.startsWith(speechSequence + "-")) {
                game.evaluateJavascript("window.setToyTalking && window.setToyTalking(" + active + ")", null);
            }
        });
    }

    private void stopTalking() {
        speechSequence++;
        speech.stop();
        talking(speechSequence + "-stop", false);
    }

    @Override public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        updates = new Updates(this);
        getWindow().setStatusBarColor(Color.rgb(47, 38, 97));
        getWindow().setNavigationBarColor(Color.rgb(47, 38, 97));
        game = new WebView(this);
        game.getSettings().setJavaScriptEnabled(true);
        game.getSettings().setDomStorageEnabled(true);
        game.getSettings().setAllowContentAccess(false);
        game.getSettings().setBlockNetworkLoads(true);
        speech = new TextToSpeech(this, result -> runOnUiThread(() -> {
            if (result == TextToSpeech.SUCCESS && speech != null) {
                speechReady = speech.setLanguage(Locale.US) >= TextToSpeech.LANG_AVAILABLE;
                speech.setSpeechRate(0.82f);
                speech.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                    @Override public void onStart(String id) { talking(id, true); }
                    @Override public void onDone(String id) { talking(id, false); }
                    @Override public void onError(String id) { talking(id, false); }
                });
                introduceToy();
            }
        }));
        game.addJavascriptInterface(new Voice(), "AppVoice");
        game.setWebViewClient(new WebViewClient() {
            @Override public void onPageFinished(WebView view, String url) { introduceToy(); }
        });
        setContentView(game);
        game.loadUrl("file:///android_asset/index.html");
    }

    private void introduceToy() {
        if (speechReady && !isFinishing() && !isDestroyed()) {
            game.evaluateJavascript("window.sayToyIntroduction && window.sayToyIntroduction()", null);
        }
    }

    @Override protected void onPause() {
        updates.pause();
        stopTalking();
        game.onPause();
        super.onPause();
    }

    @Override protected void onResume() {
        super.onResume();
        game.onResume();
        updates.resume();
        updates.checkPendingInstallation();
    }

    @Override protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        updates.onActivityResult(requestCode);
    }

    @Override protected void onDestroy() {
        speech.shutdown();
        speech = null;
        game.destroy();
        super.onDestroy();
    }

    private final class Voice {
        @JavascriptInterface public void say(String phrase, float pitch) {
            runOnUiThread(() -> {
                if (speech == null) return;
                if (!speechReady) {
                    Toast.makeText(MainActivity.this, "English voice unavailable. Check Android Text-to-speech settings.", Toast.LENGTH_LONG).show();
                    return;
                }
                speechSequence++;
                speech.setPitch(Math.max(0.8f, Math.min(1.5f, pitch)));
                String[] parts = phrase.split("\\|");
                for (int i = 0; i < parts.length; i++) {
                    speech.speak(parts[i], i == 0 ? TextToSpeech.QUEUE_FLUSH : TextToSpeech.QUEUE_ADD,
                        null, speechSequence + "-" + i);
                }
            });
        }

        @JavascriptInterface public void checkForUpdate() {
            runOnUiThread(() -> updates.check(true));
        }

        @JavascriptInterface public void stop() {
            runOnUiThread(() -> { if (speech != null) stopTalking(); });
        }
    }
}
