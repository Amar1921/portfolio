// // ═══════════════════════════════════════════════════════════════
// import React, { useState, useEffect } from "react";
// import {
//     Box, Button, Container, Dialog, DialogActions, DialogContent,
//     DialogContentText, DialogTitle, Fab, IconButton, Typography
// } from "@mui/material";
// import { alpha } from "@mui/material/styles";
// import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
// import LinkedInIcon from "@mui/icons-material/LinkedIn";
// import GitHubIcon from "@mui/icons-material/GitHub";
// import EmailIcon from "@mui/icons-material/Email";
// import DownloadIcon from "@mui/icons-material/Download";
// import WorkIcon from "@mui/icons-material/Work";
// import PrivacyTipIcon from "@mui/icons-material/PrivacyTip";
// import LightModeIcon from "@mui/icons-material/LightMode";
// import DarkModeIcon from "@mui/icons-material/DarkMode";
// import CodeIcon from "@mui/icons-material/Code";
// import StorageIcon from "@mui/icons-material/Storage";
// import CloudIcon from "@mui/icons-material/Cloud";
// import { ScrollTop } from "@/fonctions/scroollTop.jsx";
// import { useTranslation } from "react-i18next";
// import { useSelector, useDispatch } from "react-redux";
// import { setDarkMode } from "@/redux/features/uiSlice.js";
//
// const URL = import.meta.env.VITE_BASE_URL;
//
// export function Footer(props) {
//     const { langue } = useSelector((state) => state.dashboard);
//     const { darkMode } = useSelector((state) => state.ui);
//     const { t } = useTranslation();
//     const dispatch = useDispatch();
//
//     const [openPrivacy, setOpenPrivacy] = useState(false);
//     const [showBanner, setShowBanner] = useState(false);
//
//     useEffect(() => {
//         if (!localStorage.getItem("privacyPolicyAccepted")) {
//             const timer = setTimeout(() => setShowBanner(true), 3000);
//             return () => clearTimeout(timer);
//         }
//     }, []);
//
//     const acceptPrivacy = () => {
//         localStorage.setItem("privacyPolicyAccepted", "true");
//         setShowBanner(false);
//     };
//
//     const scrollTo = (id) => {
//         document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
//     };
//
//     // ─── Footer nav links ───
//     const navLinks = [
//         { label: t("nav_home", "Accueil"), id: "hero" },
//         { label: t("nav_experience", "Expérience"), id: "experience" },
//         { label: t("nav_skills", "Compétences"), id: "skills" },
//         { label: t("nav_projects", "Projets"), id: "work" },
//         { label: t("nav_contact", "Contact"), id: "contact" },
//     ];
//
//     const techStack = [
//         { icon: <CodeIcon sx={{ fontSize: 14 }} />, label: "Symfony · React" },
//         { icon: <StorageIcon sx={{ fontSize: 14 }} />, label: "MySQL · REST API" },
//         { icon: <CloudIcon sx={{ fontSize: 14 }} />, label: "VPS · DevOps" },
//     ];
//
//     return (
//         <Box
//             component="footer"
//             sx={{
//                 position: "relative",
//                 bgcolor: "background.paper",
//                 borderTop: 1,
//                 borderColor: "divider",
//                 "&::before": {
//                     content: '""',
//                     position: "absolute",
//                     top: 0,
//                     left: "50%",
//                     transform: "translateX(-50%)",
//                     width: 80,
//                     height: 2,
//                     borderRadius: "0 0 4px 4px",
//                     bgcolor: "primary.main",
//                     opacity: 0.4,
//                 },
//             }}
//         >
//             <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
//
//                 {/* ═══ Top row: brand + theme toggle + socials ═══ */}
//                 <Box
//                     sx={{
//                         display: "flex",
//                         justifyContent: "space-between",
//                         alignItems: "center",
//                         mb: 5,
//                         pb: 3,
//                         borderBottom: 1,
//                         borderColor: (t) => alpha(t.palette.divider, 0.5),
//                     }}
//                 >
//                     {/* Brand */}
//                     <Box>
//                         <Typography
//                             sx={{
//                                 fontFamily: "'Cormorant Garamond', serif",
//                                 fontSize: "1.8rem",
//                                 fontWeight: 400,
//                                 lineHeight: 1,
//                             }}
//                         >
//                             Amar<span style={{ opacity: 0.3 }}>.</span>Syll
//                         </Typography>
//                         <Typography variant="caption" sx={{ color: "text.disabled", letterSpacing: "0.15em", textTransform: "uppercase" }}>
//                             Full-Stack Developer
//                         </Typography>
//                     </Box>
//
//                     {/* Theme + Socials */}
//                     <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                         <IconButton
//                             onClick={() => dispatch(setDarkMode(!darkMode))}
//                             sx={{
//                                 border: 1,
//                                 borderColor: (t) => alpha(t.palette.primary.main, 0.2),
//                                 color: "primary.main",
//                                 transition: "all 0.3s",
//                                 "&:hover": { bgcolor: (t) => alpha(t.palette.primary.main, 0.1), transform: "translateY(-2px)" },
//                             }}
//                         >
//                             {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
//                         </IconButton>
//                         {[
//                             { href: "https://www.linkedin.com/in/amar-syll-20b595198/", icon: <LinkedInIcon /> },
//                             { href: "https://github.com/Amar1921/", icon: <GitHubIcon /> },
//                             { href: "mailto:amar91syll@gmail.com", icon: <EmailIcon /> },
//                         ].map(({ href, icon }, i) => (
//                             <IconButton
//                                 key={i}
//                                 component="a"
//                                 href={href}
//                                 target="_blank"
//                                 rel="noopener noreferrer"
//                                 sx={{
//                                     color: "primary.main",
//                                     transition: "all 0.3s",
//                                     "&:hover": { transform: "translateY(-2px)", bgcolor: (t) => alpha(t.palette.primary.main, 0.1) },
//                                 }}
//                             >
//                                 {icon}
//                             </IconButton>
//                         ))}
//                     </Box>
//                 </Box>
//
//                 {/* ═══ Main grid: 4 columns ═══ */}
//                 <Box
//                     sx={{
//                         display: "grid",
//                         gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "2fr 1.2fr 1.2fr 1.5fr" },
//                         gap: { xs: 4, md: 5 },
//                         mb: 5,
//                     }}
//                 >
//                     {/* Col 1: About + CDI badge */}
//                     <Box>
//                         <Box
//                             sx={{
//                                 display: "inline-flex",
//                                 alignItems: "center",
//                                 gap: 0.6,
//                                 bgcolor: (t) => alpha(t.palette.success.main, 0.1),
//                                 color: "success.main",
//                                 px: 1.5,
//                                 py: 0.5,
//                                 borderRadius: 100,
//                                 mb: 2,
//                                 border: 1,
//                                 borderColor: (t) => alpha(t.palette.success.main, 0.2),
//                             }}
//                         >
//                             <WorkIcon sx={{ fontSize: 14 }} />
//                             <Typography variant="caption" sx={{ fontWeight: 700, fontSize: "0.6rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>
//                                 {t("footer_cdi", "Disponible en CDI")}
//                             </Typography>
//                         </Box>
//                         <Typography variant="body2" sx={{ color: "text.secondary", fontWeight: 300, lineHeight: 1.8, mb: 2 }}>
//                             {t("footer_about", "Développeur full-stack Symfony & React, trilingue FR/EN/IT. Basé en Italie, ouvert au remote ou à la relocalisation.")}
//                         </Typography>
//                         {/* Mini tech stack */}
//                         <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
//                             {techStack.map(({ icon, label }) => (
//                                 <Box
//                                     key={label}
//                                     sx={{
//                                         display: "flex",
//                                         alignItems: "center",
//                                         gap: 0.5,
//                                         color: "primary.main",
//                                         fontSize: "0.7rem",
//                                         fontWeight: 500,
//                                     }}
//                                 >
//                                     {icon}
//                                     <Typography variant="caption" sx={{ fontWeight: 500 }}>{label}</Typography>
//                                 </Box>
//                             ))}
//                         </Box>
//                     </Box>
//
//                     {/* Col 2: Navigation */}
//                     <Box>
//                         <Typography
//                             variant="caption"
//                             sx={{
//                                 color: "primary.main",
//                                 textTransform: "uppercase",
//                                 letterSpacing: "0.15em",
//                                 fontWeight: 700,
//                                 display: "block",
//                                 mb: 2,
//                             }}
//                         >
//                             Navigation
//                         </Typography>
//                         <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
//                             {navLinks.map(({ label, id }) => (
//                                 <Typography
//                                     key={id}
//                                     variant="body2"
//                                     onClick={() => scrollTo(id)}
//                                     sx={{
//                                         color: "text.secondary",
//                                         fontWeight: 300,
//                                         cursor: "pointer",
//                                         transition: "all 0.2s",
//                                         "&:hover": { color: "primary.main", transform: "translateX(4px)" },
//                                         display: "inline-block",
//                                     }}
//                                 >
//                                     {label}
//                                 </Typography>
//                             ))}
//                         </Box>
//                     </Box>
//
//                     {/* Col 3: Projets phares */}
//                     <Box>
//                         <Typography
//                             variant="caption"
//                             sx={{
//                                 color: "primary.main",
//                                 textTransform: "uppercase",
//                                 letterSpacing: "0.15em",
//                                 fontWeight: 700,
//                                 display: "block",
//                                 mb: 2,
//                             }}
//                         >
//                             {t("footer_projects", "Projets")}
//                         </Typography>
//                         <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
//                             {[
//                                 { name: "TrackOS", desc: "Web analytics" },
//                                 { name: "Archive Bac", desc: "Épreuves Sénégal" },
//                                 { name: "VPS Command", desc: "Server admin" },
//                                 { name: "Chat IA", desc: "DeepSeek SSE" },
//                             ].map(({ name, desc }) => (
//                                 <Box key={name}>
//                                     <Typography variant="body2" sx={{ fontWeight: 500, fontSize: "0.82rem" }}>{name}</Typography>
//                                     <Typography variant="caption" sx={{ color: "text.disabled" }}>{desc}</Typography>
//                                 </Box>
//                             ))}
//                         </Box>
//                     </Box>
//
//                     {/* Col 4: CV + Privacy */}
//                     <Box>
//                         <Typography
//                             variant="caption"
//                             sx={{
//                                 color: "primary.main",
//                                 textTransform: "uppercase",
//                                 letterSpacing: "0.15em",
//                                 fontWeight: 700,
//                                 display: "block",
//                                 mb: 2,
//                             }}
//                         >
//                             CV
//                         </Typography>
//                         <Typography variant="body2" sx={{ color: "text.secondary", fontWeight: 300, lineHeight: 1.7, mb: 2 }}>
//                             {t("footer_cv_text", "Téléchargez mon CV pour un aperçu complet de mon parcours et de mes compétences.")}
//                         </Typography>
//                         <Button
//                             component="a"
//                             href="#"
//                            // href={`${URL}/cv/cv_amar_syll_${langue}.pdf`}
//                             target="_blank"
//                             rel="noopener"
//                             variant="contained"
//                             startIcon={<DownloadIcon />}
//                             sx={{
//                                 borderRadius: 100,
//                                 textTransform: "none",
//                                 px: 3,
//                                 fontWeight: 500,
//                                 boxShadow: (t) => `0 4px 12px ${alpha(t.palette.primary.main, 0.25)}`,
//                                 transition: "all 0.3s",
//                                 "&:hover": { transform: "translateY(-2px)", boxShadow: (t) => `0 6px 16px ${alpha(t.palette.primary.main, 0.35)}` },
//                             }}
//                         >
//                             {t("download", "Télécharger le CV")}
//                         </Button>
//
//                         <Button
//                             startIcon={<PrivacyTipIcon sx={{ fontSize: 16 }} />}
//                             onClick={() => setOpenPrivacy(true)}
//                             size="small"
//                             sx={{
//                                 mt: 2,
//                                 color: "text.disabled",
//                                 fontSize: "0.7rem",
//                                 textTransform: "none",
//                                 "&:hover": { color: "primary.main" },
//                             }}
//                         >
//                             {t("privacy.title", "Politique de confidentialité")}
//                         </Button>
//                     </Box>
//                 </Box>
//
//                 {/* ═══ Bottom bar ═══ */}
//                 <Box
//                     sx={{
//                         pt: 3,
//                         borderTop: 1,
//                         borderColor: (t) => alpha(t.palette.divider, 0.5),
//                         display: "flex",
//                         justifyContent: "space-between",
//                         alignItems: "center",
//                         flexWrap: "wrap",
//                         gap: 1,
//                     }}
//                 >
//                     <Typography variant="caption" sx={{ color: "text.disabled", letterSpacing: "0.04em" }}>
//                         © {new Date().getFullYear()} Amar Syll — {t("footer_tech", "React · Redux Toolkit · MUI")}
//                     </Typography>
//                     <Typography variant="caption" sx={{ color: "text.disabled" }}>
//                         {t("footer_location", "Italie")} 🇮🇹 · {t("footer_remote", "Remote OK")}
//                     </Typography>
//                 </Box>
//             </Container>
//
//             {/* ═══ Scroll to top ═══ */}
//             <ScrollTop {...props}>
//                 <Fab
//                     size="medium"
//                     aria-label="scroll back to top"
//                     sx={{
//                         position: "fixed",
//                         bottom: 20,
//                         right: 20,
//                         bgcolor: "primary.main",
//                         color: "primary.contrastText",
//                         transition: "all 0.3s",
//                         "&:hover": { bgcolor: "primary.dark", transform: "translateY(-4px)", boxShadow: (t) => `0 6px 16px ${alpha(t.palette.primary.main, 0.4)}` },
//                     }}
//                 >
//                     <KeyboardArrowUpIcon />
//                 </Fab>
//             </ScrollTop>
//
//             {/* ═══ Privacy banner ═══ */}
//             {showBanner && (
//                 <Box
//                     sx={{
//                         position: "fixed",
//                         bottom: 20,
//                         left: "50%",
//                         transform: "translateX(-50%)",
//                         maxWidth: 700,
//                         width: "90%",
//                         bgcolor: "background.paper",
//                         p: 2.5,
//                         borderRadius: 2,
//                         zIndex: 9999,
//                         boxShadow: (t) => `0 10px 40px ${alpha(t.palette.common.black, 0.2)}`,
//                         border: 1,
//                         borderColor: (t) => alpha(t.palette.primary.main, 0.2),
//                         "&::before": {
//                             content: '""',
//                             position: "absolute",
//                             top: 0,
//                             left: 0,
//                             right: 0,
//                             height: 3,
//                             borderRadius: "8px 8px 0 0",
//                             bgcolor: "primary.main",
//                         },
//                         display: "flex",
//                         flexDirection: { xs: "column", sm: "row" },
//                         alignItems: { xs: "stretch", sm: "center" },
//                         gap: 2,
//                     }}
//                 >
//                     <Typography variant="body2" sx={{ flex: 1, fontWeight: 300, lineHeight: 1.6 }}>
//                         <strong>{t("privacy.banner.title", "Confidentialité")}</strong>{" "}
//                         {t("privacy.banner.description", "Ce site collecte des données analytiques pour améliorer votre expérience.")}
//                     </Typography>
//                     <Box sx={{ display: "flex", gap: 1, flexShrink: 0 }}>
//                         <Button variant="outlined" size="small" onClick={() => setOpenPrivacy(true)} sx={{ borderRadius: 100, fontSize: "0.72rem" }}>
//                             {t("privacy.banner.learnMore", "En savoir plus")}
//                         </Button>
//                         <Button variant="contained" size="small" onClick={acceptPrivacy} sx={{ borderRadius: 100, fontSize: "0.72rem" }}>
//                             {t("privacy.banner.understand", "Compris")}
//                         </Button>
//                     </Box>
//                 </Box>
//             )}
//
//             {/* ═══ Privacy dialog ═══ */}
//             <Dialog
//                 open={openPrivacy}
//                 onClose={() => setOpenPrivacy(false)}
//                 maxWidth="md"
//                 fullWidth
//                 PaperProps={{
//                     sx: {
//                         borderRadius: 3,
//                         "&::before": { content: '""', position: "absolute", top: 0, left: 0, right: 0, height: 3, borderRadius: "12px 12px 0 0", bgcolor: "primary.main" },
//                     },
//                 }}
//             >
//                 <DialogTitle sx={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.4rem", display: "flex", alignItems: "center", gap: 1 }}>
//                     <PrivacyTipIcon sx={{ color: "primary.main" }} />
//                     {t("privacy.title", "Politique de confidentialité")}
//                 </DialogTitle>
//                 <DialogContent>
//                     <DialogContentText component="div">
//                         {["collection", "data", "usage", "protection"].map((section) => (
//                             <Box key={section} sx={{ mb: 3 }}>
//                                 <Typography variant="subtitle1" sx={{ color: "primary.main", fontWeight: 600, mb: 1 }}>
//                                     {t(`privacy.sections.${section}.title`)}
//                                 </Typography>
//                                 <Typography variant="body2" sx={{ fontWeight: 300, lineHeight: 1.8 }}>
//                                     {t(`privacy.sections.${section}.description`)}
//                                 </Typography>
//                             </Box>
//                         ))}
//                         <Box sx={{ mt: 2, p: 2, bgcolor: (t) => alpha(t.palette.primary.main, 0.05), borderRadius: 1, borderLeft: 3, borderColor: "primary.main" }}>
//                             <Typography variant="body2" sx={{ fontStyle: "italic", fontWeight: 300 }}>
//                                 {t("privacy.acceptance", "En utilisant ce site, vous acceptez cette politique.")}
//                             </Typography>
//                         </Box>
//                     </DialogContentText>
//                 </DialogContent>
//                 <DialogActions sx={{ px: 3, py: 2, borderTop: 1, borderColor: "divider" }}>
//                     <Button onClick={() => setOpenPrivacy(false)} sx={{ borderRadius: 100 }}>{t("privacy.close", "Fermer")}</Button>
//                     {showBanner && (
//                         <Button variant="contained" onClick={acceptPrivacy} sx={{ borderRadius: 100 }}>
//                             {t("privacy.acceptAndContinue", "Accepter")}
//                         </Button>
//                     )}
//                 </DialogActions>
//             </Dialog>
//         </Box>
//     );
// }

