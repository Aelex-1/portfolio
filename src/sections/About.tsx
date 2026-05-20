import { FadeIn } from '../components/FadeIn';
import { BsJavascript } from "react-icons/bs"
import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt } from "react-icons/fa";
import { SiReactrouter, SiSupabase, SiTailwindcss, SiPostgresql } from "react-icons/si";

const socialLinks = [
    { icon: <BsJavascript size={20} />, label: 'JavaScript' },
    { icon: <FaReact size={20} />, label: 'React' },
    { icon: <SiTailwindcss size={20} />, label: 'Tailwind CSS' },
    { icon: <FaNodeJs size={20} />, label: 'Node.js' },
    { icon: <SiReactrouter size={20} />, label: 'React Router' },
    { icon: <SiPostgresql size={20} />, label: 'PostgreSQL' },
    { icon: <SiSupabase size={20} />, label: 'Supabase' },
    { icon: <FaHtml5 size={20} />, label: 'HTML5' },
    { icon: <FaCss3Alt size={20} />, label: 'CSS3' },
]

export const About = () => {
    return (
        <section id="about" className="flex items-center">
            <div className="container max-w-6xl mx-auto px-6 py-16 flex flex-col-reverse md:flex-row items-center gap-12">
                <FadeIn className="flex flex-col gap-1 text-center md:items-start md:text-left">
                    <h2 className="text-3xl font-bold text-primary mb-2">About Me</h2>
                    <div className="w-10 h-1 bg-primary rounded-full mb-3 mx-auto md:mx-0" />
                    <p className="text-lg text-muted-foreground mb-2">
                        I am <span className="font-bold text-primary">Aelex Aquino</span>, a passionate software developer with experience in building web applications using modern technologies.
                        I specialize in helping clients bring their idead to life with clean and responsive interfaces. I am always eager to learn new technologies and take on exciting projects.
                    </p>
                    <div className='flex items-center justify-center md:justify-start gap-3 max-w-3xl flex-wrap'>
                        {socialLinks.map(({ icon, label }) => (
                            <div 
                            key={label}
                            aria-label={label}
                            className='w-auto h-10 flex items-center p-4 gap-2 rounded-md justify-center bg-foreground text-background'>
                                {icon} {label}
                            </div>
                        
                        ))}
                    </div>
                </FadeIn>
                <FadeIn delay={150} className="shrink-0">
                    <img
                        src="/me.png"
                        alt="Profile"
                        className="w-72"
                    />
                </FadeIn>
            </div>
        </section>
    )
}