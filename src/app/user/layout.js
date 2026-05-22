import "../globals.css";
import Providers from "@/app/providers";


import UserPanelWrapper from "@/components/user/userPanelWrapper";
import UserCheck from "@/components/user/userCheck";

export const metadata = {
    title: "Food ordering User",
    description: "User panel of food ordering website",
};

export default function UserLayout({children, addresses, orders, profile, dashboard}) {

    return (

        <>
            <UserCheck/>
            <div>
                {children}
                <UserPanelWrapper
                    addressesComponent={addresses}
                    ordersComponent={orders}
                    profileComponent={profile}
                    dashboardComponent={dashboard}
                />

            </div>
        </>
    );
}
