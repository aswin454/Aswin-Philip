import { motion, useScroll, useTransform } from 'framer-motion'
import { Sparkles, ArrowRight } from 'lucide-react'
import { useEffect, useState, useRef } from 'react'

const Hero = () => {
    const [roleIndex, setRoleIndex] = useState(0)
    const roles = [
        'BTech CSE Student',
        'Full-Stack Developer',
        'AI Enthusiast',
    ]
    const [displayText, setDisplayText] = useState('')
    const [isDeleting, setIsDeleting] = useState(false)
    const [typingSpeed, setTypingSpeed] = useState(150)

    const containerRef = useRef(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    })
    const y1 = useTransform(scrollYProgress, [0, 1], [0, 200])
    const y2 = useTransform(scrollYProgress, [0, 1], [0, 100])
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
    const skew = useTransform(scrollYProgress, [0, 1], [0, -5])
    const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8])

    const [btnPos, setBtnPos] = useState({ x: 0, y: 0 })
    const handleMouseMove = (e) => {
        const { clientX, clientY, currentTarget } = e
        const { left, top, width, height } = currentTarget.getBoundingClientRect()
        const x = (clientX - (left + width / 2)) * 0.3
        const y = (clientY - (top + height / 2)) * 0.3
        setBtnPos({ x, y })
    }

    const resetBtnPos = () => setBtnPos({ x: 0, y: 0 })

    useEffect(() => {
        const handleType = () => {
            const currentRole = roles[roleIndex]
            const fullText = currentRole

            if (isDeleting) {
                setDisplayText((prev) => prev.substring(0, prev.length - 1))
                setTypingSpeed(50)
            } else {
                setDisplayText((prev) => fullText.substring(0, prev.length + 1))
                setTypingSpeed(150)
            }

            if (!isDeleting && displayText === fullText) {
                setTimeout(() => setIsDeleting(true), 2000)
            } else if (isDeleting && displayText === '') {
                setIsDeleting(false)
                setRoleIndex((prev) => (prev + 1) % roles.length)
            }
        }

        const timer = setTimeout(handleType, typingSpeed)
        return () => clearTimeout(timer)
    }, [displayText, isDeleting, roleIndex, typingSpeed])

    return (
        <section ref={containerRef} id="home" className="relative min-h-screen flex items-center justify-center pt-20 px-6">
            <div className="absolute top-0 left-0 w-full h-full z-[-1] overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[150px] rounded-full animate-float opacity-50" />
                <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-secondary/15 blur-[120px] rounded-full animate-float opacity-40 delay-2000" />

            </div>

            <motion.div
                style={{ skew, scale, opacity }}
                className="max-w-5xl w-full flex flex-col items-center text-center"
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, type: "spring" }}
                    className="glass border border-white/10 rounded-full px-6 py-2 flex items-center gap-2 mb-8"
                >
                    <Sparkles className="text-primary w-4 h-4 fill-primary animate-pulse" />
                    <span className="text-xs font-bold tracking-[0.3em] text-[#999] uppercase">OPEN FOR OPPORTUNITIES</span>
                </motion.div>

                <motion.h1
                    style={{ y: y1 }}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-5xl md:text-8xl font-display font-bold leading-none tracking-tighter mb-8"
                >
                    Hi, I'm <span className="neon-text">Aswin</span> Philip
                </motion.h1>

                <motion.div
                    style={{ y: y2 }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="h-12 mb-12 flex items-center justify-center"
                >
                    <p className="text-xl md:text-2xl text-white font-light tracking-wide flex overflow-hidden">
                        {displayText.split('').map((char, i) => (
                            <span
                                key={i}
                                className="inline-block animate-[reveal_0.4s_ease_both]"
                                style={{ animationDelay: `${i * 0.03}s` }}
                            >
                                {char === ' ' ? '\u00A0' : char}
                            </span>
                        ))}
                        <span className="inline-block w-[2px] h-6 bg-primary ml-1 animate-pulse" />
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col sm:flex-row gap-6 items-center"
                >
                    <motion.a
                        href="#projects"
                        animate={{ x: btnPos.x, y: btnPos.y }}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={resetBtnPos}
                        transition={{ type: "spring", stiffness: 200, damping: 20 }}
                        className="cursor-target group relative inline-flex items-center gap-3 px-10 py-5 bg-primary text-black font-bold rounded-2xl transition-all duration-500 overflow-hidden hover:pr-14 hover:shadow-[0_0_40px_rgba(0,243,255,0.4)]"
                    >
                        <span className="relative z-10">EXPLORE MY WORK</span>
                        <ArrowRight className="w-5 h-5 transition-all duration-300 transform group-hover:translate-x-2" />
                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full transition-transform duration-1000 group-hover:translate-x-full" />
                    </motion.a>

                    <motion.a
                        href="#contact"
                        animate={{ x: btnPos.x, y: btnPos.y }}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={resetBtnPos}
                        transition={{ type: "spring", stiffness: 200, damping: 20 }}
                        className="cursor-target px-10 py-5 glass border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                    >
                        SAY HELLO
                    </motion.a>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.4 }}
                    transition={{ duration: 2, delay: 1 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                >
                    <div className="w-[1px] h-20 bg-gradient-to-b from-primary to-transparent" />
                    <span className="text-[10px] tracking-[0.5em] font-light uppercase">SCROLL</span>
                </motion.div>
            </motion.div>
        </section>
    )
}

export default Hero
