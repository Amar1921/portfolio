// ═══════════════════════════════════════════════════════════════
// FILE: pages/portfolio/projects/ProjectDetail.jsx
// Full project detail page — FIXED image paths
// ═══════════════════════════════════════════════════════════════
import React, { useEffect, useMemo } from "react";
import {
    Box, Typography, Button, Chip, Grid, Skeleton,
    alpha, useTheme, Container, Divider
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import Carousel from "react-material-ui-carousel";
import DOMPurify from "dompurify";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import GitHubIcon from "@mui/icons-material/GitHub";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import StarIcon from "@mui/icons-material/Star";
import { getDashboardData } from "@/redux/features/dashboardSlice.js";

const BASE_URL = import.meta.env.VITE_BASE_URL;

const RECENT_CUTOFF = new Date();
RECENT_CUTOFF.setMonth(RECENT_CUTOFF.getMonth() - 6);

const SANITIZE_CONFIG = {
    ALLOWED_TAGS: [
        "p", "br", "strong", "b", "em", "i", "u",
        "h1", "h2", "h3", "h4", "h5", "h6",
        "ul", "ol", "li", "blockquote", "pre", "code",
        "a", "img", "span", "div", "hr",
    ],
    ALLOWED_ATTR: ["href", "target", "src", "alt", "class", "style", "rel"],
};

/**
 * Construire l'URL complète d'une image projet.
 * API retourne : { path: "/uploads/projects/69bb461edf3d4.webp" }
 */
const getImageUrl = (image) => {
    if (!image?.path) return null;
    if (image.path.startsWith("http")) return image.path;
    return `${BASE_URL}${image.path}`;
};

/**
 * Extraire les technologies depuis le HTML de description
 */
const extractTechs = (html) => {
    const techs = [
        "React", "Symfony", "Node.js", "Express", "MySQL", "JWT", "PHP",
        "Tailwind CSS", "Redux", "Vite", "Bootstrap", "MUI", "Chart.js",
        "Socket.IO", "EasyAdmin", "Angular", "Doctrine", "Axios",
        "VichUploader", "Recharts", "MongoDB", "API REST", "JavaScript",
        "HTML", "CSS", "Leaflet", "DeepSeek", "Lucide React", "Ant Design",
        "Material UI", "Stripe", "Firebase", "i18n", "SSE",
        "React Big Calendar", "Google Books API", "QR Code", "PM2",
        "Let's Encrypt", "Apache", "PHP-FPM", "Redux Toolkit",
    ];
    if (!html) return [];
    const text = html.replace(/<[^>]*>/g, " ").toLowerCase();
    return techs.filter((t) => text.includes(t.toLowerCase()));
};

export const ProjectDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const theme = useTheme();
    const { t, i18n } = useTranslation();
    const lang = i18n.language;

    const { data, loading } = useSelector((state) => state.dashboard);
    const projects = data?.projects || [];

    useEffect(() => {
        if (!data) dispatch(getDashboardData());
    }, [dispatch, data]);

    // Scroll to top when navigating between projects
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, [id]);

    // Projets triés + navigation prev/next
    const sortedProjects = useMemo(() => {
        return [...projects]
            .filter((p) => p.is_displayed)
            .sort(
                (a, b) =>
                    new Date(b.updated_at || b.date || 0) -
                    new Date(a.updated_at || a.date || 0)
            );
    }, [projects]);

    const currentIndex = sortedProjects.findIndex(
        (p) => String(p.id) === String(id)
    );
    const project = sortedProjects[currentIndex];
    const prevProject =
        currentIndex > 0 ? sortedProjects[currentIndex - 1] : null;
    const nextProject =
        currentIndex < sortedProjects.length - 1
            ? sortedProjects[currentIndex + 1]
            : null;

    // ─── Loading ───
    if (loading && !data) {
        return (
            <Container maxWidth="lg" sx={{ pt: 12, pb: 6 }}>
                <Skeleton
                    variant="rectangular"
                    width={180}
                    height={36}
                    sx={{ borderRadius: 100, mb: 4 }}
                />
                <Skeleton variant="text" width="60%" height={50} />
                <Skeleton variant="text" width="30%" height={24} sx={{ mt: 1 }} />
                <Box sx={{ display: "flex", gap: 0.5, mt: 2 }}>
                    {[80, 60, 50, 70].map((w, i) => (
                        <Skeleton
                            key={i}
                            variant="rectangular"
                            width={w}
                            height={22}
                            sx={{ borderRadius: 0.5 }}
                        />
                    ))}
                </Box>
                <Skeleton
                    variant="rectangular"
                    height={400}
                    sx={{ borderRadius: 3, mt: 4 }}
                />
                <Skeleton
                    variant="rectangular"
                    height={200}
                    sx={{ borderRadius: 3, mt: 3 }}
                />
            </Container>
        );
    }

    // ─── Not found ───
    if (!project) {
        return (
            <Container maxWidth="lg" sx={{ pt: 12, pb: 6, textAlign: "center" }}>
                <Typography
                    variant="h4"
                    sx={{ fontFamily: "'Cormorant Garamond', serif", mb: 2 }}
                >
                    {t("Projet non trouvé", "Projet non trouvé")}
                </Typography>
                <Typography
                    variant="body1"
                    sx={{ color: "text.secondary", mb: 4 }}
                >
                    {t(
                        "Ce projet n'existe pas ou a été supprimé.",
                        "Ce projet n'existe pas ou a été supprimé."
                    )}
                </Typography>
                <Button
                    variant="outlined"
                    startIcon={<ArrowBackIcon />}
                    onClick={() => navigate("/")}
                    sx={{
                        borderRadius: 100,
                        px: 3,
                        borderColor: (t) => alpha(t.palette.primary.main, 0.25),
                        color: "primary.main",
                        "&:hover": {
                            bgcolor: "primary.main",
                            color: "primary.contrastText",
                            borderColor: "primary.main",
                        },
                    }}
                >
                    {t("Retour aux projets", "Retour aux projets")}
                </Button>
            </Container>
        );
    }

    // ─── Data ───
    const description =
        project[`description_${lang}`] || project.description_fr || "";
    const sanitizedHtml = DOMPurify.sanitize(description, SANITIZE_CONFIG);
    const techs = extractTechs(description);
    const projectDate = project.updated_at || project.date;
    const isRecent = projectDate && new Date(projectDate) >= RECENT_CUTOFF;
    const images = project.images || [];

    const dateFormatted = projectDate
        ? new Date(projectDate).toLocaleDateString(
            lang === "fr" ? "fr-FR" : lang === "it" ? "it-IT" : "en-US",
            { day: "numeric", month: "long", year: "numeric" }
        )
        : "";

    // ─── Common pill button style ───
    const pillOutlinedSx = {
        borderRadius: 100,
        px: 3,
        borderColor: (t) => alpha(t.palette.primary.main, 0.25),
        color: "primary.main",
        "&:hover": {
            bgcolor: "primary.main",
            color: "primary.contrastText",
            borderColor: "primary.main",
        },
    };

    return (
        <Container maxWidth="lg" sx={{ pt: { xs: 10, md: 12 }, pb: 6 }}>
            {/* ═══ Bouton retour ═══ */}
            <Button
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate("/")}
                sx={{
                    mb: 4,
                    ...pillOutlinedSx,
                    px: 2.5,
                    py: 0.8,
                    fontSize: "0.75rem",
                    border: 1,
                    textTransform: "none",
                    fontWeight: 500,
                }}
            >
                {t("Retour aux projets", "Retour aux projets")}
            </Button>

            {/* ═══ Header ═══ */}
            <Box sx={{ mb: 4 }}>
                {/* Badge + date */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        flexWrap: "wrap",
                        mb: 1,
                    }}
                >
                    {isRecent && (
                        <Chip
                            icon={
                                <StarIcon sx={{ fontSize: "12px !important" }} />
                            }
                            label={t("Nouveau", "Nouveau")}
                            size="small"
                            sx={{
                                bgcolor: "primary.main",
                                color: "primary.contrastText",
                                fontWeight: 700,
                                fontSize: "0.6rem",
                                letterSpacing: "0.1em",
                                textTransform: "uppercase",
                                height: 24,
                                "& .MuiChip-icon": { color: "inherit" },
                            }}
                        />
                    )}
                    {dateFormatted && (
                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 0.5,
                                color: "text.disabled",
                            }}
                        >
                            <CalendarTodayIcon sx={{ fontSize: 14 }} />
                            <Typography variant="caption">
                                {dateFormatted}
                            </Typography>
                        </Box>
                    )}
                </Box>

                {/* Titre */}
                <Typography
                    variant="h2"
                    sx={{
                        fontSize: { xs: "2rem", md: "3rem" },
                        fontWeight: 300,
                        lineHeight: 1.15,
                        mb: 2,
                    }}
                >
                    {project.name}
                </Typography>

                {/* Tech tags */}
                {techs.length > 0 && (
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.6 }}>
                        {techs.map((tech) => (
                            <Chip
                                key={tech}
                                label={tech}
                                size="small"
                                variant="filled"
                            />
                        ))}
                    </Box>
                )}

                {/* Boutons d'action */}
                <Box sx={{ display: "flex", gap: 1, mt: 3 }}>
                    {project.link && (
                        <Button
                            variant="contained"
                            startIcon={<OpenInNewIcon />}
                            href={project.link}
                            target="_blank"
                            sx={{ borderRadius: 100, px: 3 }}
                        >
                            {t("Voir le site", "Voir le site")}
                        </Button>
                    )}
                    {project.github && (
                        <Button
                            variant="outlined"
                            startIcon={<GitHubIcon />}
                            href={project.github}
                            target="_blank"
                            sx={{ ...pillOutlinedSx, border: 1 }}
                        >
                            GitHub
                        </Button>
                    )}
                </Box>
            </Box>

            {/* ═══ Carousel d'images — CORRIGÉ ═══ */}
            {images.length > 0 && (
                <Box
                    sx={{
                        mb: 5,
                        borderRadius: 3,
                        overflow: "hidden",
                        border: 1,
                        borderColor: "divider",
                    }}
                >
                    <Carousel
                        navButtonsAlwaysVisible={images.length > 1}
                        animation="fade"
                        autoPlay
                        interval={5000}
                        indicators={images.length > 1}
                        navButtonsProps={{
                            style: {
                                backgroundColor: alpha(
                                    theme.palette.primary.main,
                                    0.7
                                ),
                                color: theme.palette.primary.contrastText,
                                borderRadius: 8,
                            },
                        }}
                        indicatorIconButtonProps={{
                            style: {
                                color: alpha(theme.palette.primary.main, 0.3),
                            },
                        }}
                        activeIndicatorIconButtonProps={{
                            style: { color: theme.palette.primary.main },
                        }}
                    >
                        {images.map((image) => {
                            const imgUrl = getImageUrl(image);
                            return (
                                <Box
                                    key={image.id}
                                    sx={{
                                        width: "100%",
                                        display: "flex",
                                        justifyContent: "center",
                                        bgcolor: (t) =>
                                            alpha(
                                                t.palette.background.paper,
                                                0.5
                                            ),
                                        minHeight: 300,
                                    }}
                                >
                                    {imgUrl && (
                                        <img
                                            src={imgUrl}
                                            alt={
                                                image.name || project.name
                                            }
                                            style={{
                                                width: "100%",
                                                maxHeight: 500,
                                                objectFit: "contain",
                                            }}
                                        />
                                    )}
                                </Box>
                            );
                        })}
                    </Carousel>
                </Box>
            )}

            {/* ═══ Description HTML ═══ */}
            <Box
                sx={{
                    bgcolor: (t) => alpha(t.palette.primary.main, 0.04),
                    borderRadius: 3,
                    p: { xs: 3, md: 4 },
                    border: 1,
                    borderColor: (t) =>
                        alpha(t.palette.primary.main, 0.1),
                    mb: 5,
                    // Styling du contenu HTML injecté
                    "& h1, & h2, & h3, & h4": {
                        fontFamily: "'Cormorant Garamond', serif",
                        fontWeight: 500,
                        mt: 3,
                        mb: 1.5,
                        color: "text.primary",
                    },
                    "& h2": { fontSize: "1.5rem" },
                    "& h3": { fontSize: "1.25rem" },
                    "& h4": { fontSize: "1.1rem" },
                    "& p": {
                        color: "text.secondary",
                        lineHeight: 1.8,
                        mb: 1.5,
                        fontWeight: 300,
                    },
                    "& ul, & ol": {
                        pl: 3,
                        mb: 2,
                        color: "text.secondary",
                    },
                    "& li": {
                        mb: 0.8,
                        lineHeight: 1.7,
                        fontWeight: 300,
                    },
                    "& strong, & b": {
                        fontWeight: 600,
                        color: "text.primary",
                    },
                    "& a": {
                        color: "primary.main",
                        textDecoration: "none",
                        fontWeight: 500,
                        "&:hover": { textDecoration: "underline" },
                    },
                    "& code": {
                        fontFamily: "monospace",
                        bgcolor: (t) =>
                            alpha(t.palette.primary.main, 0.08),
                        px: 0.8,
                        py: 0.2,
                        borderRadius: 0.5,
                        fontSize: "0.85em",
                    },
                    "& pre": {
                        bgcolor: (t) =>
                            alpha(t.palette.primary.main, 0.06),
                        p: 2,
                        borderRadius: 2,
                        overflow: "auto",
                        mb: 2,
                    },
                    "& blockquote": {
                        borderLeft: 3,
                        borderColor: "primary.main",
                        pl: 2,
                        ml: 0,
                        fontStyle: "italic",
                        color: "text.secondary",
                    },
                }}
            >
                <Typography
                    component="div"
                    dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
                />
            </Box>

            {/* ═══ Navigation Précédent / Suivant ═══ */}
            <Divider sx={{ mb: 4 }} />
            <Grid container spacing={2}>
                <Grid item xs={6}>
                    {prevProject && (
                        <Button
                            fullWidth
                            startIcon={<ArrowBackIcon />}
                            onClick={() =>
                                navigate(`/project/${prevProject.id}`)
                            }
                            sx={{
                                justifyContent: "flex-start",
                                textAlign: "left",
                                textTransform: "none",
                                color: "text.secondary",
                                py: 2,
                                px: 2,
                                borderRadius: 2,
                                border: 1,
                                borderColor: "divider",
                                "&:hover": {
                                    borderColor: (t) =>
                                        alpha(t.palette.primary.main, 0.3),
                                    bgcolor: (t) =>
                                        alpha(t.palette.primary.main, 0.04),
                                },
                            }}
                        >
                            <Box>
                                <Typography
                                    variant="caption"
                                    sx={{
                                        color: "text.disabled",
                                        display: "block",
                                    }}
                                >
                                    {t("Précédent", "Précédent")}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    sx={{
                                        fontFamily:
                                            "'Cormorant Garamond', serif",
                                        fontWeight: 500,
                                        color: "text.primary",
                                        fontSize: {
                                            xs: "0.8rem",
                                            sm: "0.9rem",
                                        },
                                    }}
                                >
                                    {prevProject.name}
                                </Typography>
                            </Box>
                        </Button>
                    )}
                </Grid>
                <Grid item xs={6}>
                    {nextProject && (
                        <Button
                            fullWidth
                            endIcon={<ArrowForwardIcon />}
                            onClick={() =>
                                navigate(`/project/${nextProject.id}`)
                            }
                            sx={{
                                justifyContent: "flex-end",
                                textAlign: "right",
                                textTransform: "none",
                                color: "text.secondary",
                                py: 2,
                                px: 2,
                                borderRadius: 2,
                                border: 1,
                                borderColor: "divider",
                                "&:hover": {
                                    borderColor: (t) =>
                                        alpha(t.palette.primary.main, 0.3),
                                    bgcolor: (t) =>
                                        alpha(t.palette.primary.main, 0.04),
                                },
                            }}
                        >
                            <Box>
                                <Typography
                                    variant="caption"
                                    sx={{
                                        color: "text.disabled",
                                        display: "block",
                                    }}
                                >
                                    {t("Suivant", "Suivant")}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    sx={{
                                        fontFamily:
                                            "'Cormorant Garamond', serif",
                                        fontWeight: 500,
                                        color: "text.primary",
                                        fontSize: {
                                            xs: "0.8rem",
                                            sm: "0.9rem",
                                        },
                                    }}
                                >
                                    {nextProject.name}
                                </Typography>
                            </Box>
                        </Button>
                    )}
                </Grid>
            </Grid>
        </Container>
    );
};