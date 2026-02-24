export default function SectionHeading({ label, title }) {
    return (
        <div className="scroll-reveal">
            <span className="inline-block text-[0.75rem] font-semibold tracking-[0.15em] uppercase text-accent">
                {label}
            </span>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl md:text-[2.25rem] text-ink leading-tight tracking-tight">
                {title}
            </h2>
            <div className="mt-3 w-10 h-[2px] bg-accent/30 rounded-full" />
        </div>
    )
}
