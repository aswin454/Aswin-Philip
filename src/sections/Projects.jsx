import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import { ExternalLink, Sparkles, Layers } from 'lucide-react'

const projects = [
    {
        title: 'JOB.CONNECT',
        category: 'Full-Stack Job Portal',
        desc: 'An advanced online recruitment platform specializing in part-time jobs, internships, and full-time listings for students.',
        tech: ['React', 'Node.js', 'MongoDB', 'Tailwind'],
        image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2670&auto=format&fit=crop',
        color: 'from-primary to-[#00d4ff]'
    },
    {
        title: 'AI CHAT BOT',
        category: 'Artificial Intelligence',
        desc: 'Custom trained language model interface with context-aware responses and sleek dark mode UI.',
        tech: ['Python', 'OpenAI', 'Next.js', 'Framer'],
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2664&auto=format&fit=crop',
        color: 'from-secondary to-[#ff00ea]'
    },
    {
        title: 'CRYPTO DASHBOARD',
        category: 'Web3 / Fintech',
        desc: 'Real-time cryptocurrency tracking dashboard with advanced charts and multi-wallet support.',
        tech: ['React', 'Three.js', 'Tailwind', 'Recharts'],
        image: 'https://images.unsplash.com/photo-1639762681057-408e52192e55?q=80&w=2664&auto=format&fit=crop',
        color: 'from-primary to-[#bd00ff]'
    },
    {
        title: 'ECOMMERCE HUB',
        category: 'E-commerce',
        desc: 'Premium high-end clothing store concept with interactive product views and smooth transitions.',
        tech: ['React', 'Stripe', 'Framer Motion', 'Gsap'],
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2670&auto=format&fit=crop',
        color: 'from-[#bd00ff] to-primary'
    }
]

const Projects = () => {
    const scrollRef = useRef(null)
    const containerRef = useRef(null)

    useEffect(() => {
        let ctx = gsap.context(() => {
            const horizontalSections = gsap.utils.toArray('.project-card')

            const horizontalTween = gsap.to(horizontalSections, {
                xPercent: -100 * (horizontalSections.length - 1),
                ease: 'none',
                scrollTrigger: {
                    trigger: containerRef.current,
                    pin: true,
                    scrub: 1,
                    snap: 1 / (horizontalSections.length - 1),
                    start: 'top top',
                    end: () => containerRef.current ? `+=${containerRef.current.offsetWidth * 2}` : '+=2000',
                    invalidateOnRefresh: true,
                }
            })

            // Project Image Parallax
            horizontalSections.forEach((section) => {
                const img = section.querySelector('img')
                if (!img) return;
                
                gsap.fromTo(img, 
                    { scale: 1.3, xPercent: -10 },
                    { 
                        scale: 1, 
                        xPercent: 0,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: section,
                            containerAnimation: horizontalTween,
                            start: 'left center',
                            end: 'right center',
                            scrub: true,
                        }
                    }
                )
            })
        })

        return () => ctx.revert()
    }, [])

    return (
        <section ref={containerRef} id="projects" className="relative h-screen overflow-hidden bg-[#050505]">

            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[50%] bg-primary/10 blur-[150px] opacity-30 pointer-events-none" />

            <div className="absolute top-10 left-0 w-full px-12 lg:px-24 flex items-center justify-between z-10">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    className="flex items-center gap-4"
                >
                    <Layers className="text-primary" />
                    <span className="text-sm font-bold tracking-[0.4em] text-primary uppercase">SELECTED PROJECTS</span>
                </motion.div>
                <div className="w-1/2 h-[1px] bg-gradient-to-r from-primary to-transparent opacity-20 hidden md:block" />
                <span className="text-xs font-mono text-[#666]">SCROLL TO EXPLORE →</span>
            </div>

            <div ref={scrollRef} className="flex h-full py-32 px-12 lg:px-24">
                {projects.map((project, idx) => (
                    <div
                        key={idx}
                        className="project-card flex-shrink-0 w-screen h-full flex items-center justify-center pr-12 lg:pr-24"
                    >
                        <div className="relative w-full max-w-6xl h-[70vh] flex flex-col md:flex-row items-center glass rounded-[3rem] overflow-hidden border border-white/5 hover:border-primary/30 transition-all duration-700 group shadow-2xl">

                            {/* Image Side */}
                            <div className="w-full md:w-3/5 h-1/2 md:h-full relative overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transform scale-110 group-hover:scale-100 transition-transform duration-1000"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />

                                <div className="absolute top-8 left-8">
                                    <motion.span
                                        className={`inline-flex px-4 py-1.5 rounded-full glass border border-white/10 text-[10px] font-bold tracking-widest uppercase bg-gradient-to-r ${project.color} text-white`}
                                    >
                                        {project.category}
                                    </motion.span>
                                </div>
                            </div>

                            {/* Info Side */}
                            <div className="w-full md:w-2/5 p-10 md:p-16 flex flex-col justify-center bg-black/40 backdrop-blur-3xl">
                                <h3 className="text-4xl md:text-6xl font-display font-bold mb-6 tracking-tight group-hover:text-primary transition-colors duration-300">
                                    {project.title}
                                </h3>

                                <p className="text-lg text-[#aaa] font-light leading-relaxed mb-10">
                                    {project.desc}
                                </p>

                                <div className="flex flex-wrap gap-3 mb-10">
                                    {project.tech.map((t, tidx) => (
                                        <span key={tidx} className="text-[10px] font-mono border border-white/10 px-3 py-1 rounded-lg text-[#888]">
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center gap-6 mt-auto">
                                    <a href="#" className="flex items-center gap-2 text-sm font-bold tracking-widest text-[#999] hover:text-white transition-colors duration-300 group/btn">
                                        VIEW PROJECT <ExternalLink size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                                    </a>
                                    <a href="#" className="w-10 h-10 flex items-center justify-center glass rounded-full border border-white/10 hover:border-primary/50 text-[#999] hover:text-primary transition-all duration-300">
                                        <ExternalLink size={18} />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Projects
