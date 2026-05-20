export const Guide = () => {
    return (
        <div className="min-h-screen bg-background text-foreground p-8 max-w-4xl mx-auto">

            {/* ── Page header ── */}
            <header className="mb-12">
                <div className="flex items-start justify-between mb-3">
                    <h1 className="text-4xl font-bold">Color Theme Reference</h1>

                </div>
                <p className="text-muted-foreground text-lg">
                    Every token below maps to a CSS variable in <code className="font-mono text-sm bg-muted px-1.5 py-0.5 rounded">index.css</code>.
                    Use the Tailwind class shown to apply it.
                </p>
            </header>

            {/* ── Color swatches ── */}
            <section className="mb-12">
                <h2 className="text-2xl font-semibold mb-1">Palette</h2>
                <p className="text-muted-foreground mb-6 text-sm">
                    Each pair is a surface color + its matching text color.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    <Swatch bg="bg-background" text="text-foreground" label="background / foreground" />
                    <Swatch bg="bg-card" text="text-card-foreground" label="card / card-foreground" />
                    <Swatch bg="bg-primary" text="text-primary-foreground" label="primary / primary-foreground" />
                    <Swatch bg="bg-secondary" text="text-secondary-foreground" label="secondary / secondary-foreground" />
                    <Swatch bg="bg-muted" text="text-muted-foreground" label="muted / muted-foreground" />
                    <Swatch bg="bg-accent" text="text-accent-foreground" label="accent / accent-foreground" />
                    <Swatch bg="bg-destructive" text="text-destructive-foreground" label="destructive / destructive-foreground" />
                </div>
            </section>

            {/* ── Typography ── */}
            <section className="mb-12">
                <h2 className="text-2xl font-semibold mb-6">Typography</h2>
                <div className="space-y-3">
                    <h1 className="text-4xl font-bold">Heading 1 — text-foreground (default)</h1>
                    <h2 className="text-3xl font-semibold">Heading 2 — text-foreground</h2>
                    <h3 className="text-xl font-medium">Heading 3 — text-foreground</h3>
                    <p className="text-base">
                        Body text uses <span className="font-mono text-sm">text-foreground</span> by default because the{' '}
                        <span className="font-mono text-sm">body</span> rule in{' '}
                        <span className="font-mono text-sm">index.css</span> sets it.
                    </p>
                    <p className="text-muted-foreground">
                        Muted paragraph — great for captions, helper text, or secondary info. Class:{' '}
                        <span className="font-mono text-sm">text-muted-foreground</span>
                    </p>
                    <p className="text-primary font-medium">
                        Primary-colored text — draws attention without a filled background. Class:{' '}
                        <span className="font-mono text-sm">text-primary</span>
                    </p>
                    <p className="text-destructive font-medium">
                        Destructive / error text. Class: <span className="font-mono text-sm">text-destructive</span>
                    </p>
                </div>
            </section>

            {/* ── Cards ── */}
            <section className="mb-12">
                <h2 className="text-2xl font-semibold mb-6">Cards</h2>
                <div className="grid md:grid-cols-2 gap-4">

                    <div className="bg-card text-card-foreground border border-border rounded-lg p-6 shadow-sm">
                        <h3 className="text-lg font-semibold mb-2">Default Card</h3>
                        <p className="text-muted-foreground text-sm">
                            <code>bg-card text-card-foreground border-border</code>
                        </p>
                    </div>

                    <div className="bg-secondary text-secondary-foreground border border-border rounded-lg p-6">
                        <h3 className="text-lg font-semibold mb-2">Secondary Card</h3>
                        <p className="text-sm opacity-80">
                            <code>bg-secondary text-secondary-foreground</code>
                        </p>
                    </div>

                    <div className="bg-muted text-muted-foreground rounded-lg p-6">
                        <h3 className="text-lg font-semibold text-foreground mb-2">Muted Card</h3>
                        <p className="text-sm">
                            <code>bg-muted text-muted-foreground</code> — subtle, low-contrast surface.
                        </p>
                    </div>

                    <div className="bg-accent text-accent-foreground rounded-lg p-6">
                        <h3 className="text-lg font-semibold mb-2">Accent Card</h3>
                        <p className="text-sm">
                            <code>bg-accent text-accent-foreground</code> — highlighted or featured content.
                        </p>
                    </div>

                </div>
            </section>

            {/* ── Buttons ── */}
            <section className="mb-12">
                <h2 className="text-2xl font-semibold mb-6">Buttons</h2>
                <div className="flex flex-wrap gap-3">
                    <button className="bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium hover:opacity-90 transition-opacity">
                        Primary
                    </button>
                    <button className="bg-secondary text-secondary-foreground px-4 py-2 rounded-md font-medium hover:opacity-90 transition-opacity">
                        Secondary
                    </button>
                    <button className="bg-accent text-accent-foreground px-4 py-2 rounded-md font-medium hover:opacity-90 transition-opacity">
                        Accent
                    </button>
                    <button className="bg-destructive text-destructive-foreground px-4 py-2 rounded-md font-medium hover:opacity-90 transition-opacity">
                        Destructive
                    </button>
                    <button className="bg-transparent text-foreground border border-border px-4 py-2 rounded-md font-medium hover:bg-muted transition-colors">
                        Outline
                    </button>
                    <button className="bg-transparent text-muted-foreground px-4 py-2 rounded-md font-medium hover:text-foreground transition-colors">
                        Ghost
                    </button>
                </div>
            </section>

            {/* ── Borders & input ── */}
            <section className="mb-12">
                <h2 className="text-2xl font-semibold mb-6">Borders & Inputs</h2>
                <div className="space-y-4">
                    <div className="border border-border rounded-md p-4">
                        <p className="text-sm text-muted-foreground"><code>border-border</code> — the standard border color</p>
                    </div>
                    <input
                        className="w-full bg-background border border-input rounded-md px-3 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="Input — bg-background border-input focus:ring-ring"
                    />
                </div>
            </section>

            {/* ── Badges ── */}
            <section className="mb-12">
                <h2 className="text-2xl font-semibold mb-6">Badges / Tags</h2>
                <div className="flex flex-wrap gap-2">
                    <span className="bg-primary text-primary-foreground text-xs font-medium px-2.5 py-1 rounded-full">Primary</span>
                    <span className="bg-secondary text-secondary-foreground text-xs font-medium px-2.5 py-1 rounded-full">Secondary</span>
                    <span className="bg-accent text-accent-foreground text-xs font-medium px-2.5 py-1 rounded-full">Accent</span>
                    <span className="bg-muted text-muted-foreground text-xs font-medium px-2.5 py-1 rounded-full">Muted</span>
                    <span className="bg-destructive text-destructive-foreground text-xs font-medium px-2.5 py-1 rounded-full">Destructive</span>
                    <span className="border border-border text-foreground text-xs font-medium px-2.5 py-1 rounded-full">Outline</span>
                </div>
            </section>

        </div>
    )
};

function Swatch({ bg, text, label }: { bg: string; text: string; label: string }) {
    return (
        <div className={`${bg} ${text} rounded-md p-4 border border-border`}>
            <p className="text-xs font-mono leading-snug opacity-80">{label}</p>
        </div>
    )
}