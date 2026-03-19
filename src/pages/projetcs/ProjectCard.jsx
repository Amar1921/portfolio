// // ═══════════════════════════════════════════════════════════════
// // FILE: components/ProjectCard.jsx
// // Gold editorial card — NO images (images on detail page only)
// // ═══════════════════════════════════════════════════════════════
// import React, { useMemo } from "react";
// import {
//     Box, Card, CardContent, CardActions,
//     Typography, Chip, Button, alpha
// } from "@mui/material";
// import { useNavigate } from "react-router-dom";
// import { useTranslation } from "react-i18next";
// import OpenInNewIcon from "@mui/icons-material/OpenInNew";
// import GitHubIcon from "@mui/icons-material/GitHub";
// import StarIcon from "@mui/icons-material/Star";
// import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
//
// const RECENT_CUTOFF = new Date();
// RECENT_CUTOFF.setMonth(RECENT_CUTOFF.getMonth() - 6);
//
// const htmlToText = (html) => {
//     if (!html) return "";
//     return html
//         .replace(/<[^>]*>/g, " ")
//         .replace(/&nbsp;/g, " ")
//         .replace(/&amp;/g, "&")
//         .replace(/&lt;/g, "<")
//         .replace(/&gt;/g, ">")
//         .replace(/&quot;/g, '"')
//         .replace(/\s+/g, " ")
//         .trim();
// };
//
// const extractTechs = (description) => {
//     const techKeywords = [
//         "React", "Symfony", "Node.js", "Express", "MySQL", "JWT", "PHP",
//         "Tailwind", "Redux", "Vite", "Bootstrap", "MUI", "Chart.js",
//         "Socket.IO", "EasyAdmin", "Angular", "Doctrine", "Axios",
//         "VichUploader", "Recharts", "MongoDB", "API REST", "JavaScript",
//         "HTML", "CSS", "Leaflet", "DeepSeek", "Lucide", "Ant Design",
//         "Material UI", "Stripe", "Firebase", "i18n", "SSE",
//         "React Big Calendar", "QR Code", "Apache", "Redux Toolkit",
//     ];
//     if (!description) return [];
//     const text = htmlToText(description).toLowerCase();
//     return techKeywords
//         .filter((kw) => text.includes(kw.toLowerCase()))
//         .slice(0, 6);
// };
//
// export const ProjectCard = ({ project }) => {
//     const navigate = useNavigate();
//     const { t, i18n } = useTranslation();
//     const lang = i18n.language;
//
//     const description = project[`description_${lang}`] || project.description_fr || "";
//     const plainText = useMemo(() => htmlToText(description), [description]);
//     const truncated = plainText.length > 180 ? plainText.slice(0, 180) + "…" : plainText;
//     const techs = useMemo(() => extractTechs(description), [description]);
//
//     const projectDate = project.updated_at || project.date;
//     const isRecent = projectDate && new Date(projectDate) >= RECENT_CUTOFF;
//     const dateFormatted = projectDate
//         ? new Date(projectDate).toLocaleDateString(
//             lang === "fr" ? "fr-FR" : lang === "it" ? "it-IT" : "en-US",
//             { month: "short", year: "numeric" }
//         )
//         : "";
//
//     return (
//         <Card
//             sx={{
//                 display: "flex",
//                 flexDirection: "column",
//                 height: "100%",
//                 position: "relative",
//                 cursor: "pointer",
//                 bgcolor: "background.paper",
//                 overflow: "visible",
//                 // ─── Barre d'accent gold en haut ───
//                 "&::before": {
//                     content: '""',
//                     position: "absolute",
//                     top: 0,
//                     left: 0,
//                     right: 0,
//                     height: 3,
//                     borderRadius: "8px 8px 0 0",
//                     background: (t) =>
//                         isRecent
//                             ? t.palette.primary.main
//                             : alpha(t.palette.primary.main, 0.15),
//                     transition: "all 0.4s ease",
//                 },
//                 "&:hover::before": {
//                     background: (t) => t.palette.primary.main,
//                     height: 4,
//                 },
//                 "&:hover .arrow-icon": {
//                     transform: "translateX(4px)",
//                     opacity: 1,
//                 },
//             }}
//             onClick={() => navigate(`/project/${project.id}`)}
//         >
//             {/* ─── Badge "Nouveau" ─── */}
//             {isRecent && (
//                 <Box
//                     sx={{
//                         position: "absolute",
//                         top: -10,
//                         right: 16,
//                         zIndex: 2,
//                         display: "flex",
//                         alignItems: "center",
//                         gap: 0.4,
//                         bgcolor: "primary.main",
//                         color: "primary.contrastText",
//                         fontSize: "0.58rem",
//                         fontWeight: 700,
//                         px: 1.2,
//                         py: 0.4,
//                         borderRadius: 100,
//                         textTransform: "uppercase",
//                         letterSpacing: "0.12em",
//                         boxShadow: (t) =>
//                             `0 2px 8px ${alpha(t.palette.primary.main, 0.4)}`,
//                     }}
//                 >
//                     <StarIcon sx={{ fontSize: 10 }} />
//                     {t("Nouveau", "Nouveau")}
//                 </Box>
//             )}
//
//             {/* ─── Contenu ─── */}
//             <CardContent sx={{ flexGrow: 1, p: 2.5, pt: 3, pb: 1 }}>
//                 <Box
//                     sx={{
//                         display: "flex",
//                         justifyContent: "space-between",
//                         alignItems: "flex-start",
//                         mb: 1.2,
//                     }}
//                 >
//                     <Typography
//                         variant="h6"
//                         sx={{
//                             fontFamily: "'Cormorant Garamond', serif",
//                             fontWeight: 500,
//                             fontSize: "1.3rem",
//                             lineHeight: 1.3,
//                             flex: 1,
//                         }}
//                     >
//                         {project.name}
//                     </Typography>
//                     {dateFormatted && (
//                         <Typography
//                             variant="caption"
//                             sx={{
//                                 color: "text.disabled",
//                                 whiteSpace: "nowrap",
//                                 ml: 1.5,
//                                 mt: 0.4,
//                                 flexShrink: 0,
//                                 letterSpacing: "0.03em",
//                             }}
//                         >
//                             {dateFormatted}
//                         </Typography>
//                     )}
//                 </Box>
//
//                 <Typography
//                     variant="body2"
//                     sx={{
//                         color: "text.secondary",
//                         lineHeight: 1.75,
//                         mb: 2,
//                         fontWeight: 300,
//                     }}
//                 >
//                     {truncated}
//                 </Typography>
//
//                 <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
//                     {techs.map((tech) => (
//                         <Chip
//                             key={tech}
//                             label={tech}
//                             size="small"
//                             variant="filled"
//                             sx={{ height: 22 }}
//                         />
//                     ))}
//                 </Box>
//             </CardContent>
//
//             {/* ─── Footer ─── */}
//             <CardActions
//                 sx={{
//                     px: 2.5,
//                     pb: 2,
//                     pt: 1,
//                     borderTop: 1,
//                     borderColor: (t) => alpha(t.palette.divider, 0.5),
//                     justifyContent: "space-between",
//                 }}
//             >
//                 <Box sx={{ display: "flex", gap: 1 }}>
//                     {project.link && (
//                         <Button
//                             size="small"
//                             startIcon={<OpenInNewIcon sx={{ fontSize: "14px !important" }} />}
//                             href={project.link}
//                             target="_blank"
//                             onClick={(e) => e.stopPropagation()}
//                             sx={{
//                                 color: "primary.main",
//                                 fontSize: "0.72rem",
//                                 fontWeight: 500,
//                                 textTransform: "none",
//                                 px: 1,
//                                 minWidth: "auto",
//                             }}
//                         >
//                             {t("Démo", "Démo")}
//                         </Button>
//                     )}
//                     {project.github && (
//                         <Button
//                             size="small"
//                             startIcon={<GitHubIcon sx={{ fontSize: "14px !important" }} />}
//                             href={project.github}
//                             target="_blank"
//                             onClick={(e) => e.stopPropagation()}
//                             sx={{
//                                 color: "primary.main",
//                                 fontSize: "0.72rem",
//                                 fontWeight: 500,
//                                 textTransform: "none",
//                                 px: 1,
//                                 minWidth: "auto",
//                             }}
//                         >
//                             Source
//                         </Button>
//                     )}
//                     {!project.link && !project.github && (
//                         <Typography variant="caption" sx={{ color: "text.disabled" }}>
//                             {t("Projet privé", "Projet privé")}
//                         </Typography>
//                     )}
//                 </Box>
//
//                 <ArrowForwardIcon
//                     className="arrow-icon"
//                     sx={{
//                         fontSize: 18,
//                         color: "primary.main",
//                         opacity: 0.4,
//                         transition: "all 0.3s ease",
//                     }}
//                 />
//             </CardActions>
//         </Card>
//     );
// };

