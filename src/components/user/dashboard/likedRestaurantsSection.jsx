import RestaurantsCard from "@/components/cards/RestaurantsCard";

export default function LikedRestaurantsSection() {

    const likedRestaurants = [
        {
            id: 1,
            name: 'مهدی هیلا',
            imageSource: "/image.png"
        },
        {
            id: 2,
            name: 'فرزاد چیترا',
            imageSource: "/image.png"
        },
        {
            id: 3,
            name: 'توسکا',
            imageSource: "/image.png"
        },
        {
            id: 4,
            name: 'بمب جلال',
            imageSource: "/image.png"
        },
    ]

    return (
        <div className="w-full flex flex-col gap-4">
            <h3 className="text-xl font-bold text-text-6 mr-4">
                رستوران های مورد علاقه
            </h3>
            <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 justify-center items-center gap-4">
                {likedRestaurants.map((restaurant, index) => (
                    <div key={restaurant.id} className="w-full flex items-center justify-center">
                        <RestaurantsCard restaurant={restaurant}/>
                    </div>
                ))}
            </div>
        </div>
    )
}