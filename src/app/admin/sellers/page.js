"use client"

import {useState} from "react";
import Modal from "@/components/Modal";
import RestaurantsList from "@/components/admin/restaurants/RestaurantsList";
import RestaurantsForm from "@/components/admin/restaurants/RestaurantsForm";

export default function AdminSellersPage() {
    const [formMode, setFormMode] = useState({});
    const [formOpen, setFormOpen] = useState(false);
    const [selectedRestaurant, setSelectedRestaurant] = useState(null);

    const createRestaurantHandler = () => {
        setFormOpen(true);
        setFormMode("create")
    };

    const editRestaurantHandler = (restaurant) => {
        setSelectedRestaurant(restaurant);
        setFormMode("edit");
        setFormOpen(true);
    };
    return (

        <div>
            this is a admin sellers list page
            <div className="flex flex-col my-10 gap-4">
                <div className="w-[80%] mx-auto">
                    <button
                        className="float-end px-3 py-2 bg-primary-default rounded-md text-text-6 cursor-pointer font-bold"
                        onClick={createRestaurantHandler}>
                        افزودن دسته بندی
                    </button>
                </div>
                <div className="mx-auto w-[80%]">
                    <RestaurantsList editRestaurantHandler={editRestaurantHandler}
                                  restaurants={[
                                      {
                                          id: 1,
                                          title: "فست فود",
                                          image: "/image.png",
                                          about:
                                              "انواع غذاهای سریع و خوشمزه شامل برگر، پیتزا و ساندویچ.",
                                          address: "تبریز، ولیعصر، خیابان پروین اعتصامی، پلاک ۳",
                                          phoneNumber: "09144787269",

                                          status: "active",
                                      },
                                      {
                                          id: 2,
                                          title: "پیتزا",
                                          image: "/foodPicture.png",
                                          about:
                                              "پیتزاهای ایتالیایی با مواد تازه و طعم خاص.",
                                          address: "تبریز، منظریه، سلیمان خاطر، روبروی آتش نشانی",
                                          phoneNumber: "09144787269",
                                          status: "inactive",
                                      },
                                  ]}
                    />
                </div>

                <Modal isOpen={formOpen}
                       onClose={() => {
                           setFormOpen(false);
                           setSelectedRestaurant(null);
                       }}
                       title="اطلاعات رستوران"
                       className="max-w-md">
                    <RestaurantsForm mode={formMode}
                                  key={selectedRestaurant?.id || "create"}
                                  initialData={selectedRestaurant}
                    ></RestaurantsForm>
                </Modal>
            </div>
        </div>
    );
}
