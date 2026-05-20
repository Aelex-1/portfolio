import { useState } from 'react';
import { Image, ExternalLink } from 'lucide-react';
import { FaGithub } from "react-icons/fa";
import { projects } from '../portfolio';
import { Button } from '../components/Button';
import { FadeIn } from '../components/FadeIn';

type Project = (typeof projects)[number];

const ProjectImage = ({ image, name }: { image?: string; name: string }) => {
    const [imgError, setImgError] = useState(false);

    if (!image || imgError) {
        return (
            <div className="w-full aspect-video bg-muted flex items-center justify-center">
                <Image size={40} className="text-muted-foreground" />
            </div>
        );
    }

    return (
        <img
            src={image}
            alt={name}
            className="w-full aspect-video object-cover"
            onError={() => setImgError(true)}
        />
    );
};

const ProjectCard = ({ project }: { project: Project }) => (
    <div className="rounded-xl border border-border overflow-hidden bg-secondary flex flex-col transition-transform duration-300 hover:scale-[1.02] hover:shadow-md">
        <ProjectImage image={project.image} name={project.name} />

        <div className="p-5 flex flex-col gap-3 flex-1">
            <h3 className="font-semibold text-foreground text-base">{project.name}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{project.desc}</p>

            {/* Type + stack badges */}
            <div className="flex flex-wrap gap-2 mt-auto pt-1">
                <span className="text-xs px-2.5 py-1 rounded-full bg-primary text-primary-foreground font-medium">
                    {project.type}
                </span>
                {project.stack?.map((tech, index) => (
                    <span
                        key={index}
                        className="text-xs px-2.5 py-1 rounded-full bg-accent border border-border text-muted-foreground"
                    >
                        {tech}
                    </span>
                ))}
            </div>

            {(project.link || project.github) && (
                <div className="flex gap-2 pt-1">
                    {project.link && (
                        <Button variant="primary" link={project.link} newTab className="inline-flex items-center gap-1.5">
                            <ExternalLink size={13} />
                            Live
                        </Button>
                    )}
                    {project.github && (
                        <Button variant="outline" link={project.github} newTab className="inline-flex items-center gap-1.5">
                            <FaGithub size={13} />
                            GitHub
                        </Button>
                    )}
                </div>
            )}
        </div>
    </div>
);

export const Projects = () => (
    <section id="projects" className="flex items-center">
        <div className="container max-w-6xl mx-auto px-6 py-16">

            <FadeIn>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-primary mb-2">Projects</h2>
                    <div className="w-10 h-1 bg-primary rounded-full mx-auto mt-1 mb-3" />
                    <p className="text-lg text-muted-foreground">A selection of things I've built</p>
                </div>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project, i) => (
                    <FadeIn key={project.name} delay={i * 100}>
                        <ProjectCard project={project} />
                    </FadeIn>
                ))}
            </div>

        </div>
    </section>
);
