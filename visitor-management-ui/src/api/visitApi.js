import api from "./axiosConfig";

export const scheduleVisit = (visit) => {
    return api.post(
        "/reception/visits",
        visit
    );
};

export const getVisits = () => {
    return api.get(
        "/reception/visits"
    );
};

export const getVisit = (id) => {
    return api.get(
        `/reception/visits/${id}`
    );
};