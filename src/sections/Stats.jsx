import { useEffect, useState, useRef } from 'react'
import { motion, useInView, useSpring, useMotionValue, useScroll, useTransform } from 'framer-motion'
import { CheckCircle2, TrendingUp, Users, Target } from 'lucide-react'

const AnimatedNumber = ({ value, duration = 2000 }) => {
    const motionValue = useMotionValue(0)
    const springValue = useSpring(motionValue, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    })
    const [displayValue, setDisplayValue] = useState(0)
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true })

    useEffect(() => {
        if (isInView) {
            motionValue.set(value)
        }
    }, [isInView, value, motionValue])

    useEffect(() => {
        return springValue.on('change', (latest) => {
            setDisplayValue(Math.floor(latest))
        })
    }, [springValue])

    return <span ref={ref}>{displayValue}</span>
}

const Stats = () => {
    const containerRef = useRef(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    })

    const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [20, 0, -20])
    const opacityVal = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

    const stats = [
        { label: 'PROJECTS COMPLETED', value: 12, icon: <CheckCircle2 className="text-primary" /> },
        { label: 'CLIENTS WORKED WITH', value: 5, icon: <Users className="text-secondary" /> },
        { label: 'EVENTS PARTICIPATED', value: 8, icon: <Target className="text-primary" /> },
        { label: 'COFFEE CONSUMED', value: 450, icon: <TrendingUp className="text-secondary" /> },
    ]

    return (
        <section ref={containerRef} className="relative py-48 px-6 bg-black perspective-1000 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full z-[-1] overflow-hidden opacity-50">
                <div className="absolute left-[20%] top-[40%] w-[30%] h-[30%] bg-primary/10 blur-[120px] rounded-full animate-float" />
                <div className="absolute right-[20%] bottom-[40%] w-[30%] h-[30%] bg-secondary/10 blur-[120px] rounded-full animate-float delay-500" />
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:20px_20px]" />
            </div>

            <motion.div 
                style={{ rotateX, opacity: opacityVal }}
                className="max-w-7xl mx-auto"
            >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-20">
                    {stats.map((stat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: idx * 0.15 }}
                            viewport={{ once: true }}
                            className="flex flex-col items-center text-center group"
                        >
                            <div className="mb-10 p-5 glass rounded-2xl border border-white/5 group-hover:scale-110 group-hover:bg-white/10 transition-all duration-500">
                                {stat.icon}
                            </div>
                            <div className="text-6xl md:text-8xl font-display font-bold mb-4 tracking-tighter neon-text">
                                <AnimatedNumber value={stat.value} />
                                <span className="text-4xl text-[#333] ml-2">+</span>
                            </div>
                            <div className="text-[10px] sm:text-xs font-bold tracking-[0.4em] text-[#666] group-hover:text-primary transition-colors duration-300 uppercase">
                                {stat.label}
                            </div>

                            <div className="mt-8 w-12 h-0.5 bg-gradient-to-r from-primary to-transparent opacity-30 group-hover:w-full transition-all duration-700" />
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    )
}

export default Stats
