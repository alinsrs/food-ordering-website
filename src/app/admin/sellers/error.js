"use client";

export default function SellerError({error}) {
    return (
        <div id="error" className="mx-auto">
            <h2 className="text-2xl font-black text-center  my-10">دریافت لیست رستوران ها با خطا مواجه شد.</h2>
            <p className="text-center text-lg "> {error.message} </p>
        </div>
    )
}