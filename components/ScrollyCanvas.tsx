"use client";

import { useTransform, motion, useMotionValueEvent, MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const frameCount = 77; // Reduced to exclude frames 77-119

export default function ScrollyCanvas({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loaded, setLoaded] = useState(false);

    // Preload images
    useEffect(() => {
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = new Array(frameCount);
            
            // 1. Load the first frame immediately so the screen isn't blank
            const firstImg = new Image();
            firstImg.src = `/sequence/frame_000.png`;
            await new Promise((resolve) => {
                firstImg.onload = resolve;
                firstImg.onerror = resolve;
            });
            loadedImages[0] = firstImg;
            setImages([...loadedImages]);
            setLoaded(true);

            // 2. Load the remaining frames in parallel
            const promises = [];
            for (let i = 1; i < frameCount; i++) {
                const img = new Image();
                img.src = `/sequence/frame_${i.toString().padStart(3, "0")}.png`;
                promises.push(new Promise((resolve) => {
                    img.onload = () => {
                        loadedImages[i] = img;
                        resolve(null);
                    };
                    img.onerror = resolve;
                }));
            }
            await Promise.all(promises);
            setImages([...loadedImages]);
        };
        loadImages();
    }, []);

    const currentIndex = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);

    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !images[index]) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Handle high DPI displays
        const dpr = window.devicePixelRatio || 1;
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        ctx.scale(dpr, dpr);

        // Draw image covering the canvas (object-fit: cover)
        const img = images[index];
        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (canvasRatio > imgRatio) {
            drawWidth = canvas.width / dpr; // Logical width
            drawHeight = drawWidth / imgRatio;
            offsetX = 0;
            offsetY = (canvas.height / dpr - drawHeight) / 2;
        } else {
            drawHeight = canvas.height / dpr; // Logical height
            drawWidth = drawHeight * imgRatio;
            offsetY = 0;
            offsetX = (canvas.width / dpr - drawWidth) / 2;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height); // Use actual pixel dims for clear
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    useMotionValueEvent(currentIndex, "change", (latest) => {
        if (!loaded) return;
        const frameIndex = Math.round(latest);
        requestAnimationFrame(() => renderFrame(frameIndex));
    });

    // Initial render when loaded
    useEffect(() => {
        if (loaded) renderFrame(0);
    }, [loaded]);

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            if (loaded && images.length > 0) {
                const current = currentIndex.get();
                renderFrame(Math.round(current));
            }
        }
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [loaded, images]);

    return (
        <div className="fixed inset-0 w-full overflow-hidden">
            {!loaded && (
                <div className="absolute inset-0 bg-[#140518] z-50" />
            )}
            <canvas
                ref={canvasRef}
                className="w-full h-full object-cover"
            />
        </div>
    );
}
