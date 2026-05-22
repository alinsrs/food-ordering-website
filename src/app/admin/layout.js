import "../globals.css";

import Providers from "@/app/providers";
import AdminAsideMenu from "@/components/admin/asideMenu/adminAsideMenu";
import AdminCheck from "@/components/admin/adminCheck";

export const metadata = {
    title: "Food ordering Admin",
    description: "Admin panel of food ordering website",
};

export default function AdminLayout({children}) {
    return (
        <>
            <AdminCheck/>
            <div className="w-full overflow-x-hidden flex grow gap-5 p-5">
                    <div className="w-1/6 min-w-fit bg-background-2 rounded-xl hidden md:block">
                        <AdminAsideMenu/>
                    </div>

                    <div
                        className="w-full overflow-x-scroll bg-background-2 rounded-xl p-5">
                        {children}
                    </div>
                </div>
        </>
    );
}
