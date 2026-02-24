import SectionHeading from './SectionHeading'

const CERTIFICATIONS = [
    {
        title: 'MSSQL Database Administration',
        issuer: 'Microsoft',
    },
    {
        title: 'Python for Data Science',
        issuer: 'IBM / Coursera',
    },
    {
        title: 'Java Programming Fundamentals',
        issuer: 'Oracle',
    },
]

export default function Certifications() {
    return (
        <section id="certifications" className="py-16 md:py-24 bg-surface-warm">
            <div className="max-w-6xl mx-auto px-5 sm:px-8">
                <SectionHeading label="Credentials" title="Certifications" />

                <div className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                    {CERTIFICATIONS.map((cert, i) => (
                        <div
                            key={i}
                            className="scroll-reveal group p-5 rounded-xl bg-surface border border-border-light hover:border-accent/15 transition-all duration-300"
                        >
                            <div className="flex items-start gap-3">
                                <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg bg-accent-surface text-accent mt-0.5">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.746 3.746 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.746 3.746 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.745 3.745 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-body text-[0.9375rem] md:text-base font-semibold text-ink leading-snug">
                                        {cert.title}
                                    </h3>
                                    <p className="mt-1 text-[0.8125rem] text-ink-muted">
                                        {cert.issuer}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
