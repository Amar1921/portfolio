import React, { useEffect } from "react";
import { Typography, Box, Grid, Alert, Button, Container, Card, CardHeader, CardContent } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import RefreshIcon from '@mui/icons-material/Refresh';
import Skills from "@/components/skills.jsx";
import { Contact } from "@/components/contact.jsx";
import Presentation from "@/components/presentation.jsx";
import { getDashboardData } from "@/redux/features/dashboardSlice.js";
import parse from 'html-react-parser';
import { format } from "date-fns";
import { fr, enUS, it } from "date-fns/locale";
import {Projects} from "@/pages/projetcs/Project.jsx";

// Configuration des locales pour les dates
const locales = {
    fr: fr,
    en: enUS,
    it: it
};

export const Portfolio = () => {
    const dispatch = useDispatch();
    const { t, i18n } = useTranslation();
    const { loading, error, data } = useSelector((state) => state.dashboard);
    const currentLangue = i18n.language;

    // Chargement des données utilisateur
    useEffect(() => {
        if (!data) {
            dispatch(getDashboardData());
        }
    }, [dispatch, data]);


    const formatDate = (dateStr, formatStr = 'MMM yyyy') => {
        if (!dateStr) return t("Present");
        try {
            return format(new Date(dateStr), formatStr, {
                locale: locales[currentLangue] || fr
            });
        } catch (error) {
            return dateStr;
        }
    };

    // Fonction pour réessayer le chargement
    const handleRetry = () => {
        dispatch(getDashboardData());
    };

    if (error && !data) {
        return (
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    minHeight: '100vh',
                    padding: 3,
                    gap: 3
                }}
            >
                <ErrorOutlineIcon sx={{ fontSize: 80, color: 'error.main' }} />
                <Alert
                    severity="error"
                    variant="filled"
                    sx={{ maxWidth: 600, borderRadius: 2 }}
                >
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
                    onClick={handleRetry}
                    size="large"
                >
                    {t("Réessayer")}
                </Button>
            </Box>
        );
    }

    // Afficher le contenu normal
    return (
        <Box sx={{ flexGrow: 1, py: 5 }}>
            <Grid
                container
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    minHeight: '100vh',
                    mx: { xs: 2, sm: 5 },
                    my: 5
                }}
                spacing={4}
                alignContent="center"
                justifyContent="center"
            >
                <Grid item xs={12} md={10} id="home">
                    <Presentation />
                </Grid>

                {data?.experiences && data.experiences.length > 0 && (
                    <Grid item xs={12} md={10}>
                        <Container sx={{ py: 6 }} maxWidth="lg">
                            <Typography variant="h4" align="center" gutterBottom>
                                {t("Jobs Experiences")}
                            </Typography>
                            <Box sx={{ flexGrow: 1 }}>
                                <Grid container spacing={3} justifyContent="center" sx={{ mt: 3 }}>
                                    {data.experiences.map((experience) => (
                                        <Grid item xs={12} sm={6} md={4} key={experience.id}>
                                            <Card sx={{
                                                maxWidth: 350,
                                                height: 350,
                                                overflowY: "auto",
                                                margin: "auto",
                                                mt: 2,
                                                p: 2,
                                                display: 'flex',
                                                flexDirection: 'column'
                                            }}>
                                                <CardHeader
                                                    title={experience.title}
                                                    subheader={`${experience.employer} - ${experience.adresse}`}
                                                    titleTypographyProps={{ variant: 'h6' }}
                                                />
                                                <CardContent>
                                                    <Typography variant="body2" color="text.secondary" gutterBottom>
                                                        {formatDate(experience.debut)} - {formatDate(experience.end)}
                                                    </Typography>
                                                    <Box sx={{ mt: 1 }}>
                                                        {parse(experience[`description_${currentLangue}`] || '')}
                                                    </Box>
                                                </CardContent>
                                            </Card>
                                        </Grid>
                                    ))}
                                </Grid>
                            </Box>
                        </Container>
                    </Grid>
                )}

                {data?.skylls && data.skylls.length > 0 && (
                    <Grid item xs={12} md={10}>
                        <Typography variant="h4" align="center" color="text.primary" gutterBottom>
                            {t("Skills")}
                        </Typography>
                        <Skills />
                    </Grid>
                )}
                {data?.projects && data.projects.filter(p => p.is_displayed).length > 0 && (
                    <Grid item xs={12} md={10} id="work">
                        <Typography variant="h4" align="center" color="text.primary" gutterBottom>
                            {t("Projects")}
                        </Typography>
                        <Projects />
                    </Grid>
                )}




                <Grid item xs={12} md={10} id="contact">
                    <Box sx={{ display: 'flex', mt: 3, justifyContent: 'center', alignItems: 'center' }}>
                        <Contact />
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
};