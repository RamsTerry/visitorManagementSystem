import api from "./axiosConfig";

export const getVisitors = () => {
    return api.get("/reception/visitors");
};

export const getVisitor = (id) => {
    return api.get(`/reception/visitors/${id}`);
};

export const registerVisitor = (visitor) => {
    return api.post("/reception/visitors", visitor);
};

export const updateVisitor = (id, visitor) => {
    return api.put(`/reception/visitors/${id}`, visitor);
};

export const deactivateVisitor = (id) => {
    return api.delete(`/reception/visitors/${id}`);
};

export const searchVisitor = (keyword) => {
    return api.get(
        `/reception/visitors/search?keyword=${keyword}`
    );
};