import React, { useState, useEffect } from 'react';
import {
    Box,
    Divider,
    Fab,
    Grid,
    IconButton,
    Link,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Typography,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    useTheme
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import WorkIcon from '@mui/icons-material/Work';
import FolderIcon from '@mui/icons-material/Folder';
import DownloadIcon from '@mui/icons-material/Download';
import {ScrollTop} from "@/fonctions/scroollTop.jsx";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import { useTranslation } from "react-i18next";
import {MailLockSharp, PrivacyTip, LightMode, DarkMode} from "@mui/icons-material";
import {useSelector, useDispatch} from "react-redux";
import { setDarkMode } from "@/redux/features/uiSlice.js";

const URL = import.meta.env.VITE_BASE_URL;

export function Footer(props) {
    const { langue } = useSelector((state) => state.dashboard);
    const { t } = useTranslation();
    const theme = useTheme();
    const dispatch = useDispatch();
    const { darkMode } = useSelector((state) => state.ui);

    // États pour gérer les modals
    const [openPrivacyModal, setOpenPrivacyModal] = useState(false);
    const [showDataCollectionBanner, setShowDataCollectionBanner] = useState(false);

    // Vérifier si l'utilisateur a déjà accepté la politique de confidentialité
    useEffect(() => {
        const hasAcceptedPrivacy = localStorage.getItem('privacyPolicyAccepted');
        if (!hasAcceptedPrivacy) {
            const timer = setTimeout(() => {
                setShowDataCollectionBanner(true);
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleAcceptPrivacy = () => {
        localStorage.setItem('privacyPolicyAccepted', 'true');
        setShowDataCollectionBanner(false);
    };

    const handleOpenPrivacyModal = () => {
        setOpenPrivacyModal(true);
    };

    const handleClosePrivacyModal = () => {
        setOpenPrivacyModal(false);
    };

    const toggleColorMode = () => {
        // Implémentation basique du toggle dark/light
        dispatch(setDarkMode(!darkMode));
        // const currentMode = document.body.getAttribute('data-theme') || 'light';
        // const newMode = currentMode === 'light' ? 'dark' : 'light';
        // document.body.setAttribute('data-theme', newMode);
        // localStorage.setItem('theme', newMode);
    };

    const getCurrentMode = () => {
        return document.body.getAttribute('data-theme') || 'light';
    };

    return (
        <Box sx={{ padding: '40px 20px', bgcolor: 'background.paper' }}>
            {/* Bannière d'information sur la collecte de données */}
            {showDataCollectionBanner && (
                <Box
                    sx={{
                        position: 'fixed',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        backgroundColor: 'primary.main',
                        color: 'white',
                        padding: 2,
                        zIndex: 9999,
                        boxShadow: '0 -2px 10px rgba(0,0,0,0.3)'
                    }}
                >
                    <Grid container alignItems="center" justifyContent="space-between">
                        <Grid item xs={12} md={8}>
                            <Typography variant="body2">
                                <strong>{t('privacy.banner.title')}</strong> {t('privacy.banner.description')}
                            </Typography>
                        </Grid>
                        <Grid item xs={12} md={4} sx={{ textAlign: { xs: 'left', md: 'right' }, mt: { xs: 1, md: 0 } }}>
                            <Button
                                variant="contained"
                                color="secondary"
                                size="small"
                                onClick={handleOpenPrivacyModal}
                                sx={{ mr: 1 }}
                            >
                                {t('privacy.banner.learnMore')}
                            </Button>
                            <Button
                                variant="contained"
                                color="success"
                                size="small"
                                onClick={handleAcceptPrivacy}
                            >
                                {t('privacy.banner.understand')}
                            </Button>
                        </Grid>
                    </Grid>
                </Box>
            )}

            {/* Contrôles en haut à droite */}
            <Box sx={{
                mt: 2,
                mb: 4,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                {/* Bouton mode dark/light */}
                <IconButton onClick={toggleColorMode} color="inherit">
                    {darkMode ? <LightMode /> : <DarkMode />}
                </IconButton>

                {/* Réseaux sociaux */}
                <Box display="flex" gap={1}>
                    <IconButton href="https://www.linkedin.com/in/amar-syll-20b595198/" target="_blank">
                        <LinkedInIcon/>
                    </IconButton>
                    <IconButton href="https://github.com/Amar1921/" target="_blank">
                        <GitHubIcon/>
                    </IconButton>
                    <IconButton href="#">
                        <MailLockSharp/>
                    </IconButton>
                    <IconButton href="#">
                        <TwitterIcon/>
                    </IconButton>
                    <IconButton href="#">
                        <InstagramIcon/>
                    </IconButton>
                </Box>
            </Box>

            <Divider variant="middle"/>

            <Grid container spacing={4} alignItems="start" justifyContent="center" sx={{ my: 3 }}>
                {/* Présentation */}
                <Grid item xs={12} md={3}>
                    <Typography variant="h6" gutterBottom>
                        <PersonIcon sx={{ mr: 1 }} /> {t('footer.about.title')}
                    </Typography>
                    <Typography variant="body2" sx={{ maxWidth: '300px' }} className="text-justify" gutterBottom>
                        <i className="fas fa-gem me-3"></i> {t('resumeProjet')}
                    </Typography>
                </Grid>

                {/* Projets Réalisés */}
                <Grid item xs={12} md={3}>
                    <Typography variant="h6" gutterBottom>
                        <WorkIcon sx={{ mr: 1 }} /> {t('footer.projects.title')}
                    </Typography>
                    <List>
                        <ListItem>
                            <ListItemIcon>
                                <FolderIcon sx={{ color: theme.palette.text.primary }} />
                            </ListItemIcon>
                            <ListItemText primary={t('footer.projects.project1')} />
                        </ListItem>
                        <ListItem>
                            <ListItemIcon>
                                <FolderIcon sx={{ color: theme.palette.text.primary }} />
                            </ListItemIcon>
                            <ListItemText primary={t('footer.projects.project2')} />
                        </ListItem>
                        <ListItem>
                            <ListItemIcon>
                                <FolderIcon sx={{ color: theme.palette.text.primary }} />
                            </ListItemIcon>
                            <ListItemText primary={t('footer.projects.project3')} />
                        </ListItem>
                    </List>
                </Grid>

                {/* Sections du Portfolio */}
                <Grid item xs={12} md={3}>
                    <Typography variant="h6" gutterBottom>
                        <FolderIcon sx={{ mr: 1 }} /> {t('footer.portfolio.title')}
                    </Typography>
                    <List>
                        <ListItem><ListItemText primary={t('footer.portfolio.home')} /></ListItem>
                        <ListItem><ListItemText primary={t('footer.portfolio.skills')} /></ListItem>
                        <ListItem><ListItemText primary={t('footer.portfolio.projects')} /></ListItem>
                        <ListItem><ListItemText primary={t('footer.portfolio.contact')} /></ListItem>
                    </List>
                </Grid>

                {/* Téléchargement du CV */}
                <Grid item xs={12} md={3}>
                    <Typography variant="h6" gutterBottom>
                        <DownloadIcon sx={{ mr: 1 }} /> {t('footer.cv.title')}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                        {t('cv')}
                    </Typography>
                    <IconButton
                        component={Link}
                        href={`${URL}/cv/cv_amar_syll_${langue}.pdf`}
                        target="_blank"
                        rel="noopener"
                        sx={{
                            color: '#fff',
                            backgroundColor: 'primary.main',
                            '&:hover': { backgroundColor: 'primary.dark' },
                        }}
                    >
                        <DownloadIcon />
                    </IconButton>

                    {/* Lien vers la politique de confidentialité */}
                    <Box sx={{ mt: 2 }}>
                        <Button
                            startIcon={<PrivacyTip />}
                            onClick={handleOpenPrivacyModal}
                            color="inherit"
                            size="small"
                        >
                            {t('privacy.title')}
                        </Button>
                    </Box>
                </Grid>
            </Grid>

            <Box textAlign="center" mt={4}>
                <Typography variant="body2">
                    &copy; {new Date().getFullYear()} {t('footer.copyright')}
                </Typography>
            </Box>

            <ScrollTop {...props}>
                <Fab size="large" aria-label="scroll back to top">
                    <KeyboardArrowUpIcon/>
                </Fab>
            </ScrollTop>

            {/* Modal de politique de confidentialité */}
            <Dialog
                open={openPrivacyModal}
                onClose={handleClosePrivacyModal}
                aria-labelledby="privacy-policy-title"
                maxWidth="md"
                fullWidth
            >
                <DialogTitle id="privacy-policy-title">
                    <PrivacyTip sx={{ mr: 1, verticalAlign: 'middle' }} />
                    {t('privacy.title')}
                </DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        <Typography variant="h6" gutterBottom color="primary">
                            {t('privacy.sections.collection.title')}
                        </Typography>
                        <Typography variant="body2" paragraph>
                            {t('privacy.sections.collection.description')}
                        </Typography>

                        <Typography variant="h6" gutterBottom color="primary">
                            {t('privacy.sections.data.title')}
                        </Typography>
                        <Typography variant="body2" paragraph>
                            {t('privacy.sections.data.description')}
                        </Typography>
                        <List dense>
                            <ListItem>
                                <ListItemText primary={t('privacy.sections.data.item1')} />
                            </ListItem>
                            <ListItem>
                                <ListItemText primary={t('privacy.sections.data.item2')} />
                            </ListItem>
                            <ListItem>
                                <ListItemText primary={t('privacy.sections.data.item3')} />
                            </ListItem>
                            <ListItem>
                                <ListItemText primary={t('privacy.sections.data.item4')} />
                            </ListItem>
                        </List>

                        <Typography variant="h6" gutterBottom color="primary">
                            {t('privacy.sections.usage.title')}
                        </Typography>
                        <Typography variant="body2" paragraph>
                            {t('privacy.sections.usage.description')}
                        </Typography>
                        <List dense>
                            <ListItem>
                                <ListItemText primary={t('privacy.sections.usage.item1')} />
                            </ListItem>
                            <ListItem>
                                <ListItemText primary={t('privacy.sections.usage.item2')} />
                            </ListItem>
                            <ListItem>
                                <ListItemText primary={t('privacy.sections.usage.item3')} />
                            </ListItem>
                        </List>

                        <Typography variant="h6" gutterBottom color="primary">
                            {t('privacy.sections.protection.title')}
                        </Typography>
                        <Typography variant="body2" paragraph>
                            {t('privacy.sections.protection.description')}
                        </Typography>

                        <Typography variant="body2" sx={{ fontStyle: 'italic', mt: 2 }}>
                            {t('privacy.acceptance')}
                        </Typography>
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClosePrivacyModal} color="primary">
                        {t('privacy.close')}
                    </Button>
                    {showDataCollectionBanner && (
                        <Button
                            onClick={handleAcceptPrivacy}
                            color="success"
                            variant="contained"
                        >
                            {t('privacy.acceptAndContinue')}
                        </Button>
                    )}
                </DialogActions>
            </Dialog>
        </Box>
    );
};