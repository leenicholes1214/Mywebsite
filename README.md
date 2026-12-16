# Nicholes Lee — Analog Film Viewfinder, Lab & Creator

Live site: **https://leenicholes1214.github.io/Mywebsite/**

An interactive bilingual (**English / 繁體中文**) **Analog Film Demonstrator, Emulsion Field Guide, and In-Browser Analog Photo Studio** crafted for film lovers—zero build step, 100% client-side, and deployed on GitHub Pages.

## Features

1. **Camera × Film Optical Viewfinder Demonstrator**
   - Load **4 iconic cameras** (**Kodak Ektar H35N** half-frame diptych + 4-point star filter, **Olympus mju II**, **Konica Big Mini / Kyocera T Scope**, **Leica M6 / Nikon FM2**) with **6 signature emulsions** (**Kodak Gold 200**, **Kodak Portra 400**, **CineStill 800T**, **Fujifilm Superia 400**, **Ilford HP5 Plus 400**, **Kodak Ektar 100**, plus `RAW` scan baseline).
   - Real Canvas 2D pixel-level rendering with authentic bright-line framelines (auto-adapting to half-frame diptychs), center split-prism reticle parallax, LED exposure meter, shutter-curtain animation, synthesized mechanical shutter click, and live **Camera × Film Pairing Insights**.
2. **A/B Film Stock Split-Compare Slider**
   - Drag the brass divider across the exact same scene to compare shadow tint, warmth, crimson halation, and grain between any two emulsions.
3. **Film Emulsion Field Guide**
   - Detailed bilingual breakdown of each film's special chemical & optical character (e.g., CineStill 800T remjet-removed red halation, Superia 400 4th-layer emerald shadows, Portra 400 +3 EV latitude, Ektar 100 ultra-fine grain, HP5 push-processing silver grain), color-cast palette strips, visual grain/contrast/latitude meters, and 1-click jump to Viewfinder or Studio.
4. **Create Your Own Analog Studio (100% Private In-Browser)**
   - Upload **1 photo** (35mm cameras) or **2 photos** (automatically stitched into a **Kodak Ektar H35N Half-Frame Diptych**), choose any Camera × Film combination, toggle **Borderless Print** or **35mm Film Frame** (with sprocket holes & matching stock rebate) plus optional quartz date stamp (`'26 12 16`), and download a high-resolution JPEG (`1800×1200+`) without uploading your photos to any server.
5. **Curated Sample Roll Contact Sheet & 2.2× Optical Loupe**
   - Perforated 35mm film strip and 5000K Light-Table grid views, Darkroom / Light-Table theme toggle, grease-pencil select marks, and a 2.2× circular optical loupe magnifying real rendered grain & halation.

## Customizing Sample Scans

Drop your own `.jpg` or `.webp` scans into `assets/photos/` and update the `FRAMES` array in `app.js`.
