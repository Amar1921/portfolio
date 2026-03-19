// ═══════════════════════════════════════════════════════════════
// FILE: pages/portfolio/Portfolio.jsx
// Refactored with gold editorial layout, hero, timeline, sections
// ═══════════════════════════════════════════════════════════════
import React, { useEffect } from "react";
import {
    Typography, Box, Container, Alert, Button, Chip, Divider,
    useTheme, useMediaQuery, alpha, Grid, Card, CardContent
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import RefreshIcon from "@mui/icons-material/Refresh";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import PlaceIcon from "@mui/icons-material/Place";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import Skills from "@/components/skills.jsx";
import { Projects } from "@/components/projects.jsx";
import { Contact } from "@/components/contact.jsx";
import { getDashboardData } from "@/redux/features/dashboardSlice.js";
import { format } from "date-fns";
import { fr, enUS, it } from "date-fns/locale";
import parse from "html-react-parser";

const locales = { fr, en: enUS, it };

// ─── Section Header component ───
const SectionHeader = ({ overline, title, sx = {} }) => {
    const theme = useTheme();
    return (
        <Box sx={{ mb: 5, ...sx }}>
            <Typography
                variant="overline"
                sx={{ color: "primary.main", display: "block", mb: 1 }}
            >
                {overline}
            </Typography>
            <Typography
                variant="h3"
                sx={{ fontSize: { xs: "2rem", md: "2.6rem" }, lineHeight: 1.2, whiteSpace: "pre-line" }}
            >
                {title}
            </Typography>
            <Box
                sx={{
                    width: 50,
                    height: 1,
                    bgcolor: "primary.main",
                    mt: 2,
                }}
            />
        </Box>
    );
};

// ─── Hero Section ───
const HeroSection = ({ data }) => {
    const theme = useTheme();
    const { t } = useTranslation();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

    const scrollToAbout = () => {
        document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <Box
            id="hero"
            sx={{
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
                px: 3,
                pt: 10,
                pb: 6,
                position: "relative",
                background: theme.custom?.heroBg || "transparent",
            }}
        >
            <Typography
                variant="overline"
                sx={{ color: "primary.main", mb: 2, fontSize: "0.68rem" }}
            >
                {t("hero_overline", "Développeur Full-Stack")}
            </Typography>

            <Typography
                variant="h1"
                sx={{
                    fontSize: { xs: "3rem", sm: "4rem", md: "5.5rem" },
                    fontWeight: 300,
                    lineHeight: 1,
                    mb: 1.5,
                    background: theme.custom?.gradient,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                }}
            >
                {data.firstname} {data.lastname}
            </Typography>

            <Typography
                variant="body1"
                sx={{
                    color: "text.secondary",
                    letterSpacing: "0.08em",
                    mb: 3,
                    fontWeight: 300,
                    fontSize: { xs: "0.9rem", md: "1rem" },
                }}
            >
                Symfony · React · Node.js · {t("hero_infra", "Infrastructure Auto-hébergée")}
            </Typography>

            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", justifyContent: "center", mb: 4 }}>
                {data.github && (
                    <Button
                        variant="outlined"
                        href={data.github}
                        target="_blank"
                        startIcon={<GitHubIcon />}
                        sx={{
                            borderRadius: 100,
                            px: 2.5,
                            py: 1,
                            fontSize: "0.75rem",
                            borderColor: (t) => alpha(t.palette.primary.main, 0.25),
                            color: "primary.main",
                            "&:hover": {
                                bgcolor: "primary.main",
                                color: "primary.contrastText",
                                borderColor: "primary.main",
                            },
                        }}
                    >
                        GitHub
                    </Button>
                )}
                {data.linkedin && (
                    <Button
                        variant="outlined"
                        href={data.linkedin}
                        target="_blank"
                        startIcon={<LinkedInIcon />}
                        sx={{
                            borderRadius: 100,
                            px: 2.5,
                            py: 1,
                            fontSize: "0.75rem",
                            borderColor: (t) => alpha(t.palette.primary.main, 0.25),
                            color: "primary.main",
                            "&:hover": {
                                bgcolor: "primary.main",
                                color: "primary.contrastText",
                                borderColor: "primary.main",
                            },
                        }}
                    >
                        LinkedIn
                    </Button>
                )}
                <Button
                    variant="outlined"
                    href={`mailto:${data.email}`}
                    startIcon={<EmailIcon />}
                    sx={{
                        borderRadius: 100,
                        px: 2.5,
                        py: 1,
                        fontSize: "0.75rem",
                        borderColor: (t) => alpha(t.palette.primary.main, 0.25),
                        color: "primary.main",
                        "&:hover": {
                            bgcolor: "primary.main",
                            color: "primary.contrastText",
                            borderColor: "primary.main",
                        },
                    }}
                >
                    Contact
                </Button>
            </Box>

            <Box
                onClick={scrollToAbout}
                sx={{
                    position: "absolute",
                    bottom: 32,
                    color: "text.disabled",
                    cursor: "pointer",
                    animation: "float 3s ease-in-out infinite",
                    "@keyframes float": {
                        "0%, 100%": { transform: "translateY(0)" },
                        "50%": { transform: "translateY(8px)" },
                    },
                }}
            >
                <KeyboardArrowDownIcon fontSize="large" />
            </Box>
        </Box>
    );
};

// ─── About Section ───
const AboutSection = ({ data, currentLangue }) => {
    const { t } = useTranslation();
    const theme = useTheme();
    const presentation = data[`presentation_${currentLangue}`] || data.presentation_fr || "";

    const stats = [
        { value: "15+", label: t("stat_apps", "Apps en Production") },
        { value: "3+", label: t("stat_years", "Ans d'Expérience") },
        { value: "3", label: t("stat_langs", "Langues Parlées") },
        { value: `${(data.formations || []).length}+`, label: t("stat_certs", "Certifications") },
    ];

    return (
        <Box id="about" sx={{ py: 8, px: { xs: 2, md: 4 }, maxWidth: 1200, mx: "auto" }}>
            <SectionHeader
                overline={t("about_label", "À propos")}
                title={t("about_title", "Construire le Web,\nUne Stack à la Fois")}
            />
            <Grid container spacing={5} alignItems="flex-start">
                <Grid item xs={12} md={7}>
                    <Typography variant="body1" sx={{ color: "text.secondary", mb: 2 }}>
                        {parse(presentation)}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary" }}>
                        {t("about_bio", "Basé en Italie. Trilingue français, anglais et italien.")}
                    </Typography>
                </Grid>
                <Grid item xs={12} md={5}>
                    <Grid container spacing={1.5}>
                        {stats.map(({ value, label }) => (
                            <Grid item xs={6} key={label}>
                                <Box
                                    sx={{
                                        bgcolor: "background.paper",
                                        border: 1,
                                        borderColor: "divider",
                                        borderRadius: 2,
                                        p: 2,
                                        textAlign: "center",
                                        transition: "all 0.3s",
                                        "&:hover": {
                                            borderColor: (t) => alpha(t.palette.primary.main, 0.25),
                                            transform: "translateY(-2px)",
                                        },
                                    }}
                                >
                                    <Typography
                                        variant="h3"
                                        sx={{ color: "primary.main", lineHeight: 1, fontSize: "2.2rem" }}
                                    >
                                        {value}
                                    </Typography>
                                    <Typography
                                        variant="caption"
                                        sx={{ color: "text.secondary", textTransform: "uppercase", mt: 0.5, display: "block" }}
                                    >
                                        {label}
                                    </Typography>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Grid>
            </Grid>
        </Box>
    );
};

// ─── Experience Timeline Section ───
const ExperienceTimeline = ({ experiences, currentLangue, formatDate }) => {
    const { t } = useTranslation();
    const theme = useTheme();
    if (!experiences || !experiences.length) return null;

    return (
        <Box id="experience" sx={{ py: 8, px: { xs: 2, md: 4 }, maxWidth: 1200, mx: "auto" }}>
            <SectionHeader
                overline={t("exp_label", "Parcours")}
                title={t("exp_title", "Expérience Professionnelle")}
            />
            <Box sx={{ position: "relative", pl: { xs: 3, md: 4 } }}>
                {/* Timeline line */}
                <Box
                    sx={{
                        position: "absolute",
                        left: { xs: 8, md: 12 },
                        top: 0,
                        bottom: 0,
                        width: 1,
                        bgcolor: "divider",
                    }}
                />
                {experiences.map((exp, i) => (
                    <Box key={exp.id || i} sx={{ position: "relative", pb: i < experiences.length - 1 ? 5 : 0 }}>
                        {/* Dot */}
                        <Box
                            sx={{
                                position: "absolute",
                                left: { xs: -19, md: -24 },
                                top: 4,
                                width: 10,
                                height: 10,
                                borderRadius: "50%",
                                bgcolor: "primary.main",
                                border: 2,
                                borderColor: "background.default",
                            }}
                        />
                        <Box sx={{ display: "flex", alignItems: "baseline", gap: 1, flexWrap: "wrap" }}>
                            <Typography variant="h5" sx={{ fontSize: "1.2rem" }}>
                                {exp.title}
                            </Typography>
                            <Typography sx={{ color: "primary.main", fontWeight: 500, fontSize: "0.85rem" }}>
                                {exp.employer}
                            </Typography>
                        </Box>
                        <Box sx={{ display: "flex", gap: 1, mt: 0.3, flexWrap: "wrap", color: "text.disabled", fontSize: "0.72rem" }}>
                            <Typography variant="caption">
                                {formatDate(exp.debut)} — {formatDate(exp.end)}
                            </Typography>
                            <Typography variant="caption" sx={{ display: "flex", alignItems: "center", gap: 0.3 }}>
                                <PlaceIcon sx={{ fontSize: 12 }} /> {exp.adresse}
                            </Typography>
                        </Box>
                        <Box sx={{ mt: 1, color: "text.secondary", fontSize: "0.85rem", lineHeight: 1.8, fontWeight: 300, "& ul": { pl: 2 }, "& li": { mb: 0.5 } }}>
                            {parse(exp[`description_${currentLangue}`] || "")}
                        </Box>
                    </Box>
                ))}
            </Box>
        </Box>
    );
};

// ═══════════════════════════════════════════════════════════════
// MAIN PORTFOLIO COMPONENT
// ═══════════════════════════════════════════════════════════════
export const Portfolio = () => {
    const dispatch = useDispatch();
    const { t, i18n } = useTranslation();
    const { loading, error, data } = useSelector((state) => state.dashboard);
    const currentLangue = i18n.language;

    useEffect(() => {
        if (!data) dispatch(getDashboardData());
    }, [dispatch, data]);

    const formatDate = (dateStr, formatStr = "MMM yyyy") => {
        if (!dateStr) return t("Present", "Présent");
        try {
            return format(new Date(dateStr), formatStr, { locale: locales[currentLangue] || fr });
        } catch {
            return dateStr;
        }
    };

    // ─── Error state ───
    if (error && !data) {
        return (
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    minHeight: "100vh",
                    p: 3,
                    gap: 3,
                }}
            >
                <ErrorOutlineIcon sx={{ fontSize: 80, color: "error.main" }} />
                <Alert severity="error" variant="filled" sx={{ maxWidth: 600, borderRadius: 2 }}>
                    <Typography variant="h5" gutterBottom fontWeight="bold">
                        {t("Oops ! Une erreur est survenue")}
                    </Typography>
                    <Typography variant="body1" paragraph>
                        {error}
                    </Typography>
                </Alert>
                <Button
                    variant="contained"
                    startIcon={<RefreshIcon />}
                    onClick={() => dispatch(getDashboardData())}
                    size="large"
                >
                    {t("Réessayer")}
                </Button>
            </Box>
        );
    }

    if (!data) return null;

    return (
        <Box sx={{ flexGrow: 1 }}>
            {/* ═══ HERO ═══ */}
            <HeroSection data={data} />

            {/* ═══ ABOUT ═══ */}
            <AboutSection data={data} currentLangue={currentLangue} />

            {/* ═══ EXPERIENCE TIMELINE ═══ */}
            {data.experiences?.length > 0 && (
                <ExperienceTimeline
                    experiences={data.experiences}
                    currentLangue={currentLangue}
                    formatDate={formatDate}
                />
            )}
            {/* ═══ PROJECTS ═══ */}
            {data.projects?.filter((p) => p.is_displayed).length > 0 && (
                <Box id="projects" sx={{ py: 8, px: { xs: 2, md: 4 }, maxWidth: 1200, mx: "auto" }}>
                    <SectionHeader
                        overline={t("projects_label", "Portfolio")}
                        title={t("projects_title", "Projets Sélectionnés")}
                    />
                    <Projects />
                </Box>
            )}

            {/* ═══ SKILLS ═══ */}
            {data.skylls?.length > 0 && (
                <Box id="skills" sx={{ py: 8, px: { xs: 2, md: 4 }, maxWidth: 1200, mx: "auto" }}>
                    <SectionHeader
                        overline={t("skills_label", "Expertise")}
                        title={t("skills_title", "Compétences Techniques")}
                    />
                    <Skills />
                </Box>
            )}


            {/* ═══ CONTACT ═══ */}
            <Box id="contact" sx={{ py: 8, px: { xs: 2, md: 4 }, maxWidth: 1200, mx: "auto" }}>
                <SectionHeader
                    overline={t("contact_label", "Contact")}
                    title={t("contact_title", "Travaillons Ensemble")}
                />
                <Contact />
            </Box>

            {/* ═══ FOOTER ═══ */}
            <Box
                component="footer"
                sx={{
                    textAlign: "center",
                    py: 3,
                    px: 2,
                    borderTop: 1,
                    borderColor: "divider",
                }}
            >
                <Typography variant="caption" sx={{ color: "text.disabled" }}>
                    © {new Date().getFullYear()} {data.firstname} {data.lastname} —{" "}
                    {t("footer_text", "Conçu avec React & Redux Toolkit")}
                </Typography>
            </Box>
        </Box>
    );
};
