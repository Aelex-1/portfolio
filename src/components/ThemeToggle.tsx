import { Sun, Moon } from 'lucide-react'

interface ThemeToggleProps {
    dark: boolean
    onToggle: () => void
}

export const ThemeToggle = ({ dark, onToggle }: ThemeToggleProps) => {
    return (
        <button
            onClick={onToggle}
            className="p-2 rounded-md border border-border bg-accent text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            aria-label="Toggle dark mode"
        >
            {dark ? <Sun size={22} /> : <Moon size={22} />}
        </button>
    )
}