// ═══════════════════════════════════════════════════════════════
import React, { useState, useEffect } from "react";
import {
    Box, Button, Container, Dialog, DialogActions, DialogContent,
    DialogContentText, DialogTitle, Fab, IconButton, Typography
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import EmailIcon from "@mui/icons-material/Email";
import DownloadIcon from "@mui/icons-material/Download";
import WorkIcon from "@mui/icons-material/Work";
import PrivacyTipIcon from "@mui/icons-material/PrivacyTip";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import CodeIcon from "@mui/icons-material/Code";
import StorageIcon from "@mui/icons-material/Storage";
import CloudIcon from "@mui/icons-material/Cloud";
import { ScrollTop } from "@/fonctions/scroollTop.jsx";
import { useTranslation } from "react-i18next";
import { useSelector, useDispatch } from "react-redux";
import { setDarkMode } from "@/redux/features/uiSlice.js";

const URL = import.meta.env.VITE_BASE_URL;

export function Footer(props) {
    const { langue } = useSelector((state) => state.dashboard);
    const { darkMode } = useSelector((state) => state.ui);
    const { t } = useTranslation();
    const dispatch = useDispatch();

    const [openPrivacy, setOpenPrivacy] = useState(false);
    const [showBanner, setShowBanner] = useState(false);

    useEffect(() => {
        if (!localStorage.getItem("privacyPolicyAccepted")) {
            const timer = setTimeout(() => setShowBanner(true), 3000);
            return () => clearTimeout(timer);
        }
    }, []);

    const acceptPrivacy = () => {
        localStorage.setItem("privacyPolicyAccepted", "true");
        setShowBanner(false);
    };

    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    // ─── Footer nav links ───
    const navLinks = [
        { label: t("nav_home", "Accueil"), id: "hero" },
        { label: t("nav_experience", "Expérience"), id: "experience" },
        { label: t("nav_skills", "Compétences"), id: "skills" },
        { label: t("nav_projects", "Projets"), id: "work" },
        { label: t("nav_contact", "Contact"), id: "contact" },
    ];

    const techStack = [
        { icon: <CodeIcon sx={{ fontSize: 14 }} />, label: "Symfony · React" },
        { icon: <StorageIcon sx={{ fontSize: 14 }} />, label: "MySQL · REST API" },
        { icon: <CloudIcon sx={{ fontSize: 14 }} />, label: "VPS · DevOps" },
    ];

    return (
        <Box
            component="footer"
            sx={{
                position: "relative",
                bgcolor: "background.paper",
                borderTop: 1,
                borderColor: "divider",
                "&::before": {
                    content: '""',
                    position: "absolute",
                    top: 0,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: 80,
                    height: 2,
                    borderRadius: "0 0 4px 4px",
                    bgcolor: "primary.main",
                    opacity: 0.4,
                },
            }}
        >
            <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>

                {/* ═══ Top row: brand + theme toggle + socials ═══ */}
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 5,
                        pb: 3,
                        borderBottom: 1,
                        borderColor: (t) => alpha(t.palette.divider, 0.5),
                    }}
                >
                    {/* Brand */}
                    <Box>
                        <Typography
                            sx={{
                                fontFamily: "'Cormorant Garamond', serif",
                                fontSize: "1.8rem",
                                fontWeight: 400,
                                lineHeight: 1,
                            }}
                        >
                            Amar<span style={{ opacity: 0.3 }}>.</span>Syll
                        </Typography>
                        <Typography variant="caption" sx={{ color: "text.disabled", letterSpacing: "0.15em", textTransform: "uppercase" }}>
                            Full-Stack Developer
                        </Typography>
                    </Box>

                    {/* Theme + Socials */}
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <IconButton
                            onClick={() => dispatch(setDarkMode(!darkMode))}
                            sx={{
                                border: 1,
                                borderColor: (t) => alpha(t.palette.primary.main, 0.2),
                                color: "primary.main",
                                transition: "all 0.3s",
                                "&:hover": { bgcolor: (t) => alpha(t.palette.primary.main, 0.1), transform: "translateY(-2px)" },
                            }}
                        >
                            {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
                        </IconButton>
                        {[
                            { href: "https://www.linkedin.com/in/amar-syll-20b595198/", icon: <LinkedInIcon /> },
                            { href: "https://github.com/Amar1921/", icon: <GitHubIcon /> },
                            { href: "mailto:amar91syll@gmail.com", icon: <EmailIcon /> },
                        ].map(({ href, icon }, i) => (
                            <IconButton
                                key={i}
                                component="a"
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                sx={{
                                    color: "primary.main",
                                    transition: "all 0.3s",
                                    "&:hover": { transform: "translateY(-2px)", bgcolor: (t) => alpha(t.palette.primary.main, 0.1) },
                                }}
                            >
                                {icon}
                            </IconButton>
                        ))}
                    </Box>
                </Box>

                {/* ═══ Main grid: 4 columns ═══ */}
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "2fr 1.2fr 1.2fr 1.5fr" },
                        gap: { xs: 4, md: 5 },
                        mb: 5,
                    }}
                >
                    {/* Col 1: About + CDI badge */}
                    <Box>
                        <Box
                            sx={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 0.6,
                                bgcolor: (t) => alpha(t.palette.success.main, 0.1),
                                color: "success.main",
                                px: 1.5,
                                py: 0.5,
                                borderRadius: 100,
                                mb: 2,
                                border: 1,
                                borderColor: (t) => alpha(t.palette.success.main, 0.2),
                            }}
                        >
                            <WorkIcon sx={{ fontSize: 14 }} />
                            <Typography variant="caption" sx={{ fontWeight: 700, fontSize: "0.6rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                                {t("footer_cdi", "Disponible en CDI")}
                            </Typography>
                        </Box>
                        <Typography variant="body2" sx={{ color: "text.secondary", fontWeight: 300, lineHeight: 1.8, mb: 2 }}>
                            {t("footer_about", "Développeur full-stack Symfony & React, trilingue FR/EN/IT. Basé en Italie, ouvert au remote ou à la relocalisation.")}
                        </Typography>
                        {/* Mini tech stack */}
                        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
                            {techStack.map(({ icon, label }) => (
                                <Box
                                    key={label}
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 0.5,
                                        color: "primary.main",
                                        fontSize: "0.7rem",
                                        fontWeight: 500,
                                    }}
                                >
                                    {icon}
                                    <Typography variant="caption" sx={{ fontWeight: 500 }}>{label}</Typography>
                                </Box>
                            ))}
                        </Box>
                    </Box>

                    {/* Col 2: Navigation */}
                    <Box>
                        <Typography
                            variant="caption"
                            sx={{
                                color: "primary.main",
                                textTransform: "uppercase",
                                letterSpacing: "0.15em",
                                fontWeight: 700,
                                display: "block",
                                mb: 2,
                            }}
                        >
                            Navigation
                        </Typography>
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                            {navLinks.map(({ label, id }) => (
                                <Typography
                                    key={id}
                                    variant="body2"
                                    onClick={() => scrollTo(id)}
                                    sx={{
                                        color: "text.secondary",
                                        fontWeight: 300,
                                        cursor: "pointer",
                                        transition: "all 0.2s",
                                        "&:hover": { color: "primary.main", transform: "translateX(4px)" },
                                        display: "inline-block",
                                    }}
                                >
                                    {label}
                                </Typography>
                            ))}
                        </Box>
                    </Box>

                    {/* Col 3: Projets phares */}
                    <Box>
                        <Typography
                            variant="caption"
                            sx={{
                                color: "primary.main",
                                textTransform: "uppercase",
                                letterSpacing: "0.15em",
                                fontWeight: 700,
                                display: "block",
                                mb: 2,
                            }}
                        >
                            {t("footer_projects", "Projets")}
                        </Typography>
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                            {[
                                { name: "TrackOS", desc: "Web analytics" },
                                { name: "Archive Bac", desc: "Épreuves Sénégal" },
                                { name: "VPS Command", desc: "Server admin" },
                                { name: "Chat IA", desc: "DeepSeek SSE" },
                            ].map(({ name, desc }) => (
                                <Box key={name}>
                                    <Typography variant="body2" sx={{ fontWeight: 500, fontSize: "0.82rem" }}>{name}</Typography>
                                    <Typography variant="caption" sx={{ color: "text.disabled" }}>{desc}</Typography>
                                </Box>
                            ))}
                        </Box>
                    </Box>

                    {/* Col 4: CV + Privacy */}
                    <Box>
                        <Typography
                            variant="caption"
                            sx={{
                                color: "primary.main",
                                textTransform: "uppercase",
                                letterSpacing: "0.15em",
                                fontWeight: 700,
                                display: "block",
                                mb: 2,
                            }}
                        >
                            CV
                        </Typography>
                        <Typography variant="body2" sx={{ color: "text.secondary", fontWeight: 300, lineHeight: 1.7, mb: 2 }}>
                            {t("footer_cv_text", "Téléchargez mon CV pour un aperçu complet de mon parcours et de mes compétences.")}
                        </Typography>
                        <Button
                            component="a"
                            href="#"
                             //href={`${URL}/cv/cv_name_${langue}.pdf`}
                            target="_blank"
                            rel="noopener"
                            variant="contained"
                            startIcon={<DownloadIcon />}
                            sx={{
                                borderRadius: 100,
                                textTransform: "none",
                                px: 3,
                                fontWeight: 500,
                                boxShadow: (t) => `0 4px 12px ${alpha(t.palette.primary.main, 0.25)}`,
                                transition: "all 0.3s",
                                "&:hover": { transform: "translateY(-2px)", boxShadow: (t) => `0 6px 16px ${alpha(t.palette.primary.main, 0.35)}` },
                            }}
                        >
                            {t("download", "Télécharger le CV")}
                        </Button>

                        <Button
                            startIcon={<PrivacyTipIcon sx={{ fontSize: 16 }} />}
                            onClick={() => setOpenPrivacy(true)}
                            size="small"
                            sx={{
                                mt: 2,
                                color: "text.disabled",
                                fontSize: "0.7rem",
                                textTransform: "none",
                                "&:hover": { color: "primary.main" },
                            }}
                        >
                            {t("privacy.title", "Politique de confidentialité")}
                        </Button>
                    </Box>
                </Box>

                {/* ═══ Bottom bar ═══ */}
                <Box
                    sx={{
                        pt: 3,
                        borderTop: 1,
                        borderColor: (t) => alpha(t.palette.divider, 0.5),
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: 1,
                    }}
                >
                    <Typography variant="caption" sx={{ color: "text.disabled", letterSpacing: "0.04em" }}>
                        © {new Date().getFullYear()} Amar Syll — {t("footer_tech", "React · Redux Toolkit · MUI")}
                    </Typography>
                    <Typography variant="caption" sx={{ color: "text.disabled" }}>
                        {t("footer_location", "Italie")} 🇮🇹 · {t("footer_remote", "Remote OK")}
                    </Typography>
                </Box>
            </Container>

            {/* ═══ Scroll to top ═══ */}
            <ScrollTop {...props}>
                <Fab
                    size="medium"
                    aria-label="scroll back to top"
                    sx={{
                        position: "fixed",
                        bottom: 20,
                        right: 20,
                        bgcolor: "primary.main",
                        color: "primary.contrastText",
                        transition: "all 0.3s",
                        "&:hover": { bgcolor: "primary.dark", transform: "translateY(-4px)", boxShadow: (t) => `0 6px 16px ${alpha(t.palette.primary.main, 0.4)}` },
                    }}
                >
                    <KeyboardArrowUpIcon />
                </Fab>
            </ScrollTop>

            {/* ═══ Privacy banner ═══ */}
            {showBanner && (
                <Box
                    sx={{
                        position: "fixed",
                        bottom: 20,
                        left: "50%",
                        transform: "translateX(-50%)",
                        maxWidth: 700,
                        width: "90%",
                        bgcolor: "background.paper",
                        p: 2.5,
                        borderRadius: 2,
                        zIndex: 9999,
                        boxShadow: (t) => `0 10px 40px ${alpha(t.palette.common.black, 0.2)}`,
                        border: 1,
                        borderColor: (t) => alpha(t.palette.primary.main, 0.2),
                        "&::before": {
                            content: '""',
                            position: "absolute",
                            top: 0,
                            left: 0,
                            right: 0,
                            height: 3,
                            borderRadius: "8px 8px 0 0",
                            bgcolor: "primary.main",
                        },
                        display: "flex",
                        flexDirection: { xs: "column", sm: "row" },
                        alignItems: { xs: "stretch", sm: "center" },
                        gap: 2,
                    }}
                >
                    <Typography variant="body2" sx={{ flex: 1, fontWeight: 300, lineHeight: 1.6 }}>
                        <strong>{t("privacy.banner.title", "Confidentialité")}</strong>{" "}
                        {t("privacy.banner.description", "Ce site collecte des données analytiques pour améliorer votre expérience.")}
                    </Typography>
                    <Box sx={{ display: "flex", gap: 1, flexShrink: 0 }}>
                        <Button variant="outlined" size="small" onClick={() => setOpenPrivacy(true)} sx={{ borderRadius: 100, fontSize: "0.72rem" }}>
                            {t("privacy.banner.learnMore", "En savoir plus")}
                        </Button>
                        <Button variant="contained" size="small" onClick={acceptPrivacy} sx={{ borderRadius: 100, fontSize: "0.72rem" }}>
                            {t("privacy.banner.understand", "Compris")}
                        </Button>
                    </Box>
                </Box>
            )}

            {/* ═══ Privacy dialog ═══ */}
            <Dialog
                open={openPrivacy}
                onClose={() => setOpenPrivacy(false)}
                maxWidth="md"
                fullWidth
                PaperProps={{
                    sx: {
                        borderRadius: 3,
                        "&::before": { content: '""', position: "absolute", top: 0, left: 0, right: 0, height: 3, borderRadius: "12px 12px 0 0", bgcolor: "primary.main" },
                    },
                }}
            >
                <DialogTitle sx={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.4rem", display: "flex", alignItems: "center", gap: 1 }}>
                    <PrivacyTipIcon sx={{ color: "primary.main" }} />
                    {t("privacy.title", "Politique de confidentialité")}
                </DialogTitle>
                <DialogContent>
                    <DialogContentText component="div">

                        {/* ═══ Sections avec items ═══ */}
                        {["collection", "data", "usage", "protection"].map((section) => (
                            <Box key={section} sx={{ mb: 3 }}>
                                <Typography variant="subtitle1" sx={{ color: "primary.main", fontWeight: 600, mb: 1 }}>
                                    {t(`privacy.sections.${section}.title`)}
                                </Typography>
                                <Typography variant="body2" sx={{ fontWeight: 300, lineHeight: 1.8 }}>
                                    {t(`privacy.sections.${section}.description`)}
                                </Typography>

                                {/* ─── Items optionnels (ex: data, usage) ─── */}
                                {["item1", "item2", "item3", "item4"].map((item) => {
                                    const key = `privacy.sections.${section}.${item}`;
                                    const value = t(key, "");
                                    if (!value || value === key) return null;
                                    return (
                                        <Typography
                                            key={item}
                                            variant="body2"
                                            sx={{ fontWeight: 300, lineHeight: 1.8, pl: 1, color: "text.secondary" }}
                                        >
                                            {value}
                                        </Typography>
                                    );
                                })}
                            </Box>
                        ))}

                        <Box sx={{ mt: 2, p: 2, bgcolor: (t) => alpha(t.palette.primary.main, 0.05), borderRadius: 1, borderLeft: 3, borderColor: "primary.main" }}>
                            <Typography variant="body2" sx={{ fontStyle: "italic", fontWeight: 300 }}>
                                {t("privacy.acceptance", "En utilisant ce site, vous acceptez cette politique.")}
                            </Typography>
                        </Box>
                    </DialogContentText>
                </DialogContent>
                <DialogActions sx={{ px: 3, py: 2, borderTop: 1, borderColor: "divider" }}>
                    <Button onClick={() => setOpenPrivacy(false)} sx={{ borderRadius: 100 }}>{t("privacy.close", "Fermer")}</Button>
                    {showBanner && (
                        <Button variant="contained" onClick={acceptPrivacy} sx={{ borderRadius: 100 }}>
                            {t("privacy.acceptAndContinue", "Accepter")}
                        </Button>
                    )}
                </DialogActions>
            </Dialog>
        </Box>
    );
}