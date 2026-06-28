"use client"

import {GET_RESTAURANT_DETAILS_UI, GET_RESTAURANT_MENUS_UI} from "@/lib/endPoints/endPoints";
import React, {useEffect, useState} from "react";
import Tabs from "@/components/tabs";
import RestaurantFoodSection from "@/components/ui/restaurants/restaurantFoodSection";

export default function RestaurantPage({params}) {

    const [restaurant, setRestaurant] = useState({});
    const [menus, setMenus] = useState([]);
    const [activeMenuSlug, setActiveMenuSlug] = useState(null); // State for the selected tab

    const { slug } = React.use(params);

    useEffect(() => {
        GET_RESTAURANT_DETAILS_UI(slug).then(res => setRestaurant(res));
        GET_RESTAURANT_MENUS_UI(slug).then(res => {
            setMenus(res.data);

            setActiveMenuSlug(prev =>
                prev ?? res.data?.[0]?.slug
            );
        });
    }, [slug]);

    // 1. Prepare data for the Tabs component
    const menuTabs = menus.map((menu) => ({
        slug: menu.slug,
        label: menu.name // Assuming each menu has a 'name' field
    }));

    // 2. Find the currently active menu data to display its content
    const activeMenuData = menus.find((m) => m.slug === activeMenuSlug);

    console.log(activeMenuSlug)

    return (
        <div className="w-full flex justify-center">
            <div className="w-8/10 bg-background-2 rounded-xl p-8 flex flex-col gap-10">
                <div className="flex flex-col gap-8">
                    <h2 className="text-2xl font-bold">
                        {restaurant?.name}
                    </h2>
                    <div className="flex flex-wrap gap-8">
                        {(restaurant?.about) && (<div className="w-full flex flex-col gap-2">
                                <strong>
                                    درباره رستوران :
                                </strong>
                                <p>
                                    {restaurant.about}
                                </p>
                            </div>
                        )}
                        {(restaurant?.phoneNumber) && (<div className="flex gap-2">
                            <strong>
                                شماره تماس :
                            </strong>
                            <p>
                                {restaurant.phoneNumber}
                            </p>
                        </div>)}

                        {(restaurant?.status) && (<div className="flex gap-2">
                            <strong>وضعیت رستوران :</strong>
                            <p>
                                {restaurant.status === "ENABLED" ? 'فعال' : 'غیرفعال'}
                            </p>
                        </div>)}
                    </div>

                    {(restaurant?.address) && (<div className="flex gap-2">
                        <strong>نشانی رستوران :</strong>
                        <p>
                            {restaurant.address.province}، {restaurant.address.city}، {restaurant.address.address}،
                            پلاک {restaurant.address.number}
                        </p>
                    </div>)}
                    {(restaurant?.address) && (<div className="flex gap-2">
                        <strong>کد پستی :</strong>
                        <p>
                            {restaurant.address.postalCode}
                        </p>
                    </div>)}

                </div>

                <div className="w-full flex flex-col gap-3">
                    <h3 className="text-xl font-bold">
                        منو ها
                    </h3>
                    <Tabs
                        tabs={menuTabs}
                        activeSlug={activeMenuSlug}
                        onChange={setActiveMenuSlug}
                    />

                    {activeMenuData && (
                        <RestaurantFoodSection
                            restaurantSlug={slug}
                            menuSlug={activeMenuSlug}
                        />
                    )}
                </div>
            </div>
        </div>
    );
}