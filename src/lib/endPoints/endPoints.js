import {deleteData, getData, patchData, postData, putData} from "../axiosInstance";

export async function POST_EXAMPLE(body) {
    return await postData("admin" , "base-service"  , 'example/create', body);
}

export async function GET_EXAMPLE(query) {
    return await getData("admin" , "base-service"  , 'example/all' + (query ? '?'+query : ''));
}

export async function PUT_EXAMPLE(id, body) {
    return await putData("admin" , "base-service"  , 'example/update?id=' + id, body);
}

export async function PATCH_EXAMPLE(params) {
    return await patchData("admin" , "base-service"  , 'example/changeStatus?' + params);
}

export async function DELETE_EXAMPLE(id) {
    return await deleteData("admin" , "base-service"  , `example/delete?id=${id}`);
}

export async function SEND_OTP(body) {
    return await postData("" , ""  , 'ui/loginRegister/sendOtp', body);
}

export async function VERIFY_OTP(body) {
    return await postData("" , ""  , 'ui/loginRegister/verifyOtp', body);
}

export async function VERIFY_PASSWORD(body) {
    return await postData("" , ""  , 'ui/loginRegister/loginWithPassword', body);
}

export async function FINISH_REGISTRATION(body) {
    return await postData("" , ""  , 'common/finishRegistration', body);
}

export async function GET_CURRENT_USER(query) {
    return await getData("" , ""  , 'common/me' + (query ? '?'+query : ''));
}

export async function ADD_NEW_CATEGORY(body) {
    return await postData("", "", 'admin/categories', body);
}

export async function EDIT_CATEGORY(categoryId, body) {
    return await putData("", "", `admin/categories/${categoryId}`, body);
}

export async function GET_CATEGORIES(query) {
    return await getData("" , ""  , 'admin/categories' + (query ? '?'+query : ''));
}

export async function DELETE_CATEGORY(id) {
    return await deleteData("" , "base-service"  , `admin/categories/${id}`);
}

export async function GET_RESTAURANTS(query) {
    return await getData("" , ""  , 'admin/restaurants' + (query ? '?'+query : ''));
}

export async function ADD_RESTAURANTS(body) {
    return await postData("", "", 'admin/restaurants', body);
}

export async function EDIT_RESTAURANTS(restaurantId, body) {
    return await putData("", "", `admin/restaurants/${restaurantId}`, body);
}

export async function DELETE_RESTAURANT(id) {
    return await deleteData("" , "base-service"  , `admin/restaurants/${id}`);
}

export async function GET_RESTAURANT_ADMIN(id, query) {
    return await getData("" , ""  , `admin/restaurants/${id}` + (query ? '?'+query : ''));
}

export async function GET_RESTAURANT_MENU_ADMIN(restaurantId, menuId) {
    return await getData("" , ""  , `admin/restaurants/${restaurantId}/menus/${menuId}`);
}

export async function GET_RESTAURANTS_MENUS(query, id) {
    return await getData("" , ""  , `admin/restaurants/${id}/menus` + (query ? '?'+query : ''));
}

export async function CREATE_RESTAURANTS_MENU(body, id) {
    return await postData("", "", `admin/restaurants/${id}/menus`, body);
}

export async function EDIT_MENU(menuId, restaurantId, body) {
    return await putData("", "", `admin/restaurants/${restaurantId}/menus/${menuId}`, body);
}

export async function DELETE_MENU(menuId, restaurantId) {
    return await deleteData("" , ""  , `admin/restaurants/${restaurantId}/menus/${menuId}`);
}

export async function GET_MENU_FOOD(query, restaurantId, menuId) {
    return await getData("" , ""  , `admin/restaurants/${restaurantId}/menus/${menuId}/foods` + (query ? '?'+query : ''));
}

export async function CREATE_MENU_FOOD(body, restaurantId, menuId) {
    return await postData("", "", `admin/restaurants/${restaurantId}/menus/${menuId}/foods`, body);
}

export async function EDIT_MENU_FOOD(menuId, restaurantId, foodId, body) {
    return await putData("", "", `admin/restaurants/${restaurantId}/menus/${menuId}/foods/${foodId}`, body);
}

export async function DELETE_MENU_FOOD(menuId, restaurantId, foodId) {
    return await deleteData("" , ""  , `admin/restaurants/${restaurantId}/menus/${menuId}/foods/${foodId}`);
}

export async function GET_USERS(query) {
    return await getData("" , ""  , `admin/users` + (query ? '?'+query : ''));
}

export async function DELETE_USER(id) {
    return await deleteData("" , ""  , `admin/users/${id}`);
}

export async function BLOCK_USER(id) {
    return await patchData("" , ""  , `admin/users/${id}/disable`);
}

