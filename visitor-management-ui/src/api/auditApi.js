import api from "./axiosConfig";

export const getAuditLogs = () => {
    return api.get(
        "/admin/audit"
    );
};