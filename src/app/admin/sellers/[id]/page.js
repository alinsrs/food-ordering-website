import MenuSection from "@/components/admin/restaurants/menu/menuSection";

export default async function AdminSellerPage({params}) {

    const { id } = await params;

    return (
        <div className="w-full">
            <div className="min-h-50 rounded-xl mx-auto flex flex-col p-6 gap-4">

                <h1 className="text-2xl font-bold text-text-6">
                    نام رستوران
                </h1>

                {/*restaurant details Section*/}
                <div className="w-full ">
                    <form>
                        {/* TODO */}
                    </form>
                </div>

                {/*restaurant menu*/}
                <div className="w-full">
                    <MenuSection restaurantId={id} />
                </div>

            </div>
        </div>
    );
}
