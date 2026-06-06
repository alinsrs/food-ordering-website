import axios from 'axios';
import {toast} from "react-toastify";
import {setIsAuthenticated} from "@/store/slices/authSlice";
import {store} from "@/store/store";

// Base URL for the API
const API_BASE_URL = (service) => {return `${process.env.NEXT_PUBLIC_API_URL}/api/v1/`};

let token = () => {
    return localStorage.getItem('token')
}

let headers = () => {
    let header = {}

    if (token())
        header['Authorization'] = `Bearer ${token()}`

    return header
}

// Function to handle errors
function handleError(error) {
    if(error.message === 'Network Error'){
        toast.error('مشکلی در اتصال اینترنت بوجود آمده است. اتصال خود را بررسی کنید و دوباره امتحان نمایید.', {
            autoClose: 4000,
            position: "top-right"
        });
    }
    else if (error.response.status === 401) {
        localStorage.removeItem('token');
        store.dispatch(setIsAuthenticated(false));
    }
    // TODO error handling
    throw error;
}

// GET request
export async function getData(user , service , endpoint) {
    try {
        const response = await axios.get(`${API_BASE_URL(service)}${user ? user + '/' : ''}${endpoint}`,
            {headers: headers("GET", endpoint)});
        return response.data;
    } catch (error) {
        return handleError(error)
    }
}

// POST request
export async function postData(user , service , endpoint, data, progressCallback) {
    try {
        const response = await axios.post(`${API_BASE_URL(service)}${user ? user + '/' : ''}${endpoint}`, data, {
                headers: headers("POST", endpoint),
                withCredentials: false
                , onUploadProgress: (progressEvent) => {
                    const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total)
                    if (progressCallback) progressCallback(percent)
                }
            },
        );
        return response.data;
    } catch (error) {
        return handleError(error);
    }
}

// PUT request
export async function putData(user , service , endpoint, data) {
    try {
        const response = await axios.put(`${API_BASE_URL(service)}${user ? user + '/' : ''}${endpoint}`, data, {headers: headers("PUT", endpoint)});
        return response.data;
    } catch (error) {
        return handleError(error);
    }
}

// PATCH request
export async function patchData(user , service , endpoint, data, giveFullRes) {
    try {
        const response = await axios.patch(`${API_BASE_URL(service)}${user ? user + '/' : ''}${endpoint}`, data, {headers: headers("PATCH", endpoint)});
        return giveFullRes ? [response.data, response] : response.data;
    } catch (error) {
        return handleError(error);
    }
}

// DELETE request
export async function deleteData(user , service , endpoint) {
    try {
        const response = await axios.delete(`${API_BASE_URL(service)}${user ? user + '/' : ''}${endpoint}`, {headers: headers("DELETE", endpoint)});
        return response.data;
    } catch (error) {
        return handleError(error);
    }
}