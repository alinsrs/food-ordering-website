import "../globals.css";

import SellerAsideMenu from "@/components/seller/sellerAsideMenu";
import SellerLayoutProvider from "@/components/seller/layout/sellerLayoutProvider";
import SellerCheck from "@/components/seller/sellerCheck";

export const metadata = {
    title: "Sellers Page",
    description: "A food ordering website developed with next js.",
};

export default function SellerLayout({children}) {

    return (
        <>
            <SellerCheck/>
            <SellerLayoutProvider>
                <div className="w-full flex grow gap-5 p-5">
                    <div className="w-1/6 min-w-fit bg-background-2 rounded-xl hidden md:block">
                        <SellerAsideMenu/>
                    </div>

                    <div
                        className="w-full bg-background-2 rounded-xl p-5">
                        {children}
                    </div>
                </div>
            </SellerLayoutProvider>
        </>

    )
}