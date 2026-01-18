# Shader Fundamentals - Your Learning Guide

## What Are Shaders?

Shaders are small programs that run on your GPU (Graphics Processing Unit). They're written in **GLSL** (OpenGL Shading Language) and execute in parallel for every vertex and pixel, making them incredibly fast.

Think of shaders as assembly line workers:
- **Vertex Shader**: Positions items on the assembly line (where things go on screen)
- **Fragment Shader**: Paints each item (what color each pixel should be)

## The Graphics Pipeline

```
JavaScript (Three.js)
    ↓
Vertex Shader (runs per vertex)
    ↓ (interpolates data)
Fragment Shader (runs per pixel)
    ↓
Screen (final image)
```

### Step-by-Step: What Happens When You Render

1. **JavaScript sends data to GPU:**
   - Geometry (vertices, UVs)
   - Uniforms (texture, settings)
   - Shader code

2. **Vertex Shader processes each vertex:**
   - Takes 3D position
   - Transforms it to screen space
   - Passes UV coordinates to fragment shader

3. **GPU interpolates between vertices:**
   - For a square with 4 corners, it fills in all pixels between them
   - UVs are smoothly interpolated across the surface

4. **Fragment Shader processes each pixel:**
   - Receives interpolated UV coordinate
   - Reads texture at that UV
   - Applies effects (like pixelation)
   - Returns final color

## GLSL Data Types

### Vectors
```glsl
vec2 uv = vec2(0.5, 0.5);      // 2D vector (x, y)
vec3 color = vec3(1.0, 0.0, 0.0); // 3D vector (r, g, b) - red
vec4 rgba = vec4(1.0, 0.0, 0.0, 1.0); // 4D vector (r, g, b, a)
```

### Special Variables
```glsl
uniform sampler2D uTexture;  // Texture from JavaScript (same for all pixels)
uniform float uPixelSize;     // Number from JavaScript (same for all pixels)
varying vec2 vUv;             // UV from vertex shader (different per pixel)
```

### Key Differences

| Type | Scope | Example Use |
|------|-------|-------------|
| **uniform** | Same value for all vertices/pixels | Settings, textures, time |
| **varying** | Interpolated from vertex to fragment | UVs, normals, colors |
| **attribute** | Per-vertex data (vertex shader only) | Position, UV, normal |

## Understanding UV Coordinates

UV coordinates are like a map for textures:

```
(0, 1) ────────── (1, 1)   ← Top of image
   │                  │
   │     Texture      │
   │                  │
(0, 0) ────────── (1, 0)   ← Bottom of image
```

- `(0, 0)` = bottom-left of texture
- `(1, 1)` = top-right of texture
- `(0.5, 0.5)` = center of texture

**Important**: UVs are normalized (0 to 1), not pixel coordinates!

## The Pixelation Algorithm

### The Core Concept

Normal texture sampling reads the exact pixel at UV coordinates:
```
UV = (0.543, 0.721) → reads color at that precise location
```

Pixelation makes many UVs point to the same location, creating blocks:
```
UV = (0.543, 0.721)
↓ quantize
UV = (0.540, 0.720)

UV = (0.548, 0.725)
↓ quantize
UV = (0.540, 0.720)  ← Same result! Creates a "block"
```

### The Math

Here's the formula broken down:

```glsl
// Step 1: Decide how many blocks across the image
float blocks = 100.0; // Large number = more blocks = more pixelated

// Step 2: Calculate UV coordinates in "block space"
vec2 blockSpace = vUv * blocks;
// Example: (0.543, 0.721) * 100 = (54.3, 72.1)

// Step 3: Round DOWN to get block index
vec2 blockIndex = floor(blockSpace);
// Example: floor(54.3, 72.1) = (54.0, 72.0)

// Step 4: Convert back to UV space (0-1 range)
vec2 quantizedUV = blockIndex / blocks;
// Example: (54.0, 72.0) / 100 = (0.540, 0.720)

// Step 5: Sample texture with quantized UV
vec4 color = texture2D(uTexture, quantizedUV);
```

### Why This Works

All pixels in the same "block" will:
1. Round to the same `blockIndex`
2. Generate the same `quantizedUV`
3. Sample the same texture color
4. Display as a uniform block

### Visualizing the Effect

