import { ChevronRight, ExternalLink } from 'lucide-react';

export const WorkExperience = () => {
    return (
        <section id="experience" className="w-full md:max-w-[70%]">
            <h2 className="mb-6 text-sm text-gray-500">~/work/experience</h2>

            {/* Using the native HTML <details> element for a JS-free accordion */}
            <details className="group" open>
                <summary className="flex w-full cursor-pointer list-none flex-col items-start gap-1 text-left transition-colors hover:text-white md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-2 text-lg font-semibold text-white md:text-xl">
                        <ChevronRight
                            size={20}
                            className="transform text-gray-400 transition-transform group-open:rotate-90"
                        />
                        <span className="font-medium whitespace-nowrap text-white">
                            Software Engineer (Intern)
                        </span>
                    </div>
                    <span className="pl-8 text-sm text-gray-400 md:shrink-0">
                        April 2025 - June 2025
                    </span>
                </summary>

                <div className="mt-4 ml-4 space-y-4 pt-2 pl-8">
                    <div className="flex items-center gap-2">
                        <a
                            href="https://www.linkedin.com/company/pangea-tech/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-blue-400 hover:underline"
                        >
                            Pangea Tech
                            <ExternalLink size={14} />
                        </a>
                        <span className="text-gray-500">•</span>
                        <span className="text-sm text-gray-400">
                            Bengaluru, India
                        </span>
                    </div>

                    <div className="space-y-4 leading-relaxed text-gray-300">
                        <p>
                            Collaborated on full-stack architecture, gaining
                            valuable experience in backend-frontend integration
                            patterns and API consumption strategies.
                        </p>

                        <div>
                            <p className="mb-2 font-medium text-white">
                                Key Highlights:
                            </p>
                            <ul className="ml-4 list-disc space-y-2 text-gray-300">
                                <li>
                                    Developed a RAG-based system to generate
                                    intelligent job description templates by
                                    analyzing historical JD data, improving HR
                                    efficiency.
                                </li>
                                <li>
                                    Built RESTful APIs with NestJS, implementing
                                    MVC architecture, JWT authentication, and
                                    MongoDB integration.
                                </li>
                                <li>
                                    Gained hands-on experience with backend
                                    practices including API design, auth flows,
                                    and database schema design.
                                </li>
                                <li>
                                    Developed a complete job portal frontend
                                    using React and TypeScript with resume
                                    parsing and admin dashboards.
                                </li>
                            </ul>
                        </div>

                        <div>
                            <p className="mb-2 font-medium text-white">
                                Technologies Used:
                            </p>
                            <p className="text-gray-300">
                                React, TypeScript, NestJS, MongoDB, RAG (AI)
                            </p>
                        </div>
                    </div>
                </div>
            </details>
        </section>
    );
};

export default WorkExperience;
