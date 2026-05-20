import { useState } from 'react';
import { BriefcaseBusiness } from 'lucide-react';
import { experiences } from '../portfolio';
import { FadeIn } from '../components/FadeIn';

type Experience = (typeof experiences)[number];

const getDuration = (startDate: string, endDate?: string): string => {
    const parseDate = (s: string): Date => {
        if (s === 'Present') return new Date();
        const [month, year] = s.split(' ');
        return new Date(`${month} 1, ${year}`);
    };
    const start = parseDate(startDate);
    const end = parseDate(endDate ?? 'Present');
    const totalMonths =
        (end.getFullYear() - start.getFullYear()) * 12 +
        (end.getMonth() - start.getMonth());
    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;
    if (years === 0) return `${months} mo${months !== 1 ? 's' : ''}`;
    if (months === 0) return `${years} yr${years !== 1 ? 's' : ''}`;
    return `${years} yr${years !== 1 ? 's' : ''} ${months} mo${months !== 1 ? 's' : ''}`;
};

const CompanyNode = ({ exp, size }: { exp: Experience; size: 'sm' | 'md' }) => {
    const [imgError, setImgError] = useState(false);
    const dim = size === 'sm' ? 'w-10 h-10' : 'w-14 h-14';
    return (
        <div className={`${dim} rounded-full border-2 border-border overflow-hidden bg-secondary flex items-center justify-center transition-transform duration-300 hover:scale-110`}>
            {exp.companyLogo && !imgError ? (
                <img
                    src={exp.companyLogo}
                    alt={exp.company}
                    className="w-full h-full object-cover"
                    onError={() => setImgError(true)}
                />
            ) : (
                <BriefcaseBusiness size={size === 'sm' ? 18 : 22} className="text-muted-foreground" />
            )}
        </div>
    );
};

const ExperienceCard = ({ exp }: { exp: Experience }) => {
    const duration = getDuration(exp.startDate, exp.endDate);
    return (
        <div className="rounded-xl border border-border p-5 bg-secondary w-full transition-transform duration-300 hover:scale-[1.02] hover:shadow-md">
            <h3 className="font-semibold text-foreground text-base">{exp.role}</h3>
            <p className="text-sm font-medium text-primary mt-0.5">{exp.company}</p>
            <div className="flex items-center gap-2 mt-2 flex-wrap">
                <span className="text-xs text-muted-foreground">
                    {exp.startDate} – {exp.endDate ?? 'Present'}
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-accent border border-border text-muted-foreground">
                    {duration}
                </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mt-3">{exp.desc}</p>
        </div>
    );
};

export const Experience = () => {
    const sorted = [...experiences].reverse();

    return (
        <section id="experience" className="flex items-center bg-secondary/40">
            <div className="container max-w-6xl mx-auto px-6 py-16">

                <FadeIn>
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-primary mb-2">Experience</h2>
                        <div className="w-10 h-1 bg-primary rounded-full mx-auto mt-1 mb-3" />
                        <p className="text-lg text-muted-foreground">My professional journey so far</p>
                    </div>
                </FadeIn>

                <div className="relative">
                    {/* Vertical line — left-aligned on mobile, centered on desktop */}
                    <div className="absolute left-5 top-0 bottom-0 w-px bg-border md:left-1/2 md:-translate-x-1/2" />

                    <div className="space-y-10 md:space-y-12">
                        {sorted.map((exp, i) => {
                            const isLeft = i % 2 === 0;

                            return (
                                <FadeIn key={`${exp.company}-${exp.role}`} delay={i * 100}>

                                    {/* Mobile: node on left, card on right */}
                                    <div className="flex items-start gap-4 md:hidden">
                                        <div className="relative z-10 shrink-0">
                                            <CompanyNode exp={exp} size="sm" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <ExperienceCard exp={exp} />
                                        </div>
                                    </div>

                                    {/* Desktop: alternating left/right cards with centered node */}
                                    <div className="hidden md:grid grid-cols-[1fr_5rem_1fr] items-center">
                                        <div className="pr-8 flex justify-end">
                                            {isLeft && <ExperienceCard exp={exp} />}
                                        </div>
                                        <div className="relative z-10 flex justify-center">
                                            <CompanyNode exp={exp} size="md" />
                                        </div>
                                        <div className="pl-8">
                                            {!isLeft && <ExperienceCard exp={exp} />}
                                        </div>
                                    </div>

                                </FadeIn>
                            );
                        })}
                    </div>
                </div>

            </div>
        </section>
    );
};
