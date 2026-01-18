'use client';

import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { PixelatedImageScene } from '@/components/pixelated-image-scene';

// Your image collection
const images = [
	{ id: 1, title: 'Boogie Nights', path: '/boogie.png' },
	{ id: 2, title: 'There Will Be Blood', path: '/blood.png' },
	{ id: 3, title: 'One Battle After Another', path: '/battle.png' },
];

export default function Page() {
	const [selectedImage, setSelectedImage] = useState<string | null>(null);

	return (
		<div className="relative w-full h-screen bg-white flex flex-col pt-2">
			{/* Canvas - top, centered */}
			<div className="flex-1 flex items-center justify-center z-0 pointer-events-none">
				<div className="w-[600px] h-[600px]">
					{selectedImage && (
						<Canvas
							camera={{
								position: [0, 0, 2],
								fov: 50,
							}}
						>
							<PixelatedImageScene key={selectedImage} imagePath={selectedImage} />
						</Canvas>
					)}
				</div>
			</div>

			{/* Titles - bottom, above canvas */}
			<div className="relative flex-1 z-10 flex flex-col pb-40 gap-0">
				{images.map((image) => (
					<div
						key={image.id}
						onMouseEnter={() => setSelectedImage(image.path)}
						onMouseLeave={() => setSelectedImage(null)}
						className="w-full border-b-2 border-black cursor-pointer transition-opacity"
					>
						<h1 className="text-5xl px-8 py-4 font-[family-name:var(--font-schnyder)] text-center">
							{image.title}
						</h1>
					</div>
				))}
			</div>
		</div>
	);
}

