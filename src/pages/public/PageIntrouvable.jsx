import { Link } from "react-router-dom";

const PageIntrouvable = () => {
    return (
        <main className="bg-light min-vh-100 d-flex align-items-center py-5">
            <div className="container text-center" style={{ maxWidth: "520px" }}>

                <p className="fw-bold mb-1" style={{ color: "#22C55E", fontSize: "64px" }}>
                    404
                </p>

                <h2 className="fw-bold mb-2" style={{ color: "#1F2937" }}>
                    Page introuvable
                </h2>

                <p className="text-muted mb-4">
                    La page que vous cherchez n'existe pas ou a été déplacée.
                </p>

                <Link
                    to="/"
                    className="btn btn-success btn-lg rounded-pill px-5"
                >
                    Retour à l'accueil
                </Link>

            </div>
        </main>
    );
};

export default PageIntrouvable;
