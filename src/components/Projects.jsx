import SectionHeading from './SectionHeading'

const PROJECTS = [
    {
        title: 'Database Backup Server Implementation & Data Migration',
        description:
            'Designed and implemented a robust database backup server solution to ensure data safety and business continuity. Led the data migration process across environments with zero data loss.',
        contributions: [
            'Configured automated backup schedules using MSSQL Server for critical production databases',
            'Developed and executed data migration strategies between legacy and new server environments',
            'Established backup verification procedures and disaster recovery testing protocols',
            'Documented backup and migration procedures for operational continuity',
        ],
        technologies: ['MSSQL Server', 'SQL Server Management Studio', 'Windows Server', 'Backup & Recovery'],
    },
    {
        title: 'Alzheimer\'s Disease Detection',
        description:
            'Developed a machine learning-based system for early detection of Alzheimer\'s disease using medical imaging data, contributing to healthcare diagnostics through technology.',
        contributions: [
            'Built classification models using Python and machine learning libraries for medical image analysis',
            'Preprocessed and augmented medical image datasets to improve model accuracy',
            'Achieved reliable detection accuracy through iterative model tuning and validation',
            'Presented findings and demonstrated the system\'s potential for clinical screening support',
        ],
        technologies: ['Python', 'Machine Learning', 'Image Processing', 'Data Analysis'],
    },
]

export default function Projects() {
    return (
        <section id="projects" className="py-16 md:py-24 bg-surface-warm">
            <div className="max-w-6xl mx-auto px-5 sm:px-8">
                <SectionHeading label="Work" title="Key Projects" />

                <div className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-6">
                    {PROJECTS.map((project, i) => (
                        <div
                            key={i}
                            className="scroll-reveal group flex flex-col p-5 md:p-7 rounded-xl bg-surface border border-border-light hover:border-accent/15 transition-all duration-300"
                        >
                            {/* Project number */}
                            <div className="flex items-start justify-between">
                                <span className="font-display text-3xl md:text-4xl text-accent/10 leading-none select-none">
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                            </div>

                            {/* Title */}
                            <h3 className="mt-3 font-display text-lg md:text-xl text-ink leading-snug">
                                {project.title}
                            </h3>

                            {/* Description */}
                            <p className="mt-3 text-[0.875rem] md:text-[0.9375rem] text-ink-muted leading-relaxed">
                                {project.description}
                            </p>

                            {/* Contributions */}
                            <div className="mt-4 space-y-2 flex-grow">
                                <p className="text-[0.75rem] font-semibold tracking-[0.1em] uppercase text-ink-muted/70">
                                    Key Contributions
                                </p>
                                <ul className="space-y-2">
                                    {project.contributions.map((item, j) => (
                                        <li key={j} className="flex gap-2.5 text-[0.8125rem] md:text-[0.875rem] text-ink-light leading-relaxed">
                                            <span className="flex-shrink-0 mt-[7px] w-1 h-1 bg-accent/50 rounded-full" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Technologies */}
                            <div className="mt-5 pt-4 border-t border-border-light">
                                <div className="flex flex-wrap gap-1.5">
                                    {project.technologies.map((tech, j) => (
                                        <span
                                            key={j}
                                            className="inline-block px-2.5 py-1 text-[0.6875rem] font-semibold tracking-wide text-accent bg-accent-surface rounded-md"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
