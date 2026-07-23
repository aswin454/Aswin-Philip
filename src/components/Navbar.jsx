import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ExternalLink, Link, Mail } from 'lucide-react'

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false)
    const [isOpen, setIsOpen] = useState(false)
    const [scrollProgress, setScrollProgress] = useState(0)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)

            // Calculate scroll progress
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight
            const scrolled = (winScroll / height) * 100
            setScrollProgress(scrolled)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Experience', href: '#experience' },
        { name: 'Contact', href: '#contact' },
    ]

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'py-4 glass' : 'py-6 bg-transparent'
                    }`}
            >
                {/* Scroll Progress Bar */}
                <div className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-primary to-secondary transition-all duration-300" style={{ width: `${scrollProgress}%` }} />

                <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
                    <motion.a 
                        href="#home" 
                        whileHover={{ skewX: -10, scale: 1.05 }}
                        className="text-2xl font-display font-bold tracking-tighter group transition-all duration-300 relative"
                    >
                        <span className="text-primary group-hover:text-white transition-colors duration-300 glitch-text" data-text="ASWIN">ASWIN</span>
                        <span className="text-white">.PHILIP</span>
                        <motion.div className="absolute -bottom-1 left-0 w-full h-[1px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
                    </motion.a>
 
                    {/* Desktop Links */}
                    <div className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <motion.a
                                key={link.name}
                                href={link.href}
                                whileHover={{ y: -2, scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                className="cursor-target text-[10px] font-bold tracking-[0.3em] text-[#999] hover:text-primary transition-all duration-500 relative group uppercase"
                            >
                                {link.name}
                                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-all duration-300" />
                            </motion.a>
                        ))}
                        <a href="#contact" className="cursor-target ml-4 px-6 py-2 glass rounded-full text-xs font-bold text-white border border-white/20 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,243,255,0.3)]">
                            REACH OUT
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="cursor-target lg:hidden w-10 h-10 flex items-center justify-center glass rounded-lg border border-white/10"
                    >
                        {isOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-0 z-40 lg:hidden glass backdrop-blur-2xl flex flex-col items-center justify-center gap-8 p-6"
                    >
                        {navLinks.map((link) => (
                            <motion.a
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="text-3xl font-display font-bold tracking-tight text-white hover:text-primary"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                {link.name}
                            </motion.a>
                        ))}

                        <div className="flex gap-6 mt-8">
                            <ExternalLink className="text-[#999] hover:text-primary cursor-pointer transition-colors" />
                            <Link className="text-[#999] hover:text-primary cursor-pointer transition-colors" />
                            <Mail className="text-[#999] hover:text-primary cursor-pointer transition-colors" />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}

export default Navbar
