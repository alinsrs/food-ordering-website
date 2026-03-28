import "../globals.css";
import Providers from "@/app/providers";


import UserPanelWrapper from "@/components/user/userPanelWrapper";

export const metadata = {
    title: "Food ordering User",
    description: "User panel of food ordering website",
};

export default function AdminLayout({addresses, orders, profile, dashboard}) {

    return (

        <Providers>
            <div>
                <UserPanelWrapper
                    addressesComponent={addresses}
                    ordersComponent={orders}
                    profileComponent={profile}
                    dashboardComponent={dashboard}
                />

            </div>
        </Providers>

    );
}
