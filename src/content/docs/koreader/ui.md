---
title: Changing the UI
description: This page goes into a bit of detail on how to change the base UI of KoReader.
---

## Introduction

Your fresh KoReader install looks pretty barebones and perhaps kind of ugly - though beauty is in the eyes of the beholder.

There are a couple of UI-plugins that allow you to have a prettier and usually more simplified UI experience. Such are [Bookshelf](https://github.com/AndyHazz/bookshelf.koplugin), [ZenUI](https://github.com/AnthonyGress/zen_ui.koplugin) or [SimpleUI](https://github.com/doctorhetfield-cmd/simpleui.koplugin).

While I tried all three I personally decided to go with Bookshelf as I didn't need the tabs and stats ZenUI and SimpleUI offered. They, while already being
pretty minimalistic, felt "too bloated" for me. 

## Installation

Installation for either UI (and for almost any KoReader plugin) is pretty straight forward. 

It usually isn't much more than downloading a .zip from the respective GitHub page, unpacking that .zip file and saving the extracted folder into the `/.adds/koreader/plugins`
directory on your KoReader followed by restarting your device. For more details check the `Installation`-section of the plugin you plan to install.

## Configuration

Now following is how I configured my Bookshelf / KoReader installation. 

### Bookshelf

I left most of Bookshelf vanilla. Things I did change:

- Chips: activating "Home", "Recent", "Series" and Authors"
- Start menu position: "Right"
    - My Start Menu has the following entries: "Reading Calendar", "Casual Chess", "Toggle Wi-Fi", "Toggle night mode", "Sleep" (more about "Casual Chess" later)

### KoReader

Also did very little here. For one I changed the "Start with:" option of KoReader to start with Bookshelf.
Additionally I changed my sleep screen and went with a custom font which I will go into detail now.

#### Custom Sleep Screen

I added a custom sleep screen image the following way:

1. Open the KoReader Settings
2. Press on Screen > Sleep Screen > Wallpaper 
3. Toggle "Show custom image or cover on sleep screen"
4. Then press on "Custom images" at the bottom of the menu, followed by "Choose image or document cover"
5. Browse for an image on the device and select it

For that I went onto Pinterest, selected an image and saved it in my root directory of the Kobo (so the upper most layer of folders when connecting your Kobo with a computer) in a folder named "screensavers".
You can save that image anywhere though as long as you later figure to find it while looking for it on your Kobo.

#### Custom Font

I also utilize a font based on "[Bionic Reading](https://bionic-reading.com)" called "Fast Font" by Born2Root which can be checked out [here](https://github.com/Born2Root/Fast-Font).
I customized it a little using Born2Root's documentation to make more % of the letters of each word bold by using [FontLab](https://www.fontlab.com/). For more details on this check out Born2Root's repository. 
*This does require a bit of technical know how though!*

To properly use this font you first have to put it onto your Kobo. For that you simply drag your font files (file extension `.tff`) into `KoboeReader/.adds/koreader/fonts` and restart your Kobo upon ejecting.

You then open a book look for the "Font" option in one of the top-row settings and select your font. For Fast Font specifically you have to also go into the bottom menu and turn "Embedded Fonts" off. "Embedded Style"
can stay on though. 

To not have to repeat this for every other book in the future look into the same menu option you were in to change the font in the top row and find "Document Settings". Click on it and then 
click onto "Save document settings as default". This applies the font to any future book you're opening.

These really are about all changes I did to the UI experience of my Kobo.
