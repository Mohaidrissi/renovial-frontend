import apiClient from "../api/apiClient";

const recupererProfil = async () => {
    const response = await apiClient.get("/api/profil");
    return response.data;
};

const modifierProfil = async ({ nom, telephone }) => {
    const response = await apiClient.put("/api/profil", { nom, telephone });
    return response.data;
};

const changerMotDePasse = async ({ ancienMotDePasse, nouveauMotDePasse }) => {
    await apiClient.put("/api/profil/mot-de-passe", { ancienMotDePasse, nouveauMotDePasse });
};

export default {
    recupererProfil,
    modifierProfil,
    changerMotDePasse
};
