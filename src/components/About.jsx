import SectionHeading from './SectionHeading'

export default function About() {
    return (
        <section id="about" className="py-16 md:py-24 bg-surface">
            <div className="max-w-6xl mx-auto px-5 sm:px-8">
                <SectionHeading label="About" title="Who I Am" />

                <div className="mt-10 md:mt-14 max-w-3xl scroll-reveal">
                    <div className="relative pl-5 md:pl-6 border-l-2 border-accent/20">
                        <div className="absolute left-[-5px] top-0 w-2 h-2 bg-accent rounded-full" />

                        <p className="text-base md:text-[1.0625rem] leading-[1.75] text-ink-light">
                            I am a results-driven Application & Server Support Engineer with a strong
                            foundation in production environment management, incident resolution, and
                            system reliability. With hands-on experience at TATA Electronics, I have
                            developed a focused approach to maintaining application uptime and ensuring
                            seamless operations across critical business systems.
                        </p>
                        <p className="mt-5 text-base md:text-[1.0625rem] leading-[1.75] text-ink-light">
                            My technical background spans MSSQL database administration, server
                            monitoring, and client-facing support. I thrive in high-pressure environments
                            where system stability and rapid response are paramount. I complement my
                            support expertise with full stack development capabilities, enabling me to
                            bridge the gap between operations and engineering.
                        </p>
                        <p className="mt-5 text-base md:text-[1.0625rem] leading-[1.75] text-ink-light">
                            I approach every challenge with discipline, clear communication, and a
                            commitment to delivering reliable, enterprise-grade solutions.
                        </p>
                    </div>
                </div>

                {/* Highlights strip */}
                <div className="mt-10 md:mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 scroll-reveal">
                    {[
                        { value: 'B.Tech', label: 'Information Technology' },
                        { value: 'TATA', label: 'Electronics Pvt Ltd' },
                        { value: 'MSSQL', label: 'Database Operations' },
                        { value: '24/7', label: 'Production Support' },
                    ].map((item, i) => (
                        <div
                            key={i}
                            className="group p-4 md:p-5 rounded-xl bg-surface-warm border border-border-light hover:border-accent/20 transition-all duration-300"
                        >
                            <div className="font-display text-xl md:text-2xl text-accent leading-none">
                                {item.value}
                            </div>
                            <div className="mt-1.5 text-xs md:text-[0.8125rem] text-ink-muted font-medium tracking-wide">
                                {item.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
