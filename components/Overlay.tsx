"use client";

import { useTransform, motion, MotionValue } from "framer-motion";

export default function Overlay({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    // Section 1: Name (Center)
    // Visible at start (0-0.35) AND end (0.85-1) - Finale fade-in starts earlier
    const opacity1 = useTransform(scrollYProgress, [0, 0.15, 0.35, 0.85, 1], [1, 1, 0, 0, 1]);
    const y1 = useTransform(scrollYProgress, [0, 0.15, 0.35, 0.85, 1], [0, 0, -50, -50, 0]); // Centered at end

    // Section 2: Building intelligent systems (Left)
    // Visible middle (0.35-0.6) AND end (0.85-1)
    const opacity2 = useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.85, 1], [0, 1, 0, 0, 1]);
    const y2 = useTransform(scrollYProgress, [0.3, 0.6, 0.85, 1], [50, -50, -50, 0]); // Centered at end

    // Section 3: Bridging Data... (Right)
    // Visible later (0.65-0.85) AND end (0.85-1)
    const opacity3 = useTransform(scrollYProgress, [0.65, 0.75, 0.85, 0.85, 1], [0, 1, 0, 0, 1]); // Note: 0.85 overlap
    const y3 = useTransform(scrollYProgress, [0.65, 0.85, 0.85, 1], [50, -50, -50, 0]); // Centered at end

    const name = "Avinash Jha";

    const letterVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3,
            },
        },
    };

    return (
        <div className="fixed inset-0 w-full pointer-events-none z-10 flex flex-col items-center justify-center">
            {/* Section 1: Name */}
            <motion.div
                style={{ opacity: opacity1, y: y1 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center width-full"
            >
                <motion.h1
                    className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-6 drop-shadow-2xl flex justify-center"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {name.split("").map((char, index) => (
                        <motion.span key={index} variants={letterVariants}>
                            {char === " " ? "\u00A0" : char}
                        </motion.span>
                    ))}
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="text-xl md:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-purple-600 font-medium drop-shadow-xl"
                >
                    AI & ML Enthusiast.
                </motion.p>
            </motion.div>

            {/* Section 2: Left Quote */}
            <motion.div
                style={{ opacity: opacity2, y: y2 }}
                className="absolute top-1/2 left-10 md:left-24 w-full md:w-auto max-w-xl"
            >
                <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight drop-shadow-2xl">
                    Building intelligent <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 drop-shadow-none">
                        systems.
                    </span>
                </h2>
            </motion.div>

            {/* Section 3: Right Quote */}
            <motion.div
                style={{ opacity: opacity3, y: y3 }}
                className="absolute top-1/2 right-10 md:right-24 text-right w-full md:w-auto max-w-xl"
            >
                <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight drop-shadow-2xl">
                    Bridging Data <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-indigo-500 drop-shadow-none">
                        & Reality.
                    </span>
                </h2>
            </motion.div>
        </div>
    );
}
