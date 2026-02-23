import "../globals.css";
import Providers from "@/app/providers";

export const metadata = {
  title: "Food ordering Admin",
  description: "Admin panel of food ordering website",
};

export default function AdminLayout({ children }) {
    return (
        <html lang="fa">
        <body
            className="dark bg-background-1 text-text-6" style={{direction: "rtl"}}
        >
        <Providers>
            {children}
        </Providers>
        </body>
        </html>
    );
}
