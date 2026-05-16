"use client";

import { useState, useEffect } from "react";
import CategoryTabs from "@/components/seller/foods/categoryTabs";
import FoodsTable from "@/components/seller/foods/foodsTable";

export default function SellerFoodsList({ restaurantId, menuId, categoriesWithFoods, fetchFoods }) {
    const [activeCategory, setActiveCategory] = useState(null);


    useEffect(() => {
        if (categoriesWithFoods?.length > 0 && !activeCategory) {
            setActiveCategory(categoriesWithFoods[0].category.id);
        }
    }, [categoriesWithFoods]);

    const activeCategoryData = categoriesWithFoods?.find(
        (item) => item.category.id === activeCategory
    );

    if (!categoriesWithFoods || categoriesWithFoods.length === 0) {
        return (
            <div className="bg-background-1 rounded-xl shadow border border-background-3 p-8 text-center text-text-4">
                هیچ دسته‌بندی با غذایی یافت نشد
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <CategoryTabs
                categories={categoriesWithFoods.map((item) => item.category)}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
            />

            {activeCategoryData && (
                <FoodsTable
                    foods={activeCategoryData.foods}
                    restaurantId={restaurantId}
                    menuId={menuId}
                    fetchFoods={fetchFoods}
                />
            )}
        </div>
    );
}
