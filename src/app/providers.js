'use client'

import {Provider} from 'react-redux'

import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import {useRef} from "react";
import {makeStore} from "@/store/store";

export default function Providers({ children }) {
    const storeRef = useRef()

    if (!storeRef.current)
        storeRef.current = makeStore()

    return (
            <Provider store={storeRef.current}>
                {children}

                <ToastContainer
                        position="top-right"
                        autoClose={3000}
                        hideProgressBar={false}
                        newestOnTop
                        closeOnClick
                        pauseOnHover
                        draggable
                        theme="colored"
                />
            </Provider>
    )
}
