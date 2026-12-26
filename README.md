![Creative Systems Studio](docs/banner.png)

# Creative Systems Studio

A picture editor, a drawing editor and a video editor in one web page. It opens in a moment, uses your graphics card for the heavy work, and keeps your files on your own computer. There is nothing to install and no account to make.

![Taking the sun out of a picture, trying color looks and adding a filter](docs/demo.gif)

Access the app here: https://tirthadasbanerjee.com/creative_systems_studio/

## Watch the four minute tour




https://github.com/user-attachments/assets/81249094-ed58-47ac-bfaf-618e4b4a0bd2




The same video is built into the app. Press **Tutorial** at the top, and it plays in a small window you can move aside while you follow along. It has captions, and buttons that jump to each part.

## Pictures

![The picture editor with layers and curves](docs/image.png)

Work in layers, so you can change one thing without touching the rest. Hide parts of a layer with a mask, select areas by shape or by color, and adjust light and color with sliders, curves and levels that you can change again later. Brushes cover painting, copying, removing spots and smudging. To take something out of a picture, select it, choose **Cover with another part**, and drag to a clean spot.

There are 48 filters. These are 20 of them on the same picture:

![Twenty of the filters shown on the same picture](docs/effects.jpg)

## Drawings

![The drawing editor with a butterfly and a chart](docs/vector.png)

Draw shapes that stay sharp at any size. There is a pen tool, a freehand pencil, points you can pull to reshape any line, and one-click buttons that join shapes or cut one from another. A picture can also be traced into shapes.

The **Figure** menu is made for papers and posters. It adds panel letters, scale bars in µm, even picture grids, comparison brackets and charts made from pasted spreadsheet rows.

In a hurry? **Start from a template** has 13 ready-made designs in six color sets: a research poster, slides, a graphical abstract, a four panel figure, a timeline, a flyer, a certificate, social posts and more. Everything in them can be changed.

![Ten of the templates in different colors](docs/templates.jpg)

## Video

![The video editor with a timeline](docs/video.png)

Place clips, titles, pictures and sound on as many tracks as you need. Trim by dragging, split with one key, and choose from 21 transitions. Any clip can move, grow or fade over time. There is green screen, color grading, subtitles, voice recording, and a tool that finds silent parts and cuts them out.

## Smart tools

![A cup selected with one stroke and cut out from its table, and a photographed page made straight and white](docs/smart.jpg)

Each editor has a **Smart tools** menu. Everything runs right on your computer, so nothing is sent to a server.

**Pictures.** With **Click to select**, the parts of a picture light up under the mouse. Click one, or paint over several, and cut them out or blur everything else. It needs no graphics card and no download. Make a photographed page straight and white, read printed text in nine languages, give one photo the colors of another, line up layers, combine a focus stack, balance dark and bright photos of the same view, or join overlapping photos and microscope tiles into one large picture.

**Drawings.** Bend text and shapes, turn one shape into another in steps, fill shapes with lines or dots, make QR codes, and swap colors for a set that color-blind readers can tell apart.

**Video.** Write subtitles from English speech. Clean fan noise and hiss from a voice, steady shaky footage, make a title follow a moving object, blur a face that moves, or play a clip backwards.

The **View** menu can also show the whole screen the way a color-blind person sees it.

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

The first time you use subtitles or text reading, the app loads what it needs once: about 82 MB for subtitles and 5 MB for reading text. Both need a read-through afterwards, because names are often misspelled. **Remove a plain background** is made for calm backgrounds; for busy ones, use Click to select. Always check a blurred face from start to end before sharing a video.

Adobe Illustrator (.ai) files cannot be opened. Text in a PSD opens as pixels, and adjustment layers are not written as separate layers when you save a PSD. Very large pictures and long 4K videos need a computer with a good graphics card and enough memory.

## Built with

[Paper.js](https://github.com/paperjs/paper.js), [paperjs-offset](https://www.npmjs.com/package/paperjs-offset), [Mediabunny](https://github.com/Vanilagy/mediabunny), [ag-psd](https://github.com/Agamnentzar/ag-psd), [UTIF2](https://github.com/photopea/UTIF.js), [pako](https://github.com/nodeca/pako), [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator), [ONNX Runtime Web](https://github.com/microsoft/onnxruntime) and [RNNoise](https://github.com/xiph/rnnoise). Text is read with [Tesseract](https://github.com/tesseract-ocr/tesseract) through [tesseract.js-core](https://github.com/naptha/tesseract.js-core). Subtitles use a [Zipformer model](https://github.com/k2-fsa/libriheavy) trained on the public domain audiobooks of LibriVox. The coffee photo is by Rachel Michetti and is free to use (CC0). Their full license texts are in [`js/licenses.js`](js/licenses.js) and inside the app under **Help > About and licenses**. The tutorial voice was made with [Kokoro](https://github.com/hexgrad/kokoro). QR Code is a registered trademark of DENSO WAVE.

The picture, drawing and video tools follow long published textbook methods and were written for this app. Video is compressed by your own browser. For a format that is free of license fees everywhere, choose WebM.

This project is independent and is not connected to or endorsed by any other software maker.