// ═══════════════════════════════════════════════════════════════
// FILE: components/ProjectCard.jsx
// Gold editorial card — centered, maxWidth 520
// ═══════════════════════════════════════════════════════════════
import React, { useMemo } from "react";
import {
    Box, Card, CardContent, CardActions,
    Typography, Chip, Button, alpha
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import GitHubIcon from "@mui/icons-material/GitHub";
import StarIcon from "@mui/icons-material/Star";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const RECENT_CUTOFF = new Date();
RECENT_CUTOFF.setMonth(RECENT_CUTOFF.getMonth() - 6);

const htmlToText = (html) => {
    if (!html) return "";
    return html
        .replace(/<[^>]*>/g, " ")
        .replace(/&nbsp;/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/\s+/g, " ")
        .trim();
};

const extractTechs = (description) => {
    const techKeywords = [
        "React", "Symfony", "Node.js", "Express", "MySQL", "JWT", "PHP",
        "Tailwind", "Redux", "Vite", "Bootstrap", "MUI", "Chart.js",
        "Socket.IO", "EasyAdmin", "Angular", "Doctrine", "Axios",
        "VichUploader", "Recharts", "MongoDB", "API REST", "JavaScript",
        "HTML", "CSS", "Leaflet", "DeepSeek", "Lucide", "Ant Design",
        "Material UI", "Stripe", "Firebase", "i18n", "SSE",
        "React Big Calendar", "QR Code", "Apache", "Redux Toolkit",
    ];
    if (!description) return [];
    const text = htmlToText(description).toLowerCase();
    return techKeywords.filter((kw) => text.includes(kw.toLowerCase())).slice(0, 6);
};

export const ProjectCard = ({ project }) => {
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const lang = i18n.language;

    const description = project[`description_${lang}`] || project.description_fr || "";
    const plainText = useMemo(() => htmlToText(description), [description]);
    const truncated = plainText.length > 180 ? plainText.slice(0, 180) + "…" : plainText;
    const techs = useMemo(() => extractTechs(description), [description]);

    const projectDate = project.updated_at || project.date;
    const isRecent = projectDate && new Date(projectDate) >= RECENT_CUTOFF;
    const dateFormatted = projectDate
        ? new Date(projectDate).toLocaleDateString(
            lang === "fr" ? "fr-FR" : lang === "it" ? "it-IT" : "en-US",
            { month: "short", year: "numeric" }
        )
        : "";

    return (
        <Card
            sx={{
                display: "flex",
                flexDirection: "column",
                height: "100%",
                width: "100%",
                maxWidth: 520,
                mx: "auto",
                position: "relative",
                cursor: "pointer",
                bgcolor: "background.paper",
                overflow: "visible",
                "&::before": {
                    content: '""',
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 3,
                    borderRadius: "8px 8px 0 0",
                    background: (t) =>
                        isRecent ? t.palette.primary.main : alpha(t.palette.primary.main, 0.15),
                    transition: "all 0.4s ease",
                },
                "&:hover::before": {
                    background: (t) => t.palette.primary.main,
                    height: 4,
                },
                "&:hover .arrow-icon": {
                    transform: "translateX(4px)",
                    opacity: 1,
                },
            }}
            onClick={() => navigate(`/project/${project.id}`)}
        >
            {isRecent && (
                <Box
                    sx={{
                        position: "absolute",
                        top: -10,
                        right: 16,
                        zIndex: 2,
                        display: "flex",
                        alignItems: "center",
                        gap: 0.4,
                        bgcolor: "primary.main",
                        color: "primary.contrastText",
                        fontSize: "0.58rem",
                        fontWeight: 700,
                        px: 1.2,
                        py: 0.4,
                        borderRadius: 100,
                        textTransform: "uppercase",
                        letterSpacing: "0.12em",
                        boxShadow: (t) => `0 2px 8px ${alpha(t.palette.primary.main, 0.4)}`,
                    }}
                >
                    <StarIcon sx={{ fontSize: 10 }} />
                    {t("Nouveau", "Nouveau")}
                </Box>
            )}

            <CardContent sx={{ flexGrow: 1, p: 2.5, pt: 3, pb: 1 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1.2 }}>
                    <Typography
                        variant="h6"
                        sx={{
                            fontFamily: "'Cormorant Garamond', serif",
                            fontWeight: 500,
                            fontSize: "1.3rem",
                            lineHeight: 1.3,
                            flex: 1,
                        }}
                    >
                        {project.name}
                    </Typography>
                    {dateFormatted && (
                        <Typography
                            variant="caption"
                            sx={{ color: "text.disabled", whiteSpace: "nowrap", ml: 1.5, mt: 0.4, flexShrink: 0, letterSpacing: "0.03em" }}
                        >
                            {dateFormatted}
                        </Typography>
                    )}
                </Box>

                <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.75, mb: 2, fontWeight: 300 }}>
                    {truncated}
                </Typography>

                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                    {techs.map((tech) => (
                        <Chip key={tech} label={tech} size="small" variant="filled" sx={{ height: 22 }} />
                    ))}
                </Box>
            </CardContent>

            <CardActions
                sx={{
                    px: 2.5,
                    pb: 2,
                    pt: 1,
                    borderTop: 1,
                    borderColor: (t) => alpha(t.palette.divider, 0.5),
                    justifyContent: "space-between",
                }}
            >
                <Box sx={{ display: "flex", gap: 1 }}>
                    {project.link && (
                        <Button
                            size="small"
                            startIcon={<OpenInNewIcon sx={{ fontSize: "14px !important" }} />}
                            href={project.link}
                            target="_blank"
                            onClick={(e) => e.stopPropagation()}
                            sx={{ color: "primary.main", fontSize: "0.72rem", fontWeight: 500, textTransform: "none", px: 1, minWidth: "auto" }}
                        >
                            {t("Démo", "Démo")}
                        </Button>
                    )}
                    {project.github && (
                        <Button
                            size="small"
                            startIcon={<GitHubIcon sx={{ fontSize: "14px !important" }} />}
                            href={project.github}
                            target="_blank"
                            onClick={(e) => e.stopPropagation()}
                            sx={{ color: "primary.main", fontSize: "0.72rem", fontWeight: 500, textTransform: "none", px: 1, minWidth: "auto" }}
                        >
                            Source
                        </Button>
                    )}
                    {!project.link && !project.github && (
                        <Typography variant="caption" sx={{ color: "text.disabled" }}>
                            {t("Projet privé", "Projet privé")}
                        </Typography>
                    )}
                </Box>
                <ArrowForwardIcon className="arrow-icon" sx={{ fontSize: 18, color: "primary.main", opacity: 0.4, transition: "all 0.3s ease" }} />
            </CardActions>
        </Card>
    );
};