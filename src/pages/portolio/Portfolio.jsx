// ═══════════════════════════════════════════════════════════════
// FILE: Portfolio.jsx — REMPLACE ENTIÈREMENT ton ancien fichier
// Plus de Grid container/item — tout en Box + CSS Grid
// ═══════════════════════════════════════════════════════════════
import React, { useEffect } from "react";
import {
    Typography, Box, Alert, Button, Chip, Card, CardContent,
    CardActions, useTheme, alpha
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import RefreshIcon from "@mui/icons-material/Refresh";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import PlaceIcon from "@mui/icons-material/Place";
import BusinessIcon from "@mui/icons-material/Business";
import Skills from "@/components/skills.jsx";
import { Projects } from "@/pages/projetcs/Project.jsx";
import { Contact } from "@/components/contact.jsx";
import Presentation from "@/components/presentation.jsx";
import { getDashboardData } from "@/redux/features/dashboardSlice.js";
import { format } from "date-fns";
import { fr, enUS, it } from "date-fns/locale";
import parse from "html-react-parser";

const locales = { fr, en: enUS, it };

// ─── Section wrapper — centré, maxWidth, pas de Grid ───
const Section = ({ id, overline, title, children, maxWidth = 1100 }) => (
    <Box id={id} sx={{ py: { xs: 6, md: 8 }, px: { xs: 2, md: 4 }, maxWidth, mx: "auto", width: "100%" }}>
        {overline && (
            <Box sx={{ mb: 4 }}>
                <Typography variant="overline" sx={{ color: "primary.main", display: "block", mb: 1 }}>{overline}</Typography>
                <Typography variant="h3" sx={{ fontFamily: "'Cormorant Garamond', serif", fontSize: { xs: "1.8rem", md: "2.4rem" }, fontWeight: 400, lineHeight: 1.2, whiteSpace: "pre-line" }}>{title}</Typography>
                <Box sx={{ width: 50, height: 1, bgcolor: "primary.main", mt: 2 }} />
            </Box>
        )}
        {children}
    </Box>
);

// ─── Pill button (hero links) ───
const PillButton = ({ href, icon, children }) => {
    const theme = useTheme();
    return (
        <Button variant="outlined" href={href} target={href?.startsWith("mailto") ? undefined : "_blank"} startIcon={icon}
                sx={{ borderRadius: 100, px: 2.5, py: 1, fontSize: "0.75rem", borderColor: alpha(theme.palette.primary.main, 0.25), color: "primary.main",
                    "&:hover": { bgcolor: "primary.main", color: "primary.contrastText", borderColor: "primary.main" } }}>
            {children}
        </Button>
    );
};

// ─── 2-col grid wrapper ───
const TwoColGrid = ({ children }) => (
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 3, width: "100%" }}>
        {children}
    </Box>
);

