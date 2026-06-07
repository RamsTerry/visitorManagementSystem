import api from "./axiosConfig";

export const checkIn = (qrToken) => {
    return api.post(
        "/security/check-in",
        {
            qrToken
        }
    );
};

export const checkOut = (qrToken) => {
    return api.post(
        "/security/check-out",
        {
            qrToken
        }
    );
};