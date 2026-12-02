import apiClient from "../api/apiClient";

const creerDevis = async (devisData) => {
    const response = await apiClient.post("/api/devis", devisData);
    return response.data;
};

const recupererMesDevis = async () => {
    const response = await apiClient.get("/api/devis/mes-devis");
    return response.data;
};

const recupererMonDevis = async (idDevis) => {
    const response = await apiClient.get(`/api/devis/mes-devis/${idDevis}`);
    return response.data;
};

const devisService = {
    creerDevis,
    recupererMesDevis,
    recupererMonDevis
};

export default devisService;