// ═══════════════════════════════════════════════
// ExperienceCard — MÊME STYLE que ProjectCard
// ═══════════════════════════════════════════════
const ExperienceCard = ({ experience, lang, formatDate, t }) => {
    const isActive = !experience.end;
    return (
        <Card sx={{
            display: "flex", flexDirection: "column", height: "100%",
            width: "100%", maxWidth: 520, mx: "auto",
            position: "relative", overflow: "visible",
            // Barre gold en haut
            "&::before": {
                content: '""', position: "absolute", top: 0, left: 0, right: 0, height: 3,
                borderRadius: "8px 8px 0 0",
                background: (t) => isActive ? t.palette.primary.main : alpha(t.palette.primary.main, 0.15),
                transition: "all 0.4s ease",
            },
            "&:hover::before": { background: (t) => t.palette.primary.main, height: 4 },
        }}>
            {/* Badge "En cours" */}
            {isActive && (
                <Chip label={t("En cours", "En cours")} size="small" sx={{
                    position: "absolute", top: -10, right: 16, zIndex: 2,
                    bgcolor: "success.main", color: "#fff",
                    fontSize: "0.58rem", fontWeight: 700, height: 22,
                    textTransform: "uppercase", letterSpacing: "0.1em",
                    boxShadow: (t) => `0 2px 8px ${alpha(t.palette.success.main, 0.4)}`,
                }} />
            )}

            <CardContent sx={{ p: 2.5, pt: 3, flex: 1, display: "flex", flexDirection: "column" }}>
                {/* Date + Lieu */}
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1.5, flexWrap: "wrap", gap: 0.5 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <CalendarTodayIcon sx={{ fontSize: 12, color: "primary.main", opacity: 0.7 }} />
                        <Typography variant="caption" sx={{ color: "text.disabled", fontWeight: 500 }}>
                            {formatDate(experience.debut)} — {experience.end ? formatDate(experience.end) : t("Présent", "Présent")}
                        </Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.3 }}>
                        <PlaceIcon sx={{ fontSize: 12, color: "text.disabled" }} />
                        <Typography variant="caption" sx={{ color: "text.disabled" }}>{experience.adresse}</Typography>
                    </Box>
                </Box>

                {/* Titre */}
                <Typography variant="h6" sx={{
                    fontFamily: "'Cormorant Garamond', serif", fontWeight: 600,
                    fontSize: "1.2rem", lineHeight: 1.3, mb: 0.5,
                }}>{experience.title}</Typography>

                {/* Entreprise */}
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 1.5 }}>
                    <BusinessIcon sx={{ fontSize: 13, color: "primary.main", opacity: 0.7 }} />
                    <Typography variant="subtitle2" sx={{ color: "primary.main", fontWeight: 500, fontSize: "0.82rem" }}>
                        {experience.employer}
                    </Typography>
                </Box>

                {/* Description scrollable */}
                <Box sx={{
                    color: "text.secondary", fontSize: "0.85rem", lineHeight: 1.7, fontWeight: 300,
                    maxHeight: 140, overflowY: "auto", pr: 0.5, flex: 1,
                    "& ul": { pl: 2, mb: 1 }, "& li": { mb: 0.3 }, "& p": { mb: 0.5 },
                    "&::-webkit-scrollbar": { width: 3 },
                    "&::-webkit-scrollbar-thumb": { background: (t) => alpha(t.palette.primary.main, 0.2), borderRadius: 1 },
                }}>
                    {parse(experience[`description_${lang}`] || "")}
                </Box>
            </CardContent>

            {/* Footer — même style que ProjectCard */}
            <CardActions sx={{
                px: 2.5, pb: 2, pt: 1,
                borderTop: 1, borderColor: (t) => alpha(t.palette.divider, 0.5),
                justifyContent: "space-between",
            }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <BusinessIcon sx={{ fontSize: 14, color: "primary.main" }} />
                    <Typography variant="caption" sx={{ color: "primary.main", fontWeight: 500 }}>
                        {experience.employer}
                    </Typography>
                </Box>
                <Typography variant="caption" sx={{ color: "text.disabled" }}>
                    {experience.adresse}
                </Typography>
            </CardActions>
        </Card>
    );
};

