// // ═══════════════════════════════════════════════════════════════
// // FILE: pages/portfolio/formations/Formation.jsx
// // Formations page — gold themed with editorial section header
// // ═══════════════════════════════════════════════════════════════
// import React, { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {
//     Alert, Box, Button, Grid, Pagination, PaginationItem,
//     Skeleton, Typography, alpha
// } from "@mui/material";
// import ArrowBackIcon from "@mui/icons-material/ArrowBack";
// import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
// import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
// import RefreshIcon from "@mui/icons-material/Refresh";
// import { useTranslation } from "react-i18next";
// import { SkeletonFormation } from "@/ui/skeletonFormation.jsx";
// import { getDashboardData, setPage } from "@/redux/features/dashboardSlice.js";
// import { usePagination } from "@/hooks/usePagination.js";
// import { TableFormation } from "./TableauFormation.jsx";
//
// const PER_PAGE = 6;
//
// export function Formation() {
//     const dispatch = useDispatch();
//     const { t } = useTranslation();
//     const { data: dashboardData, loading, error, page } = useSelector((state) => state.dashboard);
//
//     const formations = dashboardData?.formations || [];
//     const count = dashboardData?.count || Math.ceil(formations.length / PER_PAGE);
//     const _DATA = usePagination(formations, PER_PAGE);
//
//     const handleChange = (e, p) => {
//         dispatch(setPage(p));
//         _DATA.jump(p);
//     };
//
//     useEffect(() => {
//         if (formations.length === 0 && !loading && !error) {
//             dispatch(getDashboardData());
//         }
//     }, [dispatch, formations.length, loading, error]);
//
//     useEffect(() => {
//         window.scrollTo({ top: 0, behavior: "smooth" });
//     }, [page]);
//
//     // ─── Error ───
//     if (error) {
//         return (
//             <Box
//                 sx={{
//                     display: "flex",
//                     flexDirection: "column",
//                     justifyContent: "center",
//                     alignItems: "center",
//                     minHeight: "100vh",
//                     p: 3,
//                     gap: 3,
//                 }}
//             >
//                 <ErrorOutlineIcon sx={{ fontSize: 80, color: "error.main" }} />
//                 <Alert severity="error" variant="outlined" sx={{ maxWidth: 600, width: "100%", borderRadius: 2 }}>
//                     <Typography variant="h5" gutterBottom fontWeight="bold" color="error">
//                         {t("Oops ! Une erreur est survenue")}
//                     </Typography>
//                     <Typography variant="body1" paragraph color="text.primary">
//                         {t("Nous n'avons pas pu charger les données du portfolio.")}
//                     </Typography>
//                 </Alert>
//                 <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
//                     <Button variant="contained" startIcon={<RefreshIcon />} onClick={() => dispatch(getDashboardData())} size="large">
//                         {t("Réessayer")}
//                     </Button>
//                     <Button variant="outlined" onClick={() => window.location.reload()} size="large">
//                         {t("Rafraîchir la page")}
//                     </Button>
//                 </Box>
//             </Box>
//         );
//     }
//
//     return (
//         <Box sx={{ p: { xs: 2, sm: 3, md: 5 }, minHeight: "100vh", maxWidth: 1200, mx: "auto" }}>
//             {/* ─── Section Header ─── */}
//             <Box sx={{ mb: 5, pt: 10 }}>
//                 <Typography
//                     variant="overline"
//                     sx={{ color: "primary.main", display: "block", mb: 1 }}
//                 >
//                     {t("edu_label", "Formation")}
//                 </Typography>
//                 <Typography
//                     variant="h3"
//                     sx={{ fontSize: { xs: "2rem", md: "2.6rem" }, lineHeight: 1.2 }}
//                 >
//                     {t("edu_title", "Formations & Certifications")}
//                 </Typography>
//                 <Box sx={{ width: 50, height: 1, bgcolor: "primary.main", mt: 2 }} />
//             </Box>
//
//             {/* ─── Content ─── */}
//             <Grid container spacing={3} justifyContent="center">
//                 <Grid item xs={12}>
//                     {loading && formations.length === 0 ? (
//                         <Box>
//                             {Array.from({ length: PER_PAGE }).map((_, i) => (
//                                 <Box key={i} sx={{ mb: 2 }}>
//                                     <SkeletonFormation />
//                                 </Box>
//                             ))}
//                         </Box>
//                     ) : (
//                         <TableFormation data={_DATA} />
//                     )}
//                 </Grid>
//             </Grid>
//
//             {/* ─── Pagination ─── */}
//             {formations.length > PER_PAGE && (
//                 <Box sx={{ display: "flex", justifyContent: "center", mt: 5, mb: 3 }}>
//                     {loading ? (
//                         <Skeleton variant="rectangular" width={300} height={32} sx={{ borderRadius: 1 }} />
//                     ) : (
//                         <Pagination
//                             count={count}
//                             page={page}
//                             onChange={handleChange}
//                             color="primary"
//                             size="medium"
//                             renderItem={(item) => (
//                                 <PaginationItem
//                                     slots={{ previous: ArrowBackIcon, next: ArrowForwardIcon }}
//                                     {...item}
//                                 />
//                             )}
//                         />
//                     )}
//                 </Box>
//             )}
//         </Box>
//     );
// }
// ═══════════════════════════════════════════════════════════════
// FILE: pages/portfolio/formations/Formation.jsx
// Gold themed — section header, pagination, no Grid wrapper
// ═══════════════════════════════════════════════════════════════
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    Alert, Box, Button, Pagination, PaginationItem,
    Skeleton, Typography
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import RefreshIcon from "@mui/icons-material/Refresh";
import { useTranslation } from "react-i18next";
import { SkeletonFormation } from "@/ui/skeletonFormation.jsx";
import { getDashboardData, setPage } from "@/redux/features/dashboardSlice.js";
import { usePagination } from "@/hooks/usePagination.js";
import { TableFormation } from "./TableauFormation.jsx";

