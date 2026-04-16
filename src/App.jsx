import React, {useEffect, useMemo} from "react";
import {useSelector} from "react-redux";
import {CssBaseline, ThemeProvider} from "@mui/material";
import {Route, Routes, useLocation} from "react-router-dom";
import {Helmet, HelmetProvider} from "react-helmet-async";
import ScrollProgressBar from "@/ui/scrollProgressBar.jsx";
import ParticlesBackground from "@/ui/particlesBackground.jsx";
import {Portfolio} from "@/pages/portolio/Portfolio.jsx";
import WithRateLimit from "@/error/WithRateLimit.jsx";
import Layout from "@/loyout.jsx";
import {Formation} from "@/pages/formations/Formation.jsx";
import {ProjectDetail} from "@/pages/projetcs/ProjectDetail.jsx";
import createPortfolioTheme from "@/utils/portfolioTheme.js";

const ProtectedPortfolio    = WithRateLimit(Portfolio);
const ProtectedFormation    = WithRateLimit(Formation);
const ProtectedProjectDetail = WithRateLimit(ProjectDetail);
const ProtectedLayout       = WithRateLimit(Layout);

// ─── Meta par route ────────────────────────────────────────────────────────────
const ROUTE_META = {
    "/": {
        title: "Amar Syll — Développeur Full Stack Symfony/React | Grenoble",
        description:
            "Développeur Full Stack freelance basé à Grenoble. Symfony 7, React 18, PHP 8. 15+ applications déployées en production. Disponible pour missions freelance et CDI en Auvergne-Rhône-Alpes.",
        canonical: "https://amarsyll.pro/",
    },
    "/formations": {
        title: "Formations & Certifications — Amar Syll | Développeur Grenoble",
        description:
            "Parcours de formation d'Amar Syll : Titre Professionnel RNCP Niveau 5, certifications Udemy, autodidacte depuis 2020. Grenoble.",
        canonical: "https://amarsyll.pro/formations",
    },
};

const DEFAULT_META = {
    title: "Amar Syll — Développeur Full Stack Symfony/React | Grenoble",
    description:
        "Développeur Full Stack freelance basé à Grenoble. Symfony 7, React 18, PHP 8.",
    canonical: "https://amarsyll.pro/",
};

// ─── Composant meta dynamique ─────────────────────────────────────────────────
const PageMeta = () => {
    const { pathname } = useLocation();

    // Pour /project/:id on génère une meta générique projet
    const isProject = pathname.startsWith("/project/");
    const projectSlug = isProject ? pathname.replace("/project/", "") : null;

    const meta = isProject
        ? {
            title: `Projet ${projectSlug} — Amar Syll | Développeur Full Stack Grenoble`,
            description: `Détails du projet ${projectSlug} développé par Amar Syll. Stack Symfony/React, déployé en production.`,
            canonical: `https://amarsyll.pro/project/${projectSlug}`,
        }
        : (ROUTE_META[pathname] ?? DEFAULT_META);

    return (
        <Helmet>
            <title>{meta.title}</title>
            <meta name="description" content={meta.description} />
            <link rel="canonical" href={meta.canonical} />
            <meta property="og:title" content={meta.title} />
            <meta property="og:description" content={meta.description} />
            <meta property="og:url" content={meta.canonical} />
            <meta name="twitter:title" content={meta.title} />
            <meta name="twitter:description" content={meta.description} />
        </Helmet>
    );
};

// ─── App ──────────────────────────────────────────────────────────────────────
export const App = () => {
    const { darkMode } = useSelector((state) => state.ui);
    const theme = useMemo(() => createPortfolioTheme(darkMode), [darkMode]);

    // Retirer le préloader
    useEffect(() => {
        const remove = () => {
            const el = document.getElementById("preloader");
            if (!el) return;
            el.style.opacity = "0";
            el.style.pointerEvents = "none";
            el.style.transition = "opacity 0.5s ease";
            setTimeout(() => { el.remove(); }, 500);
        };

        remove();
        const t1 = setTimeout(remove, 500);
        const t2 = setTimeout(remove, 1500);

        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
        };
    }, []);

    return (
        <HelmetProvider>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                <PageMeta />
                <ScrollProgressBar />
                <ParticlesBackground />
                <Routes>
                    <Route path="/" element={<ProtectedLayout />}>
                        <Route index element={<ProtectedPortfolio />} />
                        <Route path="formations" element={<ProtectedFormation />} />
                        <Route path="project/:id" element={<ProtectedProjectDetail />} />
                    </Route>
                </Routes>
            </ThemeProvider>
        </HelmetProvider>
    );
};

export default App;