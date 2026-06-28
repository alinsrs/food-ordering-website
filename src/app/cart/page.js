"use client"

import {useEffect, useState} from "react";
import {DELETE_ITEM_FROM_CART, GET_CART_ITEMS} from "../../lib/endPoints/endPoints";
import CartFoodCard from "../../components/cards/cart/foodCard";

export default function CartPage() {

    const [cartItems, setCartItems] = useState([])

    const getItems = () => {
        GET_CART_ITEMS().then((res) => {
                setCartItems(res)
            }
        )
    }

    const deleteItem = (id) => {
        DELETE_ITEM_FROM_CART(id)
    }

    useEffect(() => {
        getItems()
    }, [])

    return (
        <div>

            <div className="rounded-2xl bg-background-2 flex flex-col gap-8 mx-auto">
                {cartItems.map((item) => (
                    <CartFoodCard key={item.food.id} foodItem={item}>
                        {item.food.name}
                        {item.food.price}

                        <button onClick={() => deleteItem([item.food.id])}>
                            حذف
                        </button>
                    </CartFoodCard>
                ))}
            </div>
        </div>
    )
}