// ═══════════════════════════════════════════════════════════════
// FILE: theme/portfolioTheme.js
// MUI Theme — Gold Editorial Aesthetic (Dark + Light)
// ═══════════════════════════════════════════════════════════════
import { createTheme, alpha } from "@mui/material";

// ─── Palette tokens ───
const gold = {
    main:   "#c9a55c",
    light:  "#e8d5a3",
    dark:   "#8b6914",
    contrastText: "#0a0a0f",
};

const darkPalette = {
    mode: "dark",
    primary: gold,
    secondary: { main: "#8a8a9a", light: "#b0b0c0", dark: "#5a5a6a" },
    background: { default: "#0a0a0f", paper: "#12121a" },
    text: { primary: "#e8e6e3", secondary: "#8a8a9a", disabled: "#5a5a6a" },
    divider: "rgba(255,255,255,0.06)",
    error:   { main: "#ef4444" },
    success: { main: "#22c55e" },
    gold,
};

const lightPalette = {
    mode: "light",
    primary: { ...gold, main: "#8b6914", dark: "#6b4f0e", light: "#c9a55c", contrastText: "#ffffff" },
    secondary: { main: "#6b6b6b", light: "#9a9a9a", dark: "#4a4a4a" },
    background: { default: "#f7f5f0", paper: "#ffffff" },
    text: { primary: "#1a1a1a", secondary: "#6b6b6b", disabled: "#9a9a9a" },
    divider: "rgba(0,0,0,0.08)",
    error:   { main: "#dc2626" },
    success: { main: "#16a34a" },
    gold: { ...gold, main: "#8b6914" },
};

