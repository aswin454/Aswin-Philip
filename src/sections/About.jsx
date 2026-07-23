import { motion, useScroll, useTransform } from 'framer-motion'
import { GraduationCap, Award, Search, User, Rocket, Code2, Globe } from 'lucide-react'
import { useRef } from 'react'

const About = () => {
    const containerRef = useRef(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    })

    const xMove = useTransform(scrollYProgress, [0, 1], [-100, 100])
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

    const stats = [
        { label: 'Creativity', value: 95, color: 'from-primary to-[#00d4ff]' },
        { label: 'Presentation', value: 90, color: 'from-[#00d4ff] to-[#bd00ff]' },
        { label: 'Execution', value: 85, color: 'from-[#bd00ff] to-[#ff00ea]' },
    ]

    const highlights = [
        { icon: <Globe className="text-primary" />, title: 'TEDx Volunteer Coordinator', desc: 'Managed large scale operations and communications for elite events.' },
        { icon: <Rocket className="text-secondary" />, title: 'Core AI Outreach', desc: 'Leading cutting-edge AI discussions and project implementations within college.' },
        { icon: <Award className="text-primary" />, title: 'Tech Community Leader', desc: 'Active participant and organizer in regional tech hackathons & summits.' },
    ]

    return (
        <section ref={containerRef} id="about" className="relative py-32 px-6 overflow-hidden">
            {/* Parallax Background Text */}
            <motion.div 
                style={{ x: xMove, opacity }}
                className="absolute top-10 left-0 text-[15rem] font-bold text-white/5 whitespace-nowrap pointer-events-none select-none"
            >
                VISIONARY & CREATIVE
            </motion.div>

            {/* Floating Background Blobs */}
            <div className="absolute inset-0 z-[-1] overflow-hidden">
                <div className="absolute top-[20%] left-[-5%] w-[30%] h-[30%] bg-primary/10 blur-[100px] rounded-full animate-float opacity-30" />
                <div className="absolute bottom-[20%] right-[-5%] w-[40%] h-[40%] bg-secondary/10 blur-[120px] rounded-full animate-float opacity-30 delay-2000" />
            </div>

            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">

                {/* Profile Card Container (Glassmorphic) */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                    className="w-full lg:w-1/2 relative group"
                >
                    <div className="relative glass p-10 rounded-3xl border border-white/10 group-hover:border-primary/40 transition-colors duration-500">
                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                        <div className="mb-10 inline-flex p-4 glass rounded-2xl border border-white/5 animate-float">
                            <User size={40} className="text-primary" />
                        </div>

                        <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">
                            Passionate <span className="neon-text">BTech CSE</span> student building the future.
                        </h2>

                        <p className="text-lg text-[#ccc] font-light leading-relaxed mb-10">
                            I am Aswin Philip, a dedicated Computer Science student with a keen eye for detail and a passion for crafting immersive digital experiences.
                            My journey involves bridging the gap between innovative design and robust engineering, ensuring every project is not just a tool, but a statement.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex items-start gap-4">
                                <GraduationCap className="text-primary shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-bold">BTech CSE</h4>
                                    <p className="text-sm text-[#999]">Focused on Web Dev & AI</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Code2 className="text-secondary shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-bold">Freelance Web Dev</h4>
                                    <p className="text-sm text-[#999]">Working with diverse clients</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 blur-[100px] pointer-events-none" />
                </motion.div>

                {/* Details & Stats */}
                <div className="w-full lg:w-1/2 space-y-16">

                    {/* Highlights */}
                    <div className="grid grid-cols-1 gap-8">
                        {highlights.map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: idx * 0.15 }}
                                viewport={{ once: true }}
                                className="flex items-start gap-6 p-6 glass-card group"
                            >
                                <div className="p-4 glass rounded-xl group-hover:bg-white/10 transition-colors duration-300">
                                    {item.icon}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors duration-300">{item.title}</h3>
                                    <p className="text-[#999] text-sm leading-relaxed">{item.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Personality Stats */}
                    <div className="space-y-10">
                        <h3 className="text-2xl font-display font-medium tracking-widest text-[#999] uppercase">CORE COMPETENCIES</h3>
                        <div className="space-y-10">
                            {stats.map((stat, idx) => (
                                <div key={idx} className="group cursor-default">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-sm font-bold tracking-widest group-hover:text-primary transition-colors duration-300 uppercase">{stat.label}</span>
                                        <span className="text-xs font-mono text-primary font-bold">{stat.value}%</span>
                                    </div>
                                    <div className="h-[2px] w-full bg-white/10 relative overflow-hidden rounded-full">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${stat.value}%` }}
                                            transition={{ duration: 1.5, ease: 'easeOut', delay: 0.2 }}
                                            viewport={{ once: true }}
                                            className={`absolute top-0 left-0 h-full bg-gradient-to-r ${stat.color} shadow-[0_0_15px_rgba(189,0,255,0.4)]`}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default About
