// // ═══════════════════════════════════════════════════════════════
// // FILE: components/projects.jsx
// // Projects grid — sorted by date (recent first), filter tabs, gold theme
// // ═══════════════════════════════════════════════════════════════
// import React, { useMemo, useState, useEffect } from "react";
// import {
//     Box, Button, Grid, Skeleton, Card, CardContent, Typography, alpha, useTheme
// } from "@mui/material";
// import { useDispatch, useSelector } from "react-redux";
// import { useTranslation } from "react-i18next";
// import { getDashboardData } from "@/redux/features/dashboardSlice.js";
// import {ProjectCard} from "@/pages/projetcs/ProjectCard.jsx";
//
// const RECENT_CUTOFF = new Date();
// RECENT_CUTOFF.setMonth(RECENT_CUTOFF.getMonth() - 6);
//
// const ITEMS_PER_PAGE = 6;
//
// export const Projects = () => {
//     const dispatch = useDispatch();
//     const theme = useTheme();
//     const { t } = useTranslation();
//     const { data, loading, error } = useSelector((state) => state.dashboard);
//     const items = data?.projects || [];
//
//     const [filter, setFilter] = useState("all");
//     const [showAll, setShowAll] = useState(false);
//
//     useEffect(() => {
//         if (!data) dispatch(getDashboardData());
//     }, [dispatch, data]);
//
//     // ─── Filter + Sort by date (most recent first) ───
//     const filteredProjects = useMemo(() => {
//         const displayed = items.filter((p) => p.is_displayed);
//
//         // Sort by updated_at or date descending
//         const sorted = [...displayed].sort((a, b) => {
//             const dateA = new Date(a.updated_at || a.date || 0);
//             const dateB = new Date(b.updated_at || b.date || 0);
//             return dateB - dateA;
//         });
//
//         if (filter === "recent") {
//             return sorted.filter((p) => new Date(p.updated_at || p.date || 0) >= RECENT_CUTOFF);
//         }
//         if (filter === "older") {
//             return sorted.filter((p) => new Date(p.updated_at || p.date || 0) < RECENT_CUTOFF);
//         }
//         return sorted;
//     }, [items, filter]);
//
//     const visibleProjects = showAll ? filteredProjects : filteredProjects.slice(0, ITEMS_PER_PAGE);
//
//     // ─── Filter buttons ───
//     const filters = [
//         { key: "all", label: t("Tous", "Tous") },
//         { key: "recent", label: t("Récents", "Récents") },
//         { key: "older", label: t("Archives", "Archives") },
//     ];
//
//     // ─── Loading skeletons ───
//     if (loading && !items.length) {
//         return (
//             <Grid container spacing={2.5}>
//                 {[...Array(ITEMS_PER_PAGE)].map((_, i) => (
//                     <Grid item xs={12} sm={6} md={6} key={i}>
//                         <Card sx={{ height: 380 }}>
//                             <Skeleton variant="rectangular" height={200} animation="wave" />
//                             <CardContent>
//                                 <Skeleton variant="text" width="70%" height={28} />
//                                 <Skeleton variant="text" width="100%" height={18} />
//                                 <Skeleton variant="text" width="90%" height={18} />
//                                 <Box sx={{ display: "flex", gap: 0.5, mt: 1 }}>
//                                     <Skeleton variant="rectangular" width={50} height={22} sx={{ borderRadius: 0.5 }} />
//                                     <Skeleton variant="rectangular" width={60} height={22} sx={{ borderRadius: 0.5 }} />
//                                     <Skeleton variant="rectangular" width={40} height={22} sx={{ borderRadius: 0.5 }} />
//                                 </Box>
//                             </CardContent>
//                         </Card>
//                     </Grid>
//                 ))}
//             </Grid>
//         );
//     }
//
//     if (error && !items.length) {
//         return (
//             <Box textAlign="center" py={4}>
//                 <Typography color="error" variant="h6">
//                     {t("Erreur lors du chargement des projets")}: {error}
//                 </Typography>
//             </Box>
//         );
//     }
//
//     return (
//         <Box>
//             {/* ─── Filter tabs ─── */}
//             <Box sx={{ display: "flex", gap: 0.8, mb: 3, flexWrap: "wrap" }}>
//                 {filters.map(({ key, label }) => (
//                     <Button
//                         key={key}
//                         size="small"
//                         onClick={() => { setFilter(key); setShowAll(false); }}
//                         sx={{
//                             borderRadius: 100,
//                             px: 2,
//                             py: 0.5,
//                             fontSize: "0.7rem",
//                             textTransform: "uppercase",
//                             letterSpacing: "0.1em",
//                             fontWeight: 500,
//                             border: 1,
//                             borderColor: filter === key ? "primary.main" : "divider",
//                             bgcolor: filter === key ? "primary.main" : "transparent",
//                             color: filter === key ? "primary.contrastText" : "text.secondary",
//                             "&:hover": {
//                                 borderColor: "primary.main",
//                                 bgcolor: filter === key
//                                     ? "primary.main"
//                                     : (t) => alpha(t.palette.primary.main, 0.08),
//                                 color: filter === key ? "primary.contrastText" : "primary.main",
//                             },
//                         }}
//                     >
//                         {label}
//                     </Button>
//                 ))}
//             </Box>
//
//             {/* ─── Projects grid ─── */}
//             <Grid container spacing={2.5}>
//                 {visibleProjects.map((project) => (
//                     <Grid item xs={12} sm={6} md={6} key={project.id}>
//                         <ProjectCard project={project} />
//                     </Grid>
//                 ))}
//             </Grid>
//
//             {/* ─── Empty state ─── */}
//             {visibleProjects.length === 0 && (
//                 <Box sx={{ textAlign: "center", py: 6 }}>
//                     <Typography variant="body1" sx={{ color: "text.disabled" }}>
//                         {t("Aucun projet trouvé", "Aucun projet dans cette catégorie")}
//                     </Typography>
//                 </Box>
//             )}
//
//             {/* ─── Show all / Show less ─── */}
//             {filteredProjects.length > ITEMS_PER_PAGE && (
//                 <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
//                     <Button
//                         variant="outlined"
//                         onClick={() => setShowAll(!showAll)}
//                         sx={{
//                             borderRadius: 100,
//                             px: 3.5,
//                             py: 1,
//                             fontSize: "0.75rem",
//                             letterSpacing: "0.1em",
//                             textTransform: "uppercase",
//                             borderColor: (t) => alpha(t.palette.primary.main, 0.25),
//                             color: "primary.main",
//                             "&:hover": {
//                                 bgcolor: "primary.main",
//                                 color: "primary.contrastText",
//                                 borderColor: "primary.main",
//                             },
//                         }}
//                     >
//                         {showAll
//                             ? t("Voir moins", "Voir moins")
//                             : `${t("Voir tout", "Voir tout")} (${filteredProjects.length})`
//                         }
//                     </Button>
//                 </Box>
//             )}
//         </Box>
//     );
// };
// ═══════════════════════════════════════════════════════════════
// FILE: components/projects.jsx
// 2 columns desktop, 1 column mobile — CSS Grid (no MUI Grid)
// Centered container with maxWidth
// ═══════════════════════════════════════════════════════════════
import React, { useMemo, useState, useEffect } from "react";
import { Box, Button, Card, CardContent, Skeleton, Typography, alpha } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { getDashboardData } from "@/redux/features/dashboardSlice.js";
import { ProjectCard } from "@/pages/projetcs/ProjectCard.jsx";
import {navigateTo} from "@/fonctions/scroollTop.jsx";
import {scroller} from "react-scroll";
import {useLocation, useNavigate} from "react-router-dom";

