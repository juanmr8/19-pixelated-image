# Pixelated Image Shader - Learning Project

A hands-on tutorial to learn WebGL shader programming by creating a progressive pixelation effect.

## 🎯 What You'll Build

An image that starts heavily pixelated (like retro video game graphics) and progressively becomes sharp and clear over 3 seconds using custom GLSL shaders.

## 📚 What You'll Learn

- How the WebGL graphics pipeline works
- Writing vertex and fragment shaders in GLSL
- UV coordinate systems and texture sampling
- The pixelation algorithm and quantization
- Animating shader uniforms with React Three Fiber
- Debugging shaders in the browser

## 🗂️ Project Structure

```
19-pixelated-image/
├── shaders/
│   ├── README.md          # 📖 Theory and fundamentals (START HERE!)
│   ├── vertex.glsl        # ✅ Complete vertex shader (reference)
│   └── fragment.glsl      # 🔨 YOU'LL COMPLETE: 5 TODOs
├── components/
│   └── pixelated-image-scene.tsx  # 🔨 YOU'LL COMPLETE: 3-4 TODOs
├── app/
│   └── page.tsx           # ✅ Complete Canvas setup
└── GETTING_STARTED.md     # 🚀 Step-by-step guide with hints
```

## 🚀 Quick Start

### 1. Read the Theory (10 min)
Start with [`shaders/README.md`](shaders/README.md) - don't skip this! It explains:
- How shaders work
- The graphics pipeline  
- UV coordinates
- The pixelation math

### 2. Follow the Guide (30-45 min)
Open [`GETTING_STARTED.md`](GETTING_STARTED.md) for:
- Step-by-step instructions
- TODOs with hints
- Solutions (hidden in spoilers)
- Debugging tips

### 3. Run Your Code
```bash
pnpm dev
```
Then open http://localhost:3000

## 📝 Your TODOs

### In `shaders/fragment.glsl` (5 TODOs)
1. Calculate number of blocks
2. Convert UVs to block space
3. Get block index (the key step!)
4. Convert back to UV space  
5. Sample the texture

### In `components/pixelated-image-scene.tsx` (3 TODOs)
1. Load the texture
2. Add shader code to material
3. Set up uniforms
4. (Bonus) Add animation

## 🎓 Learning Approach

This project uses a **scaffolded learning** approach:

1. **Theory First**: Read the explanations
2. **Try First**: Attempt the TODOs on your own
3. **Hints Available**: Check hints if stuck
4. **Solutions Provided**: Learn from working code
5. **Ask Questions**: That's how you really learn!

## 💡 Example Questions to Ask

When you get stuck, ask things like:

- "What does the floor() function do in GLSL?"
- "Why do we divide by blocks in TODO 4?"
- "My shader compiles but shows a black screen - how do I debug?"
- "Can you explain UV coordinates with an example?"
- "How does useFrame work in React Three Fiber?"

## ✅ Success Criteria

You'll know it works when:
- Image loads and displays
- Starts very pixelated (large colored blocks)
- (With animation) Gradually sharpens over ~3 seconds
- No console errors
- **You understand WHY the math works!**

## 🐛 Common Issues

### Black Screen
- Check browser console for shader errors
- Verify texture is loading: `console.log(texture)`
- Try test output: `gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0);`

### Image Shows But Not Pixelated
- Check `uPixelSize` is set to a large value (100)
- Verify you're using `quantizedUV` not `vUv` in texture2D
- Try extreme value: `uPixelSize: { value: 2 }` (should be VERY blocky)

### TypeScript Errors
- Ensure `@types/three` is installed: `pnpm add -D @types/three`
- Check `glsl.d.ts` exists for shader imports

## 🎨 Bonus Challenges

After completing the basic effect:

1. **Reverse it**: Start sharp, end pixelated
2. **Loop it**: Pixelate → sharp → pixelate (infinite)
3. **Add color**: Tint the image as it sharpens
4. **Mouse control**: Control pixelation with mouse position
5. **Hexagonal pixels**: Change algorithm for hex grid instead of squares

## 📖 Resources

- [The Book of Shaders](https://thebookofshaders.com/) - Best shader tutorial
- [Shader Toy](https://www.shadertoy.com/) - Thousands of examples
- [Three.js Docs](https://threejs.org/docs/) - Reference
- [WebGL Fundamentals](https://webglfundamentals.org/) - Deep dive

## 🤝 Credits

Built with:
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) - React renderer for Three.js
- [drei](https://github.com/pmndrs/drei) - Useful helpers for R3F
- [Three.js](https://threejs.org/) - WebGL library
- [Next.js](https://nextjs.org/) - React framework

---

**Ready to learn shaders?** Start with [`GETTING_STARTED.md`](GETTING_STARTED.md) 🚀
