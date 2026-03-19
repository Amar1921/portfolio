// import React from "react";
// import {Box, Card, CardContent, CardHeader, Container, Grid, Typography} from "@mui/material";
// import {useSelector} from "react-redux";
// import i18next from "i18next";
// import {SkeletonWork} from "@/ui/skeletonWork.jsx";
// import {format} from "date-fns";
// import ReactHtmlParser from "react-html-parser";
//
//
// export default function Experience() {
//     const { loading, langue, data:{
//         experiences
//     } } = useSelector((state) => state.dashboard);
//     const t = i18next.t;
//
//     const formatDate = (dateStr) => {
//         if (!dateStr) return t("Present");
//         return format(new Date(dateStr), "MMM yyyy");
//     };
//     if (loading) return <SkeletonWork />;
//
//     return (
//         <Container sx={{ py: 6 }} maxWidth="lg">
//             <Typography variant="h4" align="center" gutterBottom>
//                 {t("Jobs Experiences")}
//             </Typography>
//             <Box sx={{ flexGrow: 1 }}>
//                 <Grid container spacing={3} justifyContent="center" sx={{ mt: 3 }}>
//                     {experiences?.map((experience, index) => (
//                         <Grid item xs={12} sm={6} md={4} key={index}>
//                             <Card sx={{ maxWidth: 300, maxHeight: 300, overflowY: "scroll", margin: "auto", mt: 2, p: 2 }}>
//                                 <CardHeader
//                                     title={experience.title}
//                                     subheader={`${experience.employer} - ${experience.adresse}`}
//                                 />
//                                 <CardContent>
//                                     <Typography variant="body2" color="text.secondary">
//                                         {formatDate(experience.debut)} - {formatDate(experience.end)}
//                                     </Typography>
//                                     {ReactHtmlParser(experience[`description_${langue}`])}
//                                 </CardContent>
//                             </Card>
//                         </Grid>
//                     ))}
//                 </Grid>
//             </Box>
//         </Container>
//     );
// }