// ═══════════════════════════════════════════════
// MAIN PORTFOLIO — plus de Grid container/item
// ═══════════════════════════════════════════════
export const Portfolio = () => {
    const dispatch = useDispatch();
    const { t, i18n } = useTranslation();
    const { loading, error, data } = useSelector((state) => state.dashboard);
    const lang = i18n.language;

    useEffect(() => { if (!data) dispatch(getDashboardData()); }, [dispatch, data]);

    const formatDate = (dateStr, fmt = "MMM yyyy") => {
        if (!dateStr) return t("Présent", "Présent");
        try { return format(new Date(dateStr), fmt, { locale: locales[lang] || fr }); }
        catch { return dateStr; }
    };

    if (error && !data) {
        return (
            <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", minHeight: "100vh", p: 3, gap: 3 }}>
                <ErrorOutlineIcon sx={{ fontSize: 80, color: "error.main" }} />
                <Alert severity="error" variant="filled" sx={{ maxWidth: 600, borderRadius: 2 }}>
                    <Typography variant="h5" gutterBottom fontWeight="bold">{t("Oops ! Une erreur est survenue")}</Typography>
                    <Typography variant="body1" paragraph>{error}</Typography>
                </Alert>
                <Button variant="contained" startIcon={<RefreshIcon />} onClick={() => dispatch(getDashboardData())} size="large">{t("Réessayer")}</Button>
            </Box>
        );
    }

    if (!data) return null;

    return (
        <Box sx={{ width: "100%" }}>

            {/* ═══ HERO ═══ */}
            <Box id="hero" sx={{
                minHeight: "100vh", display: "flex", flexDirection: "column",
                justifyContent: "center", alignItems: "center", textAlign: "center",
                px: 3, pt: 10, pb: 6, position: "relative",
            }}>
                <Typography variant="overline" sx={{ color: "primary.main", mb: 2 }}>{t("hero_overline", "Développeur Full-Stack")}</Typography>
                <Typography variant="h1" sx={{
                    fontSize: { xs: "3rem", sm: "4rem", md: "5.5rem" }, fontWeight: 300, lineHeight: 1, mb: 1.5,
                    background: (theme) => theme.custom?.gradient || "linear-gradient(135deg,#c9a55c,#e8d5a3,#c9a55c)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                }}>{data.firstname} {data.lastname}</Typography>
                <Typography variant="body1" sx={{ color: "text.secondary", letterSpacing: "0.08em", mb: 3, fontWeight: 300 }}>
                    Symfony · React · Node.js · {t("hero_infra", "Infrastructure Auto-hébergée")}
                </Typography>
                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", justifyContent: "center", mb: 4 }}>
                    {data.github && <PillButton href={data.github} icon={<GitHubIcon />}>GitHub</PillButton>}
                    {data.linkedin && <PillButton href={data.linkedin} icon={<LinkedInIcon />}>LinkedIn</PillButton>}
                    <PillButton href={`mailto:${data.email}`} icon={<EmailIcon />}>Contact</PillButton>
                </Box>
                <Box onClick={() => document.getElementById("home")?.scrollIntoView({ behavior: "smooth" })}
                     sx={{ position: "absolute", bottom: 32, color: "text.disabled", cursor: "pointer",
                         animation: "float 3s ease-in-out infinite",
                         "@keyframes float": { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(8px)" } } }}>
                    <KeyboardArrowDownIcon fontSize="large" />
                </Box>
            </Box>

            {/* ═══ PRESENTATION ═══ */}
            <Section id="home"><Presentation /></Section>

            {/* ═══ EXPERIENCES — 2 colonnes, même style que Projects ═══ */}
            {data.experiences?.length > 0 && (
                <Section id="experience" overline={t("exp_label", "Parcours")} title={t("exp_title", "Expérience Professionnelle")}>
                    <TwoColGrid>
                        {data.experiences.map((exp) => (
                            <ExperienceCard key={exp.id} experience={exp} lang={lang} formatDate={formatDate} t={t} />
                        ))}
                    </TwoColGrid>
                </Section>
            )}

            {/* ═══ SKILLS ═══ */}
            {data.skylls?.length > 0 && (
                <Section id="skills" overline={t("skills_label", "Expertise")} title={t("skills_title", "Compétences Techniques")}>
                    <Skills />
                </Section>
            )}

            {/* ═══ PROJECTS — 2 colonnes ═══ */}
            {data.projects?.filter((p) => p.is_displayed).length > 0 && (
                <Section id="work" overline={t("projects_label", "Portfolio")} title={t("projects_title", "Projets Sélectionnés")}>
                    <Projects />
                </Section>
            )}

            {/* ═══ CONTACT ═══ */}
            <Section id="contact" overline={t("contact_label", "Contact")} title={t("contact_title", "Travaillons Ensemble")}>
                <Contact />
            </Section>

            {/* ═══ FOOTER ═══ */}
            <Box component="footer" sx={{ textAlign: "center", py: 3, px: 2, borderTop: 1, borderColor: "divider" }}>
                <Typography variant="caption" sx={{ color: "text.disabled" }}>
                    © {new Date().getFullYear()} {data.firstname} {data.lastname} — {t("footer_text", "Conçu avec React & Redux Toolkit")}
                </Typography>
            </Box>
        </Box>
    );
};