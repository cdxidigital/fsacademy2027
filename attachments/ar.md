# AR app development

Use this when the product places digital objects in the camera view or tracks a face, image, or place.

## Choose the tracking mode first

| Mode | Use | Do not use |
| --- | --- | --- |
| Plane / world | Objects on a floor or table | A flat poster that never needs the room |
| Image or object target | A card, package, or known marker | An unmarked room |
| Face | Try-on, masks, expression | Anything that records a face without a clear consent step |
| Location / geospatial | A place the person walks to | Indoor tabletop, or a region with no map coverage |
| Body or hand | Instruction that follows a limb | Decorative particles |

If none of these are required, it is not an AR product.

## Platform path

- **Browser:** WebXR `immersive-ar` where the device supports it. Provide a non-AR fallback that still explains the object. Do not pretend a WebGL canvas is tracking the room.
- **iOS object preview:** a USDZ and AR Quick Look when the job is "see this object in my room" and custom UI is unnecessary.
- **Android object preview:** Scene Viewer with a glTF when the same limit applies.
- **Custom session:** ARKit (RealityKit or ARSCN) on iOS, ARCore on Android. Share one glTF. Do not maintain two art pipelines.
- **Shared native:** a single scene graph (RealityKit-class or a Filament / Unity / Unreal layer) only if both stores are in scope. Do not add that engine for one screen.

## Experience rules

- Ask for the camera when the person starts the session, with one sentence on why. No camera on launch.
- Show a coaching state: move the phone, find a surface, then place. Never leave a black camera with no instruction.
- Keep the real world visible. Full-screen occlusion without an exit is a safety defect.
- Place, scale, and reset must be obvious. One primary gesture, one undo.
- Target a steady frame rate on a mid-range phone from the last three years. Drop shadows and particle counts before dropping tracking.
- Light the object from the environment estimate when the platform provides one. A studio light that ignores the room looks fake.
- Anchors may drift. Offer reset. Do not persist a world anchor as if it were a surveyed coordinate unless the mode is geospatial and the accuracy is shown.
- Face and body features: process on device when possible. Do not upload camera frames for a demo.

## Done when

The person can start a session, see why tracking is or is not ready, place or track one object, leave the session, and still understand the product with AR denied.
