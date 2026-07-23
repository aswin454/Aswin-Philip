import { motion, useScroll, useTransform } from 'framer-motion'
import { Brain, Code2, Laptop, Layers, Layout, Monitor, Terminal, Database, Cpu, Globe } from 'lucide-react'
import { useRef } from 'react'

const skillCategories = [
    {
        title: 'Frontend Development',
        icon: <Layout className="text-primary" />,
        skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Next.js', 'Tailwind CSS']
    },
    {
        title: 'Tools & Workflow',
        icon: <Terminal className="text-secondary" />,
        skills: ['Git', 'GitHub', 'VS Code', 'NPM', 'Vite', 'Postman']
    },
    {
        title: 'UI/UX Design',
        icon: <Monitor className="text-primary" />,
        skills: ['Figma', 'Responsive Design', 'Glassmorphism', 'Framer Motion', 'Gsap']
    },
    {
        title: 'Concepts',
        icon: <Brain className="text-secondary" />,
        skills: ['Data Structures', 'AI Fundamentals', 'Algorithms', 'API Integration']
    }
]

const Skills = () => {
    const containerRef = useRef(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    })

    const xMove = useTransform(scrollYProgress, [0, 1], [100, -100])
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

    return (
        <section ref={containerRef} id="skills" className="relative py-32 px-6 overflow-hidden">
            {/* Parallax Background Text */}
            <motion.div 
                style={{ x: xMove, opacity }}
                className="absolute top-1/2 left-0 -translate-y-1/2 text-[15rem] font-bold text-white/5 whitespace-nowrap pointer-events-none select-none"
            >
                MY TECHNICAL EXPERTISE
            </motion.div>

            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-24"
                >
                    <h2 className="text-5xl md:text-7xl font-display font-bold mb-6">
                        Technical <span className="neon-text">Arsenal</span>
                    </h2>
                    <p className="text-lg text-[#999] max-w-2xl mx-auto font-light leading-relaxed">
                        Continuously expanding my toolkit to craft modern, robust, and accessible digital products.
                        Blending creativity with technical precision.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {skillCategories.map((category, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -10 }}
                            className="glass p-8 rounded-3xl border border-white/10 hover:border-primary/40 hover:bg-white/10 group transition-all duration-500 flex flex-col items-center text-center"
                        >
                            <div className="p-5 glass rounded-2xl border border-white/5 mb-8 group-hover:scale-110 group-hover:bg-primary/10 transition-all duration-500">
                                {category.icon}
                            </div>
                            <h3 className="text-2xl font-display font-bold mb-8 group-hover:text-primary transition-colors duration-300">
                                {category.title}
                            </h3>

                            <div className="flex flex-wrap justify-center gap-3 mt-auto">
                                {category.skills.map((skill, sIdx) => (
                                    <motion.span
                                        key={sIdx}
                                        whileHover={{ scale: 1.1, backgroundColor: 'rgba(0, 243, 255, 0.2)', borderColor: 'rgba(0, 243, 255, 0.4)' }}
                                        className="px-4 py-1.5 glass text-[10px] sm:text-xs font-bold tracking-[0.1em] rounded-full border border-white/5 transition-all duration-300 uppercase select-none"
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Skills