const PER_PAGE = 6;

export function Formation() {
    const dispatch = useDispatch();
    const { t } = useTranslation();
    const { data: dashboardData, loading, error, page } = useSelector((state) => state.dashboard);

    const formations = dashboardData?.formations || [];
    const count = dashboardData?.count || Math.ceil(formations.length / PER_PAGE);
    const _DATA = usePagination(formations, PER_PAGE);

    const handleChange = (e, p) => {
        dispatch(setPage(p));
        _DATA.jump(p);
    };

    useEffect(() => {
        if (formations.length === 0 && !loading && !error) dispatch(getDashboardData());
    }, [dispatch, formations.length, loading, error]);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, [page]);

    if (error) {
        return (
            <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", minHeight: "100vh", p: 3, gap: 3 }}>
                <ErrorOutlineIcon sx={{ fontSize: 80, color: "error.main" }} />
                <Alert severity="error" variant="outlined" sx={{ maxWidth: 600, width: "100%", borderRadius: 2 }}>
                    <Typography variant="h5" gutterBottom fontWeight="bold" color="error">{t("Oops ! Une erreur est survenue")}</Typography>
                    <Typography variant="body1" paragraph color="text.primary">{t("Nous n'avons pas pu charger les données du portfolio.")}</Typography>
                </Alert>
                <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
                    <Button variant="contained" startIcon={<RefreshIcon />} onClick={() => dispatch(getDashboardData())} size="large">{t("Réessayer")}</Button>
                    <Button variant="outlined" onClick={() => window.location.reload()} size="large">{t("Rafraîchir la page")}</Button>
                </Box>
            </Box>
        );
    }

    return (
        <Box sx={{ p: { xs: 2, sm: 3, md: 5 }, minHeight: "100vh", maxWidth: 1100, mx: "auto", width: "100%" }}>
            {/* ─── Section Header (même style que Portfolio) ─── */}
            <Box sx={{ mb: 5, pt: 10 }}>
                <Typography variant="overline" sx={{ color: "primary.main", display: "block", mb: 0.8, letterSpacing: "0.25em" }}>
                    {t("edu_label", "Formation")}
                </Typography>
                <Typography variant="h3" sx={{ fontFamily: "'Cormorant Garamond', serif", fontSize: { xs: "1.8rem", md: "2.5rem" }, fontWeight: 400, lineHeight: 1.15 }}>
                    {t("edu_title", "Formations & Certifications")}
                </Typography>
                <Box sx={{ width: 50, height: 2, bgcolor: "primary.main", mt: 2, borderRadius: 1 }} />
            </Box>

            {/* ─── Content ─── */}
            {loading && formations.length === 0 ? (
                <Box>
                    {Array.from({ length: PER_PAGE }).map((_, i) => (
                        <Box key={i} sx={{ mb: 2 }}><SkeletonFormation /></Box>
                    ))}
                </Box>
            ) : (
                <TableFormation data={_DATA} />
            )}

            {/* ─── Pagination ─── */}
            {formations.length > PER_PAGE && (
                <Box sx={{ display: "flex", justifyContent: "center", mt: 5, mb: 3 }}>
                    {loading ? (
                        <Skeleton variant="rectangular" width={300} height={32} sx={{ borderRadius: 1 }} />
                    ) : (
                        <Pagination
                            count={count}
                            page={page}
                            onChange={handleChange}
                            color="primary"
                            size="medium"
                            renderItem={(item) => (
                                <PaginationItem slots={{ previous: ArrowBackIcon, next: ArrowForwardIcon }} {...item} />
                            )}
                        />
                    )}
                </Box>
            )}
        </Box>
    );
}