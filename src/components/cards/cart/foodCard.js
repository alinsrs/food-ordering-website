import Image from "next/image";
import {getUrl} from "../../../lib/helper";

export default function CartFoodCard({foodItem}) {

    const food = foodItem.food;

    return (
        <div className="w-full flex flex-row gap-4">
            <div className="relative w-37.5 aspect-square rounded-lg overflow-hidden">
                <Image src={getUrl(food.image)} alt="something" fill className="w-full object-cover"></Image>
            </div>
            <div className="w-full flex flex-col justify-between items-start p-4">
                <div className="w-full flex flex-row justify-between items-center">
                    <h3 className="font-bold text-lg">
                        {food.name}
                    </h3>
                    <strong>
                        <span className={`text-lg ${food.discountPercent ? 'line-through' : 'font-bold'}`}>
                        {food.price}
                        </span>
                        {' '}
                        {!food.discountPercent && <span>
                            {' '}
                            تومان
                        </span>}
                        {food.discountPercent && <span className="p-1 bg-error-1/10 text-error-1 rounded decoration-0">
                            {' '}
                            {food.discountPercent}%
                        </span>}
                    </strong>
                </div>

                <div className="w-full flex flex-row justify-between items-center">
                    <span className="p-1.5 rounded-full bg-background-3">
                        {food.slug}
                    </span>
                    {food.discountPercent && (
                        <span className={`font-bold`}>
                        {food.price - (food.price * food.discountPercent / 100)} تومان
                    </span>
                    )}
                </div>
            </div>
        </div>
    )
}