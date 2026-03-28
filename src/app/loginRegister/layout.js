import "../globals.css";
import Providers from "@/app/providers";


export const metadata = {
    title: "Food Ordering Website login",
    description: "A food ordering website developed with next js.",
};

export default function SimpleLayout({children}) {
    return (
        <>
            <Providers>
                {children}
            </Providers>
        </>
    );
}
