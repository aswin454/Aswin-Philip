import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { Briefcase, Calendar, Star, Milestone, Sparkles } from 'lucide-react'
import { useRef, useState } from 'react'

const experiences = [
    {
        role: 'TEDx Volunteer Coordinator',
        company: 'TEDxEvent',
        period: '2023 - Present',
        desc: 'Orchestrating logistical workflows and volunteer teams for regional TEDx events. Driving community impact through strategic event management.',
        icon: <Sparkles className="text-primary" />
    },
    {
        role: 'Core AI Outreach',
        company: 'Tech Society',
        period: '2024 - Present',
        desc: 'Leading a team of 15+ students in developing and understanding AI/ML projects. Organizing workshops, hackathons, and research sessions.',
        icon: <Star className="text-secondary" />
    },
    {
        role: 'Web Developer (Freelance)',
        company: 'Self-Employed',
        period: '2022 - 2024',
        desc: 'Crafting bespoke web solutions for small businesses and creative agencies. Specializing in high-performance React applications and modern UI.',
        icon: <Briefcase className="text-primary" />
    }
]

const ExperienceItem = ({ exp, index, total }) => {
    const [rotate, setRotate] = useState({ x: 0, y: 0 })
    
    const onMouseMove = (e) => {
        const { clientX, clientY, currentTarget } = e
        const { left, top, width, height } = currentTarget.getBoundingClientRect()
        const x = (clientY - (top + height / 2)) / 10
        const y = -(clientX - (left + width / 2)) / 10
        setRotate({ x, y })
    }

    const onMouseLeave = () => setRotate({ x: 0, y: 0 })

    return (
        <motion.div
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
            className={`relative flex w-full justify-between items-center mb-24 last:mb-0 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
        >
            {/* Spacer/Empty Side */}
            <div className="hidden md:block w-[45%]" />

            {/* Point/Icon on Line */}
            <motion.div 
                animate={{ 
                    boxShadow: ["0 0 10px rgba(0,243,255,0.2)", "0 0 30px rgba(0,243,255,0.6)", "0 0 10px rgba(0,243,255,0.2)"],
                    scale: [1, 1.1, 1]
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center glass rounded-full border border-white/10 z-10 bg-black/60"
            >
                {exp.icon}
            </motion.div>

            {/* Content Side */}
            <motion.div 
                onMouseMove={onMouseMove}
                onMouseLeave={onMouseLeave}
                animate={{ rotateX: rotate.x, rotateY: rotate.y }}
                transition={{ type: 'spring', stiffness: 100, damping: 30 }}
                style={{ perspective: 1000 }}
                className={`w-full md:w-[45%] ml-12 md:ml-0 glass-card group transition-all duration-500 overflow-hidden cursor-pointer`}
            >
                <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary to-secondary transition-transform scale-x-0 group-hover:scale-x-100 transform origin-left duration-700" />

                <div className="flex items-center justify-between mb-4">
                    <motion.div
                        initial={{ scale: 0.8 }}
                        whileInView={{ scale: 1 }}
                        className="flex items-center gap-2 px-3 py-1 glass rounded-lg border border-white/5"
                    >
                        <Calendar size={12} className="text-[#999]" />
                        <span className="text-[10px] font-bold tracking-widest text-[#999] uppercase">{exp.period}</span>
                    </motion.div>
                    <Milestone size={16} className="text-[#333] group-hover:text-primary transition-colors" />
                </div>

                <h3 className="text-2xl font-display font-bold group-hover:text-primary transition-colors duration-300 mb-2">{exp.role}</h3>
                <p className="text-primary/70 font-bold mb-6 text-sm tracking-widest uppercase">{exp.company}</p>
                <p className="text-[#999] text-sm leading-relaxed font-light">{exp.desc}</p>
            </motion.div>
        </motion.div>
    )
}

const Experience = () => {
    const containerRef = useRef(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start center', 'end center']
    })

    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    })

    return (
        <section id="experience" className="relative py-32 px-6">
            <div className="max-w-7xl mx-auto flex flex-col items-center">

                <div className="text-center mb-32">
                    <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">
                        Journey & <span className="neon-text">Experience</span>
                    </h2>
                    <p className="text-[#888] font-light max-w-xl mx-auto">Milestones and roles that defined my current status as a developer and leader.</p>
                </div>

                <div ref={containerRef} className="relative w-full max-w-5xl">
                    {/* Animated Timeline Line */}
                    <div className="absolute left-9 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[1px] bg-white/10 overflow-hidden">
                        <motion.div
                            style={{ scaleY }}
                            className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-primary to-secondary origin-top shadow-[0_0_15px_rgba(0,243,255,0.4)]"
                        />
                    </div>

                    <div className="space-y-4">
                        {experiences.map((exp, idx) => (
                            <ExperienceItem key={idx} exp={exp} index={idx} total={experiences.length} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Experience
