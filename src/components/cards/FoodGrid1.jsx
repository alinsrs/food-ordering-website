import Icon from "@mdi/react";
import {mdiHeartOutline, mdiStar} from "@mdi/js";

export default function FoodGrid1() {

    const haveDiscount = true

    return (
        <div
            className="min-w-40 w-full max-w-80 aspect-video bg-background-1 border border-background-3 shadow rounded-xl overflow-x-clip">
            <img src="/foodPicture.png" className="w-full rounded-t-xl"/>
            <div className="w-full flex flex-col gap-6 bg-background-1 rounded-xl p-3">
                <h3 className="text-xl text-text-6 font-bold mx-auto">
                    پیتزا قارچ
                </h3>

                {/*first row info*/}
                <div className="flex bg-background-1 rounded-md items-center justify-between">
                    {/*wishList*/}
                    <div className="flex items-center gap-1 text-xs">
                        <Icon path={mdiHeartOutline} size={0.8}></Icon>
                        افزودن به علاقمندی‌ها
                    </div>

                    {/*price if discount*/}
                    {haveDiscount && (
                        <div className="flex gap-1 text-xs items-center justify-between">
                            {/*price before discount*/}
                            <div className="p-1 text-text-5/80 line-through">215,000</div>

                            {/*discount percent*/}
                            <div className="p-1 bg-error-1/10 text-error-1 rounded-md">25%</div>
                        </div>
                    )}
                </div>

                {/*   second row info */}
                <div className="flex bg-background-1 rounded-md items-center justify-between text-xs">
                    {/*rating*/}
                    <div className="flex gap-1 items-center p-1 text-text-5/80">
                        <Icon path={mdiStar} className="text-warning-1" size={0.8}></Icon>
                        <span>4</span>
                        <span>(۳۲ امتیاز)</span>
                    </div>

                    {/*price after discount*/}
                    <div className="text-lg">
                        {haveDiscount ? "175,000 تومان" : "215,000 تومان"}
                    </div>
                </div>
                <button className="px-4 py-2 rounded-md bg-primary-default font-bold">
                    افزودن به سبد خرید
                </button>
            </div>
        </div>
    )
}