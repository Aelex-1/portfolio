import { SiGmail, SiGithub } from 'react-icons/si'
import { FaLinkedinIn } from 'react-icons/fa'
import { Button } from '@/components/Button'
import DisplayLottie from "../components/DisplayLottie";
import heroAnimation from '../../public/hero.json';

const socialLinks = [
    { icon: <SiGmail size={20} />, href: 'mailto:aelex.aquino@gmail.com', label: 'Email' },
    { icon: <FaLinkedinIn size={20} />, href: 'https://www.linkedin.com/in/aelex-aquino/', label: 'LinkedIn' },
    { icon: <SiGithub size={20} />, href: 'https://github.com/Aelex-1', label: 'GitHub' },
]

export const Hero = () => {

    return (
        <section id='hero' className='relative min-h-screen flex items-center bg-herobg overflow-hidden'>
            {/* Decorative blobs */}
            <div className="absolute -right-32 top-1/2 -translate-y-1/2 w-130 h-130 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
            <div className="absolute -left-24 bottom-0 w-[320px] h-80 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
            <div className='container max-w-6xl mx-auto px-6 flex flex-col-reverse md:flex-row items-center justify-between gap-6 py-16 md:py-0 relative'>

                {/* Left — text content */}
                <div className='flex flex-col items-center text-center md:items-start md:text-left gap-6 md:max-w-lg'>

                    <div className='flex flex-col gap-3'>
                        <h1 className='text-[length:var(--text-5xl)] font-bold leading-tight'>
                            Hi, I'm <span className='text-primary'>Aelex!</span>
                        </h1>
                        <p className='text-[length:var(--text-lg)] text-primary-foreground leading-relaxed'>
                            A web developer with a passion for crafting clean,
                            responsive interfaces. Currently expanding into full-stack
                            development to bring ideas to life from end to end.
                        </p>
                    </div>

                    {/* Social icons */}
                    <div className='flex items-center gap-3'>
                        {socialLinks.map(({ icon, href, label }) => (
                            <a
                                key={label}
                                href={href || undefined}
                                aria-label={label}
                                target='_blank'
                                rel="noopener noreferrer"
                                className='w-10 h-10 flex items-center justify-center bg-secondary rounded-full border border-border text-muted-foreground hover:text-foreground hover:bg-muted transition-colors'
                            >
                                {icon}
                            </a>
                        ))}
                    </div>

                    {/* CTA buttons */}
                    <div className='flex flex-wrap justify-center md:justify-start gap-3'>
                        <Button variant="primary" link='#contact'>Contact me</Button>
                        <Button variant="secondary" newTab={true} link='https://drive.google.com/file/d/1_15iI7uUPoGqiSniIhJ33WwLrGtSDQNS/view?usp=sharing'>Download Resume</Button>
                    </div>

                </div>

                <div className='w-72 md:w-md lg:w-lg'>
                    <DisplayLottie animationData={heroAnimation} />
                </div>

            </div>
        </section>
    )
}
