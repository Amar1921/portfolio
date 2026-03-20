import React, { useMemo, useEffect } from "react";
import { useSelector } from "react-redux";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { Route, Routes } from "react-router-dom";
import ScrollProgressBar from "@/ui/scrollProgressBar.jsx";
import ParticlesBackground from "@/ui/particlesBackground.jsx";
import { Portfolio } from "@/pages/portolio/Portfolio.jsx";
import WithRateLimit from "@/error/WithRateLimit.jsx";
import Layout from "@/loyout.jsx";
import { Formation } from "@/pages/formations/Formation.jsx";
import { ProjectDetail } from "@/pages/projetcs/ProjectDetail.jsx";
import createPortfolioTheme from "@/utils/portfolioTheme.js";

const ProtectedPortfolio = WithRateLimit(Portfolio);
const ProtectedFormation = WithRateLimit(Formation);
const ProtectedProjectDetail = WithRateLimit(ProjectDetail);
const ProtectedLayout = WithRateLimit(Layout);

export const App = () => {
    const { darkMode } = useSelector((state) => state.ui);
    const theme = useMemo(() => createPortfolioTheme(darkMode), [darkMode]);

    // ─── Retirer le préloader ───
    useEffect(() => {
        console.log("[Preloader] App mounted, removing preloader...");

        const remove = () => {
            const el = document.getElementById("preloader");
            if (!el) {
                console.log("[Preloader] Already removed");
                return;
            }
            el.style.opacity = "0";
            el.style.pointerEvents = "none";
            el.style.transition = "opacity 0.5s ease";
            setTimeout(() => {
                el.remove();

            }, 500);
        };

        // Essayer immédiatement + avec délai
        remove();
        const t1 = setTimeout(remove, 500);
        const t2 = setTimeout(remove, 1500);

        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
        };
    }, []);

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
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
    );
};

export default App;