# Tumbleweed in Expo Go

A small Expo app that opens the Tumbleweed web app (https://elena-nobis.github.io/Tumbleweed/v2/) full screen.
Every change pushed to the site shows up in the app too: there is no need to touch this folder.

## Open it on your phone

1. Install **Expo Go** on your phone (App Store or Google Play).
2. On your computer, with Node.js installed:

```bash
git clone https://github.com/elena-nobis/Tumbleweed.git
cd Tumbleweed/expo
npm install
npx expo start
```

3. Scan the QR code: with the Camera app on iPhone, from Expo Go on Android.
   The phone and the computer must be on the same Wi-Fi. If they are not, use `npx expo start --tunnel`.

The first time, the app asks for the microphone: allow it, so you can record bummers.
