import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import illustrationImage from "../assets/idem_logo.jpeg";
const TechnicienMissionsPage = () => {
    const [missions, setMissions] = useState([]);
    const [darkMode, setDarkMode] = useState(true);
    const toggleDarkMode = () => setDarkMode((prev) => !prev);
    useEffect(() => {
        const fetchMissions = async () => {
            try {
                const response = await fetch("http://localhost:3000/api/missions");
                if (!response.ok)
                    throw new Error("Erreur API");
                const allMissions = await response.json();
                const currentTechnicienId = localStorage.getItem("userId");
                if (!currentTechnicienId) {
                    setMissions([]);
                    return;
                }
                // Filtrer missions où l'user est un des intervenants
                const filtered = allMissions.filter((m) => (m.intervenant1 && m.intervenant1.id === currentTechnicienId) ||
                    (m.intervenant2 && m.intervenant2.id === currentTechnicienId));
                setMissions(filtered);
            }
            catch (error) {
                console.error("Erreur chargement missions :", error);
                setMissions([]);
            }
        };
        fetchMissions();
    }, []);
    return (_jsxs("div", { className: `page-container ${darkMode ? "dark" : "light"}`, children: [_jsx("button", { className: "toggle-theme", onClick: toggleDarkMode, children: darkMode ? "🌞" : "🌙" }), _jsxs("div", { className: "login-wrapper", children: [_jsxs("aside", { className: "illustration", children: [_jsx("h1", { children: "Mes Missions" }), _jsx("p", { children: "Voici les missions qui vous ont \u00E9t\u00E9 assign\u00E9es." }), _jsx("img", { src: illustrationImage, alt: "Illustration" })] }), _jsxs("div", { className: "login-card", children: [_jsx("h2", { children: "Missions Assign\u00E9es" }), _jsxs("table", { className: "missions-table", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Titre" }), _jsx("th", { children: "Description" }), _jsx("th", { children: "Statut" }), _jsx("th", { children: "D\u00E9but" }), _jsx("th", { children: "Fin" }), _jsx("th", { children: "Intervenants" })] }) }), _jsx("tbody", { children: missions.length === 0 ? (_jsx("tr", { children: _jsx("td", { colSpan: 6, children: "Aucune mission assign\u00E9e" }) })) : (missions.map((mission) => (_jsxs("tr", { children: [_jsx("td", { children: mission.title }), _jsx("td", { children: mission.description }), _jsx("td", { children: mission.status }), _jsx("td", { children: new Date(mission.setupDateTime).toLocaleString() }), _jsx("td", { children: new Date(mission.teardownDateTime).toLocaleString() }), _jsxs("td", { children: [mission.intervenant1 ? mission.intervenant1.nom : "—", " /", " ", mission.intervenant2 ? mission.intervenant2.nom : "—"] })] }, mission.id)))) })] })] })] }), _jsx("style", { children: `
        /* Ton CSS ici, celui existant */
        .missions-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 1rem;
        }
        .missions-table th, .missions-table td {
          border: 1px solid #ccc;
          padding: 0.75rem;
          text-align: left;
          font-size: 0.95rem;
        }
        .missions-table th {
          background-color: var(--color-primary);
          color: white;
        }
        .missions-table tr:nth-child(even) {
          background-color: rgba(255, 255, 255, 0.05);
        }
        .missions-table td {
          background-color: rgba(0, 0, 0, 0.1);
        }
        .page-container.light .missions-table td {
          background-color: #fff;
        }
        .page-container.light .missions-table tr:nth-child(even) {
          background-color: #f2f2f2;
        }
        .page-container.light .missions-table th {
          background-color: #1976d2;
        }

        /* toggle-button */
        .toggle-theme {
          position: fixed;
          top: 1rem;
          right: 1rem;
          border: none;
          background: none;
          font-size: 1.6rem;
          cursor: pointer;
        }
      ` })] }));
};
export default TechnicienMissionsPage;
