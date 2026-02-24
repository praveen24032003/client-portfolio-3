export default function Hero() {
    return (
        <section
            id="hero"
            className="relative min-h-[100svh] flex items-center bg-surface-warm overflow-hidden"
        >
            {/* Subtle background texture */}
            <div className="absolute inset-0 opacity-[0.03]" style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, var(--color-ink) 0.5px, transparent 0)`,
                backgroundSize: '24px 24px',
            }} />

            {/* Decorative accent line */}
            <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-transparent via-accent/30 to-transparent hidden lg:block ml-[calc(50%-600px)]" />

            <div className="relative max-w-6xl mx-auto px-5 sm:px-8 w-full pt-24 pb-16 md:pt-32 md:pb-24">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10 lg:gap-16">
                    {/* Left — Text content */}
                    <div className="max-w-2xl lg:max-w-xl flex-1">
                        {/* Greeting tag */}
                        <div className="animate-fade-up delay-100">
                            <span className="inline-block px-3 py-1 text-[0.75rem] font-semibold tracking-[0.15em] uppercase text-accent bg-accent-surface rounded-full border border-accent/10">
                                Open to Opportunities
                            </span>
                        </div>

                        {/* Name */}
                        <h1 className="mt-6 md:mt-8 animate-fade-up delay-200">
                            <span className="block font-display text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] text-ink leading-[1.1] tracking-tight">
                                Vignesh M
                            </span>
                        </h1>

                        {/* Title */}
                        <div className="mt-4 md:mt-5 animate-fade-up delay-300">
                            <h2 className="font-body text-lg sm:text-xl md:text-2xl font-semibold text-ink-light leading-snug">
                                Application & Server Support Engineer
                            </h2>
                            <p className="mt-1.5 text-[0.9375rem] md:text-base text-ink-muted font-medium tracking-wide">
                                Production Support · MSSQL · System Reliability
                            </p>
                        </div>

                        {/* Divider */}
                        <div className="mt-6 md:mt-8 animate-reveal-line delay-400 origin-left">
                            <div className="w-16 h-[2px] bg-accent/40 rounded-full" />
                        </div>

                        {/* Summary */}
                        <p className="mt-5 md:mt-6 text-base md:text-[1.0625rem] text-ink-muted leading-relaxed max-w-lg animate-fade-up delay-500">
                            Dedicated support engineer with hands-on experience in production environments,
                            incident management, and database operations. Committed to system uptime,
                            client satisfaction, and operational excellence.
                        </p>

                        {/* CTAs */}
                        <div className="mt-8 md:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 animate-fade-up delay-600">
                            <a
                                href="/Vignesh_cv.pdf"
                                download
                                id="cta-resume"
                                className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-accent text-white text-[0.9375rem] font-semibold rounded-lg hover:bg-accent-light transition-all duration-200 shadow-[0_2px_8px_rgba(45,90,61,0.15)] hover:shadow-[0_4px_16px_rgba(45,90,61,0.25)]"
                            >
                                <svg className="w-4.5 h-4.5 transition-transform group-hover:-translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m0 0l-4-4m4 4l4-4M4 18h16" />
                                </svg>
                                Download Resume
                            </a>
                            <a
                                href="https://www.linkedin.com/in/vignesh-m-profile"
                                target="_blank"
                                rel="noopener noreferrer"
                                id="cta-linkedin"
                                className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-surface text-ink text-[0.9375rem] font-semibold rounded-lg border border-border hover:border-ink/20 hover:bg-surface-subtle transition-all duration-200"
                            >
                                <svg className="w-4.5 h-4.5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                                LinkedIn
                            </a>
                        </div>
                    </div>

                    {/* Right — Profile Image */}
                    <div className="flex-shrink-0 flex justify-center lg:justify-end animate-fade-up delay-400">
                        <div className="relative">
                            {/* Decorative ring behind photo */}
                            <div className="absolute -inset-3 md:-inset-4 rounded-2xl border border-accent/10 rotate-3 animate-fade-in delay-700" />
                            <div className="absolute -inset-1.5 md:-inset-2 rounded-2xl bg-gradient-to-br from-accent/5 to-transparent -rotate-2 animate-fade-in delay-600" />

                            {/* Photo */}
                            <div className="relative w-56 h-64 sm:w-64 sm:h-72 md:w-72 md:h-80 lg:w-[280px] lg:h-[340px] rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(26,26,46,0.08)]">
                                <img
                                    src="/profile.jpeg"
                                    alt="Vignesh M — Application & Server Support Engineer"
                                    className="w-full h-full object-cover object-top"
                                    loading="eager"
                                />
                                {/* Subtle overlay for blending */}
                                <div className="absolute inset-0 bg-gradient-to-t from-ink/5 via-transparent to-transparent" />
                            </div>

                            {/* Small accent dot */}
                            <div className="absolute -bottom-2 -right-2 w-5 h-5 bg-accent rounded-full opacity-30 animate-fade-in delay-800" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom fade */}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-surface to-transparent" />
        </section>
    )
}
