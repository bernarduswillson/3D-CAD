# 3D CAD

3D CAD is a browser-based editor for modeling and animating 3D scenes. Build objects from primitives, assemble articulated models in the component tree, and preview your work with configurable materials, lighting, and cameras.

**[Open the live editor](https://3d-cad.vercel.app/)**

## Features

- **Modeling** — Add boxes and hollow shapes, organize components into a hierarchy, and edit their position, rotation, and scale.
- **Materials and lighting** — Apply vertex colors, texture maps, and environment mapping. Light scenes with directional lights and spotlights.
- **Camera** — Orbit and pan the viewport with perspective, orthographic, and oblique projections.
- **Animation** — Edit keyframes, interpolate motion with tweening, and preview playback in the editor.
- **JSON files** — Import and export models and animations. Export requires a browser that supports the File System Access API.

## Run locally

You need Python 3 and a browser with WebGL support. The editor uses plain JavaScript and runs directly from the static files in `src/`.

```sh
git clone https://github.com/bernarduswillson/3D-CAD.git
cd 3D-CAD
python3 -m http.server 8000 --directory src
```

Open [http://localhost:8000/](http://localhost:8000/) to launch the editor.

## Try a sample

1. Open the cube menu in the top-left corner and choose **Import Model**.
2. Select [`test/articulated/hand.json`](test/articulated/hand.json).
3. In the **Animation** panel, import [`test/animations/hand.json`](test/animations/hand.json) and press **Play**.

More sample models and animations are available in [`test/`](test/).
