export const Contact = () => {
    return (
        <section
            id="contact"
            className="mb-12 w-full scroll-mt-36 md:max-w-[80%]"
        >
            <h2 className="mb-6 text-sm text-gray-500">
                ~/contact/get-in-touch
            </h2>

            <div className="space-y-4 text-lg leading-relaxed text-gray-200 md:text-xl">
                <div>
                    Do you have a project in mind? Or would like to colab? Feel
                    free to contact me. You can find me at various places around
                    the web, including{' '}
                    <span className="group relative inline-block">
                        <a
                            href="https://linkedin.com/in/iamvinod00/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:underline"
                        >
                            LinkedIn
                        </a>

                        {/* Hover Card images - hidden on mobile for better UX */}
                        <div className="absolute bottom-full left-0 z-10 mb-2 hidden w-[40vw] max-w-xs scale-0 transform opacity-0 transition-all duration-300 ease-out group-hover:block group-hover:scale-100 group-hover:opacity-100 md:max-w-md">
                            <div className="group/image relative overflow-hidden rounded-lg border border-gray-700">
                                <img
                                    src="./media/linkedin-profile-preview-mobile.webp"
                                    alt="LinkedIn Profile - Slanted"
                                    className="h-full w-full object-cover object-top transition-all duration-500 ease-in-out group-hover/image:opacity-0"
                                    loading="lazy"
                                />
                                <div className="scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800 absolute inset-0 overflow-y-auto opacity-0 transition-all duration-500 ease-in-out group-hover/image:opacity-100">
                                    <img
                                        src="./media/linkedin-profile-preview-mobile-vertical.webp"
                                        alt="LinkedIn Profile - Vertical (Scrollable)"
                                        className="w-full object-cover object-top"
                                        loading="lazy"
                                    />
                                </div>
                            </div>
                        </div>
                    </span>{' '}
                    and{' '}
                    <a
                        href="https://x.com/iamvinod0"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-red-400 hover:underline"
                    >
                        X (Twitter)
                    </a>
                    . Or send me an email at{' '}
                    <a
                        href="mailto:vinodkumar197904@gmail.com"
                        className="text-blue-400 hover:underline"
                    >
                        vinodkumar197904@gmail.com
                    </a>
                    .
                </div>
            </div>
        </section>
    );
};

export default Contact;
