"use client";

import {useEffect, useState} from "react";

import Modal from "@/components/Modal";
import RestaurantsList from "@/components/admin/restaurants/RestaurantsList";
import RestaurantsForm from "@/components/admin/restaurants/RestaurantsForm";
import {GET_RESTAURANTS} from "@/lib/endPoints/endPoints";

export default function AdminSellersPage() {
    const [restaurants, setRestaurants] = useState([]);
    const [formMode, setFormMode] = useState("create");
    const [formOpen, setFormOpen] = useState(false);
    const [selectedRestaurant, setSelectedRestaurant] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);
    const [errorMsg, setErrorMsg] = useState(null);

    const fetchRestaurants = async () => {
        try {
            setLoading(true);
            const data = await GET_RESTAURANTS();
            setRestaurants(data.data);
        } catch (err) {
            setError(err);
            console.log(err);
            setErrorMsg(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRestaurants();
    }, []);

    const createRestaurantHandler = () => {
        setSelectedRestaurant(null);
        setFormMode("create");
        setFormOpen(true);
    };

    const editRestaurantHandler = (restaurant) => {
        setSelectedRestaurant(restaurant);
        setFormMode("edit");
        setFormOpen(true);
    };

    return (
        <>
            <div className="w-full mx-auto flex flex-col gap-4">

                <div className="w-full p-2">
                    <h1 className="text-2xl font-bold text-text-6">
                        فروشنده ها
                    </h1>
                </div>
                <div>
                    <button
                        className="float-end px-3 py-2 bg-primary-default rounded-md text-text-6 cursor-pointer font-bold"
                        onClick={createRestaurantHandler}
                    >
                        افزودن رستوران
                    </button>
                </div>

                <div className="min-w-50">
                    {loading && <div className="text-center text-3xl font-bold">در حال دریافت لیست رستوران ها</div>}

                    {error &&
                        <div className="w-full">
                            <div className="text-center text-3xl font-bold text-error-1 p-2">خطا در دریافت اطلاعات</div>
                            <p>{errorMsg.error}</p>
                        </div>}

                    {!loading && !error && (
                        <RestaurantsList
                            restaurants={restaurants}
                            editRestaurantHandler={editRestaurantHandler}
                            fetchRestaurants={fetchRestaurants}
                        />
                    )}
                </div>

                <Modal
                    isOpen={formOpen}
                    onClose={() => {
                        setFormOpen(false);
                        setSelectedRestaurant(null);
                    }}
                    title="اطلاعات رستوران"
                    className="max-w-md"
                >
                    <RestaurantsForm
                        mode={formMode}
                        initialData={selectedRestaurant}
                        setFormOpen={setFormOpen}
                        refreshRestaurants={fetchRestaurants}
                        key={selectedRestaurant?.id || "create"}
                    />
                </Modal>

            </div>
        </>
    );
}
