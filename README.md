# Save Local Video

A minimal Chrome extension (Manifest V3) that adds a **"Save local video as..."** option to the right-click context menu on `<video>` elements.

## What it does

Right-clicking any `<video>` element with a source URL lets you trigger Chrome's native **Save As** download dialog directly via the `chrome.downloads` API.

## Installation

1. Clone or download this repository.
2. Open `chrome://extensions/` in Chrome.
3. Enable **Developer mode** (top right).
4. Click **Load unpacked** and select this folder.

## Usage

Right-click any video in Chrome and select **Save local video as...**.

## Permissions

- `contextMenus` — adds the right-click menu item on videos
- `downloads` — opens the Save As dialog to download the video source
