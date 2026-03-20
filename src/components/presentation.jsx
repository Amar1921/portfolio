// import { Container, Typography } from "@mui/material";
// import { useSelector } from "react-redux";
// import React, { useEffect, useState, useMemo, useCallback } from "react";
// import { PresentationSkeleton } from "@/ui/presentationSkeleton.jsx";
// import Box from "@mui/material/Box";
// import { useTranslation } from "react-i18next";
//
// const Presentation = () => {
//     const { loading, data } = useSelector((state) => state.dashboard);
//     const { i18n } = useTranslation();
//     const [currentWordIndex, setCurrentWordIndex] = useState(0);
//     const currentLangue = i18n.language;
//
//     // Mémorisation du texte de présentation pour éviter des recalculs inutiles
//     const presentationText = useMemo(() => {
//         return data?.[`presentation_${currentLangue}`] || '';
//     }, [data, currentLangue]);
//
//     // Découpage du texte en mots
//     const words = useMemo(() => {
//         return presentationText.split(' ').filter(word => word.length > 0);
//     }, [presentationText]);
//
//     // Gestion de l'affichage progressif des mots
//     useEffect(() => {
//         // Réinitialiser l'index quand le texte change
//         setCurrentWordIndex(0);
//     }, [presentationText]);
//
//     useEffect(() => {
//         if (currentWordIndex < words.length) {
//             const timer = setTimeout(() => {
//                 setCurrentWordIndex(prevIndex => prevIndex + 1);
//             }, 40); // Légèrement plus rapide pour une meilleure fluidité
//
//             return () => clearTimeout(timer);
//         }
//     }, [currentWordIndex, words.length]);
//
//     // Calcul du texte affiché
//     const displayedText = useMemo(() => {
//         return words.slice(0, currentWordIndex).join(' ');
//     }, [words, currentWordIndex]);
//
//     return (
//         <Box
//             component="section"
//             sx={{
//                 py: { xs: 6, md: 8 }, // Responsive padding
//                 px: 2
//             }}
//         >
//             <Typography
//                 variant="h4"
//                 align="center"
//                 color="text.primary"
//                 gutterBottom
//                 sx={{
//                     fontWeight: 600,
//                     letterSpacing: '0.5px'
//                 }}
//             >
//                 FULLSTACK DEVELOPER
//             </Typography>
//
//             <Container
//                 maxWidth="md"
//                 sx={{
//                     display: 'flex',
//                     minHeight: 280,
//                     flexDirection: 'column',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     mt: 4
//                 }}
//             >
//                 {loading ? (
//                     <PresentationSkeleton />
//                 ) : (
//                     <Typography
//                         sx={{
//                             maxWidth: 650,
//                             fontSize: {
//                                 xs: '1rem',
//                                 sm: '1.1rem',
//                                 md: '1.15rem'
//                             },
//                             textAlign: 'justify',
//                             lineHeight: 1.8,
//                             color: 'text.secondary',
//                             px: { xs: 2, sm: 0 },
//                             '&::after': currentWordIndex < words.length ? {
//                                 content: '"|"',
//                                 animation: 'blink 1s infinite',
//                                 ml: '2px'
//                             } : {}
//                         }}
//                         variant="body1"
//                         paragraph
//                     >
//                         {displayedText}
//                     </Typography>
//                 )}
//             </Container>
//
//             {/* Style pour l'animation du curseur */}
//             <style jsx>{`
//                 @keyframes blink {
//                     0%, 50% { opacity: 1; }
//                     51%, 100% { opacity: 0; }
//                 }
//             `}</style>
//         </Box>
//     );
// };
//
// export default Presentation;
import { Container, Typography, alpha } from "@mui/material";
import { useSelector } from "react-redux";
import React, { useEffect, useState, useMemo } from "react";
import { PresentationSkeleton } from "@/ui/presentationSkeleton.jsx";
import Box from "@mui/material/Box";
import { useTranslation } from "react-i18next";