```
uPixelSize = 2 (huge blocks):
█████ █████
█████ █████
█████ █████

uPixelSize = 10 (medium blocks):
███ ███ ███
███ ███ ███

uPixelSize = 1 (no pixelation - sharp):
Each pixel samples uniquely
```

## Common GLSL Functions You'll Use

### `texture2D(sampler, uv)`
Reads a color from a texture at the given UV coordinate.
```glsl
vec4 color = texture2D(uTexture, vUv);
// Returns vec4(r, g, b, a) - red, green, blue, alpha
```

### `floor(value)`
Rounds DOWN to the nearest integer.
```glsl
float a = floor(3.7); // a = 3.0
vec2 b = floor(vec2(1.2, 4.8)); // b = vec2(1.0, 4.0)
```

### `vec2(x, y)`
Creates a 2D vector.
```glsl
vec2 coords = vec2(0.5, 0.5); // center
```

### Arithmetic Operations
```glsl
vec2 a = vec2(1.0, 2.0);
vec2 b = vec2(3.0, 4.0);

vec2 sum = a + b;        // vec2(4.0, 6.0)
vec2 scaled = a * 2.0;   // vec2(2.0, 4.0) - scalar multiply
vec2 product = a * b;    // vec2(3.0, 8.0) - component-wise
vec2 divided = a / 10.0; // vec2(0.1, 0.2)
```

## Animation Strategy

In your React component, you'll animate `uPixelSize` uniform:

```typescript
useFrame((state) => {
  const elapsed = state.clock.getElapsedTime();
  const progress = Math.min(elapsed / 3.0, 1.0); // 0 to 1 over 3 seconds

  // Interpolate from 100 (blocky) to 1 (sharp)
  shaderRef.current.uniforms.uPixelSize.value = 100 - (progress * 99);
});
```

### With Easing (Optional Enhancement)

```typescript
// Ease out cubic for smooth deceleration
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

useFrame((state) => {
  const elapsed = state.clock.getElapsedTime();
  const progress = Math.min(elapsed / 3.0, 1.0);
  const eased = easeOutCubic(progress);

  shaderRef.current.uniforms.uPixelSize.value = 100 - (eased * 99);
});
```

## Debugging Shaders

### Common Errors

1. **Black screen**: Shader compilation error
   - Check browser console for GLSL errors
   - Common: missing semicolons, wrong variable names

2. **Wrong colors**: Logic error in fragment shader
   - Try outputting test colors: `gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0);` (red)
   - Visualize UVs: `gl_FragColor = vec4(vUv, 0.0, 1.0);`

3. **Texture not showing**: Uniform not set properly
   - Check texture is loaded
   - Verify uniform name matches in shader

### Debugging Technique: Color Output

```glsl
// Output UV coordinates as colors to visualize them
void main() {
  gl_FragColor = vec4(vUv, 0.0, 1.0);
  // Left edge = black (U=0)
  // Right edge = red (U=1)
  // Bottom = black (V=0)
  // Top = green (V=1)
}
```

## Your Challenge Checklist

As you implement the shader, check your understanding:

- [ ] I understand that vertex shader runs per vertex (4 times for a square)
- [ ] I understand that fragment shader runs per pixel (millions of times)
- [ ] I know what UV coordinates are and their 0-1 range
- [ ] I can explain why `floor()` creates the pixelation effect
- [ ] I know the difference between `uniform` and `varying`
- [ ] I understand how to pass data from JavaScript to shaders
- [ ] I can animate shader uniforms using `useFrame`

## Next Steps

1. Read the complete `vertex.glsl` to see how UVs are passed
2. Complete the TODOs in `fragment.glsl` to implement pixelation
3. Wire up the uniforms in `pixelated-image-scene.tsx`
4. Test and iterate!

## Useful Resources

- [The Book of Shaders](https://thebookofshaders.com/) - Best intro to shader programming
- [Shader Toy](https://www.shadertoy.com/) - Thousands of shader examples
- [Three.js Shader Material Docs](https://threejs.org/docs/#api/en/materials/ShaderMaterial)
- [GLSL Quick Reference](https://www.khronos.org/files/opengles_shading_language.pdf)

---

**Remember**: Shaders are fast because they're simple. Each shader should do ONE thing well. The magic happens when millions execute in parallel!
