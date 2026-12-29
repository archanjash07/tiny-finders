# Kids Find It

A picture game for children: find the named object in 3 taps. A miss on all three outlines the object, then the next picture appears.

## Run
    npx create-expo-app@latest kids-find-it --template blank
Copy App.js, logic.js, scenes.js and tools/ into that folder, replacing App.js. Then:

    cd kids-find-it
    npx expo start
Scan the QR code with the Expo Go app on your phone.

## Add real pictures
1. Put a picture in assets/.
2. Run tools/label_image.py on it.
3. Check every box by eye (models can be slightly off), then add it to scenes.js.

Never put an API key in the app or in GitHub.

## Test the game rules
    node --test logic.test.js
Needs Node.js 22.12 or newer.
