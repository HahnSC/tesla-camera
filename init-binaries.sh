#!/usr/bin/env bash
set -euo pipefail

mkdir -p ./src-tauri/binaries

curl -L --fail --retry 3 -o ./src-tauri/binaries/ffmpeg.zip \
  https://github.com/Mario34/tesla-camera/releases/download/v1.0.0-pre/ffmpeg.zip
unzip -o ./src-tauri/binaries/ffmpeg.zip -d ./src-tauri/binaries/

curl -L --fail --retry 3 -o ./src-tauri/binaries/ffmpeg-aarch64-apple-darwin \
  https://github.com/shaka-project/static-ffmpeg-binaries/releases/download/n8.1.2-2/ffmpeg-osx-arm64
echo "bae78d9849a6e99eadcc83872f4de68adbd149d0847290bbada612d25c12f15e  ./src-tauri/binaries/ffmpeg-aarch64-apple-darwin" | shasum -a 256 -c -

cp -f ./src-tauri/binaries/ffmpeg ./src-tauri/binaries/ffmpeg-x86_64-apple-darwin
cp -f ./src-tauri/binaries/ffmpeg.exe ./src-tauri/binaries/ffmpeg-x86_64-pc-windows-msvc.exe
chmod +x ./src-tauri/binaries/ffmpeg-aarch64-apple-darwin ./src-tauri/binaries/ffmpeg-x86_64-apple-darwin
