"use client";

import { useRouter } from "next/navigation";
import { GET_CURRENT_USER } from "@/lib/endPoints/endPoints";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

export default function SellerCheck() {
    const router = useRouter();
    const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
    console.log(isAuthenticated);
    const [isChecking, setIsChecking] = useState(true);

    useEffect(() => {
        const verifyRole = async () => {
            // If not even logged in, redirect immediately
            if (!isAuthenticated) {
                router.push('/');
                toast.error('برای وارد شدن به این صفحه ابتدا وارد حساب کاربری خود شوید.');
                return;
            }

            try {
                const user = await GET_CURRENT_USER();

                // Ensure user exists and role matches
                // Log this to debug if it's still failing: console.log(user)
                if (user && user.role === "SELLER") {
                    setIsChecking(false); // Success! Stop loading.
                } else {
                    toast.error('شما دسترسی لازم برای وارد شدن به این صفحه را ندارید.');
                    router.push('/');
                }
            } catch (error) {
                router.push('/');
            }
        };

        verifyRole();
    }, [isAuthenticated, router]);

    // IMPORTANT: Return null (nothing) or a loader while checking.
    // Do not render the page until isChecking is false.
    if (isChecking) {
        return null; // Or <LoadingSpinner />
    }

    return null; // Component does not render UI
}
