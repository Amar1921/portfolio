// ═══════════════════════════════════════════════════════════════
// FILE: components/skills.jsx
// Compact pill grid — minimal vertical space
// ═══════════════════════════════════════════════════════════════
import React from "react";
import { Box, Typography, alpha, useTheme } from "@mui/material";
import { useSelector } from "react-redux";
import { SkeletonSkill } from "@/ui/skeletonSkill.jsx";

const URL = import.meta.env.VITE_BASE_URL;

export default function Skills() {
    const theme = useTheme();
    const { data, loading } = useSelector((state) => state.dashboard);
    const skills = data?.skylls || [];

    if (loading) return <SkeletonSkill />;
    if (!skills.length) return null;

    // Trier par "niveau" approximatif (rows + cols du backend)
    const sorted = [...skills].sort((a, b) => (b.rowss + b.colss) - (a.rowss + a.colss));

    return (
        <Box
            sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 1.2,
                justifyContent: "center",
                maxWidth: 900,
                mx: "auto",
            }}
        >
            {sorted.map((item) => {
                const level = item.rowss + item.colss; // 2–8 range
                const isTop = level >= 6;
                const isMid = level >= 4 && level < 6;

                return (
                    <Box
                        key={item.id}
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            px: isTop ? 2 : 1.5,
                            py: isTop ? 1 : 0.7,
                            borderRadius: 2,
                            border: 1,
                            borderColor: isTop
                                ? (t) => alpha(t.palette.primary.main, 0.3)
                                : "divider",
                            bgcolor: isTop
                                ? (t) => alpha(t.palette.primary.main, 0.06)
                                : "background.paper",
                            transition: "all 0.3s ease",
                            cursor: "default",
                            "&:hover": {
                                borderColor: "primary.main",
                                transform: "translateY(-2px)",
                                boxShadow: (t) =>
                                    `0 4px 12px ${alpha(t.palette.primary.main, 0.15)}`,
                            },
                        }}
                    >
                        {/* Petit logo */}
                        {item.image && (
                            <Box
                                component="img"
                                src={`${URL}${item.image.startsWith("/") ? "" : "/"}${item.image}`}
                                alt={item.name}
                                sx={{
                                    width: isTop ? 28 : 22,
                                    height: isTop ? 28 : 22,
                                    objectFit: "contain",
                                    borderRadius: 0.5,
                                    flexShrink: 0,
                                }}
                            />
                        )}
                        <Typography
                            sx={{
                                fontSize: isTop ? "0.85rem" : isMid ? "0.78rem" : "0.72rem",
                                fontWeight: isTop ? 600 : 500,
                                color: isTop ? "primary.main" : "text.primary",
                                whiteSpace: "nowrap",
                                letterSpacing: "0.02em",
                            }}
                        >
                            {item.name || item.title}
                        </Typography>
                    </Box>
                );
            })}
        </Box>
    );
}