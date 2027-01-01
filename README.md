# Password Generator

**Live demo** · <https://maverickual.github.io/Password-Generator/>

Choose a length and character set that fit the target site. The look-alike filter helps when you need to type the result on another device.

## How to use it

Open `index.html` in a browser. Set a length from 8 to 64 characters and select the character groups to include. Enable **Avoid look-alikes** to exclude O, 0, l, 1 and I.

Choose **New password** to generate another value or **Copy** to put the current one on your clipboard.

The JavaScript uses `crypto.getRandomValues` in the browser. No build step or server is required.
