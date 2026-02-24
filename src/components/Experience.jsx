import SectionHeading from './SectionHeading'

export default function Experience() {
    return (
        <section id="experience" className="py-16 md:py-24 bg-surface">
            <div className="max-w-6xl mx-auto px-5 sm:px-8">
                <SectionHeading label="Career" title="Work Experience" />

                <div className="mt-10 md:mt-14 scroll-reveal">
                    {/* Experience card */}
                    <div className="relative">
                        {/* Timeline dot */}
                        <div className="hidden md:flex absolute -left-[3.25rem] top-6 w-4 h-4 items-center justify-center">
                            <div className="w-3 h-3 bg-accent rounded-full ring-4 ring-accent-surface" />
                        </div>

                        <div className="md:ml-0 p-6 md:p-8 rounded-xl bg-surface-warm border border-border-light">
                            {/* Company & Role */}
                            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                                <div>
                                    <h3 className="font-display text-xl md:text-2xl text-ink leading-snug">
                                        Application & Server Support Engineer
                                    </h3>
                                    <p className="mt-1 text-[0.9375rem] md:text-base font-semibold text-accent">
                                        TATA Electronics Pvt Ltd
                                    </p>
                                    <p className="mt-0.5 text-[0.8125rem] text-ink-muted">
                                        Boot Trainee
                                    </p>
                                </div>
                                <div className="flex-shrink-0">
                                    <span className="inline-block px-3 py-1 text-[0.75rem] font-semibold text-ink-muted bg-surface border border-border-light rounded-full tracking-wide">
                                        Current
                                    </span>
                                </div>
                            </div>

                            {/* Divider */}
                            <div className="my-5 h-px bg-border-light" />

                            {/* Responsibilities */}
                            <ul className="space-y-3">
                                {[
                                    'Provided end-to-end application support for production systems, ensuring minimum downtime and high availability across critical business operations.',
                                    'Managed and resolved incidents related to server and application failures through structured troubleshooting and root cause analysis.',
                                    'Administered MSSQL databases, including backup scheduling, data integrity checks, query monitoring, and performance optimization.',
                                    'Maintained system uptime through proactive server monitoring, health checks, and timely escalation of potential issues.',
                                    'Prepared and delivered client-facing reports on system performance, incident summaries, and operational metrics.',
                                    'Collaborated with cross-functional teams to implement process improvements and enhance system reliability.',
                                ].map((item, i) => (
                                    <li key={i} className="flex gap-3 text-[0.9375rem] md:text-base text-ink-light leading-relaxed">
                                        <span className="flex-shrink-0 mt-2 w-1.5 h-1.5 bg-accent/40 rounded-full" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* Tags */}
                            <div className="mt-6 flex flex-wrap gap-2">
                                {[
                                    'Production Support',
                                    'Incident Management',
                                    'MSSQL',
                                    'Server Monitoring',
                                    'Client Reporting',
                                    'System Reliability',
                                ].map((tag, i) => (
                                    <span
                                        key={i}
                                        className="inline-block px-2.5 py-1 text-[0.75rem] font-medium text-accent bg-accent-surface rounded-md"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
