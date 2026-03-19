import { Container, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import React, { useEffect, useState } from "react";
import { PresentationSkeleton } from "@/ui/presentationSkeleton.jsx";
import Box from "@mui/material/Box";
import {useTranslation} from "react-i18next";

const Presentation = () => {
    const { loading, data } = useSelector((state) => state.dashboard);
    const { i18n } = useTranslation();
    const [words, setWords] = useState([]);
    const [currentWordIndex, setCurrentWordIndex] = useState(0);
    const currentLangue = i18n.language;

    useEffect(() => {
        if (data) {
            const presentationText = data[`presentation_${currentLangue}`];
            if (presentationText) {
                const wordsArray = presentationText.split(' ');
                setWords(wordsArray);
            }
        }
    }, [data, currentLangue]);

    useEffect(() => {
        if (currentWordIndex < words.length) {
            const timer = setTimeout(() => {
                setCurrentWordIndex(currentWordIndex + 1);
            }, 50);
            return () => clearTimeout(timer);
        }
    }, [currentWordIndex, words]);

    return (
        <Box sx={{ pt: 8, pb: 6 }}>
            <Typography variant="h4" align="center" color="text.primary" gutterBottom>
                FULLSTACK DEVELOPER
            </Typography>
            <Container maxWidth="sm" sx={{
                pt: 4,
                display: 'flex',
                minHeight: 260,
                flexDirection: 'row',
                justifyContent: 'center'
            }}>
                {loading ? (
                    <PresentationSkeleton />
                ) : (
                    <Typography
                        sx={{
                            maxWidth: 450,
                            fontSize: '1.1rem',
                            textAlign: 'justify',
                            lineHeight: 1.8
                        }}
                        variant="body1"
                        color="text.secondary"
                        paragraph
                    >
                        {words.slice(0, currentWordIndex).join(' ')}
                    </Typography>
                )}
            </Container>
        </Box>
    );
};

export default Presentation;