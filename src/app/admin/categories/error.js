"use client";

export default function CategoriesError({error}) {
    return (
        <div id="error" className="mx-auto">
            <h2 className="text-2xl font-black text-center  my-10">دریافت لیست دسته‌بندی ها با خطا مواجه شد.</h2>
            <p className="text-center text-lg "> {error.message} </p>
        </div>
    )
}