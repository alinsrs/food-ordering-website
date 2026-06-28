import Image from "next/image";
import {getUrl} from "@/lib/helper";
import Icon from "@mdi/react";
import {mdiCart, mdiStore} from "@mdi/js";
import {ADD_ITEM_TO_CART} from "@/lib/endPoints/endPoints";
import {toast} from "react-toastify";

export default function FoodCardInRestaurant({food}) {

    const addFood = (foodId) => {

        ADD_ITEM_TO_CART(foodId).then(() => {
            toast.success('آیتم با موفقیت به سبد خرید اضافه شد.')
        }).catch(() => {
            toast.error('عملیات موفقیت آمیز نبود.')
        })
    }

    return (
        <div
            className="min-w-40 w-full h-full flex flex-col gap-6 p-4 bg-background-1 border-2 border-background-3 rounded-2xl">
            <div className="flex flex-row md:flex-col gap-6 md:gap-4">
                <div>
                    <div className="relative shrink-0 w-25 md:w-full aspect-square rounded-xl overflow-hidden">
                        <Image src={getUrl(food.image)} alt={food.name} fill
                               className="object-cover object-center"></Image>
                    </div>
                </div>
                <div className="w-full flex flex-col gap-2">
                    {/*    title*/}
                    <div>
                        <h4 className="font-bold text-sm md:text-lg">
                            {food.name}
                        </h4>
                    </div>

                    {/*    ingredients*/}
                    <div className="hidden md:block">
                        <p className="text-xs leading-5 md:leading-6">
                            {food.ingredients}
                        </p>
                    </div>

                    {/*    price*/}
                    {/*    stock*/}
                    <div className="w-full flex flex-col gap-2 text-xs md:text-sm">
                        <div className="w-full flex flex-col md:flex-row gap-1 md:px-1 text-xs">
                            <div className="w-full flex flex-col md:flex-row gap-3 md:items-center">
                             <span className="inline-flex items-center gap-2">
                                 <span className={food.discountPercent ? "line-through" : ""}>
                                    {`${food.price} ${food.discountPercent ? '' : 'تومان'}`}
                                 </span>
                                 {food.discountPercent && (<span className="p-0.75 bg-error-1/10 text-error-1 rounded">
                                    {food.discountPercent}%
                                    </span>
                                 )}
                                </span>

                                {food.discountPercent && (<span>
                                    {`${food.price - (food.price / 100 * food.discountPercent)} تومان`}
                                </span>)}
                            </div>
                        </div>
                        <div className="flex items-center gap-1">
                                <span>
                                    <Icon path={mdiStore} size={0.8}/>
                                </span>
                            <span>
                                    {food.stock}
                                </span>
                        </div>
                    </div>

                </div>
            </div>
            <div className="block md:hidden w-full">
                <p className="text-xs leading-5 md:leading-6">
                    {food.ingredients}
                </p>
            </div>

            {/*button*/}
            <div className="h-full flex flex-col justify-end">
                <button
                    className="w-full bg-primary-default p-2.5 text-sm font-bold text-text-6 rounded-md flex gap-1 items-center justify-center"
                    onClick={() => addFood(food.id)}>
                    <Icon path={mdiCart} size={0.8}/>
                    افزودن به سبد خرید
                </button>
            </div>
        </div>
    )
}