'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

// Vertex Shader - transforms vertex positions and passes UVs to fragment shader
const vertexShader = `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Fragment Shader - applies pixelation effect
const fragmentShader = `
  uniform sampler2D uTexture;
  uniform float uPixelSize;  // Size of each pixel block (bigger = more pixelated)
  varying vec2 vUv;

  void main() {
    // Calculate how many blocks fit across (inverse relationship)
    float blocks = 1.0 / uPixelSize;

    vec2 blockSpace = vUv * blocks;
    vec2 blockIndex = floor(blockSpace);
    vec2 quantizedUV = blockIndex / blocks;
    vec4 color = texture2D(uTexture, quantizedUV);
    gl_FragColor = color;
  }
`;

interface PixelatedImageSceneProps {
	imagePath: string;
}

export function PixelatedImageScene({ imagePath }: PixelatedImageSceneProps) {
	const shaderRef = useRef<THREE.ShaderMaterial>(null);
	const texture = useTexture(imagePath);

	// Track when this component mounted (resets on each new image)
	const startTimeRef = useRef<number | null>(null);

	// Calculate aspect ratio from the texture
	const aspectRatio = (texture.image as HTMLImageElement).width / (texture.image as HTMLImageElement).height;

	// Set plane size to maintain aspect ratio (height = 2, width = 2 * aspectRatio)
	const planeWidth = 2 * aspectRatio;
	const planeHeight = 2;

	// Animation: gradually DECREASE pixelSize from 0.05 (blocky) to 0.001 (sharp)
	useFrame((state) => {
		if (!shaderRef.current) return;

		// Capture start time on first frame
		if (startTimeRef.current === null) {
			startTimeRef.current = state.clock.getElapsedTime();
		}

		// Calculate elapsed time SINCE this component mounted
		const elapsed = state.clock.getElapsedTime() - startTimeRef.current;
		const progress = Math.min(elapsed / 1.5, 1.0); // 0 to 1 over 1.5 seconds

		// Optional: add easing for smoother animation
		const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
		const eased = easeOutCubic(progress);

		const pixelSize = 0.05 - (eased * 0.049); // 0.05 -> 0.001 (smaller = sharper)
		shaderRef.current.uniforms.uPixelSize.value = pixelSize;
	});

	if (!texture) return null;

	return (
		<mesh>
			{/* PlaneGeometry: adjusted to match image aspect ratio */}
			<planeGeometry args={[planeWidth, planeHeight, 1, 1]} />

			{/* TODO 2 & 3: Complete the ShaderMaterial with shaders and uniforms
          See GETTING_STARTED.md for hints and solutions */}
			<shaderMaterial
				ref={shaderRef}
				vertexShader={vertexShader}
				fragmentShader={fragmentShader}
				uniforms={{
					uTexture: { value: texture },
					uPixelSize: { value: 0.05 }, // 0.05 = ~20 blocks (nice pixelation), 0.001 = sharp
				}}
			/>
		</mesh>
	);
}

// BONUS TODO 4: Animation
// After you get basic rendering working, uncomment this useFrame hook:
//
// useFrame((state) => {
//   if (!shaderRef.current) return;
//   const elapsed = state.clock.getElapsedTime();
//   const progress = Math.min(elapsed / 3.0, 1.0); // 0 to 1 over 3 seconds
//   const pixelSize = 100 - (progress * 99); // 100 -> 1
//   shaderRef.current.uniforms.uPixelSize.value = pixelSize;
// });
//
// See GETTING_STARTED.md Phase 5 for detailed instructions
