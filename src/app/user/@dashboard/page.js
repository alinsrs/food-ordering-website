
import IconSection from "@/components/user/dashboard/iconSection";
import LastOrders from "@/components/user/dashboard/lastOrders";
import LikedRestaurantsSection from "@/components/user/dashboard/likedRestaurantsSection";
import SpecialOfferFoodsSection from "@/components/user/dashboard/SpecialOfferFoodsSection";

export default function userDashboard() {
    return (
        <div className="w-full flex flex-col gap-10 p-3">

            <div className="w-full">
                <h3 className="text-2xl font-bold">
                    داشبورد
                </h3>
            </div>

            {/*box icons*/}
            <IconSection />

            {/*Last orders*/}
            <LastOrders />

            {/*liked restaurants*/}
            <LikedRestaurantsSection />

            {/*special offer foods*/}
            <SpecialOfferFoodsSection />
        </div>
    )
}