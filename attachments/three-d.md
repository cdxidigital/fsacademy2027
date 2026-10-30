# 3D app development

Use this when a spatial model is the content. A chart, icon, or illustration is not automatically a 3D app.

## Asset contract

- Author once. Deliver **glTF 2.0** (`.glb`) as the runtime file. USDZ is an iOS preview export of the same asset, not a second design.
- Real scale in meters. State the up axis. A 1.7 meter figure should not import as 1.7 centimeters.
- Textures: KTX2 or a documented fallback. Keep the hero under a budget a phone can hold in memory. State the budget in the scene notes.
- Draco or meshopt compression is allowed only if decode time on a mid-range phone stays under a frame. If it stalls the first paint, ship the uncompressed mesh.
- No embedded cameras or unused animation clips in the runtime file.
- Name materials in human language. Do not ship `Material.004`.

## Runtime choice

| Context | Prefer |
| --- | --- |
| Browser product | Three.js or React Three Fiber, one canvas, disposed on leave |
| iOS-only scene | RealityKit or SceneKit loading the same glTF or USDZ |
| Android-only scene | Filament or Scene Viewer |
| Game with simulation | A game engine only if physics, animation graphs, or multiplayer are the job |

Do not mount a WebGL canvas behind a form. If the 3D view is off-screen, do not render it.

## Scene craft

- One clear subject. Ground it with contact shadow or a simple floor. No infinite fog unless the world is the product.
- Orbit, pan, and reset. On a phone, one finger orbits and a reset button is easier than a hidden gesture.
- Frame the subject on first load. Do not open inside geometry.
- LOD or a lower mesh when the object is small on screen. Instancing for repeated objects.
- Cap pixel ratio on phones (typically 2). A 3x canvas burns the battery and does not look better.
- Pause the render loop when the tab or app is hidden.
- Provide a still image if WebGL fails. The product must still be understandable.
- Lighting: one key, one fill or an environment map. Avoid five competing lights.
- Readable labels stay in HTML or a signed distance field. Do not extrude body text into mesh unless the lettering is the sculpture.

## Done when

The model loads, sits at a believable scale, can be turned and reset, survives a phone width, and disappears cleanly when the person leaves the view. A failure shows the still image and a plain reason, not a blank canvas.
