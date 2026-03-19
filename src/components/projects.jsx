// import { useEffect, useMemo, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {
//     Button,
//     Card,
//     CardActions,
//     CardContent,
//     CardMedia,
//     IconButton,
//     Modal,
//     Pagination,
//     Skeleton,
//     Typography,
//     useTheme,
//     Box
// } from "@mui/material";
// import CloseIcon from "@mui/icons-material/Close";
// import Carousel from "react-material-ui-carousel";
// import DOMPurify from "dompurify";
// import { useTranslation } from "react-i18next";
// import { isHtmlContent } from "@/fonctions/index.js";
// import { getDashboardData } from "@/redux/features/dashboardSlice.js";
//
// const base_img = import.meta.env.VITE_BASE_URL;
//
// export const Projects = () => {
//     const dispatch = useDispatch();
//     const theme = useTheme();
//     const { t, i18n } = useTranslation();
//     const currentLangue = i18n.language;
//
//     const { data, loading, error } = useSelector((state) => state.dashboard);
//     const items = data?.projects || [];
//
//     const [currentPage, setCurrentPage] = useState(1);
//     const [selectedProject, setSelectedProject] = useState(null);
//     const [modalOpen, setModalOpen] = useState(false);
//     const [hoveredCard, setHoveredCard] = useState(null);
//     const [showAll, setShowAll] = useState(() => {
//         const saved = localStorage.getItem("showAllProjects");
//         return saved ? JSON.parse(saved) : false;
//     });
//
//     const projectsPerPage = 3;
//
//     useEffect(() => {
//         if (!data) {
//             dispatch(getDashboardData());
//         }
//     }, [dispatch, data]);
//
//     useEffect(() => {
//         localStorage.setItem("showAllProjects", JSON.stringify(showAll));
//     }, [showAll]);
//
//     const filteredProjects = useMemo(
//         () => items.filter((p) => p.is_displayed === true),
//         [items]
//     );
//
//     const sortedProjects = useMemo(() => {
//         return [...filteredProjects].sort((a, b) => {
//             if (a.ordre === null && b.ordre === null) return 0;
//             if (a.ordre === null) return 1;
//             if (b.ordre === null) return -1;
//             return a.ordre - b.ordre;
//         });
//     }, [filteredProjects]);
//
//     const totalPages = Math.ceil(sortedProjects.length / projectsPerPage);
//
//     const displayedProjects = useMemo(() => {
//         if (showAll) return sortedProjects;
//         const start = (currentPage - 1) * projectsPerPage;
//         return sortedProjects.slice(start, start + projectsPerPage);
//     }, [sortedProjects, currentPage, showAll]);
//
//     const handleOpenModal = (project) => {
//         setSelectedProject(project);
//         setModalOpen(true);
//     };
//
//     const handleCloseModal = () => {
//         setSelectedProject(null);
//         setModalOpen(false);
//     };
//
//     const handlePageChange = (event, value) => {
//         setCurrentPage(value);
//     };
//
//     const handleToggleShowAll = () => {
//         setShowAll((prev) => !prev);
//         setCurrentPage(1);
//     };
//
//     const getCardStyles = (projectId) => ({
//         maxWidth: 360,
//         width: { xs: '100%', sm: 350 },
//         height: 380,
//         display: "flex",
//         flexDirection: "column",
//         borderRadius: 3,
//         boxShadow: hoveredCard === projectId
//             ? theme.palette.mode === 'dark'
//                 ? '0 20px 50px rgba(0,0,0,0.4)'
//                 : '0 20px 50px rgba(0,0,0,0.2)'
//             : theme.palette.mode === 'dark'
//                 ? '0 8px 30px rgba(0,0,0,0.3)'
//                 : '0 8px 30px rgba(0,0,0,0.12)',
//         transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
//         transform: hoveredCard === projectId ? 'translateY(-12px) scale(1.02)' : 'translateY(0) scale(1)',
//         background: theme.palette.mode === 'dark'
//             ? 'linear-gradient(145deg, #1e1e1e 0%, #2d2d2d 100%)'
//             : 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)',
//         overflow: 'hidden',
//         position: 'relative',
//         '&::before': {
//             content: '""',
//             position: 'absolute',
//             top: 0,
//             left: 0,
//             right: 0,
//             height: 4,
//             background: 'linear-gradient(45deg, #2196F3, #21CBF3)',
//             transform: hoveredCard === projectId ? 'scaleX(1)' : 'scaleX(0)',
//             transition: 'transform 0.3s ease',
//         }
//     });
//
//     if (loading && !items.length) {
//         return (
//             <Box sx={{ py: 4 }}>
//                 <Box display="flex" flexWrap="wrap" gap={3} justifyContent="center">
//                     {[...Array(3)].map((_, index) => (
//                         <Card key={index} sx={{ maxWidth: 360, width: 350, height: 380 }}>
//                             <Skeleton variant="rectangular" height={220} animation="wave" />
//                             <CardContent>
//                                 <Skeleton variant="text" height={30} animation="wave" />
//                                 <Skeleton variant="text" height={20} animation="wave" width="80%" />
//                             </CardContent>
//                             <CardActions>
//                                 <Skeleton variant="rectangular" width={80} height={32} />
//                                 <Skeleton variant="rectangular" width={80} height={32} />
//                             </CardActions>
//                         </Card>
//                     ))}
//                 </Box>
//             </Box>
//         );
//     }
//
//     if (error && !items.length) {
//         return (
//             <Box textAlign="center" py={4}>
//                 <Typography color="error" variant="h6" gutterBottom>
//                     {t("Erreur lors du chargement des projets")}: {error}
//                 </Typography>
//             </Box>
//         );
//     }
//
//     return (
//         <Box sx={{ py: 4 }}>
//             <Box display="flex" flexWrap="wrap" gap={3} justifyContent="center">
//                 {displayedProjects.map((project) => (
//                     <Card
//                         key={project.id}
//                         sx={getCardStyles(project.id)}
//                         onMouseEnter={() => setHoveredCard(project.id)}
//                         onMouseLeave={() => setHoveredCard(null)}
//                     >
//                         {project.images && project.images.length > 0 ? (
//                             <CardMedia
//                                 component="img"
//                                 height="220"
//                                 image={`${base_img}/uploads/projects/${project.images[0].path.split('/').pop()}`}
//                                 alt={project.name}
//                                 sx={{
//                                     width: "100%",
//                                     height: 220,
//                                     objectFit: 'cover',
//                                     transition: 'all 0.4s ease',
//                                     transform: hoveredCard === project.id ? 'scale(1.1)' : 'scale(1)',
//                                 }}
//                             />
//                         ) : (
//                             <Box sx={{ height: 220, bgcolor: 'grey.200' }} />
//                         )}
//
//                         <CardContent sx={{ flexGrow: 1, p: 2.5 }}>
//                             <Typography
//                                 gutterBottom
//                                 variant="h6"
//                                 component="div"
//                                 sx={{
//                                     fontWeight: 'bold',
//                                     textAlign: 'center',
//                                     minHeight: '2.4rem'
//                                 }}
//                             >
//                                 {project.name}
//                             </Typography>
//                         </CardContent>
//
//                         <CardActions sx={{ justifyContent: 'center', gap: 1.5, pb: 2.5 }}>
//                             <Button
//                                 size="small"
//                                 variant="contained"
//                                 onClick={() => handleOpenModal(project)}
//                             >
//                                 {t("Détails")}
//                             </Button>
//                             {project.link && (
//                                 <Button
//                                     size="small"
//                                     variant="outlined"
//                                     href={project.link}
//                                     target="_blank"
//                                 >
//                                     {t("Lien")}
//                                 </Button>
//                             )}
//                             {project.github && (
//                                 <Button
//                                     size="small"
//                                     variant="outlined"
//                                     href={project.github}
//                                     target="_blank"
//                                 >
//                                     GitHub
//                                 </Button>
//                             )}
//                         </CardActions>
//                     </Card>
//                 ))}
//             </Box>
//
//             {filteredProjects.length > 0 && (
//                 <>
//                     <Box display="flex" justifyContent="center" mt={4}>
//                         <Button variant="outlined" onClick={handleToggleShowAll}>
//                             {showAll ? t("Réduire") : `${t("Voir tout")} (${filteredProjects.length})`}
//                         </Button>
//                     </Box>
//
//                     {!showAll && totalPages > 1 && (
//                         <Box display="flex" justifyContent="center" mt={4}>
//                             <Pagination
//                                 count={totalPages}
//                                 page={currentPage}
//                                 onChange={handlePageChange}
//                                 color="primary"
//                             />
//                         </Box>
//                     )}
//                 </>
//             )}
//
//             {selectedProject && (
//                 <ProjectModal
//                     open={modalOpen}
//                     onClose={handleCloseModal}
//                     project={selectedProject}
//                     currentLangue={currentLangue}
//                 />
//             )}
//         </Box>
//     );
// };
//
// const ProjectModal = ({ open, onClose, project, currentLangue }) => {
//     const theme = useTheme();
//
//     const getDescription = () => {
//         switch (currentLangue) {
//             case "fr": return project.description_fr;
//             case "en": return project.description_en;
//             case "it": return project.description_it;
//             default: return project.description_fr;
//         }
//     };
//
//     const description = getDescription();
//     const isHtml = isHtmlContent(description);
//
//     return (
//         <Modal open={open} onClose={onClose} closeAfterTransition>
//             <Box sx={{
//                 position: "absolute",
//                 top: "50%",
//                 left: "50%",
//                 transform: "translate(-50%, -50%)",
//                 width: "90%",
//                 maxWidth: 800,
//                 maxHeight: "90vh",
//                 overflowY: "auto",
//                 bgcolor: "background.paper",
//                 boxShadow: 24,
//                 p: { xs: 2, sm: 4 },
//                 borderRadius: 4,
//             }}>
//                 <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
//                     <Typography variant="h4" component="h2" fontWeight="bold">
//                         {project.name}
//                     </Typography>
//                     <IconButton onClick={onClose}>
//                         <CloseIcon />
//                     </IconButton>
//                 </Box>
//
//                 {project.images && project.images.length > 0 ? (
//                     <Carousel
//                         navButtonsAlwaysVisible
//                         animation="fade"
//                         autoPlay
//                         interval={4000}
//                         sx={{ mb: 3, borderRadius: 2 }}
//                     >
//                         {project.images.map((image) => (
//                             <Box key={image.id} sx={{ width: "100%", textAlign: "center" }}>
//                                 <img
//                                     src={`${base_img}/uploads/projects/${image.path.split('/').pop()}`}
//                                     alt={project.name}
//                                     style={{
//                                         width: "100%",
//                                         maxHeight: 400,
//                                         objectFit: "contain",
//                                         borderRadius: 8,
//                                     }}
//                                 />
//                             </Box>
//                         ))}
//                     </Carousel>
//                 ) : null}
//
//                 <Box sx={{
//                     backgroundColor: theme.palette.mode === 'dark'
//                         ? 'rgba(33, 150, 243, 0.08)'
//                         : 'rgba(33, 150, 243, 0.05)',
//                     borderRadius: 3,
//                     p: 3
//                 }}>
//                     <Typography
//                         component="div"
//                         variant="body1"
//                         dangerouslySetInnerHTML={{
//                             __html: DOMPurify.sanitize(description, {
//                                 ALLOWED_TAGS: [
//                                     'p', 'br', 'strong', 'b', 'em', 'i', 'u',
//                                     'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
//                                     'ul', 'ol', 'li', 'blockquote', 'pre', 'code',
//                                     'a', 'img', 'span', 'div'
//                                 ],
//                                 ALLOWED_ATTR: ['href', 'target', 'src', 'alt', 'class', 'style']
//                             })
//                         }}
//                     />
//                 </Box>
//             </Box>
//         </Modal>
//     );
// };

