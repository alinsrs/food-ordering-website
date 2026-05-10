import RestaurantsListCard from "@/components/restaurants/restaurantsListCard";

export default function RestaurantsListPage() {

    const restaurants = [
        {
            id: 1,
            image: '/foodPicture.png',
            name: 'رستوران ۱',
            about: 'انواع فست فود',
            category: 'فست فود',
        },
        {
            id: 2,
            image: '/foodPicture.png',
            name: 'رستوران ۲',
            about: 'انواع کباب و دیزی',
            category: 'سنتی',
        },
        {
            id: 3,
            image: '/foodPicture.png',
            name: 'رستوران ۳',
            about: 'انواع ماهی و خورش',
            category: 'ایرانی',
        },
        {
            id: 4,
            image: '/foodPicture.png',
            name: 'رستوران ۴',
            about: 'انواع سوشی و نودل',
            category: 'آسیای شرقی',
        },
    ]


    return (
        <div>
            this is a restaurants list page
            <div className="w-full max-w-480 mx-auto flex justify-center items-center">
                <div className="w-[80%] grid grid-cols-4 justify-center items-center gap-4">
                    <RestaurantsListCard restaurants={restaurants}> </RestaurantsListCard>
                </div>
            </div>
        </div>
    );
}
