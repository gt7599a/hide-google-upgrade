# Hide Google Upgrade Button

A small Chrome extension that hides the "Upgrade" button in the top bar of Google apps (Docs, Slides, Sheets, Drive, Gmail and more).

It only hides buttons labeled "Upgrade". Other buttons, like "Share", stay put.

## Install

1. Download this repo: click **Code > Download ZIP**, then unzip it. (Or `git clone` it.)
2. Open `chrome://extensions` in Chrome.
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and pick the unzipped folder.
5. Reload any open Google tabs.

## How it works

`content.js` runs on `*.google.com` pages. It looks for buttons whose text or `aria-label` is "Upgrade" and hides them. It keeps watching the page, since Google builds its toolbars after the page loads.

## Update

Pull or download the latest code, then click the reload icon on the extension card in `chrome://extensions`.
