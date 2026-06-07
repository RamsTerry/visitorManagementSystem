import api from "./axiosConfig";

export const getPendingVisits = () => {
    return api.get("/host/pending-visits");
};

export const approveVisit = (id) => {
    return api.put(`/host/${id}/approve`);
};

export const rejectVisit = (id) => {
    return api.put(`/host/${id}/reject`);
};

export const getApprovedVisits = () => {
    return api.get(
        "/reception/visits/approved-visits"
    );
};