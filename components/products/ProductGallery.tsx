'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function ProductGallery({
    mainImage,
    images = [],
    name
}: {
    mainImage: string;
    images?: string[];
    name: string;
}) {
    const allImages = [mainImage, ...images.filter(img => img !== mainImage)];
    const [activeImage, setActiveImage] = useState(allImages[0]);
    const [zoomPos, setZoomPos] = useState({ x: 0, y: 0, show: false });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
        const x = ((e.pageX - left - window.scrollX) / width) * 100;
        const y = ((e.pageY - top - window.scrollY) / height) * 100;
        setZoomPos({ x, y, show: true });
    };

    return (
        <div className="flex flex-col gap-4">
            {/* Main Image Stage with Zoom */}
            <div
                className="relative aspect-square w-full overflow-hidden rounded-2xl bg-base-200 border border-base-300 cursor-zoom-in group"
                onMouseMove={handleMouseMove}
                onMouseLeave={() => setZoomPos(prev => ({ ...prev, show: false }))}
            >
                <Image
                    src={activeImage}
                    alt={name}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className={`object-cover transition-opacity duration-300 ${zoomPos.show ? 'opacity-0' : 'opacity-100'}`}
                />

                {/* Zoomed Overlay */}
                {zoomPos.show && (
                    <div
                        className="absolute inset-0 pointer-events-none scale-150 transition-transform duration-75"
                        style={{
                            backgroundImage: `url(${activeImage})`,
                            backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
                            backgroundSize: '250%'
                        }}
                    />
                )}
            </div>

            {/* Thumbnails */}
            {allImages.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                    {allImages.map((img, i) => (
                        <button
                            key={i}
                            onClick={() => setActiveImage(img)}
                            className={`relative h-20 w-20 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all ${activeImage === img ? 'border-primary ring-2 ring-primary/20 scale-95' : 'border-transparent opacity-70 hover:opacity-100'
                                }`}
                        >
                            <Image src={img} alt={`${name} angle ${i}`} fill className="object-cover" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
