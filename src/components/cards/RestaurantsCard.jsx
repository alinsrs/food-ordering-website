import Image from "next/image";
import Link from "next/link";

export default function RestaurantsCard({restaurant}) {
    return (
        <Link href={`/restaurants/${restaurant.id}`} className="w-full max-w-80">
            <div
                className="w-full max-w-80 bg-background-3 rounded-xl shadow overflow-hidden flex flex-col items-center justify-center p-4">
                <div className="w-full aspect-square rounded-lg relative">
                    <Image src={restaurant.imageSource} alt={restaurant.name} fill={true}></Image>
                </div>
                <div className="flex justify-center items-center">
                    <h4 className="font-bold text-lg leading-tight whitespace-nowrap">
                        {restaurant.name}
                    </h4>
                </div>
            </div>
        </Link>
    )
}