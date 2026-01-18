// FRAGMENT SHADER
// This shader runs ONCE for each pixel on screen
// For a 500x500px image, this runs 250,000 times per frame!

// === INPUTS ===

// Uniforms - values that are the SAME for every pixel
// These come from your JavaScript/React code
uniform sampler2D uTexture;  // The image texture
uniform float uPixelSize;     // Controls pixelation (100 = very blocky, 1 = sharp)

// Varying - interpolated values from the vertex shader
// Each pixel gets a slightly different vUv value
varying vec2 vUv;  // UV coordinates (0-1 range) for this pixel

// === MAIN FUNCTION ===

void main() {
  // Your goal: Calculate a "quantized" UV coordinate that creates the pixelation effect
  // Then sample the texture at that coordinate

  // ──────────────────────────────────────────────────────────────
  // TODO 1: Calculate how many "blocks" fit across the image
  // ──────────────────────────────────────────────────────────────
  // Hint: If uPixelSize = 100, we want 100 blocks across the image
  // If uPixelSize = 1, we want 1 block (no pixelation)
  // The formula is simple - it's just the uPixelSize value!

  float blocks = uPixelSize; // TODO: Replace 0.0 with your calculation

  // ──────────────────────────────────────────────────────────────
  // TODO 2: Convert UV coordinates to "block space"
  // ──────────────────────────────────────────────────────────────
  // If vUv = (0.543, 0.721) and blocks = 100
  // Then blockSpace should be (54.3, 72.1)
  // Hint: Multiply vUv by blocks

  vec2 blockSpace = vUv * blocks; // TODO: Replace vec2(0.0) with your calculation

  // ──────────────────────────────────────────────────────────────
  // TODO 3: Round DOWN to get the block index
  // ──────────────────────────────────────────────────────────────
  // Example: (54.3, 72.1) should become (54.0, 72.0)
  // This is the KEY step that creates the pixelation!
  // Hint: Use the floor() function

  vec2 blockIndex = floor(blockSpace); // TODO: Replace vec2(0.0) with your calculation

  // ──────────────────────────────────────────────────────────────
  // TODO 4: Convert block index back to UV coordinates (0-1 range)
  // ──────────────────────────────────────────────────────────────
  // Example: (54.0, 72.0) with 100 blocks → (0.54, 0.72)
  // Hint: Divide blockIndex by blocks

  vec2 quantizedUV = blockIndex / blocks; // TODO: Replace vec2(0.0) with your calculation

  // ──────────────────────────────────────────────────────────────
  // TODO 5: Sample the texture using the quantized UV
  // ──────────────────────────────────────────────────────────────
  // This reads the color from the texture at the quantized position
  // Hint: Use texture2D(uTexture, quantizedUV)

  vec4 color = texture2D(uTexture, quantizedUV); // TODO: Replace vec4(0.0) with texture sampling

  // ──────────────────────────────────────────────────────────────
  // Final output
  // ──────────────────────────────────────────────────────────────
  // gl_FragColor is a special variable that sets this pixel's color
  gl_FragColor = color;

  // ══════════════════════════════════════════════════════════════
  // DEBUGGING TIPS
  // ══════════════════════════════════════════════════════════════
  // If you see a black screen, try these test outputs:

  // Test 1: Output solid red (tests if shader is running at all)
  // gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0);

  // Test 2: Visualize UV coordinates as colors
  // gl_FragColor = vec4(vUv, 0.0, 1.0);
  // Left edge = black, right edge = red, top = green

  // Test 3: Visualize blocks as colors
  // gl_FragColor = vec4(quantizedUV, 0.0, 1.0);
  // You should see clear color blocks if quantization is working!

  // Test 4: Check if texture loads
  // gl_FragColor = texture2D(uTexture, vUv);
  // Should show the image without pixelation
}
