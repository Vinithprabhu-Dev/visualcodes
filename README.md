# Visual QR Codes

Turn your QR code into art. A gallery of visual QR codes plus a free, fully client-side studio that makes your own.

Live at https://quickresponse-eight.vercel.app

## Pages

- `/` - gallery: a 3D spiral of scannable QR codes, with an about panel.
- `/studio` - Visual QR Studio. Paste a link, drop an image, mark the subject, then download a PNG (1x to 8x). The code is generated in the browser, checked with the browser's own QR reader, and nothing is uploaded anywhere.
- `/credits` - the artists behind the images inside the gallery codes.

## Stack

Static site, no build step and no server. Pre-rendered HTML for each route, with a small React app that takes over on load.

```
index.html            gallery
studio/index.html     studio
credits/index.html    credits
assets/               shared React bundle, page bundles, CSS
gallery/              gallery images (800px) and 480px variants
fonts/                Departure Mono, General Sans
```

Serve it with any static file server, for example `python3 -m http.server`.

## Deploy

Push to `main`; Vercel builds and deploys the static files as they are.

## Credits

The illustrations inside the gallery QR codes were made by other artists: Kirill Scaliro, Sasha Cko, Alghozy, Anna Magenta, Gilang Fahmi, Masantocreative, Floptimista, ilham saputra, Maria Lupan, the iop, Graficon Stuff, karem adem, GiingerAnn, Esma Melike Sezer, Adib Sulthon Firdaous, Public domain vectors and others, mostly via Unsplash. Every one is linked from the credits page. Replace the gallery with your own images and update that page if you swap them out.
