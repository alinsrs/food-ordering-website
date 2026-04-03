import FoodGrid1 from "@/components/cards/FoodGrid1";

export default function SpecialOfferFoodsSection() {

    return (
        <div className="w-full flex flex-col gap-4">
            <h3 className="font-bold text-xl text-text-6 mr-4">
                پیشنهادات ویژه امروز
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 justify-center items-center">
                <div className="flex justify-center items-center">
                    <FoodGrid1></FoodGrid1>
                </div>
                <div className="flex justify-center items-center">
                    <FoodGrid1></FoodGrid1>
                </div>
                <div className="flex justify-center items-center">
                    <FoodGrid1></FoodGrid1>
                </div>
                <div className="flex justify-center items-center">
                    <FoodGrid1></FoodGrid1>
                </div>
            </div>
        </div>
    )
}