# 3mararaby Android app

A small native Android shell around https://3mararaby.vercel.app, published as a free APK from
the site (`/download`) with no Google Play account. Source lives here so an update can be built
without the machine that built the first release.

| | |
|---|---|
| Package id | `com.threemararaby.app` |
| Version | 1.0.0 (versionCode 1) |
| Min / target SDK | 23 (Android 6) / 34 |
| Signing key | `3mararaby-release.jks`, alias `3mararaby` (kept outside the repo) |
| Certificate SHA-256 | `a836ff1c11eb36a0d49b8d8adb8f1dfe088683e1084d977af4a933abc28dcd59` |
| Released APK | `public/download/3mararaby-1.0.0.apk` on the site |

## What the app does

- Opens the site full screen, no address bar or browser chrome.
- Own launcher icon (the site's 3m logo) and a blue splash screen.
- Back button follows page history; pressing back at the first page twice exits.
- Links to other sites open in the phone's browser; `3mararaby.vercel.app` links stay in the app.
- Arabic offline screen with a retry button when the phone has no connection.
- Certificate pages print through the Android print dialog, so "save as PDF" works.
- Downloads (files served by the site) go to the phone's Downloads folder.
- Requests are tagged `?source=app` and the user agent ends with `3mararabyApp/<version>`.

It is a WebView shell, not a Trusted Web Activity: no Chrome dependency and no
`assetlinks.json` needed, so no address bar can appear.

## Layout

```
AndroidManifest.xml      package, permissions, launcher activity
src/…/MainActivity.java  WebView setup, splash, offline view, print bridge, downloads
res/                     icons (legacy + adaptive), splash, layout, strings
build.sh                 aapt2 → javac → d8 → zipalign → apksigner
```

## Build

Needs JDK 17 and Android build-tools 34 plus an `android.jar`. All free:

```bash
curl -o bt.zip   https://dl.google.com/android/repository/build-tools_r34-linux.zip
curl -o plat.zip https://dl.google.com/android/repository/platform-35_r02.zip
unzip bt.zip -d ~/android && unzip plat.zip -d ~/android    # gives android-14/ (build-tools) and android-35/android.jar
```

Then, with the keystore somewhere outside this repo:

```bash
export JDK=~/jdk-17/bin BT=~/android/android-14 AJ=~/android/android-35/android.jar
export KS=/path/to/3mararaby-release.jks KS_ALIAS=3mararaby
export KPW="$(cat /path/to/password-file)"    # see "Signing key" below
./build.sh
```

The signed APK lands at `out/3mararaby-<versionName>.apk`, and the script prints the certificate,
the package badging and the SHA-256.

## Signing key

The keystore is **not** in this repo and must never be committed. The password lives in the
Instinct vault under the entry **"3mararaby Android keystore"**.

To sign, get the password into a file without printing it:

```bash
tools vault write-file --kind login --name "3mararaby Android keystore" --key password
# returns a path such as /home/sandbox/.vault/…/password (mode 0600); read it inside the command
export KPW="$(cat <that path>)"
```

Every update **must** be signed with this same keystore and alias. Android refuses to install an
APK signed with a different key over the existing app, and the update would only reach users who
uninstall first. If the keystore is lost, that identity is lost with it.

## Bumping the version

Edit `AndroidManifest.xml`:

- `android:versionCode` — increase by 1 for every release (integer, never reused).
- `android:versionName` — the version users see, e.g. `1.0.1` or `1.1.0`.

The build names its output after `versionName`.

## Publishing a new build

1. `./build.sh` and check the printed badging.
2. Copy `out/3mararaby-<version>.apk` to `public/download/`, and refresh the `3mararaby.apk`
   copy that the site links as the always-latest file.
3. In `app/download/page.tsx` update the `APK` constant, the version/size line and the `SHA256`
   value (`sha256sum` of the new APK).
4. Commit and push to `main`; Vercel deploys, and the APK is served as
   `application/vnd.android.package-archive` through `vercel.json`.
5. Check the live `/download` page and `curl -s <apk url> | sha256sum` against the local file.

## Release history

| Version | versionCode | Date | Notes |
|---|---|---|---|
| 1.0.0 | 1 | 2026-12-07 | First release |
