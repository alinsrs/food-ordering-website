import "../globals.css";

import SellerAsideMenu from "@/components/seller/sellerAsideMenu";
import SellerLayoutProvider from "@/components/seller/layout/sellerLayoutProvider";

export const metadata = {
    title: "Sellers Page",
    description: "A food ordering website developed with next js.",
};

export default function SellerLayout({children}) {

    return (
        <html lang="fa">
        <body
            className="dark bg-background-1 text-text-6 min-h-screen" style={{direction: "rtl"}}
        >
        <SellerLayoutProvider>
            <div className="w-full flex grow gap-5 p-5">
                <div className="w-1/6 bg-background-2 rounded-xl hidden md:block">
                    <SellerAsideMenu/>
                </div>

                <div
                    className="w-full bg-background-2 rounded-xl p-5">
                    {children}
                </div>
            </div>
        </SellerLayoutProvider>
        </body>
        </html>
    )
}