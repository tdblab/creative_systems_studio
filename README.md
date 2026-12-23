![Creative Systems Studio](docs/banner.png)

# Creative Systems Studio

A picture editor, a drawing editor and a video editor in one web page. It opens in a moment, uses your graphics card for the heavy work, and keeps your files on your own computer. There is nothing to install and no account to make.

![Removing the sun from a picture, trying color looks and adding a filter](docs/demo.gif)

## Watch the two minute tour



https://github.com/user-attachments/assets/f7dfc659-344a-4dc6-9407-36cae9560b64



The same video is built into the app. Press **Tutorial** at the top, and it plays in a small window you can move aside while you follow along. It has captions, and buttons that jump to each part.

## Pictures

![The picture editor with layers and curves](docs/image.png)

Work in layers, so you can change one thing without touching the rest. Hide parts of a layer with a mask, select areas by shape or by color, and adjust light and color with sliders, curves and levels that you can change again later. Brushes cover painting, copying, removing spots and smudging. To take something out of a picture, select it and choose **Remove object**, and the gap is filled from its surroundings.

There are 48 filters. These are 20 of them on the same picture:

![Twenty of the filters shown on the same picture](docs/effects.jpg)

## Drawings

![The drawing editor with a butterfly and a chart](docs/vector.png)

Draw shapes that stay sharp at any size. There is a pen tool, a freehand pencil, points you can pull to reshape any line, and one-click buttons that join shapes or cut one from another. A picture can also be traced into shapes.

The **Figure** menu is made for papers and posters. It adds panel letters, scale bars in µm, even picture grids, comparison brackets and charts made from pasted spreadsheet rows.

## Video

![The video editor with a timeline](docs/video.png)

Place clips, titles, pictures and sound on as many tracks as you need. Trim by dragging, split with one key, and choose from 21 transitions. Any clip can move, grow or fade over time. There is green screen, color grading, subtitles, voice recording, and a tool that finds silent parts and cuts them out.

## Help is built in

Small **?** marks sit next to words that may be unclear. Point at one and it explains itself in a sentence. Press **Ctrl+K** to find any command by typing what you want to do. On a Mac, use Cmd in place of Ctrl.

| Key | What it does |
| --- | --- |
| Ctrl+K | Find any command |
| Ctrl+Z | Undo |
| Ctrl+Shift+E | Export |
| Ctrl with the mouse wheel | Zoom |
| Space and drag | Move around a picture or drawing |
| Space | Play or pause a video |
| S | Split a video clip |

The full list is under **Help > Keyboard shortcuts**.

## Files it can open and save

| Editor | Opens | Saves |
| --- | --- | --- |
| Pictures | PSD, TIFF, PNG, JPG, WebP | PSD with layers, TIFF, PNG, JPG, WebP, PDF |
| Drawings | SVG and pictures | PDF, SVG, PNG, JPG, TIFF |
| Video | MP4, MOV, WebM, MP3, WAV, pictures, SRT and VTT subtitles | MP4, WebM, GIF, WAV, SRT |

Pictures and drawings can be saved with a print resolution, such as 300 dpi. Each editor can also save a project file, so you can carry on later. Which video files open depends on what your browser can play.

## Run it

Download this repository, unpack it, and open `index.html` in a recent version of Chrome or Edge. It also works without an internet connection. Other browsers may miss some features.

## Your files stay with you

All editing happens inside your browser, and nothing you open is uploaded. Unfinished work is kept in the same browser and offered back the next time you open the app. The only thing the page loads from outside is the Inter typeface from Google Fonts, and it works without it.

## Good to know

AI files cannot be opened. Text in a PSD opens as pixels, and adjustment layers are not written as separate layers when you save a PSD. Very large pictures and long 4K videos need a computer with a good graphics card and enough memory.

## Built with

[Paper.js](https://github.com/paperjs/paper.js), [paperjs-offset](https://www.npmjs.com/package/paperjs-offset), [Mediabunny](https://github.com/Vanilagy/mediabunny), [ag-psd](https://github.com/Agamnentzar/ag-psd), [UTIF2](https://github.com/photopea/UTIF.js) and [pako](https://github.com/nodeca/pako). Their full license texts are in [`js/licenses.js`](js/licenses.js) and inside the app under **Help > About and licenses**. The tutorial voice was made with [Kokoro](https://github.com/hexgrad/kokoro).

This project is independent and is not connected to or endorsed by any other software maker.
