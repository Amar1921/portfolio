// ═══════════════════════════════════════════════════════════════
// FILE: Portfolio.jsx — REMPLACE ENTIÈREMENT ton ancien fichier
// Plus de Grid container/item — tout en Box + CSS Grid
// ═══════════════════════════════════════════════════════════════
import React, {useEffect} from "react";
import {Alert, alpha, Box, Button, Typography, useTheme} from "@mui/material";
import {useDispatch, useSelector} from "react-redux";
import {useTranslation} from "react-i18next";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import RefreshIcon from "@mui/icons-material/Refresh";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import Skills from "@/components/skills.jsx";
import {Projects} from "@/pages/projetcs/Project.jsx";
import {Contact} from "@/components/contact.jsx";
import Presentation from "@/components/presentation.jsx";
import {getDashboardData} from "@/redux/features/dashboardSlice.js";
import {format} from "date-fns";
import {enUS, fr, it} from "date-fns/locale";
import {ExperienceCard} from "@/components/ExperienceCard.jsx";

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
const PillButton = ({ onClick, href, icon, children }) => {
    const theme = useTheme();
    const commonSx = {
        borderRadius: 100, px: 2.5, py: 1, fontSize: "0.75rem",
        borderColor: alpha(theme.palette.primary.main, 0.25), color: "primary.main",
        "&:hover": { bgcolor: "primary.main", color: "primary.contrastText", borderColor: "primary.main" }
    };

    if (onClick) {
        return (
            <Button variant="outlined" onClick={onClick} startIcon={icon} sx={commonSx}>
                {children}
            </Button>
        );
    }

    return (
        <Button variant="outlined" href={href} target={href?.startsWith("mailto") ? undefined : "_blank"} startIcon={icon} sx={commonSx}>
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

    // ═══ Fonction de scroll vers la section contact ═══
    const scrollToContact = () => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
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
                minHeight: "50vh", display: "flex", flexDirection: "column",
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
                    {/* ✅ BOUTON CONTACT : SCROLL VERS LE FORMULAIRE */}
                    <PillButton onClick={scrollToContact} icon={<ChatBubbleOutlineIcon />}>Contact</PillButton>
                    {/* Bouton Email conservé séparément si souhaité */}
                    {/*<PillButton href={`mailto:${data.email}`} icon={<EmailIcon />}>Email</PillButton>*/}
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
                    <Box sx={{
                        display: "grid",
                        gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
                        gap: 3,
                        width: "100%"
                    }}>
                        {data.experiences.map((exp, index) => {
                            const isLastOdd = index === data.experiences.length - 1 && data.experiences.length % 2 !== 0;

                            return (
                                <Box key={exp.id} sx={{
                                    gridColumn: isLastOdd ? { md: "1 / -1" } : "auto",
                                    width: "100%",
                                    maxWidth: isLastOdd ? "100%" : "520px",
                                    mx: isLastOdd ? 0 : "auto",
                                    ...(isLastOdd && {
                                        '& .MuiCard-root': {
                                            maxWidth: '100%',
                                            width: '100%'
                                        }
                                    })
                                }}>
                                    <ExperienceCard experience={exp} lang={lang} formatDate={formatDate} t={t} />
                                </Box>
                            );
                        })}
                    </Box>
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