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
    return await postData("" , ""  , 'user/loginRegister/sendOtp', body);
}

export async function VERIFY_OTP(body) {
    return await postData("" , ""  , 'user/loginRegister/verifyOtp', body);
}

export async function VERIFY_PASSWORD(body) {
    return await postData("" , ""  , 'user/loginRegister/loginWithPassword', body);
}

export async function FINISH_REGISTRATION(body) {
    return await postData("" , ""  , 'user/loginRegister/finishRegistration', body);
}

export async function GET_CURRENT_USER(query) {
    return await getData("" , ""  , 'user/me' + (query ? '?'+query : ''));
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
    return await deleteData("" , "base-service"  , `admin/restaurants/${restaurantId}/menus/${menuId}`);
}

export async function GET_MENUS_FOOD(query, restaurantId, menuId) {
    return await getData("" , ""  , `admin/restaurants/${restaurantId}/menus/${menuId}/foods` + (query ? '?'+query : ''));
}