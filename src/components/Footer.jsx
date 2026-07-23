import { Heart, ExternalLink, Link, Mail, Globe, Coffee } from 'lucide-react'
import { motion } from 'framer-motion'

const Footer = () => {
    const currentYear = new Date().getFullYear()

    const socialLinks = [
        { icon: <ExternalLink size={18} />, href: '#', label: 'GitHub' },
        { icon: <Link size={18} />, href: '#', label: 'LinkedIn' },
        { icon: <Globe size={18} />, href: '#', label: 'Twitter' },
        { icon: <Mail size={18} />, href: '#', label: 'Email' },
    ]

    return (
        <footer className="relative py-20 px-6 border-t border-white/5 bg-[#050505] overflow-hidden">
            {/* Background Subtle Gradient */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-32 bg-primary/5 blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto flex flex-col items-center">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center text-center gap-10"
                >
                    <a href="#home" className="text-3xl font-display font-bold tracking-tighter group">
                        <span className="text-primary group-hover:text-white transition-colors duration-300">ASWIN</span>
                        <span className="text-white">.PHILIP</span>
                    </a>

                    <div className="flex gap-8">
                        {socialLinks.map((link, idx) => (
                            <a
                                key={idx}
                                href={link.href}
                                aria-label={link.label}
                                className="p-4 glass rounded-xl border border-white/5 text-[#666] hover:text-primary hover:border-primary/20 hover:scale-110 transition-all duration-300"
                            >
                                {link.icon}
                            </a>
                        ))}
                    </div>

                    <div className="space-y-4">
                        <p className="text-sm text-[#444] font-light tracking-[0.2em] flex items-center gap-2 justify-center">
                            BUILT WITH <Heart size={14} className="text-secondary fill-secondary animate-pulse" /> USING REACT & GSAP
                        </p>
                        <p className="text-[10px] text-[#333] tracking-[0.5em] font-mono uppercase">
                            © {currentYear} ASWIN PHILIP • ALL RIGHTS RESERVED
                        </p>
                    </div>

                    <motion.button
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="group flex flex-col items-center gap-4 mt-10"
                    >
                        <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent opacity-30" />
                        <span className="text-[10px] font-bold tracking-[0.6em] text-[#666] uppercase group-hover:text-primary transition-colors">BACK TO TOP</span>
                    </motion.button>
                </motion.div>

            </div>
        </footer>
    )
}

export default Footer
