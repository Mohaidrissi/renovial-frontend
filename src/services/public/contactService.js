import apiClient from "../api/apiClient";

// Le serveur envoie le message par e-mail à Renovial
const envoyerMessage = async ({ nom, email, message }) => {
    await apiClient.post("/api/contact", { nom, email, message });
};

export default {
    envoyerMessage
};