const Presentation = () => {
    const { loading, data } = useSelector((state) => state.dashboard);
    const { i18n } = useTranslation();
    const [currentWordIndex, setCurrentWordIndex] = useState(0);
    const currentLangue = i18n.language;

    // Mémorisation du texte de présentation
    const presentationText = useMemo(() => {
        return data?.[`presentation_${currentLangue}`] || '';
    }, [data, currentLangue]);

    // Découpage du texte en mots
    const words = useMemo(() => {
        return presentationText.split(' ').filter(word => word.length > 0);
    }, [presentationText]);

    // Gestion de l'affichage progressif des mots
    useEffect(() => {
        setCurrentWordIndex(0);
    }, [presentationText]);

    useEffect(() => {
        if (currentWordIndex < words.length) {
            const timer = setTimeout(() => {
                setCurrentWordIndex(prevIndex => prevIndex + 1);
            }, 40);

            return () => clearTimeout(timer);
        }
    }, [currentWordIndex, words.length]);

    // Calcul du texte affiché
    const displayedText = useMemo(() => {
        return words.slice(0, currentWordIndex).join(' ');
    }, [words, currentWordIndex]);

    return (
        <Box
            component="section"
            sx={{
                py: { xs: 6, md: 8 },
                px: 2,
                position: "relative",
                "&::before": {
                    content: '""',
                    position: "absolute",
                    top: 0,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "80px",
                    height: 3,
                    borderRadius: "0 0 8px 8px",
                    background: (t) => alpha(t.palette.primary.main, 0.3),
                    transition: "all 0.4s ease",
                },
                "&:hover::before": {
                    background: (t) => t.palette.primary.main,
                    width: "120px",
                },
            }}
        >
            <Typography
                variant="h4"
                align="center"
                color="text.primary"
                gutterBottom
                sx={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontWeight: 500,
                    fontSize: { xs: "2rem", md: "2.5rem" },
                    letterSpacing: "0.02em",
                    position: "relative",
                    display: "inline-block",
                    width: "100%",
                    mb: 4,
                    "&::after": {
                        content: '""',
                        position: "absolute",
                        bottom: -8,
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: "60px",
                        height: 2,
                        background: (t) => alpha(t.palette.primary.main, 0.2),
                        borderRadius: 2,
                    }
                }}
            >
                FULLSTACK DEVELOPER
            </Typography>

            <Container
                maxWidth="md"
                sx={{
                    display: 'flex',
                    minHeight: 280,
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                {loading ? (
                    <PresentationSkeleton />
                ) : (
                    <Box
                        sx={{
                            position: "relative",
                            maxWidth: 650,
                            width: "100%",
                            bgcolor: "background.paper",
                            borderRadius: 2,
                            p: { xs: 3, sm: 4 },
                            boxShadow: (t) => `0 4px 20px ${alpha(t.palette.common.black, 0.03)}`,
                            border: (t) => `1px solid ${alpha(t.palette.divider, 0.1)}`,
                            transition: "all 0.3s ease",
                            "&:hover": {
                                boxShadow: (t) => `0 8px 30px ${alpha(t.palette.primary.main, 0.08)}`,
                                borderColor: (t) => alpha(t.palette.primary.main, 0.2),
                            },
                            "&::before": {
                                content: '""',
                                position: "absolute",
                                top: 0,
                                left: 0,
                                right: 0,
                                height: 3,
                                borderRadius: "8px 8px 0 0",
                                background: (t) => alpha(t.palette.primary.main, 0.15),
                                transition: "all 0.4s ease",
                            },
                            "&:hover::before": {
                                background: (t) => t.palette.primary.main,
                                height: 4,
                            },
                        }}
                    >
                        <Typography
                            sx={{
                                fontSize: {
                                    xs: '1rem',
                                    sm: '1.1rem',
                                    md: '1.15rem'
                                },
                                textAlign: 'justify',
                                lineHeight: 1.8,
                                color: 'text.secondary',
                                fontWeight: 300,
                                letterSpacing: '0.01em',
                                position: "relative",
                                zIndex: 1,
                                '&::after': currentWordIndex < words.length ? {
                                    content: '"|"',
                                    animation: 'blink 1s infinite',
                                    ml: '2px',
                                    color: 'primary.main',
                                    fontWeight: 400,
                                } : {}
                            }}
                            variant="body1"
                            paragraph
                        >
                            {displayedText}
                        </Typography>

                        {currentWordIndex >= words.length && words.length > 0 && (
                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "flex-end",
                                    mt: 2,
                                    pt: 2,
                                    borderTop: (t) => `1px solid ${alpha(t.palette.divider, 0.5)}`,
                                }}
                            >
                            </Box>
                        )}
                    </Box>
                )}
            </Container>

            {/* Style pour l'animation du curseur */}
            <style jsx>{`
                @keyframes blink {
                    0%, 50% { opacity: 1; }
                    51%, 100% { opacity: 0; }
                }
            `}</style>
        </Box>
    );
};

export default Presentation;