// ═══════════════════════════════════════════════
// ExperienceCard — MÊME STYLE que ProjectCard
// ═══════════════════════════════════════════════
import Card from "@mui/material/Card";
import {alpha, Box, CardActions, Chip, Typography} from "@mui/material";
import CardContent from "@mui/material/CardContent";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import PlaceIcon from "@mui/icons-material/Place";
import BusinessIcon from "@mui/icons-material/Business";
import parse from "html-react-parser";
import React from "react";


export const ExperienceCard = ({ experience, lang, formatDate, t }) => {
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
