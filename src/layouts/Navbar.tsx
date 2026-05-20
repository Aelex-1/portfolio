import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/Button'
import { ThemeToggle } from '@/components/ThemeToggle'

const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Credentials', href: '#credentials' },
    { name: 'Contact', href: '#contact' },
];

export const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    const [activeSection, setActiveSection] = useState('')
    const [dark, setDark] = useState(() => {
        const saved = localStorage.getItem('theme')
        return saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
    })

    useEffect(() => {
        document.documentElement.classList.toggle('dark', dark)
        localStorage.setItem('theme', dark ? 'dark' : 'light')
    }, [dark])

    useEffect(() => {
        const handleScroll = () => {
            const offset = window.scrollY + 120;
            let current = '';
            for (const { href } of navLinks) {
                const el = document.getElementById(href.slice(1));
                if (el && el.offsetTop <= offset) current = href;
            }
            setActiveSection(current);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleTheme = () => setDark(d => !d)

    const linkClass = (href: string) =>
        `px-4 py-2 font-semibold transition-colors rounded-md ${
            activeSection === href
                ? 'text-foreground bg-sidebar-accent'
                : 'text-muted-foreground hover:text-foreground hover:bg-sidebar-accent'
        }`;

    const mobileLinkClass = (href: string) =>
        `px-4 py-3 text-sm font-semibold transition-colors rounded-md ${
            activeSection === href
                ? 'text-foreground bg-sidebar-accent'
                : 'text-muted-foreground hover:text-foreground hover:bg-sidebar-accent'
        }`;

    return (
        <header className='fixed top-0 left-0 right-0 z-50 bg-sidebar border-b border-sidebar-border'>
            <nav className='container max-w-6xl mx-auto px-6 flex items-center justify-between h-16'>
                <a href="#hero" className='text-2xl font-bold text-primary hover:opacity-90 transition-opacity'>
                    AA
                </a>

                {/* Desktop links */}
                <div className='hidden md:flex items-center gap-1'>
                    {navLinks.map(link => (
                        <a key={link.name} href={link.href} className={linkClass(link.href)}>
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* Desktop right side */}
                <div className='hidden md:flex items-center gap-3'>
                    <ThemeToggle dark={dark} onToggle={toggleTheme} />
                    <Button variant="primary" newTab={true} link='https://drive.google.com/file/d/1_15iI7uUPoGqiSniIhJ33WwLrGtSDQNS/view?usp=sharing'>
                        Resume
                    </Button>
                </div>

                {/* Mobile right side */}
                <div className='md:hidden flex items-center gap-3'>
                    <ThemeToggle dark={dark} onToggle={toggleTheme} />
                    <button
                        onClick={() => setMenuOpen(o => !o)}
                        className='p-2 rounded-md border border-sidebar-border text-muted-foreground hover:text-foreground hover:bg-sidebar-accent transition-colors'
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    >
                        {menuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </nav>

            {/* Mobile dropdown */}
            {menuOpen && (
                <div className='md:hidden bg-sidebar border-t border-sidebar-border animate-slide-down'>
                    <div className='container mx-auto px-6 py-4 flex flex-col gap-1'>
                        {navLinks.map(link => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                                className={mobileLinkClass(link.href)}
                            >
                                {link.name}
                            </a>
                        ))}
                        <div className='pt-2 border-t border-sidebar-border mt-2'>
                            <Button variant="primary" className='w-full justify-center'>Resume</Button>
                        </div>
                    </div>
                </div>
            )}
        </header>
    )
}
