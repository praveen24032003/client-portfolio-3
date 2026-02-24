export default function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="py-8 md:py-10 bg-ink">
            <div className="max-w-6xl mx-auto px-5 sm:px-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <span className="font-display text-lg text-white/90">
                            Vignesh<span className="text-accent">.</span>
                        </span>
                    </div>

                    <p className="text-[0.8125rem] text-white/40 text-center md:text-right">
                        © {currentYear} Vignesh M. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    )
}
