import React from "react";
import {Box, Card, CardContent, CardHeader, Container, Grid, Typography} from "@mui/material";
import {useSelector} from "react-redux";
import i18next from "i18next";
import {SkeletonWork} from "@/ui/skeletonWork.jsx";
import {ExperienceCard} from "@/pages/portolio/experience/ExperienceCard.jsx";


export default function Experience() {
    const { loading, langue, data:{
        experiences
    } } = useSelector((state) => state.dashboard);
    const t = i18next.t;

    if (loading) return <SkeletonWork />;

    return (
        <Container sx={{ py: 6 }} maxWidth="lg">
            <Typography variant="h4" align="center" gutterBottom>
                {t("Jobs Experiences")}
            </Typography>
            <Box sx={{ flexGrow: 1 }}>
                <Grid container spacing={3} justifyContent="center" sx={{ mt: 3 }}>
                    {experiences?.map((experience, index) => (
                        <Grid item xs={12} sm={6} md={4} key={index}>
                            <ExperienceCard experience={experience} />
                        </Grid>
                    ))}
                </Grid>
            </Box>
        </Container>
    );
}
