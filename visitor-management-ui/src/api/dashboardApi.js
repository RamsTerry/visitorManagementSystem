import api from "./axiosConfig";

export const getDashboard = () => {
    return api.get("/dashboard");
};