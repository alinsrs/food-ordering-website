import Image from "next/image";
import Link from "next/link";
import {getUrl} from "@/lib/helper";

export default function RestaurantsListCard({restaurants}) {


    return (
        <>
            {restaurants.map((restaurant) => (
                <div key={restaurant.id} className="w-full flex">
                    <Link key={restaurant.id} href={`/restaurants/${restaurant.slug}`}
                          className="relative flex flex-col items-center justify-start w-full max-w-80 bg-background-1
                          rounded-lg overflow-auto border border-text-6/10 shadow">
                        <div className="w-full aspect-square relative">
                            <Image src={getUrl(restaurant.logo)} alt={restaurant.name} fill className="object-cover object-center"></Image>
                        </div>

                        <div className="w-full flex flex-col gap-4 p-4 items-start">
                            <h3 className="text-text-6 font-bold text-base">{restaurant.name} </h3>
                            <p className="text-text-5/80 text-sm min-h-10">{restaurant.about}</p>
                        </div>
                    </Link>
                </div>))}
        </>
    )
}