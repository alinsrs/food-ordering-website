"use client";

import {useEffect} from "react";
import {useDispatch} from "react-redux";
import {GET_CURRENT_USER} from "@/lib/endPoints/endPoints";
import {setSellerData} from "@/store/slices/sellerSlice";

export default function SellerLayoutProvider({children}) {

    const dispatch = useDispatch();

    useEffect(() => {
        GET_CURRENT_USER().then((data) => {
            dispatch(setSellerData(data));
        });
    }, [dispatch]);

    return (
        children
    )
}