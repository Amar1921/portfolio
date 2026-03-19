// ═══════════════════════════════════════════════════════════════
// FILE: App.jsx — Updated with Portfolio Gold Theme
// ═══════════════════════════════════════════════════════════════
import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { Route, Routes } from "react-router-dom";
import ScrollProgressBar from "@/ui/scrollProgressBar.jsx";
import ParticlesBackground from "@/ui/particlesBackground.jsx";
import { Formation } from "@/pages/portolio/formations/Formation.jsx";
import { Portfolio } from "@/pages/portolio/Portfolio.jsx";
import WithRateLimit from "@/error/WithRateLimit.jsx";
import Layout from "@/loyout.jsx";
import createPortfolioTheme from "@/utils/portfolioTheme.js";
import {ProjectDetail} from "@/pages/projetcs/ProjectDetail.jsx";
import InternetChecker from "@/ui/InternetChecker.jsx";

// Protéger les composants avec le HOC
const ProtectedPortfolio = WithRateLimit(Portfolio);
const ProtectedFormation = WithRateLimit(Formation);
const ProtectedLayout = WithRateLimit(Layout);

export const App = () => {
    const { darkMode } = useSelector((state) => state.ui);

    // ─── Utiliser le nouveau thème éditorial Gold ───
    const theme = useMemo(() => createPortfolioTheme(darkMode), [darkMode]);

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <ScrollProgressBar />
            <InternetChecker />
            <ParticlesBackground />
            <Routes>
                <Route path="/" element={<ProtectedLayout />}>
                    <Route index element={<ProtectedPortfolio />} />
                    <Route path="formations" element={<ProtectedFormation />} />
                    <Route path="project/:id" element={<ProjectDetail />} />
                </Route>
            </Routes>
        </ThemeProvider>
    );
};

export default App;
