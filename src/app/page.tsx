import { Github, Linkedin, Mail } from 'lucide-react';

import Blog from '@/components/blog/Blog';
import Contact from '@/components/contact/Contact';
import Projects from '@/components/projects/Project';
import WorkExperience from '@/components/work/WorkSection';

export default function Home() {
    return (
        <main className="min-h-screen px-4 py-20 font-mono text-gray-200 md:px-24">
            {/* Hero Section */}
            <section
                id="about"
                className="scroll-mt-36 text-center md:text-left"
            >
                <div className="flex flex-col pb-8 md:flex-row md:items-start md:justify-between">
                    <h1 className="text-3xl font-bold text-white sm:text-4xl md:w-1/3 md:text-6xl">
                        <div className="mb-4 flex justify-center md:justify-start">
                            Hello
                            <img
                                src="/chat-smile-2.svg"
                                alt="smile"
                                className="ml-1.5 h-6 w-6"
                            />
                        </div>
                        I&apos;m Vinod
                    </h1>
                    <div className="mt-6 text-lg leading-relaxed sm:text-xl md:mt-0 md:w-2/3 md:text-2xl">
                        <div>
                            a Software Engineer focused on building powerful,
                            scalable backend systems while delivering clean,
                            purposeful frontends that make complex functionality
                            feel effortless
                        </div>
                    </div>
                </div>

                {/* Social Links */}
                <div className="mt-8 flex justify-center gap-6 md:justify-start">
                    <a
                        href="https://github.com/vinodvk00"
                        target="_blank"
                        className="transition hover:text-white"
                    >
                        <Github size={24} />
                    </a>
                    <a
                        href="https://linkedin.com/in/iamvinod00/"
                        target="_blank"
                        className="transition hover:text-white"
                    >
                        <Linkedin size={24} />
                    </a>
                    <a
                        href="mailto:vinodkumar197904@gmail.com"
                        className="transition hover:text-white"
                    >
                        <Mail size={24} />
                    </a>
                </div>
            </section>

            <div className="space-y-16 md:space-y-24">
                <Projects />
                <WorkExperience />
                <Blog />
                <Contact />
            </div>
        </main>
    );
}
