import SectionHeading from './SectionHeading'

const SKILL_GROUPS = [
    {
        title: 'Support & Operations',
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
            </svg>
        ),
        skills: [
            'Application Support',
            'Server Monitoring',
            'Production Support',
            'Incident Management',
            'Troubleshooting',
            'Client Reporting',
        ],
    },
    {
        title: 'Databases',
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
            </svg>
        ),
        skills: [
            'MSSQL',
            'MySQL',
            'Database Backup & Recovery',
            'Data Migration',
            'Query Optimization',
        ],
    },
    {
        title: 'Programming',
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
            </svg>
        ),
        skills: [
            'Python',
            'Java',
            'JavaScript',
            'HTML & CSS',
            'React',
            'Node.js',
        ],
    },
    {
        title: 'Tools & Platforms',
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.1 3.03.96-5.59L3.24 8.65l5.62-.82L11.42 3l2.56 4.83 5.62.82-4.04 3.96.96 5.59-5.1-3.03z" />
            </svg>
        ),
        skills: [
            'Git & GitHub',
            'SQL Server Management Studio',
            'Visual Studio Code',
            'ServiceNow',
            'Windows Server',
        ],
    },
]

export default function Skills() {
    return (
        <section id="skills" className="py-16 md:py-24 bg-surface-warm">
            <div className="max-w-6xl mx-auto px-5 sm:px-8">
                <SectionHeading label="Expertise" title="Technical Skills" />

                <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                    {SKILL_GROUPS.map((group, i) => (
                        <div
                            key={i}
                            className="scroll-reveal group p-5 md:p-6 rounded-xl bg-surface border border-border-light hover:border-accent/15 transition-all duration-300"
                        >
                            {/* Group header */}
                            <div className="flex items-center gap-3">
                                <div className="flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-lg bg-accent-surface text-accent">
                                    {group.icon}
                                </div>
                                <h3 className="font-display text-lg md:text-xl text-ink">
                                    {group.title}
                                </h3>
                            </div>

                            {/* Skills */}
                            <div className="mt-4 flex flex-wrap gap-2">
                                {group.skills.map((skill, j) => (
                                    <span
                                        key={j}
                                        className="inline-block px-3 py-1.5 text-[0.8125rem] font-medium text-ink-light bg-surface-warm rounded-lg border border-border-light/80 hover:border-accent/20 hover:text-accent transition-colors duration-200"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
