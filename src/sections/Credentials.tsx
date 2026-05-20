import { ExternalLink } from 'lucide-react';
import { credentials } from '../portfolio';
import { Button } from '../components/Button';
import { FadeIn } from '../components/FadeIn';

type Credential = (typeof credentials)[number];

const CredentialCard = ({ cred }: { cred: Credential }) => (
    <div className="rounded-xl border border-border p-5 bg-secondary flex flex-col gap-3 h-full">
        <span className="text-xs px-2.5 py-1 rounded-full bg-primary text-primary-foreground font-medium w-fit">
            {cred.type}
        </span>
        <div className="flex flex-col gap-1 flex-1">
            <h3 className="font-semibold text-foreground text-base leading-snug">{cred.title}</h3>
            <p className="text-sm font-medium text-primary mt-0.5">{cred.institution}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{cred.date}</p>
        </div>
        {cred.credentialLink && (
            <div className="pt-1">
                <Button variant="primary" link={cred.credentialLink} newTab className="inline-flex items-center gap-1.5">
                    <ExternalLink size={13} />
                    View Credential
                </Button>
            </div>
        )}
    </div>
);

export const Credentials = () => (
    <section id="credentials" className="flex items-center bg-secondary/40">
        <div className="container max-w-6xl mx-auto px-6 py-16">

            <FadeIn>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-primary mb-2">Credentials</h2>
                    <div className="w-10 h-1 bg-primary rounded-full mx-auto mt-1 mb-3" />
                    <p className="text-lg text-muted-foreground">Education and Certifications I have earned</p>
                </div>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {credentials.map((cred, i) => (
                    <FadeIn key={`${cred.title}-${cred.institution}`} delay={i * 100}>
                        <CredentialCard cred={cred} />
                    </FadeIn>
                ))}
            </div>

        </div>
    </section>
);
