// VERTEX SHADER
// This shader runs ONCE for each vertex (corner) of your geometry
// For a plane with 2 triangles, this runs 4 times (one per corner)

// === INPUTS ===

// These are "attributes" - data that comes from the geometry
// Three.js provides these automatically for each vertex:
// - position: vec3 - the 3D position of this vertex (x, y, z)
// - uv: vec2 - the texture coordinate for this vertex (u, v)

// === OUTPUTS ===

// "varying" variables are passed from vertex shader → fragment shader
// The GPU automatically interpolates these values across the surface
varying vec2 vUv;

// === MAIN FUNCTION ===

void main() {
  // 1. Pass the UV coordinates to the fragment shader
  // Each corner of the plane has UV coordinates:
  //   Bottom-left: (0, 0)
  //   Bottom-right: (1, 0)  
  //   Top-left: (0, 1)
  //   Top-right: (1, 1)
  // The GPU will interpolate between these for every pixel
  vUv = uv;

  // 2. Calculate the final position of this vertex on screen
  // This is a standard transformation:
  //   - position: the vertex position from our geometry
  //   - modelMatrix: transforms from object space to world space
  //   - viewMatrix: transforms from world space to camera space
  //   - projectionMatrix: transforms from camera space to clip space (2D screen)
  // 
  // Three.js provides these matrices automatically
  // We use vec4 because graphics pipelines use homogeneous coordinates (x, y, z, w)
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  
  // That's it! The vertex shader's job is simple:
  // 1. Transform vertex positions to screen space
  // 2. Pass along data (like UVs) to the fragment shader
}
