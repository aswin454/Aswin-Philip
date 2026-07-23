import { useEffect, useState } from 'react'
import { motion, useSpring, useMotionValue } from 'framer-motion'

const CustomCursor = () => {
    const [isPointer, setIsPointer] = useState(false)
    const [isClicked, setIsClicked] = useState(false)
    const [isHidden, setIsHidden] = useState(false)

    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)

    // Smooth movement configs
    const springConfig = { damping: 25, stiffness: 450, mass: 0.5 }
    const springConfigSlow = { damping: 30, stiffness: 60, mass: 1 }

    const smoothX = useSpring(mouseX, springConfig)
    const smoothY = useSpring(mouseY, springConfig)

    const trailX = useSpring(mouseX, springConfigSlow)
    const trailY = useSpring(mouseY, springConfigSlow)

    useEffect(() => {
        const handleMouseMove = (e) => {
            mouseX.set(e.clientX)
            mouseY.set(e.clientY)

            const target = e.target
            const isSelectable =
                target.closest('button') ||
                target.closest('a') ||
                target.closest('input') ||
                target.closest('textarea') ||
                window.getComputedStyle(target).cursor === 'pointer'

            setIsPointer(!!isSelectable)
        }

        const handleMouseDown = () => setIsClicked(true)
        const handleMouseUp = () => setIsClicked(false)
        const handleMouseLeave = () => setIsHidden(true)
        const handleMouseEnter = () => setIsHidden(false)

        window.addEventListener('mousemove', handleMouseMove)
        window.addEventListener('mousedown', handleMouseDown)
        window.addEventListener('mouseup', handleMouseUp)
        window.addEventListener('scroll', handleMouseMove)
        document.body.addEventListener('mouseleave', handleMouseLeave)
        document.body.addEventListener('mouseenter', handleMouseEnter)

        return () => {
            window.removeEventListener('mousemove', handleMouseMove)
            window.removeEventListener('mousedown', handleMouseDown)
            window.removeEventListener('mouseup', handleMouseUp)
            window.removeEventListener('scroll', handleMouseMove)
            document.body.removeEventListener('mouseleave', handleMouseLeave)
            document.body.removeEventListener('mouseenter', handleMouseEnter)
        }
    }, [mouseX, mouseY])

    if (isHidden) return null

    return (
        <div className="fixed top-0 left-0 pointer-events-none z-[9999]">
            {/* Outer Glow Aura */}
            <motion.div
                className="absolute top-0 left-0 w-32 h-32 bg-[#00f3ff]/10 rounded-full blur-3xl"
                style={{
                    x: smoothX,
                    y: smoothY,
                    translateX: '-50%',
                    translateY: '-50%',
                    scale: isPointer ? 1.5 : 1,
                }}
            />

            {/* Trailing Ring */}
            <motion.div
                className="w-10 h-10 border-2 border-[#bd00ff] rounded-full"
                style={{
                    x: trailX,
                    y: trailY,
                    translateX: '-50%',
                    translateY: '-50%',
                    scale: isClicked ? 0.8 : isPointer ? 1.6 : 1,
                }}
                animate={{
                    borderColor: isPointer ? '#bd00ff' : '#00f3ff',
                    opacity: isPointer ? 1 : 0.4,
                }}
            />

            {/* Main Glowing Dot */}
            <motion.div
                className="absolute top-0 left-0 w-4 h-4 bg-[#00f3ff] rounded-full shadow-[0_0_20px_#00f3ff,0_0_40px_#bd00ff]"
                style={{
                    x: smoothX,
                    y: smoothY,
                    translateX: '-50%',
                    translateY: '-50%',
                    scale: isClicked ? 1.5 : isPointer ? 0.5 : 1,
                }}
            />

            {/* Click Ripple Flash */}
            {isClicked && (
                <motion.div
                    initial={{ scale: 0.5, opacity: 0.8 }}
                    animate={{ scale: 4, opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute top-0 left-0 w-10 h-10 rounded-full bg-white/30 blur-sm"
                    style={{
                        x: mouseX,
                        y: mouseY,
                        translateX: '-50%',
                        translateY: '-50%',
                    }}
                />
            )}

            {/* Pointer Text Indicator */}
            {isPointer && (
                <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 25 }}
                    className="absolute top-0 left-0 text-[10px] uppercase tracking-widest font-bold text-[#00f3ff] whitespace-nowrap"
                    style={{
                        x: smoothX,
                        y: smoothY,
                        translateX: '-50%',
                    }}
                >
                    View
                </motion.span>
            )}

            {/* Trail Dots for Fluid Effect */}
            <TrailDot x={mouseX} y={mouseY} delay={50} />
            <TrailDot x={mouseX} y={mouseY} delay={100} />
        </div>
    )
}

const TrailDot = ({ x, y, delay }) => {
    const tx = useSpring(x, { damping: 45, stiffness: 200 - delay, mass: 1 })
    const ty = useSpring(y, { damping: 45, stiffness: 200 - delay, mass: 1 })

    return (
        <motion.div
            className="absolute top-0 left-0 w-1.5 h-1.5 bg-[#bd00ff] rounded-full opacity-40 shadow-[0_0_10px_#bd00ff]"
            style={{
                x: tx,
                y: ty,
                translateX: '-50%',
                translateY: '-50%',
            }}
        />
    )
}

export default CustomCursor
