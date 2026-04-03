"use client";

import {useState} from "react";

import AsideNav from "@/components/user/aside-nav";

export default function UserPanelWrapper({ addressesComponent, ordersComponent, profileComponent, dashboardComponent }) {

    const [activeView, setActiveView] = useState('dashboard');

    return (
        <div className="w-[90%] xl:w-[80%] max-w-480 mx-auto bg-background-2 rounded-lg drop-shadow flex flex-col md:flex-row">
            <div className="w-full min-w-60 md:flex-1">
                <AsideNav activeView={activeView} onViewChanged={setActiveView}></AsideNav>
            </div>

            <div className="w-full p-4">
                <main>
                    {activeView === "dashboard" && dashboardComponent}
                    {activeView === "profile" && profileComponent}
                    {activeView === "orders" && ordersComponent}
                    {activeView === "addresses" && addressesComponent}
                </main>
            </div>

        </div>
    )
}