// ═══════════════════════════════════════════════════════════════
// FILE: components/projects.jsx
// Projects grid — 2 columns on ≥900px, 1 column below
// Uses CSS Grid with minmax for bulletproof layout
// ═══════════════════════════════════════════════════════════════
import React, { useMemo, useState, useEffect } from "react";
import {
    Box, Button, Card, CardContent, Skeleton,
    Typography, alpha
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { getDashboardData } from "@/redux/features/dashboardSlice.js";
import { ProjectCard } from "@/pages/projetcs/ProjectCard.jsx";
import {navigateTo} from "@/fonctions/scroollTop.jsx";

const RECENT_CUTOFF = new Date();
RECENT_CUTOFF.setMonth(RECENT_CUTOFF.getMonth() - 6);

const ITEMS_PER_PAGE = 6;

// ─── Style de la grille — réutilisé pour skeleton + cards ───
const gridSx = {
    display: "grid",
    gridTemplateColumns: {
        xs: "1fr",                          // mobile : 1 colonne
        md: "repeat(2, 1fr)",               // ≥900px : 2 colonnes
    },
    gap: 3,
};

export const Projects = () => {
    const dispatch = useDispatch();
    const { t } = useTranslation();
    const { data, loading, error } = useSelector((state) => state.dashboard);
    const items = data?.projects || [];

    const [filter, setFilter] = useState("all");
    const [showAll, setShowAll] = useState(false);

    useEffect(() => {
        if (!data) dispatch(getDashboardData());
    }, [dispatch, data]);
    useEffect(() => {
        navigateTo("")
    },[])

    const filteredProjects = useMemo(() => {
        const displayed = items.filter((p) => p.is_displayed);
        const sorted = [...displayed].sort((a, b) =>
            new Date(b.updated_at || b.date || 0) - new Date(a.updated_at || a.date || 0)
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

    // ─── Loading ───
    if (loading && !items.length) {
        return (
            <Box sx={gridSx}>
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
        <Box>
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

            {/* ─── Grille projets — 2 colonnes ─── */}
            <Box sx={gridSx}>
                {visibleProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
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
                            fontSize: "0.75rem", letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            borderColor: (t) => alpha(t.palette.primary.main, 0.25),
                            color: "primary.main",
                            "&:hover": {
                                bgcolor: "primary.main",
                                color: "primary.contrastText",
                                borderColor: "primary.main",
                            },
                        }}
                    >
                        {showAll ? t("Voir moins", "Voir moins") : `${t("Voir tout", "Voir tout")} (${filteredProjects.length})`}
                    </Button>
                </Box>
            )}
        </Box>
    );
};