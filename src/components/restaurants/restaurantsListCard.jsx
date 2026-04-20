import Image from "next/image";
import Link from "next/link";

export default function RestaurantsListCard({restaurants}) {


    return (
        <>
            {restaurants.map((restaurant) => (<div key={restaurant.id} className="w-full flex justify-center items-center">
                <Link key={restaurant.id} href={`/restaurants/${restaurant.id}`}
                      className="relative flex flex-col items-center justify-center w-full max-w-80 bg-background-1 rounded-lg overflow-auto border border-text-6/10 shadow">
                    <div className="w-full aspect-square relative">
                        <Image src={restaurant.image} alt={restaurant.name} fill></Image>
                    </div>

                    <div className="w-full flex flex-col gap-4 p-4 items-start">
                        <h3 className="text-text-6 font-bold text-xl">{restaurant.name} </h3>
                        <p className="text-text-5/80 text-sm">{restaurant.about}</p>
                        <span className="px-2 py-1 rounded-md bg-primary-default/10 text-primary-default">
                        {restaurant.category}
                    </span>
                    </div>
                </Link>
            </div>))}
        </>
    )
}