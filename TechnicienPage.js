import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
const TechnicienPage = () => {
    const currentTechnicienId = localStorage.getItem("userId") || "";
    const [missions, setMissions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [statusFilter, setStatusFilter] = useState("");
    const [sortAsc, setSortAsc] = useState(true);
    const [newComment, setNewComment] = useState({});
    useEffect(() => {
        const fetchMissions = async () => {
            try {
                const response = await fetch("http://localhost:3000/api/missions", {
                    credentials: "include",
                });
                if (!response.ok)
                    throw new Error("Erreur lors du chargement");
                const allMissions = await response.json();
                const filtered = allMissions.filter((m) => (m.intervenant1 && m.intervenant1.id === currentTechnicienId) ||
                    (m.intervenant2 && m.intervenant2.id === currentTechnicienId));
                setMissions(filtered);
                setLoading(false);
            }
            catch (error) {
                console.error("Erreur chargement missions :", error);
                setError("Erreur lors du chargement des missions");
                setMissions([]);
                setLoading(false);
            }
        };
        fetchMissions();
    }, [currentTechnicienId]);
    const filteredMissions = missions
        .filter((m) => statusFilter === "" || m.status === statusFilter)
        .sort((a, b) => sortAsc
        ? new Date(a.setupDateTime).getTime() -
            new Date(b.setupDateTime).getTime()
        : new Date(b.setupDateTime).getTime() -
            new Date(a.setupDateTime).getTime());
    const formatDateTime = (dt) => new Date(dt).toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
    });
    // Fonctions simplifiées (possibilité d'implémenter vraies requêtes backend)
    const updateStatus = (id, newStatus) => {
        setMissions((prev) => prev.map((m) => (m.id === id ? { ...m, status: newStatus } : m)));
    };
    const addComment = (missionId) => {
        const content = newComment[missionId]?.trim();
        if (!content)
            return alert("Le commentaire est vide");
        const newC = {
            id: Date.now(),
            author: currentTechnicienId,
            content,
            date: new Date().toISOString(),
        };
        setMissions((prev) => prev.map((m) => m.id === missionId ? { ...m, comments: [...m.comments, newC] } : m));
        setNewComment((prev) => ({ ...prev, [missionId]: "" }));
    };
    const deleteComment = (missionId, commentId) => {
        if (!window.confirm("Supprimer ce commentaire ?"))
            return;
        setMissions((prev) => prev.map((m) => m.id === missionId
            ? { ...m, comments: m.comments.filter((c) => c.id !== commentId) }
            : m));
    };
    const addDocument = (missionId, file) => {
        const url = URL.createObjectURL(file);
        const newDoc = { id: Date.now(), name: file.name, url };
        setMissions((prev) => prev.map((m) => m.id === missionId ? { ...m, documents: [...m.documents, newDoc] } : m));
    };
    const deleteDocument = (missionId, docId) => {
        if (!window.confirm("Supprimer ce document ?"))
            return;
        setMissions((prev) => prev.map((m) => m.id === missionId
            ? { ...m, documents: m.documents.filter((d) => d.id !== docId) }
            : m));
    };
    if (loading)
        return (_jsx("p", { style: { textAlign: "center", marginTop: 40 }, children: "Chargement des missions..." }));
    if (error)
        return (_jsx("p", { style: { color: "red", textAlign: "center", marginTop: 40 }, children: error }));
    return (_jsxs("main", { className: "page-container", role: "main", "aria-label": "Page Technicien - Missions", children: [_jsxs("section", { className: "admin-wrapper", "aria-live": "polite", children: [_jsxs("h1", { children: ["Missions assign\u00E9es \u00E0 ", currentTechnicienId] }), _jsxs("form", { className: "filters", onSubmit: (e) => e.preventDefault(), children: [_jsxs("label", { htmlFor: "statusFilter", className: "filter-label", children: ["Filtrer par statut", _jsxs("select", { id: "statusFilter", value: statusFilter, onChange: (e) => setStatusFilter(e.target.value), "aria-controls": "missions-list", children: [_jsx("option", { value: "", children: "Tous" }), _jsx("option", { value: "non d\u00E9but\u00E9", children: "Non d\u00E9but\u00E9" }), _jsx("option", { value: "montage", children: "Montage" }), _jsx("option", { value: "d\u00E9montage", children: "D\u00E9montage" }), _jsx("option", { value: "termin\u00E9", children: "Termin\u00E9" })] })] }), _jsxs("button", { type: "button", onClick: () => setSortAsc((prev) => !prev), "aria-pressed": sortAsc, children: ["Trier par date ", sortAsc ? "↑" : "↓"] })] }), filteredMissions.length === 0 ? (_jsx("p", { children: "Aucune mission assign\u00E9e pour ce filtre." })) : (_jsx("ul", { id: "missions-list", className: "missions-list", role: "list", children: filteredMissions.map((m) => (_jsxs("li", { className: `mission mission-${m.status.replace(" ", "-")}`, children: [_jsx("h2", { children: m.title }), _jsxs("p", { children: [_jsx("strong", { children: "Description :" }), " ", m.description] }), _jsxs("p", { children: [_jsx("strong", { children: "Ville :" }), " ", m.city] }), _jsxs("p", { children: [_jsx("strong", { children: "Adresse :" }), " ", m.address] }), _jsxs("p", { children: [_jsx("strong", { children: "Montage :" }), " ", formatDateTime(m.setupDateTime)] }), _jsxs("p", { children: [_jsx("strong", { children: "D\u00E9montage :" }), " ", formatDateTime(m.teardownDateTime)] }), _jsxs("p", { children: [_jsx("strong", { children: "Contact :" }), " ", m.contactName, " - ", m.contactPhone] }), _jsxs("p", { children: [_jsx("strong", { children: "Intervenants :" }), " ", m.intervenant1 ? m.intervenant1.nom : "—", " /", " ", m.intervenant2 ? m.intervenant2.nom : "—"] }), _jsxs("label", { children: ["Statut :", _jsxs("select", { value: m.status, onChange: (e) => updateStatus(m.id, e.target.value), "aria-label": `Changer statut mission ${m.title}`, children: [_jsx("option", { value: "non d\u00E9but\u00E9", children: "Non d\u00E9but\u00E9" }), _jsx("option", { value: "montage", children: "Montage" }), _jsx("option", { value: "d\u00E9montage", children: "D\u00E9montage" }), _jsx("option", { value: "termin\u00E9", children: "Termin\u00E9" })] })] }), _jsxs("section", { className: "documents", children: [_jsx("h3", { children: "Documents" }), m.documents.length === 0 ? (_jsx("p", { children: "Aucun document disponible." })) : (_jsx("ul", { children: m.documents.map((doc) => (_jsxs("li", { children: [_jsx("a", { href: doc.url, download: doc.name, target: "_blank", rel: "noopener noreferrer", children: doc.name }), _jsx("button", { onClick: () => deleteDocument(m.id, doc.id), "aria-label": `Supprimer ${doc.name}`, children: "Supprimer" })] }, doc.id))) })), _jsx("input", { type: "file", accept: "application/pdf", "aria-label": `Ajouter un document à la mission ${m.title}`, onChange: (e) => {
                                                if (e.target.files && e.target.files[0]) {
                                                    addDocument(m.id, e.target.files[0]);
                                                    e.target.value = "";
                                                }
                                            } })] }), _jsxs("section", { className: "comments", children: [_jsx("h3", { children: "Commentaires" }), m.comments.length === 0 ? (_jsx("p", { children: "Aucun commentaire." })) : (_jsx("ul", { children: m.comments.map((c) => (_jsxs("li", { children: [_jsx("strong", { children: c.author }), " [", new Date(c.date).toLocaleString(), "]: ", c.content, c.author === currentTechnicienId && (_jsx("button", { onClick: () => deleteComment(m.id, c.id), "aria-label": `Supprimer commentaire de ${c.author}`, children: "Supprimer" }))] }, c.id))) })), _jsx("textarea", { value: newComment[m.id] || "", placeholder: "Ajouter un commentaire...", rows: 3, "aria-label": `Nouveau commentaire pour la mission ${m.title}`, onChange: (e) => setNewComment((prev) => ({
                                                ...prev,
                                                [m.id]: e.target.value,
                                            })) }), _jsx("button", { onClick: () => addComment(m.id), children: "Ajouter" })] })] }, m.id))) }))] }), _jsx("style", { children: `
        /* --- Style professionnel et clair --- */
        :root {
          --color-bg: #f5f7fa;
          --color-primary: #0177ff;
          --color-primary-hover: #005ecc;
          --color-text: #333;
          --color-muted: #666;
          --color-card-bg: #fff;
          --radius: 10px;
          --font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        .page-container {
          background: var(--color-bg);
          min-height: 100vh;
          padding: 2rem;
          font-family: var(--font-family);
          color: var(--color-text);
          display: flex;
          justify-content: center;
        }
        .admin-wrapper {
          background: var(--color-card-bg);
          padding: 2rem 2.5rem;
          border-radius: var(--radius);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
          max-width: 900px;
          width: 100%;
        }
        h1 {
          font-size: 2.5rem;
          color: var(--color-primary);
          margin-bottom: 1.5rem;
          user-select: none;
          text-align: center;
        }
        .filters {
          display: flex;
          gap: 1rem;
          align-items: center;
          margin-bottom: 2rem;
          flex-wrap: wrap;
          justify-content: center;
        }
        .filter-label {
          font-weight: 600;
          font-size: 1rem;
          color: var(--color-muted);
          display: flex;
          flex-direction: column;
        }
        select {
          margin-top: 0.3rem;
          padding: 0.4rem 0.6rem;
          border-radius: 6px;
          border: 1px solid #ccc;
          font-size: 1rem;
          cursor: pointer;
          min-width: 140px;
          transition: border-color 0.3s;
        }
        select:hover,
        select:focus {
          border-color: var(--color-primary);
          outline: none;
        }
        button {
          background-color: var(--color-primary);
          color: white;
          border: none;
          padding: 0.6rem 1.2rem;
          border-radius: 6px;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.3s;
        }
        button:hover,
        button:focus {
          background-color: var(--color-primary-hover);
          outline: none;
        }
        .missions-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .mission {
          background: var(--color-card-bg);
          border-radius: var(--radius);
          box-shadow: 0 4px 12px rgb(0 0 0 / 0.05);
          padding: 1.5rem;
          margin-bottom: 2rem;
          transition: box-shadow 0.3s ease;
        }
        .mission:hover {
          box-shadow: 0 6px 20px rgb(0 0 0 / 0.1);
        }
        .mission h2 {
          margin-top: 0;
          color: var(--color-primary);
        }
        label {
          display: block;
          margin: 0.6rem 0 0.2rem;
          font-weight: 600;
          user-select: none;
        }
        textarea {
          width: 100%;
          resize: vertical;
          border-radius: 6px;
          border: 1px solid #ccc;
          padding: 0.6rem;
          font-size: 1rem;
          color: var(--color-text);
          font-family: var(--font-family);
          margin-top: 0.2rem;
        }
        input[type="file"] {
          margin-top: 0.5rem;
        }
        .documents ul,
        .comments ul {
          padding-left: 1.2rem;
          margin-top: 0.25rem;
        }
        .documents li,
        .comments li {
          margin-bottom: 0.4rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .documents a {
          color: var(--color-primary);
          font-weight: 600;
          text-decoration: none;
        }
        .documents a:hover,
        .documents a:focus {
          text-decoration: underline;
        }
        .documents button,
        .comments button {
          background: transparent;
          border: none;
          color: #e74c3c;
          cursor: pointer;
          font-weight: 600;
          padding-left: 10px;
          user-select: none;
        }
        .documents button:hover,
        .comments button:hover {
          text-decoration: underline;
          outline: none;
        }
        .comments li strong {
          margin-right: 6px;
        }

        /* Codes couleur bordures selon statut */
        .mission-non-débuté {
          border-left: 5px solid #f39c12;
        }
        .mission-montage {
          border-left: 5px solid #2980b9;
        }
        .mission-démontage {
          border-left: 5px solid #8e44ad;
        }
        .mission-terminé {
          border-left: 5px solid #27ae60;
          opacity: 0.85;
        }

        /* Responsive */
        @media (max-width: 600px) {
          .filters {
            flex-direction: column;
            align-items: stretch;
          }
          select, button {
            width: 100%;
          }
        }
      ` })] }));
};
export default TechnicienPage;
