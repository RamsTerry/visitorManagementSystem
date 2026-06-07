import api from "./axiosConfig";

export const getUsers = () => {
    return api.get("/admin/users");
};

export const createUser = (user) => {
    return api.post("/admin/users", user);
};

export const updateUser = (id, user) => {
    return api.put(`/admin/users/${id}`, user);
};

export const activateUser = (id) => {
    return api.put(`/admin/users/${id}/activate`);
};

export const deactivateUser = (id) => {
    return api.put(`/admin/users/${id}/deactivate`);
};

export const getUserById = (id) => {
    return api.get(`/admin/users/${id}`);
};