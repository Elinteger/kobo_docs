---
title: Installing KoReader
description: A guide to install NickelMenu and KoReader onto Kobo E-Readers.
---

> *Based on the official [KoReader documentation for Kobo devices](https://github.com/koreader/koreader/wiki/Installation-on-Kobo-devices).*

To install **KoReader** we first need to install **NickelMenu**. NickelMenu is a so called "launcher" that builds on top of **Nickel** which is the default software running on Kobos. 

1. Check if the firmware version of your Kobo is above 4.17. The [docs](https://github.com/koreader/koreader/wiki/Installation-on-Kobo-devices) and therefor this guide depend on this. To figure that out go to the Settings and look into "Device information".

2. Download the .zip of the current KoReader version. It's the first .zip in the section "One-Click Kobo Packages" of this [post](https://www.mobileread.com/forums/showpost.php?p=3797095&postcount=1), called something like `OCP-KOReader-v2026.03.zip`. Save that anywhere on your computer and **do not** unzip it.

3. Get the install script depending on the operating system your computer has from [this forum post](https://www.mobileread.com/forums/showpost.php?p=3797096&postcount=2). Put it in the exact same folder as the .zip of the current KoReader Version you just downloaded. Run it as it is explained in the same forum post.

> *Hint for Windows:* If on a Windows machine a black Console window pops up and vanishes again, do the following: 
> - open a new Powershell as an administrator by right clicking on it and selecting the option to run it as administrator
> - paste `Set-ExecutionPolicy RemoteSigned` into the console and run it by pressing **Enter**
> - then run the installation script again as is explained in the forum post
> - once the installation script ran, go back into the admin Powershell, revert the change we made in step 1. by pasting `Set-ExecutionPolicy Restricted` into the terminal and running it again by pressing **Enter**

Do as the forum post says by following the instructions after running the script. Once done eject your Kobo safely.

You now have KoReader installed :)