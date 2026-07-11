// Shared WebGL feature-detection helper used by every 3D scene entry point
// (HeroScene, CuadraScene) so the check lives in exactly one place instead
// of being copy-pasted per scene.
export function supportsWebGL() {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch (e) {
    return false;
  }
}
