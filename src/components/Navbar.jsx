import { useState, useEffect } from 'react'

const NAV_LINKS = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
]

function AnimatedLogo() {
    const letters = 'Vignesh'.split('')
    const [revealed, setRevealed] = useState(false)

    useEffect(() => {
        const timer = setTimeout(() => setRevealed(true), 100)
        return () => clearTimeout(timer)
    }, [])

    return (
        <span className="inline-flex items-baseline overflow-hidden">
            {letters.map((letter, i) => (
                <span
                    key={i}
                    className="inline-block transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                        transform: revealed ? 'translateY(0)' : 'translateY(110%)',
                        opacity: revealed ? 1 : 0,
                        transitionDelay: `${150 + i * 60}ms`,
                    }}
                >
                    {letter}
                </span>
            ))}
            <span
                className="inline-block text-accent transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                    transform: revealed ? 'scale(1)' : 'scale(0)',
                    opacity: revealed ? 1 : 0,
                    transitionDelay: `${150 + letters.length * 60 + 80}ms`,
                }}
            >
                .
            </span>
        </span>
    )
}

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [activeSection, setActiveSection] = useState('')
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 24)

            const sections = NAV_LINKS.map((link) => ({
                id: link.id,
                el: document.getElementById(link.id),
            }))

            const current = sections.find((section) => {
                if (!section.el) return false
                const rect = section.el.getBoundingClientRect()
                return rect.top <= 120 && rect.bottom > 120
            })

            if (current) setActiveSection(current.id)
        }

        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const handleNavClick = (id) => {
        setIsOpen(false)
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                ? 'bg-surface/95 backdrop-blur-md shadow-[0_1px_0_var(--color-border-light)]'
                : 'bg-transparent'
                }`}
        >
            <div className="max-w-6xl mx-auto px-5 sm:px-8">
                <div className="flex items-center justify-between h-16 md:h-[4.5rem]">
                    {/* Animated Logo */}
                    <a
                        href="#"
                        onClick={(e) => {
                            e.preventDefault()
                            window.scrollTo({ top: 0, behavior: 'smooth' })
                        }}
                        className="font-display text-xl md:text-2xl text-ink tracking-tight hover:text-accent transition-colors"
                        id="nav-logo"
                    >
                        <AnimatedLogo />
                    </a>

                    {/* Desktop nav */}
                    <div className="hidden md:flex items-center gap-1">
                        {NAV_LINKS.map((link) => (
                            <button
                                key={link.id}
                                onClick={() => handleNavClick(link.id)}
                                id={`nav-${link.id}`}
                                className={`relative px-3.5 py-2 text-[0.8125rem] font-medium tracking-wide uppercase transition-colors cursor-pointer ${activeSection === link.id
                                    ? 'text-accent'
                                    : 'text-ink-muted hover:text-ink'
                                    }`}
                            >
                                {link.label}
                                {activeSection === link.id && (
                                    <span className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-accent rounded-full animate-reveal-line origin-left" />
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Mobile hamburger */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden relative w-10 h-10 flex items-center justify-center cursor-pointer"
                        aria-label="Toggle menu"
                        id="nav-hamburger"
                    >
                        <div className="relative w-5 h-3.5">
                            <span
                                className={`absolute left-0 w-full h-[1.5px] bg-ink rounded transition-all duration-300 ${isOpen ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'
                                    }`}
                            />
                            <span
                                className={`absolute left-0 top-1/2 -translate-y-1/2 w-full h-[1.5px] bg-ink rounded transition-opacity duration-200 ${isOpen ? 'opacity-0' : 'opacity-100'
                                    }`}
                            />
                            <span
                                className={`absolute left-0 w-full h-[1.5px] bg-ink rounded transition-all duration-300 ${isOpen ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'bottom-0'
                                    }`}
                            />
                        </div>
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            <div
                className={`md:hidden overflow-hidden transition-all duration-300 bg-surface/98 backdrop-blur-lg ${isOpen ? 'max-h-96 border-b border-border-light' : 'max-h-0'
                    }`}
            >
                <div className="px-5 py-4 space-y-1">
                    {NAV_LINKS.map((link) => (
                        <button
                            key={link.id}
                            onClick={() => handleNavClick(link.id)}
                            id={`mobile-nav-${link.id}`}
                            className={`block w-full text-left px-3 py-3 text-[0.9375rem] font-medium tracking-wide rounded-lg transition-colors cursor-pointer ${activeSection === link.id
                                ? 'text-accent bg-accent-surface'
                                : 'text-ink-muted hover:text-ink hover:bg-surface-warm'
                                }`}
                        >
                            {link.label}
                        </button>
                    ))}
                </div>
            </div>
        </nav>
    )
}