const RECENT_CUTOFF = new Date();
RECENT_CUTOFF.setMonth(RECENT_CUTOFF.getMonth() - 6);
const ITEMS_PER_PAGE = 6;

export const Projects = () => {
    const dispatch = useDispatch();
    const { t } = useTranslation();
    const { data, loading, error } = useSelector((state) => state.dashboard);
    const items = data?.projects || [];
    const [filter, setFilter] = useState("all");
    const [showAll, setShowAll] = useState(false);
    const navigate = useNavigate();
    const [elevated, setElevated] = useState(false);

    const location = useLocation();
    const currentPath = location.pathname;
    useEffect(() => {
        if (!data) dispatch(getDashboardData());
    }, [dispatch, data]);

    const filteredProjects = useMemo(() => {
        const displayed = items.filter((p) => p.is_displayed);
        const sorted = [...displayed].sort(
            (a, b) => new Date(b.updated_at || b.date || 0) - new Date(a.updated_at || a.date || 0)
        );
        if (filter === "recent") return sorted.filter((p) => new Date(p.updated_at || p.date || 0) >= RECENT_CUTOFF);
        if (filter === "older") return sorted.filter((p) => new Date(p.updated_at || p.date || 0) < RECENT_CUTOFF);
        return sorted;
    }, [items, filter]);

    const visibleProjects = showAll ? filteredProjects : filteredProjects.slice(0, ITEMS_PER_PAGE);

    const filters = [
        { key: "all", label: t("Tous", "Tous") },
        { key: "recent", label: t("Récents", "Récents") },
        { key: "older", label: t("Archives", "Archives") },
    ];
    const scrollOrNavigate = (text, id) => {
        const isOnHome = currentPath === "/";

        if (id === "formations") {
            navigate("/formations");
            return;
        }

        if (!isOnHome) {
            navigate("/");
            setTimeout(() => {
                scroller.scrollTo(id, {
                    duration: 600,
                    smooth: true,
                    offset: -70,
                });
            }, 300);
        } else {
            scroller.scrollTo(id, {
                duration: 600,
                smooth: true,
                offset: -70,
            });
        }
    };

    useEffect(() => {
        const handleScroll = () => {
            setElevated(window.scrollY > 10);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);


    if (loading && !items.length) {
        return (
            <Box sx={{ maxWidth: 1100, mx: "auto", px: 2 }}>
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                        gap: 3,
                    }}
                >
                    {[...Array(ITEMS_PER_PAGE)].map((_, i) => (
                        <Card key={i}>
                            <CardContent>
                                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1.5 }}>
                                    <Skeleton variant="text" width="50%" height={28} />
                                    <Skeleton variant="text" width="20%" height={18} />
                                </Box>
                                <Skeleton variant="text" width="100%" height={16} />
                                <Skeleton variant="text" width="90%" height={16} />
                                <Skeleton variant="text" width="70%" height={16} />
                                <Box sx={{ display: "flex", gap: 0.5, mt: 2 }}>
                                    {[50, 60, 40].map((w, j) => (
                                        <Skeleton key={j} variant="rectangular" width={w} height={22} sx={{ borderRadius: 0.5 }} />
                                    ))}
                                </Box>
                            </CardContent>
                        </Card>
                    ))}
                </Box>
            </Box>
        );
    }

    if (error && !items.length) {
        return (
            <Box textAlign="center" py={4}>
                <Typography color="error" variant="h6">
                    {t("Erreur lors du chargement des projets")}: {error}
                </Typography>
            </Box>
        );
    }

    return (
        <Box sx={{ maxWidth: 1100, mx: "auto", px: 2 }}>
            {/* ─── Filtres ─── */}
            <Box sx={{ display: "flex", gap: 0.8, mb: 3, flexWrap: "wrap" }}>
                {filters.map(({ key, label }) => (
                    <Button
                        key={key}
                        size="small"
                        onClick={() => { setFilter(key); setShowAll(false); }}
                        sx={{
                            borderRadius: 100, px: 2, py: 0.5,
                            fontSize: "0.7rem", textTransform: "uppercase",
                            letterSpacing: "0.1em", fontWeight: 500, border: 1,
                            borderColor: filter === key ? "primary.main" : "divider",
                            bgcolor: filter === key ? "primary.main" : "transparent",
                            color: filter === key ? "primary.contrastText" : "text.secondary",
                            "&:hover": {
                                borderColor: "primary.main",
                                bgcolor: filter === key ? "primary.main" : (t) => alpha(t.palette.primary.main, 0.08),
                                color: filter === key ? "primary.contrastText" : "primary.main",
                            },
                        }}
                    >
                        {label}
                    </Button>
                ))}
            </Box>

            {/* ═══ GRILLE 2 COLONNES ═══ */}
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        md: "1fr 1fr",
                    },
                    gap: 3,
                    width: "100%",
                }}
            >
                {visibleProjects.map((project) => (
                    <Box key={project.id} sx={{ minWidth: 0 }}>
                        <ProjectCard project={project} />
                    </Box>
                ))}
            </Box>

            {/* ─── Empty ─── */}
            {visibleProjects.length === 0 && (
                <Box sx={{ textAlign: "center", py: 6 }}>
                    <Typography variant="body1" sx={{ color: "text.disabled" }}>
                        {t("Aucun projet trouvé", "Aucun projet dans cette catégorie")}
                    </Typography>
                </Box>
            )}

            {/* ─── Voir tout ─── */}
            {filteredProjects.length > ITEMS_PER_PAGE && (
                <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
                    <Button
                        variant="outlined"
                        onClick={() => setShowAll(!showAll)}
                        sx={{
                            borderRadius: 100, px: 3.5, py: 1,
                            fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase",
                            borderColor: (t) => alpha(t.palette.primary.main, 0.25),
                            color: "primary.main",
                            "&:hover": { bgcolor: "primary.main", color: "primary.contrastText", borderColor: "primary.main" },
                        }}
                    >
                        {showAll ? t("Voir moins", "Voir moins") : `${t("Voir tout", "Voir tout")} (${filteredProjects.length})`}
                    </Button>
                </Box>
            )}
        </Box>
    );
};