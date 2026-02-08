"use client";

import { motion, useScroll, useMotionValueEvent, MotionValue } from "framer-motion";
import { useEffect, useRef, useState, useCallback } from "react";

const FRAME_COUNT = 96;

interface ScrollyCanvasProps {
    children?: React.ReactNode | ((props: { scrollYProgress: MotionValue<number> }) => React.ReactNode);
}

export default function ScrollyCanvas({ children }: ScrollyCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Preload images
    useEffect(() => {
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];
            const promises: Promise<void>[] = [];

            for (let i = 0; i < FRAME_COUNT; i++) {
                const promise = new Promise<void>((resolve) => {
                    const img = new Image();
                    img.src = `/sequence/${i.toString().padStart(4, "0")}.png`;
                    img.onload = () => {
                        loadedImages[i] = img;
                        resolve();
                    };
                    img.onerror = (e) => {
                        console.error("Failed to load image", i, e);
                        resolve();
                    };
                });
                promises.push(promise);
            }

            await Promise.all(promises);
            setImages(loadedImages);
            setIsLoaded(true);
        };

        loadImages();
    }, []);

    // Render logic
    const render = useCallback((index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !images[index]) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = images[index];
        const cw = canvas.width;
        const ch = canvas.height;
        const iw = img.width;
        const ih = img.height;

        const targetRatio = cw / ch;
        const imgRatio = iw / ih;

        let renderW, renderH, offsetX, offsetY;

        if (targetRatio > imgRatio) {
            renderW = cw;
            renderH = cw / imgRatio;
            offsetX = 0;
            offsetY = (ch - renderH) / 2;
        } else {
            renderH = ch;
            renderW = ch * imgRatio;
            offsetY = 0;
            offsetX = (cw - renderW) / 2;
        }

        ctx.clearRect(0, 0, cw, ch);
        ctx.drawImage(img, offsetX, offsetY, renderW, renderH);
    }, [images]);

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (!isLoaded || images.length === 0) return;
        const frameIndex = Math.min(
            FRAME_COUNT - 1,
            Math.floor(latest * FRAME_COUNT)
        );
        requestAnimationFrame(() => render(frameIndex));
    });

    // Initial render when loaded
    useEffect(() => {
        if (isLoaded) render(0);
    }, [isLoaded, render]);

    // Handle Resize
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const handleResize = () => {
            const parent = canvas.parentElement;
            if (parent) {
                canvas.width = parent.clientWidth * (window.devicePixelRatio || 1);
                canvas.height = parent.clientHeight * (window.devicePixelRatio || 1);
                const latest = scrollYProgress.get();
                const frameIndex = Math.min(FRAME_COUNT - 1, Math.floor(latest * FRAME_COUNT));
                if (isLoaded) render(frameIndex);
            }
        };

        window.addEventListener("resize", handleResize);
        handleResize(); // call once

        return () => window.removeEventListener("resize", handleResize);
    }, [isLoaded, scrollYProgress, render]);

    return (
        <div ref={containerRef} className="h-[500vh] relative">
            <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#121212]">
                <canvas
                    ref={canvasRef}
                    className="w-full h-full object-cover"
                />
                {typeof children === 'function'
                    ? children({ scrollYProgress })
                    : children
                }
                {!isLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center text-white/50">
                        Loading Sequence...
                    </div>
                )}
            </div>
        </div>
    );
}