export async function ACTIVE_USER(id) {
    return await patchData("" , ""  , `admin/users/${id}/enable`);
}

export async function GET_CONTACTUS(query) {
    return await getData("" , ""  , `admin/contactUs` + (query ? '?'+query : ''));
}

export async function SEND_CONTACTUS(body) {
    return await postData("", "", `ui/contactUs`, body);
}

export async function GET_CURRENT_SELLERS() {
    return await getData("" , ""  , `seller/currentRestaurant`);
}

export async function EDIT_SELLER_DETAILS(restaurantId, body) {
    return await putData("", "", `seller/restaurants/${restaurantId}`, body);
}

export async function GET_SELLERS_MENU(restaurantId, query) {
    return await getData("" , ""  , `seller/restaurants/${restaurantId}/menus` + (query ? '?'+query : ''));
}

export async function CREATE_NEW_MENU_SELLER(restaurantId, body) {
    return await postData("", "", `seller/restaurants/${restaurantId}/menus`, body);
}

export async function EDIT_MENU_SELLER(restaurantId, menuId, body) {
    return await putData("", "", `seller/restaurants/${restaurantId}/menus/${menuId}`, body);
}

export async function SELLER_GET_CATEGORIES(query) {
    return await getData("" , ""  , 'seller/categories' + (query ? '?'+query : ''));
}

export async function SELLER_GET_FOODS(restaurantId, menuId, query) {
    return await getData("" , ""  , `seller/restaurants/${restaurantId}/menus/${menuId}/foods` + (query ? '?'+query : ''));
}

export async function CREATE_NEW_FOOD_SELLER(restaurantId, menuId, body) {
    return await postData("", "", `seller/restaurants/${restaurantId}/menus/${menuId}/foods`, body);
}

export async function EDIT_FOOD_SELLER(restaurantId, menuId, foodId, body) {
    return await putData("", "", `seller/restaurants/${restaurantId}/menus/${menuId}/foods/${foodId}`, body);
}

export async function SELLER_GET_MENU_DETAILS(restaurantId, menuId, query) {
    return await getData("" , ""  , `seller/restaurants/${restaurantId}/menus/${menuId}` + (query ? '?'+query : ''));
}

export async function CREATE_NEW_ADDRESS(body) {
    return await postData("", "", `user/addresses`, body);
}

export async function USER_GET_ADDRESSES(query) {
    return await getData("" , ""  , `user/addresses` + (query ? '?'+query : ''));
}

export async function USER_EDIT_ADDRESS(addressId, body) {
    return await putData("", "", `user/addresses/${addressId}`, body);
}

export async function SELLER_CREATE_NEW_ADDRESS(body) {
    return await postData("", "", `seller/addresses`, body);
}

export async function SELLER_EDIT_ADDRESS(addressId, body) {
    return await putData("", "", `seller/addresses/${addressId}`, body);
}

export async function USER_DETAILS_EDIT(body) {
    return await putData("", "", `user/profile`, body);
}

export async function USER_CHANGE_PASSWORD_SEND_OTP(body)  {
    return await postData("", "", `user/profile/changePassword/sendOtp`, body);
}

export async function USER_CHANGE_PASSWORD(body)  {
    return await putData("", "", `user/profile/changePassword`, body);
}

export async function GET_RESTAURANTS_UI(query) {
    return await getData("", "", `ui/restaurants` + (query ? '?'+query : ''));
}

export async function GET_RESTAURANT_DETAILS_UI(slug, query) {
    return await getData("", "", `ui/restaurants/${slug}` + (query ? '?'+query : ''));
}

export async function GET_RESTAURANT_MENUS_UI(slug, query) {
    return await getData("", "", `ui/restaurants/${slug}/menus` + (query ? '?'+query : ''));
}

export async function GET_FOODS_BY_MENU_UI(restaurantSlug, menuSlug, query) {
    return await getData("", "", `ui/restaurants/${restaurantSlug}/menus/${menuSlug}/foods` + (query ? '?'+query : ''));
}

export async function ADMIN_MAKE_SEED() {
    return await postData("", "", `admin/seed`);
}

export async function GET_ALL_PROVINCES() {
    return await getData("", "", `ui/provinces`);
}

export async function GET_CITIES(provinceId) {
    return await getData("", "", `ui/provinces/${provinceId}/cities`);
}

export async function GET_CART_ITEMS() {
    return await getData("", "", `user/cart`);
}

export async function ADD_ITEM_TO_CART(foodId) {
    return await postData("", "", `user/cart/food/${foodId}/addToCart`);
}

export async function DELETE_ITEM_FROM_CART(foodId) {
    return await deleteData("", "", `user/cart/food/${foodId}/reduceFromCart`);
}