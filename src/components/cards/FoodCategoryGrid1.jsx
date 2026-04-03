export default function FoodCategoryGrid1() {
    return (
        <div className="w-full max-w-80 aspect-square relative bg-transparent rounded-md flex items-end cursor-pointer">
            <div className="w-full aspect-video bg-primary-default rounded-md z-20 relative">
                <img src="/image.png" alt="food" className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] z-30"/>

                <div
                    className="bg-text-6 text-nowrap rounded-md text-text-1 absolute bottom-0 left-1/2 -translate-x-1/2 z-30 py-2 px-3 translate-y-1/2">
                    غذای اصلی
                </div>
            </div>
        </div>
    )
}