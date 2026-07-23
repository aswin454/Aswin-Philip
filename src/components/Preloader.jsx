import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Preloader = () => {
    const [loading, setLoading] = useState(true)
    const [counter, setCounter] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setCounter((prev) => {
                if (prev >= 100) {
                    clearInterval(interval)
                    setLoading(false)
                    return 100
                }
                return prev + 1
            })
        }, 30)

        return () => clearInterval(interval)
    }, [])

    return (
        <AnimatePresence>
            {loading && (
                <motion.div
                    key="preloader"
                    className="fixed inset-0 z-[10000] flex items-center justify-center bg-black"
                    initial={{ opacity: 1 }}
                    exit={{
                        y: '-100%',
                        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
                    }}
                >
                    <div className="relative flex flex-col items-center">
                        {/* Consolidated Circle Container */}
                        <motion.div
                            className="w-32 h-32 relative flex items-center justify-center mb-8"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.5 }}
                        >
                            <span className="relative z-10 text-4xl font-display font-bold text-primary">
                                {counter}%
                            </span>

                            <svg className="absolute inset-0 w-full h-full rotate-[-90deg]">
                                {/* Background Circle (Path) */}
                                <circle
                                    cx="64"
                                    cy="64"
                                    r="60"
                                    fill="transparent"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                    className="text-primary/10"
                                />
                                {/* Progress Circle (Loading) */}
                                <motion.circle
                                    cx="64"
                                    cy="64"
                                    r="60"
                                    fill="transparent"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                    strokeLinecap="round"
                                    className="text-primary"
                                    initial={{ strokeDashoffset: 377 }}
                                    animate={{ 
                                        strokeDashoffset: 377 - (377 * counter) / 100 
                                    }}
                                    transition={{ duration: 0.1, ease: "linear" }} // Snappy sync with counter
                                    style={{
                                        strokeDasharray: 377,
                                    }}
                                />
                            </svg>
                        </motion.div>

                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="flex flex-col items-center gap-2"
                        >
                            <h2 className="text-xl font-display tracking-[0.2em] font-light">ASWIN PHILIP</h2>
                            <div className="flex gap-2">
                                {[0, 1, 2].map((i) => (
                                    <motion.div
                                        key={i}
                                        className="w-1.5 h-1.5 rounded-full bg-primary"
                                        animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                                        transition={{
                                            repeat: Infinity,
                                            duration: 1,
                                            delay: i * 0.2
                                        }}
                                    />
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

export default Preloader
