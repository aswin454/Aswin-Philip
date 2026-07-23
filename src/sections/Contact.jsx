import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Mail, Send, Link, ExternalLink, Coffee, MessageSquare, ArrowUpRight } from 'lucide-react'
import emailjs from '@emailjs/browser'
import confetti from 'canvas-confetti'

const Contact = () => {
    const formRef = useRef()
    const [form, setForm] = useState({ name: '', email: '', message: '' })
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm({ ...form, [name]: value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setLoading(true)

        // Replace with actual EmailJS service/template/public key if available 
        // This is the structure for the user to fill in their credentials
        emailjs
            .send(
                'YOUR_SERVICE_ID',
                'YOUR_TEMPLATE_ID',
                {
                    from_name: form.name,
                    to_name: 'Aswin Philip',
                    from_email: form.email,
                    to_email: 'aswinphilip@example.com',
                    message: form.message,
                },
                'YOUR_PUBLIC_KEY'
            )
            .then(
                () => {
                    setLoading(false)
                    confetti({
                        particleCount: 150,
                        spread: 70,
                        origin: { y: 0.6 },
                        colors: ['#00f3ff', '#bd00ff', '#ffffff']
                    })
                    alert('Thank you! I will get back to you as soon as possible.')
                    setForm({ name: '', email: '', message: '' })
                },
                (error) => {
                    setLoading(false)
                    console.error(error)
                    alert('Something went wrong. Please try again.')
                }
            )
    }

    const socialLinks = [
        { name: 'LinkedIn', icon: <Link size={20} />, href: '#', color: 'hover:text-[#0077b5]' },
        { name: 'GitHub', icon: <ExternalLink size={20} />, href: '#', color: 'hover:text-[#fff]' },
        { name: 'Buy Me Coffee', icon: <Coffee size={20} />, href: '#', color: 'hover:text-[#ffdd00]' },
    ]

    return (
        <section id="contact" className="relative py-32 px-6">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-stretch gap-20">

                {/* Left Side: Contact Info */}
                <div className="w-full lg:w-1/2 flex flex-col justify-between py-10">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-5xl md:text-7xl font-display font-bold mb-8">
                            Let's craft <span className="neon-text">something</span> great together.
                        </h2>
                        <p className="text-xl text-[#999] font-light leading-relaxed mb-16 max-w-lg">
                            Have a dedicated project in mind, or just want to say hi? My inbox is always open.
                        </p>

                        <div className="space-y-10 mb-20">
                            <a href="mailto:aswinphilip@example.com" className="group flex items-center gap-6 glass p-6 rounded-2xl border border-white/5 hover:border-primary/40 transition-all duration-300">
                                <div className="p-4 glass rounded-xl border border-white/5 bg-primary/5 group-hover:scale-110 transition-transform">
                                    <Mail className="text-primary" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold tracking-widest text-[#666] uppercase mb-1">EMAIL ME AT</h4>
                                    <p className="text-lg font-bold group-hover:text-primary transition-colors">aswinphilip@example.com</p>
                                </div>
                                <ArrowUpRight className="ml-auto text-[#333] group-hover:text-primary transition-colors" />
                            </a>

                            <div className="group flex items-center gap-6 glass p-6 rounded-2xl border border-white/5">
                                <div className="p-4 glass rounded-xl border border-white/5 bg-secondary/5 group-hover:scale-110 transition-transform">
                                    <MessageSquare className="text-secondary" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold tracking-widest text-[#666] uppercase mb-1">SOCIAL NETWORKS</h4>
                                    <div className="flex gap-6 mt-2">
                                        {socialLinks.map((link, idx) => (
                                            <a key={idx} href={link.href} className={`text-[#999] transition-all duration-300 ${link.color} hover:scale-125`}>
                                                {link.icon}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <footer className="mt-auto">
                        <p className="text-xs font-mono text-[#333] tracking-[0.5em] uppercase">© 2026 ASWIN PHILIP PORTFOLIO</p>
                    </footer>
                </div>

                {/* Right Side: Contact Form */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, type: 'spring' }}
                    viewport={{ once: true }}
                    className="w-full lg:w-1/2 glass p-10 md:p-16 rounded-[4rem] border border-white/10 hover:border-primary/20 transition-all duration-700 relative"
                >
                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-secondary/10 blur-[80px] rounded-full" />

                    <form ref={formRef} onSubmit={handleSubmit} className="space-y-8 flex flex-col h-full">
                        <div className="space-y-2">
                            <label className="text-sm font-bold tracking-[0.3em] text-[#666] uppercase ml-2">YOUR NAME</label>
                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="What's your name?"
                                className="w-full bg-white/5 border border-white/10 p-6 rounded-2xl text-white outline-hidden hover:border-white/20 focus:border-primary/60 transition-all duration-300 placeholder:text-[#333]"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold tracking-[0.3em] text-[#666] uppercase ml-2">EMAIL ADDRESS</label>
                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="What's your email?"
                                className="w-full bg-white/5 border border-white/10 p-6 rounded-2xl text-white outline-hidden hover:border-white/20 focus:border-primary/60 transition-all duration-300 placeholder:text-[#333]"
                                required
                            />
                        </div>
                        <div className="space-y-2 grow flex flex-col">
                            <label className="text-sm font-bold tracking-[0.3em] text-[#666] uppercase ml-2">YOUR MESSAGE</label>
                            <textarea
                                rows="6"
                                name="message"
                                value={form.message}
                                onChange={handleChange}
                                placeholder="What do you want to say?"
                                className="w-full grow bg-white/5 border border-white/10 p-6 rounded-2xl text-white outline-hidden hover:border-white/20 focus:border-primary/60 transition-all duration-300 placeholder:text-[#333] resize-none"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="group w-full relative py-6 bg-primary text-black font-bold rounded-2xl transition-all duration-500 overflow-hidden hover:pr-8 hover:shadow-[0_0_40px_rgba(0,243,255,0.3)] active:scale-95 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <span className="relative z-10 text-lg">{loading ? 'SENDING...' : 'SEND MESSAGE'}</span>
                            {!loading && <Send size={20} className="relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full transition-transform duration-1000 group-hover:translate-x-full" />
                        </button>
                    </form>
                </motion.div>
            </div>
        </section>
    )
}

export default Contact
