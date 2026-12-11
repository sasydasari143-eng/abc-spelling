# ABC Spelling

ABC Spelling is an Android learning game for children. Choose Boy or Girl to meet Bolt or Poppy. The talking toy asks questions, reads clues aloud, and runs into each new game or round.

- **Letters** has an A–Z picture quiz and spoken spelling.
- **Animals** has 217 animal-word photos and additional everyday-word practice, arranged by spelling length.
- **Numbers** teaches, matches, and spells the numbers 1–100.
- **Colors** asks children to build the names of colors from letter tiles.

Gameplay and photos work offline. Spoken clues use the device’s English text-to-speech voice. Game progress and the toy selection are saved on the device.

![Choose a player](screenshots/01-player.png)
![Choose a game](screenshots/02-home.png)
![Animal spelling](screenshots/03-animals.png)

## Android installation and updates

Download the signed APK from [GitHub Releases](https://github.com/sasydasari143-eng/abc-spelling/releases/latest). Android 6.0 or newer is needed.

The app checks GitHub once per day when opened or resumed online. Use **⋮ → Check for update** for an immediate check. If a newer release is available, tap **Download** and confirm installation in Android. The app verifies the package name, version code, and signing certificate before opening the installer.

## Build

Open this folder in Android Studio with JDK 17 and Android SDK 35, then use **Build APK(s)**. You can also use Gradle 8.9 with `gradle :app:assembleDebug`. For release updates, publish a tag such as `v1.4` with a matching APK asset such as `ABC-Spelling-1.4.apk`, an increased version code, and the existing release signing certificate.

See [Animal photo credits](ANIMAL-PHOTO-CREDITS.md) for image sources and applicable licenses.

Designed and copyrighted by Deep Praveen Kumar.
