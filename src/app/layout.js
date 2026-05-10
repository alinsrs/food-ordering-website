import "./globals.css";

import Providers from "@/app/providers";

import LayoutClientWrapper from "@/components/main/LayoutClientWrapper";

export const metadata = {
    title: "Food Ordering Website",
    description: "A food ordering website developed with next js.",
};

export default function RootLayout({children}) {


    return (
        <html lang="fa">
        <body
            className="dark bg-background-1 text-text-6 min-h-screen" style={{direction: "rtl"}}
        >
        <Providers>
            <LayoutClientWrapper>
                {children}
            </LayoutClientWrapper>
        </Providers>
        </body>
        </html>
    );
}
