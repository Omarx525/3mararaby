#!/usr/bin/env bash
# Build and sign the 3mararaby Android app.
#
# No Gradle: aapt2 -> javac -> d8 -> zipalign -> apksigner.
#
# Required tools (override with env vars):
#   JDK       bin dir of a JDK 17          default: $HOME/jdk-17.0.21.1+2/bin
#   BT        Android build-tools dir      default: $HOME/android/android-14   (build-tools 34)
#   AJ        android.jar                  default: $HOME/android/android-35/android.jar
#   KS        keystore file                default: $HOME/app/keys/3mararaby-release.jks
#   KS_ALIAS  key alias                    default: 3mararaby
#   KPW       keystore password            REQUIRED, from the vault entry
#                                          "3mararaby Android keystore". Never commit it.
#
# Usage:
#   KPW="$(cat /path/to/password-file)" ./build.sh
#
set -euo pipefail

JDK="${JDK:-$HOME/jdk-17.0.21.1+2/bin}"
BT="${BT:-$HOME/android/android-14}"
AJ="${AJ:-$HOME/android/android-35/android.jar}"
KS="${KS:-$HOME/app/keys/3mararaby-release.jks}"
KS_ALIAS="${KS_ALIAS:-3mararaby}"

[ -n "${KPW:-}" ] || { echo "KPW is empty: export the keystore password first" >&2; exit 1; }
[ -f "$KS" ] || { echo "keystore not found: $KS" >&2; exit 1; }

HERE="$(cd "$(dirname "$0")" && pwd)"
cd "$HERE"

VCODE="$(sed -n 's/.*android:versionCode="\([0-9]*\)".*/\1/p' AndroidManifest.xml | head -1)"
VNAME="$(sed -n 's/.*android:versionName="\([^"]*\)".*/\1/p' AndroidManifest.xml | head -1)"
OUT="out"
APK="$OUT/3mararaby-$VNAME.apk"

rm -rf "$OUT" gen
mkdir -p "$OUT/dex" gen

echo "== 1/6 resources"
"$BT/aapt2" compile --dir res -o "$OUT/res.zip"

echo "== 2/6 link (versionCode $VCODE, versionName $VNAME)"
"$BT/aapt2" link -o "$OUT/base.apk" -I "$AJ" --manifest AndroidManifest.xml \
  -R "$OUT/res.zip" --java gen --auto-add-overlay

echo "== 3/6 java"
"$JDK/javac" -nowarn -source 8 -target 8 -bootclasspath "$AJ" -classpath "$AJ" \
  -encoding UTF-8 -d "$OUT/classes" $(find src gen -name '*.java')

echo "== 4/6 dex"
"$BT/d8" --lib "$AJ" --min-api 23 --output "$OUT/dex" $(find "$OUT/classes" -name '*.class')
cp "$OUT/base.apk" "$OUT/unsigned.apk"
( cd "$OUT/dex" && zip -q ../unsigned.apk classes.dex )

echo "== 5/6 align"
"$BT/zipalign" -f -p 4 "$OUT/unsigned.apk" "$OUT/aligned.apk"

echo "== 6/6 sign"
"$BT/apksigner" sign --ks "$KS" --ks-key-alias "$KS_ALIAS" \
  --ks-pass env:KPW --key-pass env:KPW --min-sdk-version 23 \
  --v1-signing-enabled true --v2-signing-enabled true --v3-signing-enabled true \
  --out "$APK" "$OUT/aligned.apk"

"$BT/apksigner" verify --print-certs "$APK" | head -6
"$BT/aapt2" dump badging "$APK" | head -3
echo
echo "built: $HERE/$APK"
ls -l "$APK"
sha256sum "$APK"
