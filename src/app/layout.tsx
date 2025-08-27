import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';

import { Header } from '@/components/Header';
import { ThemeProvider } from '@/components/theme-provider';

import './globals.css';

// const jetbrains = JetBrains_Mono({ subsets: ['latin'] });
const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'vinod - software engineer',
    description:
        'a Software Engineer focused on building powerful scalable backend systems while delivering clean purposeful frontends that make complex functionality feel effortless',
    icons: {
        icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark">
            <body className={`${inter.className} bg-black text-white`}>
                <ThemeProvider
                    attribute="class"
                    defaultTheme="dark"
                    forcedTheme="dark"
                    enableSystem={false}
                    disableTransitionOnChange
                >
                    <Header />
                    {children}
                </ThemeProvider>
            </body>
        </html>
    );
}
