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


export async function ADD_NEW_CATEGORY(body) {
    return await postData("", "", 'admin/categories', body);
}

export async function EDIT_CATEGORY(body) {
    return await postData("", "", 'admin/updateCategories', body);
}

export async function GET_CATEGORIES(query) {
    return await getData("" , ""  , 'admin/categories' + (query ? '?'+query : ''));
}