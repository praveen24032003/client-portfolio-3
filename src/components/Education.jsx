import SectionHeading from './SectionHeading'

export default function Education() {
    return (
        <section id="education" className="py-16 md:py-24 bg-surface">
            <div className="max-w-6xl mx-auto px-5 sm:px-8">
                <SectionHeading label="Education" title="Academic Background" />

                <div className="mt-10 md:mt-14 scroll-reveal">
                    <div className="relative p-5 md:p-7 rounded-xl bg-surface-warm border border-border-light max-w-2xl">
                        {/* Degree icon */}
                        <div className="flex items-center gap-4">
                            <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-xl bg-accent-surface text-accent">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 00-.491 6.347A48.62 48.62 0 0112 20.904a48.62 48.62 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.636 50.636 0 00-2.658-.813A59.906 59.906 0 0112 3.493a59.903 59.903 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="font-display text-lg md:text-xl text-ink leading-snug">
                                    Bachelor of Technology
                                </h3>
                                <p className="mt-0.5 text-[0.9375rem] font-medium text-accent">
                                    Information Technology
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
