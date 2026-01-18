# Getting Started - Pixelated Image Shader Tutorial

Welcome! You're about to learn shader programming hands-on. This guide will help you complete the TODO sections step by step.

## Setup Complete! ✅

All the starter files have been created:
- ✅ Dependencies installed (`@react-three/fiber`, `@react-three/drei`, `three`)
- ✅ Theory documentation (`shaders/README.md`)
- ✅ Complete vertex shader (`shaders/vertex.glsl`)
- ✅ Fragment shader starter (`shaders/fragment.glsl`) - **YOU'LL COMPLETE THIS**
- ✅ React component starter (`components/pixelated-image-scene.tsx`) - **YOU'LL COMPLETE THIS**
- ✅ Canvas setup (`app/page.tsx`)

## Your Learning Path

### Phase 1: Read the Theory (10 minutes)
Start by reading [`shaders/README.md`](shaders/README.md). This covers:
- How shaders work
- The graphics pipeline
- UV coordinates
- The pixelation algorithm
- GLSL functions you'll use

**Don't skip this!** Understanding the theory will make the coding much easier.

### Phase 2: Complete the Fragment Shader (15 minutes)

Open [`shaders/fragment.glsl`](shaders/fragment.glsl) and fill in the 5 TODOs:

#### TODO 1: Calculate blocks
```glsl
float blocks = ???;
```
**Question to ask yourself**: If `uPixelSize = 100`, how many blocks should fit across the image?

<details>
<summary>Hint</summary>
The number of blocks equals the pixel size value directly.
</details>

<details>
<summary>Solution</summary>

```glsl
float blocks = uPixelSize;
```
</details>

---

#### TODO 2: Convert to block space
```glsl
vec2 blockSpace = ???;
```
**Question**: If `vUv = (0.5, 0.5)` and `blocks = 100`, what should `blockSpace` be?

<details>
<summary>Hint</summary>
Multiply the UV coordinates by the number of blocks.
</details>

<details>
<summary>Solution</summary>

```glsl
vec2 blockSpace = vUv * blocks;
```
</details>

---

#### TODO 3: Get block index
```glsl
vec2 blockIndex = ???;
```
**Question**: How do we round `(54.3, 72.1)` down to `(54.0, 72.0)`?

<details>
<summary>Hint</summary>
Use the `floor()` function which rounds down.
</details>

<details>
<summary>Solution</summary>

```glsl
vec2 blockIndex = floor(blockSpace);
```
</details>

---

#### TODO 4: Convert back to UV space
```glsl
vec2 quantizedUV = ???;
```
**Question**: How do we convert `(54.0, 72.0)` back to 0-1 range with 100 blocks?

<details>
<summary>Hint</summary>
Divide by the number of blocks to get back to 0-1 range.
</details>

<details>
<summary>Solution</summary>

```glsl
vec2 quantizedUV = blockIndex / blocks;
```
</details>

---

#### TODO 5: Sample the texture
```glsl
vec4 color = ???;
```
**Question**: How do we read a color from a texture at specific UV coordinates?

<details>
<summary>Hint</summary>
Use `texture2D(sampler, uvCoordinates)`
</details>

<details>
<summary>Solution</summary>

```glsl
vec4 color = texture2D(uTexture, quantizedUV);
```
</details>

---

### Phase 3: Wire Up the Component (10 minutes)

Open [`components/pixelated-image-scene.tsx`](components/pixelated-image-scene.tsx) and complete the TODOs:

#### TODO 1: Load texture
```tsx
const texture = ???; // Currently null
```

<details>
<summary>Hint</summary>
Use the `useTexture` hook from drei that's already imported.
</details>

<details>
<summary>Solution</summary>

```tsx
const texture = useTexture('/bg.png');
```
</details>

---

#### TODO 2 & 3: Add shaders and uniforms

Replace the `<shaderMaterial />` with complete props:

<details>
<summary>Hint</summary>
You need: `vertexShader`, `fragmentShader`, and `uniforms` props.
</details>

<details>
<summary>Solution</summary>

```tsx
<shaderMaterial
  ref={shaderRef}
  vertexShader={vertexShader}
  fragmentShader={fragmentShader}
  uniforms={{
    uTexture: { value: texture },
    uPixelSize: { value: 100 }
  }}
/>
```
</details>

---

### Phase 4: Test Your Work! 🎉

1. Start the dev server:
   ```bash
   pnpm dev
   ```

2. Open http://localhost:3000

3. **Expected Result**: You should see your image, but very pixelated (large blocks)

4. **If you see a black screen**: Check the browser console for shader errors

#### Debugging Steps

If something's not working:

1. **Black screen?**
   - Open browser console (F12)
   - Look for shader compilation errors
   - Try test outputs in `fragment.glsl`:
     ```glsl
     gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0); // Should show solid red
     ```

2. **Image not showing?**
   - Verify texture loaded: `console.log(texture)` in component
   - Try without pixelation: Use `vUv` directly instead of `quantizedUV`

3. **No pixelation effect?**
   - Check that `uPixelSize` is 100 (large value)
   - Verify the floor() calculation is working
   - Test with extreme value: `uPixelSize: { value: 2 }` (should be VERY blocky)

---

### Phase 5: Add Animation (BONUS - 10 minutes)

Once the static pixelated image works, uncomment the animation section at the bottom of the component.

#### TODO 4: Calculate animation progress

<details>
<summary>Hint for progress</summary>

```tsx
const progress = Math.min(elapsed / 3.0, 1.0);
```
This goes from 0 to 1 over 3 seconds.
</details>

<details>
<summary>Hint for pixelSize</summary>

```tsx
const pixelSize = 100 - (progress * 99);
```
- When progress = 0: pixelSize = 100 (blocky)
- When progress = 1: pixelSize = 1 (sharp)
</details>

---

## How to Ask for Help

Stuck? That's part of learning! Ask questions like:

- "I'm getting a black screen. How do I debug shader compilation errors?"
- "My TODO 3 isn't working. Can you explain the floor() function?"
- "The image shows but isn't pixelated. What am I missing?"
- "Can you explain why we divide by blocks in TODO 4?"
- "How do I make the animation start more slowly?"

## Success Criteria ✅

You'll know it's working when:
- [x] Image loads and displays
- [x] Image starts very pixelated (large blocks)
- [x] (With animation) Gradually becomes sharper
- [x] (With animation) Reaches full clarity after ~3 seconds
- [x] No console errors
- [x] **Most importantly**: You understand WHY it works!

## Next Steps After Completion

Want to go further? Try these challenges:

1. **Reverse animation**: Start sharp, end pixelated
2. **Loop animation**: Pixelate → sharp → pixelate (infinite loop)
3. **Different pattern**: Instead of squares, make hexagonal pixels
4. **Color effects**: Add a color tint that fades as image sharpens
5. **Mouse control**: Control pixelation with mouse position

Ready to start? Begin with Phase 1 - read the theory! 🚀
