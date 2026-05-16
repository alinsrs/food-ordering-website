"use client";

import React, {useEffect, useState} from "react";
import Modal from "@/components/Modal";
import SellerFoodForm from "@/components/seller/foods/sellerFoodForm";
import {
    GET_CURRENT_USER,
    SELLER_GET_CATEGORIES,
    SELLER_GET_FOODS,
    SELLER_GET_MENU_DETAILS
} from "@/lib/endPoints/endPoints";
import SellerCreateFoodButton from "@/components/seller/foods/sellerCreateFoodButton";
import SellerFoodsList from "@/components/seller/foods/foodsList";
import {useSelector} from "react-redux";


export default function SellerCategoryPage({params}) {

    const {menuId} = React.use(params);

    const [currentUser, setCurrentUser] = useState(null);
    const [categoriesWithFoods, setCategoriesWithFoods] = useState([])
    const [menuDetails, setMenuDetails] = useState({})
    const restaurantId = useSelector((state) => state.seller.restaurantId);

    const getMenuDetails = () => {
        SELLER_GET_MENU_DETAILS(restaurantId, menuId).then(res => {
            setMenuDetails(res);
        })
    }


    const getUserDetails = async () => {
        GET_CURRENT_USER().then(data => {
            setCurrentUser(data);
        })
    }

    useEffect(() => {
        // getMenuDetails();
        getUserDetails();
    }, [])

    const fetchFoods = async () => {
        const data = await SELLER_GET_FOODS(restaurantId, menuId);
        setCategoriesWithFoods(data);
    };

    useEffect(() => {
        if (restaurantId && menuId) {
            fetchFoods();
        }
    }, [restaurantId, menuId]);

    const [formMode, setFormMode] = useState("");
    const [formOpen, setFormOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [categories, setCategories] = useState([]);

    const createFoodHandler = () => {
        setFormOpen(true);
        setFormMode("create")
    };

    const editFoodHandler = (category) => {
        setSelectedCategory(category);
        setFormMode("edit");
        setFormOpen(true);
    };

    const getCategories = async () => {
        SELLER_GET_CATEGORIES().then(res => {
            setCategories(res.data);
        })
    }
    
    useEffect(() => {
        getCategories();
    }, [])
    return (
        <div>
            <div className="w-full max-w-480 mx-auto flex flex-col my-10 gap-4">

                <div className="w-[90%] mx-auto flex gap-2 items-center justify-between">
                    <h2 className="text-2xl font-bold">
                        {menuDetails.name}
                    </h2>

                    <SellerCreateFoodButton onClick={createFoodHandler} restaurantId={restaurantId} menuId={menuId}
                                            categories={categories} onSuccess={fetchFoods}/>
                </div>
                <div className="mx-auto w-[90%]">
                    <SellerFoodsList restaurantId={restaurantId} menuId={menuId} categoriesWithFoods={categoriesWithFoods}
                                     editCategoryHandler={editFoodHandler} fetchFoods={fetchFoods}/>
                </div>
                <Modal isOpen={formOpen}
                       onClose={() => {
                           setFormOpen(false);
                           setSelectedCategory(null);
                       }}
                       title="دسته بندی"
                       className="max-w-md">
                    <SellerFoodForm mode={formMode}
                                    key={selectedCategory?.id || "create"}
                                    initialData={selectedCategory}
                    ></SellerFoodForm>
                </Modal>
            </div>
        </div>
    );
}