// ─── Typography ───
const typography = {
    fontFamily: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    h1: { fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300, letterSpacing: "-0.02em" },
    h2: { fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300, letterSpacing: "-0.01em" },
    h3: { fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 400 },
    h4: { fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 400 },
    h5: { fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 500 },
    h6: { fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 500 },
    subtitle1: { fontWeight: 500, letterSpacing: "0.01em" },
    subtitle2: { fontWeight: 500, fontSize: "0.8rem", letterSpacing: "0.02em" },
    body1: { fontWeight: 300, lineHeight: 1.8 },
    body2: { fontWeight: 300, lineHeight: 1.7, fontSize: "0.875rem" },
    button: { fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", fontSize: "0.78rem" },
    caption: { letterSpacing: "0.08em", fontSize: "0.7rem" },
    overline: { letterSpacing: "0.3em", fontSize: "0.68rem", fontWeight: 600 },
};

// ─── Shape ───
const shape = { borderRadius: 8 };

// ─── Component overrides factory ───
const getComponents = (isDark) => {
    const bg = isDark ? darkPalette : lightPalette;
    const accentAlpha = isDark ? "rgba(201,165,92," : "rgba(139,105,20,";

    return {
        MuiCssBaseline: {
            styleOverrides: {
                html: { scrollBehavior: "smooth" },
                body: { overflowX: "hidden", transition: "background-color 0.4s ease, color 0.4s ease" },
                "*::-webkit-scrollbar": { width: 6 },
                "*::-webkit-scrollbar-track": { background: "transparent" },
                "*::-webkit-scrollbar-thumb": {
                    background: `${accentAlpha}0.3)`,
                    borderRadius: 3,
                },
                "@import": "url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=DM+Sans:wght@300;400;500;600;700&display=swap')",
            },
        },
        MuiAppBar: {
            styleOverrides: {
                root: {
                    backgroundColor: isDark ? "rgba(10,10,15,0.88)" : "rgba(247,245,240,0.92)",
                    backdropFilter: "blur(20px)",
                    boxShadow: "none",
                    borderBottom: `1px solid ${bg.divider}`,
                },
            },
        },
        MuiToolbar: {
            styleOverrides: {
                root: { minHeight: "60px !important" },
            },
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 6,
                    padding: "10px 24px",
                    transition: "all 0.3s ease",
                },
                contained: {
                    boxShadow: "none",
                    "&:hover": { boxShadow: "none", transform: "translateY(-1px)" },
                },
                outlined: {
                    borderColor: `${accentAlpha}0.25)`,
                    "&:hover": {
                        borderColor: bg.primary?.main || gold.main,
                        backgroundColor: `${accentAlpha}0.08)`,
                    },
                },
                text: {
                    "&:hover": { backgroundColor: `${accentAlpha}0.08)` },
                },
            },
            variants: [
                {
                    props: { variant: "pill" },
                    style: {
                        borderRadius: 100,
                        padding: "8px 20px",
                        border: `1px solid ${accentAlpha}0.25)`,
                        color: bg.primary?.main || gold.main,
                        fontSize: "0.75rem",
                        letterSpacing: "0.04em",
                        "&:hover": {
                            backgroundColor: bg.primary?.main || gold.main,
                            color: isDark ? "#0a0a0f" : "#ffffff",
                        },
                    },
                },
            ],
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    backgroundImage: "none",
                    border: `1px solid ${bg.divider}`,
                    transition: "all 0.4s ease",
                    "&:hover": {
                        borderColor: `${accentAlpha}0.25)`,
                        transform: "translateY(-3px)",
                        boxShadow: isDark
                            ? "0 16px 40px rgba(0,0,0,0.3)"
                            : "0 16px 40px rgba(0,0,0,0.08)",
                    },
                },
            },
        },
        MuiCardHeader: {
            styleOverrides: {
                title: {
                    fontFamily: "'Cormorant Garamond', serif",
                    fontWeight: 500,
                    fontSize: "1.25rem",
                },
                subheader: {
                    color: bg.primary?.main || gold.main,
                    fontWeight: 500,
                    fontSize: "0.82rem",
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    borderRadius: 4,
                    fontWeight: 500,
                    fontSize: "0.65rem",
                    letterSpacing: "0.02em",
                    height: 24,
                },
                filled: {
                    backgroundColor: isDark ? "#1e1e2e" : "#f0ead6",
                    color: bg.primary?.main || gold.main,
                },
            },
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    "& .MuiOutlinedInput-root": {
                        backgroundColor: isDark ? "#16161f" : "#f0ead6",
                        borderRadius: 6,
                        transition: "border-color 0.3s",
                        "& fieldset": { borderColor: bg.divider },
                        "&:hover fieldset": { borderColor: `${accentAlpha}0.25)` },
                        "&.Mui-focused fieldset": { borderColor: bg.primary?.main || gold.main },
                    },
                },
            },
        },
        MuiLinearProgress: {
            styleOverrides: {
                root: {
                    height: 3,
                    borderRadius: 2,
                    backgroundColor: isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.04)",
                },
                bar: {
                    borderRadius: 2,
                    backgroundColor: bg.primary?.main || gold.main,
                },
            },
        },
        MuiPagination: {
            styleOverrides: {
                root: {
                    "& .MuiPaginationItem-root": {
                        borderRadius: 6,
                        "&.Mui-selected": {
                            backgroundColor: bg.primary?.main || gold.main,
                            color: isDark ? "#0a0a0f" : "#ffffff",
                        },
                    },
                },
            },
        },
        MuiDialog: {
            styleOverrides: {
                paper: {
                    borderRadius: 12,
                    border: `1px solid ${bg.divider}`,
                    backgroundImage: "none",
                },
            },
        },
        MuiAlert: {
            styleOverrides: {
                root: { borderRadius: 8 },
            },
        },
        MuiSkeleton: {
            styleOverrides: {
                root: {
                    backgroundColor: `${accentAlpha}0.08)`,
                },
            },
        },
        MuiImageListItemBar: {
            styleOverrides: {
                title: {
                    fontWeight: 500,
                    fontSize: "0.82rem",
                    letterSpacing: "0.02em",
                },
            },
        },
        MuiDivider: {
            styleOverrides: {
                root: {
                    borderColor: bg.divider,
                },
            },
        },
        MuiIconButton: {
            styleOverrides: {
                root: {
                    transition: "all 0.3s",
                    "&:hover": {
                        backgroundColor: `${accentAlpha}0.12)`,
                    },
                },
            },
        },
    };
};

// ─── Theme factory ───
export const createPortfolioTheme = (isDark = true) =>
    createTheme({
        palette: isDark ? darkPalette : lightPalette,
        typography,
        shape,
        components: getComponents(isDark),
        // Custom tokens accessible via theme.custom
        custom: {
            gold,
            gradient: isDark
                ? "linear-gradient(135deg, #c9a55c 0%, #e8d5a3 50%, #c9a55c 100%)"
                : "linear-gradient(135deg, #8b6914 0%, #c9a55c 50%, #8b6914 100%)",
            heroBg: isDark
                ? "radial-gradient(ellipse at 20% 50%, rgba(201,165,92,0.04) 0%, transparent 60%)"
                : "radial-gradient(ellipse at 20% 50%, rgba(139,105,20,0.03) 0%, transparent 60%)",
            accentAlpha: (opacity) =>
                isDark ? `rgba(201,165,92,${opacity})` : `rgba(139,105,20,${opacity})`,
            navBg: isDark ? "rgba(10,10,15,0.88)" : "rgba(247,245,240,0.92)",
            inputBg: isDark ? "#16161f" : "#f0ead6",
            tagBg: isDark ? "#1e1e2e" : "#f0ead6",
        },
    });

export default createPortfolioTheme;
