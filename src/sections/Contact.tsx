import { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { Button } from '../components/Button';
import { FadeIn } from '../components/FadeIn';

const contactInfo = [
    { icon: Mail, label: 'Email', value: 'aelexaquino@gmail.com' },
    { icon: MapPin, label: 'Location', value: 'Davao City, Philippines' },
];

type Status = 'idle' | 'sending' | 'success' | 'error';

const inputClass =
    'w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow';

export const Contact = () => {
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState<Status>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        if (status === 'error') setStatus('idle');
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        try {
            const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
            const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
            const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

            await emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                { from_name: form.name, from_email: form.email, message: form.message },
                EMAILJS_PUBLIC_KEY,
            );
            setStatus('success');
            setForm({ name: '', email: '', message: '' });
        } catch {
            setStatus('error');
        }
    };

    return (
        <section id="contact" className="flex items-center">
            <div className="container max-w-6xl mx-auto px-6 pt-8">

                <FadeIn>
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-primary mb-2">Contact</h2>
                        <div className="w-10 h-1 bg-primary rounded-full mx-auto mt-1 mb-3" />
                        <p className="text-lg text-muted-foreground">Need to get in touch? Here's how you can reach me.</p>
                    </div>
                </FadeIn>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">

                    {/* Contact info card */}
                    <FadeIn delay={100} className="flex flex-col gap-6 bg-secondary border border-border rounded-xl p-6">
                        <div>
                            <h3 className="text-lg font-semibold text-foreground">Let's talk</h3>
                            <p className="text-sm text-muted-foreground mt-1">
                                Have a project in mind? I'ld love to hear about it! Fill out the form or reach me directly.
                            </p>
                        </div>
                        <div className="flex flex-col gap-4">
                            {contactInfo.map(({ icon: Icon, label, value }) => (
                                <div key={label} className="flex items-center gap-3">
                                    <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                        <Icon size={16} className="text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-muted-foreground">{label}</p>
                                        <p className="text-sm font-medium text-foreground">{value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </FadeIn>

                    {/* Contact form card */}
                    <FadeIn delay={200} className="bg-secondary border border-border rounded-xl p-6">
                        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="name" className="text-sm font-medium text-foreground">Name</label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    required
                                    placeholder="Your name"
                                    value={form.name}
                                    onChange={handleChange}
                                    className={inputClass}
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="email" className="text-sm font-medium text-foreground">Email</label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    required
                                    placeholder="your@email.com"
                                    value={form.email}
                                    onChange={handleChange}
                                    className={inputClass}
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="message" className="text-sm font-medium text-foreground">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    required
                                    rows={5}
                                    placeholder="What's on your mind?"
                                    value={form.message}
                                    onChange={handleChange}
                                    className={`${inputClass} resize-none`}
                                />
                            </div>

                            {status === 'success' && (
                                <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
                                    <CheckCircle size={15} />
                                    Message sent! I'll get back to you soon.
                                </div>
                            )}
                            {status === 'error' && (
                                <div className="flex items-center gap-2 text-sm text-destructive">
                                    <AlertCircle size={15} />
                                    Something went wrong. Please try again.
                                </div>
                            )}

                            <Button
                                type="submit"
                                variant="primary"
                                disabled={status === 'sending'}
                                className="inline-flex items-center justify-center gap-2 w-full disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                <Send size={14} />
                                {status === 'sending' ? 'Sending…' : 'Send Message'}
                            </Button>
                        </form>
                    </FadeIn>

                </div>
            </div>
        </section>
    );
};
