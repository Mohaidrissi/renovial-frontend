import apiClient from "../api/apiClient";

const recupererTousLesUtilisateurs = async () => {
    const response = await apiClient.get("/api/admin/utilisateurs");
    return response.data;
};

const changerActif = async (idUtilisateur, actif) => {
    const response = await apiClient.put(`/api/admin/utilisateurs/${idUtilisateur}/actif`, { actif });
    return response.data;
};

export default {
    recupererTousLesUtilisateurs,
    changerActif
};
