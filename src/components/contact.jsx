// ═══════════════════════════════════════════════════════════════
// FILE: components/contact.jsx
// Contact form — gold editorial theme, same validation logic
// ═══════════════════════════════════════════════════════════════
import React, { useState, useEffect } from "react";
import {
    Box, Button, CircularProgress, Grid, LinearProgress,
    TextField, Typography, Dialog, Slide, IconButton, alpha, useTheme
} from "@mui/material";
import { Send, CheckCircle, Error as ErrorIcon } from "@mui/icons-material";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import PlaceIcon from "@mui/icons-material/Place";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

export const Contact = () => {
    const { t } = useTranslation();
    const theme = useTheme();
    const { data } = useSelector((state) => state.dashboard);

    const [formData, setFormData] = useState({ fullname: "", email: "", message: "" });
    const [errors, setErrors] = useState({
        fullname: { show: false, message: "" },
        email: { show: false, message: "" },
        message: { show: false, message: "" },
    });
    const [hasInteracted, setHasInteracted] = useState({ fullname: false, email: false, message: false });
    const [loading, setLoading] = useState(false);
    const [openModal, setOpenModal] = useState(false);
    const [modalContent, setModalContent] = useState({ severity: "success", message: "" });

    useEffect(() => {
        if (openModal) {
            const timer = setTimeout(() => setOpenModal(false), 3000);
            return () => clearTimeout(timer);
        }
    }, [openModal]);

    const validateField = (name, value) => {
        if (!value.trim()) return { show: false, message: "" };
        let error = "";
        if (name === "fullname" && !/^[a-zA-Zàâéèëêïîôùüç\s-]{2,60}$/.test(value))
            error = t("Veuillez entrer un nom valide");
        if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
            error = t("Adresse email invalide");
        if (name === "message" && value.length < 20)
            error = t("Le message doit contenir au moins 20 caractères");
        if (name === "message" && value.length > 5000)
            error = t("Le message ne doit pas dépasser 5000 caractères");
        return { show: !!error, message: error };
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (value && !hasInteracted[name]) setHasInteracted((prev) => ({ ...prev, [name]: true }));
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        setHasInteracted((prev) => ({ ...prev, [name]: true }));
        setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setHasInteracted({ fullname: true, email: true, message: true });
        const newErrors = {
            fullname: validateField("fullname", formData.fullname),
            email: validateField("email", formData.email),
            message: validateField("message", formData.message),
        };
        setErrors(newErrors);
        if (Object.values(newErrors).some((err) => err.show) || Object.values(formData).some((f) => !f.trim())) return;

        setLoading(true);
        try {
            const baseUrl = import.meta.env.VITE_BASE_URL || "";
            const response = await fetch(`${baseUrl}/contact`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });
            const resData = await response.json();
            if (!response.ok) throw new Error(resData.error || "Erreur serveur");
            setModalContent({ severity: "success", message: resData.message || t("Message envoyé !") });
            setOpenModal(true);
            setFormData({ fullname: "", email: "", message: "" });
            setHasInteracted({ fullname: false, email: false, message: false });
        } catch (err) {
            setModalContent({ severity: "error", message: t("Échec de l'envoi. Réessayez.") });
            setOpenModal(true);
        } finally {
            setLoading(false);
        }
    };

    const contactInfo = [
        { icon: <EmailIcon />, value: data?.email },
        { icon: <PhoneIcon />, value: data?.tel_1 || data?.telephone },
        { icon: <PlaceIcon />, value: data?.adresse },
    ].filter((c) => c.value);

    return (
        <Grid container spacing={5} alignItems="flex-start">
            {/* ─── Left: Info ─── */}
            <Grid item xs={12} md={5}>
                <Typography variant="body1" sx={{ color: "text.secondary", mb: 3, fontWeight: 300 }}>
                    {t("contact_intro", "Disponible pour du développement full-stack freelance et du conseil web.")}
                </Typography>

                <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                    {contactInfo.map(({ icon, value }, i) => (
                        <Box key={i} sx={{ display: "flex", alignItems: "center", gap: 1, color: "text.secondary" }}>
                            <Box sx={{ color: "primary.main" }}>{icon}</Box>
                            <Typography variant="body2">{value}</Typography>
                        </Box>
                    ))}
                </Box>

                <Box sx={{ display: "flex", gap: 1, mt: 3 }}>
                    {[
                        { href: data?.github, icon: <GitHubIcon /> },
                        { href: data?.linkedin, icon: <LinkedInIcon /> },
                        { href: `mailto:${data?.email}`, icon: <EmailIcon /> },
                    ]
                        .filter((s) => s.href)
                        .map(({ href, icon }, i) => (
                            <IconButton
                                key={i}
                                component="a"
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                sx={{
                                    border: 1,
                                    borderColor: (t) => alpha(t.palette.primary.main, 0.25),
                                    color: "primary.main",
                                    width: 42,
                                    height: 42,
                                    transition: "all 0.3s",
                                    "&:hover": {
                                        bgcolor: "primary.main",
                                        color: "primary.contrastText",
                                    },
                                }}
                            >
                                {icon}
                            </IconButton>
                        ))}
                </Box>
            </Grid>

            {/* ─── Right: Form ─── */}
            <Grid item xs={12} md={7}>
                <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                    {loading && <LinearProgress sx={{ mb: 1 }} />}

                    <Grid container spacing={1.5}>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                name="fullname"
                                error={hasInteracted.fullname && errors.fullname.show}
                                helperText={hasInteracted.fullname && errors.fullname.show ? errors.fullname.message : ""}
                                value={formData.fullname}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                label={t("Nom", "Nom")}
                                size="small"
                                required
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                name="email"
                                type="email"
                                error={hasInteracted.email && errors.email.show}
                                helperText={hasInteracted.email && errors.email.show ? errors.email.message : ""}
                                value={formData.email}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                label="Email"
                                size="small"
                                required
                            />
                        </Grid>
                    </Grid>

                    <TextField
                        fullWidth
                        name="message"
                        multiline
                        rows={5}
                        error={hasInteracted.message && errors.message.show}
                        helperText={
                            hasInteracted.message
                                ? errors.message.show
                                    ? errors.message.message
                                    : `${formData.message.length}/5000`
                                : ""
                        }
                        value={formData.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        label={t("Votre message", "Votre message")}
                        placeholder={t("contact_placeholder", "Écrivez votre message (20-5000 caractères)")}
                        inputProps={{ maxLength: 5000 }}
                        required
                    />

                    <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        disabled={loading}
                        startIcon={!loading && <Send />}
                        sx={{ py: 1.5 }}
                    >
                        {loading ? (
                            <>
                                <CircularProgress size={20} sx={{ mr: 1, color: "inherit" }} />
                                {t("Envoi en cours...")}
                            </>
                        ) : (
                            t("send", "Envoyer")
                        )}
                    </Button>
                </Box>
            </Grid>

            {/* ─── Modal ─── */}
            <Dialog
                open={openModal}
                TransitionComponent={Transition}
                onClose={() => setOpenModal(false)}
                BackdropProps={{ sx: { backdropFilter: "blur(4px)", backgroundColor: "rgba(0,0,0,0.2)" } }}
            >
                <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", p: 4, textAlign: "center" }}>
                    {modalContent.severity === "success" ? (
                        <CheckCircle color="success" sx={{ fontSize: 60, mb: 2 }} />
                    ) : (
                        <ErrorIcon color="error" sx={{ fontSize: 60, mb: 2 }} />
                    )}
                    <Typography variant="h5" gutterBottom>
                        {modalContent.severity === "success" ? t("Succès") : t("Erreur")}
                    </Typography>
                    <Typography variant="body1" sx={{ mb: 3 }}>
                        {modalContent.message}
                    </Typography>
                    <Button variant="contained" color={modalContent.severity} onClick={() => setOpenModal(false)} fullWidth>
                        {t("Fermer")}
                    </Button>
                </Box>
            </Dialog>
        </Grid>
    );
};
