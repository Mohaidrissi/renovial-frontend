import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import profilService from "../../services/client/profilService";

// Mêmes règles qu'à l'inscription (8 caractères minimum)
const validationSchema = Yup.object({
    ancienMotDePasse: Yup.string().required("L'ancien mot de passe est obligatoire"),
    nouveauMotDePasse: Yup.string()
        .min(8, "Le mot de passe doit contenir au moins 8 caractères")
        .required("Le nouveau mot de passe est obligatoire"),
    confirmation: Yup.string()
        .oneOf([Yup.ref("nouveauMotDePasse")], "Les mots de passe ne correspondent pas")
        .required("La confirmation est obligatoire")
});

const champs = [
    ["ancienMotDePasse", "Ancien mot de passe", "current-password"],
    ["nouveauMotDePasse", "Nouveau mot de passe", "new-password"],
    ["confirmation", "Confirmer le nouveau mot de passe", "new-password"]
];

const MotDePasseForm = () => {
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const formik = useFormik({
        initialValues: { ancienMotDePasse: "", nouveauMotDePasse: "", confirmation: "" },
        validationSchema,
        onSubmit: async (values, { resetForm }) => {
            setErrorMessage("");
            setSuccessMessage("");
            try {
                await profilService.changerMotDePasse(values);
                resetForm();
                setSuccessMessage("Votre mot de passe a été modifié.");
            } catch (error) {
                setErrorMessage(error.response?.data?.message || "Impossible de modifier le mot de passe.");
            }
        }
    });

    return (
        <form onSubmit={formik.handleSubmit} className="mt-5 pt-4 border-top">
            <h5 className="fw-bold mb-3" style={{ color: "#1F2937" }}>Changer mon mot de passe</h5>

            {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}
            {successMessage && <div className="alert alert-success">{successMessage}</div>}

            {champs.map(([name, label, autoComplete]) => (
                <div className="mb-3" key={name}>
                    <label htmlFor={name} className="form-label fw-semibold">{label}</label>
                    <input
                        id={name}
                        name={name}
                        type="password"
                        autoComplete={autoComplete}
                        className={`form-control form-control-lg ${
                            formik.touched[name] && formik.errors[name] ? "is-invalid" : ""
                        }`}
                        value={formik.values[name]}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                    />
                    {formik.touched[name] && formik.errors[name] && (
                        <div className="invalid-feedback">{formik.errors[name]}</div>
                    )}
                </div>
            ))}

            <button
                type="submit"
                className="btn btn-lg btn-outline-success px-4"
                style={{ borderRadius: "8px" }}
                disabled={formik.isSubmitting}
            >
                {formik.isSubmitting ? "Modification..." : "Modifier le mot de passe"}
            </button>
        </form>
    );
};

export default MotDePasseForm;
