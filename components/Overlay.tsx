"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

interface OverlayProps {
    scrollYProgress: MotionValue<number>;
}

export default function Overlay({ scrollYProgress }: OverlayProps) {
    // Section 1: Intro
    const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.2], [0, 1, 0]);
    const y1 = useTransform(scrollYProgress, [0, 0.2], [50, -50]);

    // Section 2: "I build digital experiences" (Left)
    const opacity2 = useTransform(scrollYProgress, [0.25, 0.35, 0.45], [0, 1, 0]);
    const y2 = useTransform(scrollYProgress, [0.25, 0.45], [50, -50]);
    const x2 = useTransform(scrollYProgress, [0.25, 0.35], [-50, 0]);

    // Section 3: "Bridging design and engineering" (Right)
    const opacity3 = useTransform(scrollYProgress, [0.55, 0.65, 0.75], [0, 1, 0]);
    const y3 = useTransform(scrollYProgress, [0.55, 0.75], [50, -50]);
    const x3 = useTransform(scrollYProgress, [0.55, 0.65], [50, 0]);

    return (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none text-white mix-blend-difference">
            {/* Section 1 */}
            <motion.div
                style={{ opacity: opacity1, y: y1 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center"
            >
                <h1 className="text-6xl md:text-8xl font-bold tracking-tighter">
                    SARAVANAN
                </h1>
                <p className="mt-4 text-xl md:text-2xl font-light text-gray-300">
                    Creative Developer.
                </p>
            </motion.div>

            {/* Section 2 */}
            <motion.div
                style={{ opacity: opacity2, y: y2, x: x2 }}
                className="absolute top-1/2 left-10 md:left-32 -translate-y-1/2 w-[300px] md:w-[500px]"
            >
                <h2 className="text-4xl md:text-6xl font-semibold leading-tight">
                    I build digital experiences.
                </h2>
            </motion.div>

            {/* Section 3 */}
            <motion.div
                style={{ opacity: opacity3, y: y3, x: x3 }}
                className="absolute top-1/2 right-10 md:right-32 -translate-y-1/2 w-[300px] md:w-[500px] text-right"
            >
                <h2 className="text-4xl md:text-6xl font-semibold leading-tight">
                    Bridging design and engineering.
                </h2>
            </motion.div>
        </div >
    );
}
