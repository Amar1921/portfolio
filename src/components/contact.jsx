// import React, { useEffect, useState } from "react";
// import {
//     Box, Button, Chip, CircularProgress, Dialog, IconButton,
//     LinearProgress, MenuItem, Slide, TextField, Typography, InputAdornment, FormHelperText
// } from "@mui/material";
// import { alpha } from "@mui/material/styles";
// import {
//     CheckCircle, Error as ErrorIcon, Send,
//     ChatBubbleOutline, RequestQuoteOutlined
// } from "@mui/icons-material";
// import EmailIcon from "@mui/icons-material/Email";
// import PhoneIcon from "@mui/icons-material/Phone";
// import PlaceIcon from "@mui/icons-material/Place";
// import GitHubIcon from "@mui/icons-material/GitHub";
// import LinkedInIcon from "@mui/icons-material/LinkedIn";
// import WorkIcon from "@mui/icons-material/Work";
// import CodeIcon from "@mui/icons-material/Code";
// import StorageIcon from "@mui/icons-material/Storage";
// import CloudIcon from "@mui/icons-material/Cloud";
// import LinkIcon from "@mui/icons-material/Link";
// import { useSelector } from "react-redux";
// import { useTranslation } from "react-i18next";
//
// const Transition = React.forwardRef(function Transition(props, ref) {
//     return <Slide direction="up" ref={ref} {...props} />;
// });
//
// const PROJECT_TYPES = [
//     "Site vitrine / Landing page",
//     "Application web (SaaS)",
//     "E-commerce",
//     "API / Backend",
//     "Refonte / Migration",
//     "Autre",
// ];
//
// const BUDGETS = [
//     "< 500 €",
//     "500 – 1 500 €",
//     "1 500 – 5 000 €",
//     "5 000 – 15 000 €",
//     "> 15 000 €",
//     "À définir",
// ];
//
// const DELAYS = [
//     "Urgent (< 2 semaines)",
//     "1 mois",
//     "2 – 3 mois",
//     "3 – 6 mois",
//     "Flexible",
// ];
//
// const TECHS = [
//     "Symfony", "React", "Node.js", "Next.js", "Vue.js",
//     "Laravel", "WordPress", "React Native", "Autre / Pas de préférence",
// ];
//
// export const Contact = () => {
//     const { t } = useTranslation("contact");
//     const { data } = useSelector((state) => state.dashboard);
//
//     const [mode, setMode] = useState("contact");
//
//     const emptyBase = { fullname: "", email: "", message: "" };
//     const emptyQuote = {
//         projectType: "", budget: "", delay: "",
//         technologies: [], referenceLink: "", description: "",
//     };
//
//     const [formData, setFormData] = useState({ ...emptyBase });
//     const [quoteData, setQuoteData] = useState({ ...emptyQuote });
//
//     const [errors, setErrors] = useState({
//         fullname: { show: false, message: "" },
//         email: { show: false, message: "" },
//         message: { show: false, message: "" },
//         description: { show: false, message: "" },
//     });
//     const [hasInteracted, setHasInteracted] = useState({
//         fullname: false, email: false, message: false, description: false,
//     });
//     const [loading, setLoading] = useState(false);
//     const [openModal, setOpenModal] = useState(false);
//     const [modalContent, setModalContent] = useState({ severity: "success", message: "" });
//
//     useEffect(() => {
//         if (openModal) {
//             const timer = setTimeout(() => setOpenModal(false), 3000);
//             return () => clearTimeout(timer);
//         }
//     }, [openModal]);
//
//     const validateField = (name, value) => {
//         if (!value.trim()) return { show: false, message: "" };
//         let error = "";
//         if (name === "fullname" && !/^[a-zA-Zàâéèëêïîôùüç\s-]{2,60}$/.test(value))
//             error = t("validation.fullname");
//         if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
//             error = t("validation.email");
//         if ((name === "message" || name === "description") && value.length < 20)
//             error = t("validation.message_min");
//         if ((name === "message" || name === "description") && value.length > 5000)
//             error = t("validation.message_max");
//         return { show: !!error, message: error };
//     };
//
//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         if (name in emptyQuote) {
//             setQuoteData((prev) => ({ ...prev, [name]: value }));
//         } else {
//             setFormData((prev) => ({ ...prev, [name]: value }));
//         }
//         if (value && !hasInteracted[name])
//             setHasInteracted((prev) => ({ ...prev, [name]: true }));
//     };
//
//     const handleBlur = (e) => {
//         const { name, value } = e.target;
//         setHasInteracted((prev) => ({ ...prev, [name]: true }));
//         if (name in errors) setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
//     };
//
//     const handleTechToggle = (tech) => {
//         setQuoteData((prev) => {
//             const current = prev.technologies;
//             if (current.includes(tech)) {
//                 return { ...prev, technologies: current.filter((t) => t !== tech) };
//             }
//             if (current.length >= 4) return prev;
//             return { ...prev, technologies: [...current, tech] };
//         });
//     };
//
//     const handleModeSwitch = (newMode) => {
//         setMode(newMode);
//         setErrors({ fullname: { show: false, message: "" }, email: { show: false, message: "" }, message: { show: false, message: "" }, description: { show: false, message: "" } });
//         setHasInteracted({ fullname: false, email: false, message: false, description: false });
//     };
//
//     const handleSubmit = async (e) => {
//         e.preventDefault();
//
//         const textField = mode === "quote" ? "description" : "message";
//         const textValue = mode === "quote" ? quoteData.description : formData.message;
//
//         setHasInteracted({ fullname: true, email: true, message: true, description: true });
//         const newErrors = {
//             fullname: validateField("fullname", formData.fullname),
//             email: validateField("email", formData.email),
//             message: validateField("message", formData.message),
//             description: validateField("description", quoteData.description),
//         };
//         setErrors(newErrors);
//
//         const hasError = newErrors.fullname.show || newErrors.email.show || newErrors[textField].show;
//         const isEmpty = !formData.fullname.trim() || !formData.email.trim() || !textValue.trim();
//         if (hasError || isEmpty) return;
//
//         setLoading(true);
//         try {
//             const baseUrl = import.meta.env.VITE_BASE_URL || "";
//             const payload = mode === "quote"
//                 ? { ...formData, type: "quote", ...quoteData }
//                 : { ...formData, type: "contact" };
//
//             const response = await fetch(`${baseUrl}/contact`, {
//                 method: "POST",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify(payload),
//             });
//             const resData = await response.json();
//             if (!response.ok) throw new Error(resData.error || t("modal.error_server"));
//
//             setModalContent({ severity: "success", message: resData.message || t("modal.success_message") });
//             setOpenModal(true);
//             setFormData({ ...emptyBase });
//             setQuoteData({ ...emptyQuote });
//             setHasInteracted({ fullname: false, email: false, message: false, description: false });
//         } catch (err) {
//             setModalContent({ severity: "error", message: t("modal.error_send") });
//             setOpenModal(true);
//         } finally {
//             setLoading(false);
//         }
//     };
//
//     // On retire data?.adresse ici car on affiche la localisation manuellement
//     const contactInfo = [
//         { icon: <EmailIcon />, value: data?.email },
//         { icon: <PhoneIcon />, value: data?.tel_1 || data?.telephone },
//     ].filter((c) => c.value);
//
//     const strengths = [
//         { icon: <CodeIcon sx={{ fontSize: 16 }} />, label: "Symfony / React" },
//         { icon: <StorageIcon sx={{ fontSize: 16 }} />, label: "MySQL / API REST" },
//         { icon: <CloudIcon sx={{ fontSize: 16 }} />, label: "DevOps / VPS" },
//     ];
//
//     const ModeButton = ({ value, label, icon }) => {
//         const active = mode === value;
//         return (
//             <Box
//                 onClick={() => handleModeSwitch(value)}
//                 sx={{
//                     display: "flex", alignItems: "center", gap: 1,
//                     px: 2.5, py: 1.2, borderRadius: 2, cursor: "pointer",
//                     transition: "all 0.25s ease",
//                     border: "1.5px solid",
//                     borderColor: active ? "primary.main" : (t) => alpha(t.palette.divider, 0.6),
//                     bgcolor: active ? (t) => alpha(t.palette.primary.main, 0.08) : "transparent",
//                     color: active ? "primary.main" : "text.secondary",
//                     "&:hover": {
//                         borderColor: "primary.main",
//                         color: "primary.main",
//                         bgcolor: (t) => alpha(t.palette.primary.main, 0.05),
//                     },
//                     userSelect: "none",
//                 }}
//             >
//                 {icon}
//                 <Typography variant="body2" sx={{ fontWeight: 600 }}>{label}</Typography>
//             </Box>
//         );
//     };
//
//     return (
//         <Box
//             sx={{
//                 display: "grid",
//                 gridTemplateColumns: { xs: "1fr", md: "5fr 7fr" },
//                 gap: { xs: 4, md: 5 },
//                 alignItems: "start",
//             }}
//         >
//             {/* ═══ Gauche ═══ */}
//             <Box>
//
//                 {/* ── Badges disponibilité ── */}
//                 <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2.5 }}>
//                     <Box
//                         sx={{
//                             display: "inline-flex", alignItems: "center", gap: 0.8,
//                             bgcolor: (t) => alpha(t.palette.success.main, 0.1),
//                             color: "success.main", px: 2, py: 0.8, borderRadius: 100,
//                             border: 1, borderColor: (t) => alpha(t.palette.success.main, 0.2),
//                         }}
//                     >
//                         <WorkIcon sx={{ fontSize: 15 }} />
//                         <Typography variant="caption" sx={{ fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", fontSize: "0.68rem" }}>
//                             {t("badge_cdi", { defaultValue: "Disponible CDI" })}
//                         </Typography>
//                     </Box>
//                     <Box
//                         sx={{
//                             display: "inline-flex", alignItems: "center", gap: 0.8,
//                             bgcolor: (t) => alpha(t.palette.primary.main, 0.08),
//                             color: "primary.main", px: 2, py: 0.8, borderRadius: 100,
//                             border: 1, borderColor: (t) => alpha(t.palette.primary.main, 0.2),
//                         }}
//                     >
//                         <CodeIcon sx={{ fontSize: 15 }} />
//                         <Typography variant="caption" sx={{ fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", fontSize: "0.68rem" }}>
//                             {t("badge_freelance", { defaultValue: "Missions Freelance" })}
//                         </Typography>
//                     </Box>
//                 </Box>
//
//                 {/* ── Accroche ── */}
//                 <Typography variant="body1" sx={{ color: "text.primary", mb: 1, fontWeight: 500, lineHeight: 1.75 }}>
//                     {t("intro", { defaultValue: "Développeur full-stack Symfony & React avec 3+ ans d'expérience." })}
//                 </Typography>
//                 <Typography variant="body2" sx={{ color: "text.secondary", mb: 1, fontWeight: 300, lineHeight: 1.8 }}>
//                     {t("intro_cdi", { defaultValue: "Je recherche un poste en CDI au sein d'une équipe technique ambitieuse." })}
//                 </Typography>
//                 <Typography variant="body2" sx={{ color: "text.disabled", mb: 2.5, fontWeight: 300, lineHeight: 1.7 }}>
//                     {t("sub", { defaultValue: "Disponible également pour des missions freelance ponctuelles ou long terme." })}
//                 </Typography>
//
//                 {/* ── Localisation ── */}
//                 <Box
//                     sx={{
//                         display: "inline-flex",
//                         alignItems: "center",
//                         gap: 1,
//                         mb: 3,
//                         px: 1.8,
//                         py: 0.9,
//                         borderRadius: 2,
//                         border: 1,
//                         borderColor: (t) => alpha(t.palette.divider, 0.2),
//                         bgcolor: (t) => alpha(t.palette.primary.main, 0.03),
//                     }}
//                 >
//                     <PlaceIcon sx={{ fontSize: 14, color: "primary.main", flexShrink: 0 }} />
//                     <Typography variant="caption" sx={{ lineHeight: 1.5 }}>
//                         <Box component="span" sx={{ fontWeight: 600, color: "text.primary" }}>Grenoble</Box>
//                         <Box component="span" sx={{ color: "text.disabled" }}> 🇫🇷 · </Box>
//                         <Box component="span" sx={{ fontWeight: 600, color: "text.primary" }}>Desio</Box>
//                         <Box component="span" sx={{ color: "text.disabled" }}> 🇮🇹 · navette régulière</Box>
//                     </Typography>
//                 </Box>
//
//                 {/* ── Stack chips ── */}
//                 <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8, mb: 3 }}>
//                     {strengths.map(({ icon, label }) => (
//                         <Chip
//                             key={label} icon={icon} label={label} size="small" variant="outlined"
//                             sx={{
//                                 borderColor: (t) => alpha(t.palette.primary.main, 0.2),
//                                 color: "primary.main", fontWeight: 500, fontSize: "0.72rem",
//                                 "& .MuiChip-icon": { color: "primary.main" },
//                             }}
//                         />
//                     ))}
//                 </Box>
//
//                 {/* ── Coordonnées ── */}
//                 <Box sx={{ display: "flex", flexDirection: "column", gap: 1.2 }}>
//                     {contactInfo.map(({ icon, value }, i) => (
//                         <Box key={i} sx={{ display: "flex", alignItems: "center", gap: 1, color: "text.secondary" }}>
//                             <Box sx={{ color: "primary.main", display: "flex" }}>{icon}</Box>
//                             <Typography variant="body2" sx={{ fontWeight: 400 }}>{value}</Typography>
//                         </Box>
//                     ))}
//                 </Box>
//
//                 {/* ── Réseaux sociaux ── */}
//                 <Box sx={{ display: "flex", gap: 1, mt: 3 }}>
//                     {[
//                         { href: data?.github, icon: <GitHubIcon /> },
//                         { href: data?.linkedin, icon: <LinkedInIcon /> },
//                         { href: `mailto:${data?.email}`, icon: <EmailIcon /> },
//                     ].filter((s) => s.href).map(({ href, icon }, i) => (
//                         <IconButton
//                             key={i} component="a" href={href} target="_blank" rel="noopener noreferrer"
//                             sx={{
//                                 border: 1, borderColor: (t) => alpha(t.palette.primary.main, 0.25),
//                                 color: "primary.main", width: 42, height: 42, transition: "all 0.3s",
//                                 "&:hover": {
//                                     bgcolor: "primary.main", color: "primary.contrastText",
//                                     transform: "translateY(-2px)",
//                                     boxShadow: (t) => `0 4px 12px ${alpha(t.palette.primary.main, 0.3)}`,
//                                 },
//                             }}
//                         >
//                             {icon}
//                         </IconButton>
//                     ))}
//                 </Box>
//             </Box>
//
//             {/* ═══ Droite : Formulaire ═══ */}
//             <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
//
//                 <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", mb: 0.5 }}>
//                     <ModeButton value="contact" label={t("mode.contact", { defaultValue: "Message simple" })} icon={<ChatBubbleOutline sx={{ fontSize: 18 }} />} />
//                     <ModeButton value="quote" label={t("mode.quote", { defaultValue: "Demande de devis" })} icon={<RequestQuoteOutlined sx={{ fontSize: 18 }} />} />
//                 </Box>
//
//                 {loading && <LinearProgress sx={{ mb: 0.5 }} />}
//
//                 <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 1.5 }}>
//                     <TextField
//                         fullWidth name="fullname" size="small" required
//                         error={hasInteracted.fullname && errors.fullname.show}
//                         helperText={hasInteracted.fullname && errors.fullname.show ? errors.fullname.message : ""}
//                         value={formData.fullname} onChange={handleChange} onBlur={handleBlur}
//                         label={t("form.fullname")}
//                     />
//                     <TextField
//                         fullWidth name="email" type="email" size="small" required
//                         error={hasInteracted.email && errors.email.show}
//                         helperText={hasInteracted.email && errors.email.show ? errors.email.message : ""}
//                         value={formData.email} onChange={handleChange} onBlur={handleBlur}
//                         label={t("form.email")}
//                     />
//                 </Box>
//
//                 {mode === "contact" && (
//                     <TextField
//                         fullWidth name="message" multiline rows={5} required
//                         error={hasInteracted.message && errors.message.show}
//                         helperText={
//                             hasInteracted.message
//                                 ? (errors.message.show ? errors.message.message : `${formData.message.length}/5000`)
//                                 : ""
//                         }
//                         value={formData.message} onChange={handleChange} onBlur={handleBlur}
//                         label={t("form.message")}
//                         placeholder={t("form.placeholder")}
//                         inputProps={{ maxLength: 5000 }}
//                     />
//                 )}
//
//                 {mode === "quote" && (
//                     <>
//                         <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 1.5 }}>
//                             <TextField
//                                 select fullWidth name="projectType" size="small" required
//                                 value={quoteData.projectType} onChange={handleChange}
//                                 label="Type de projet"
//                             >
//                                 {PROJECT_TYPES.map((opt) => (
//                                     <MenuItem key={opt} value={opt}>{opt}</MenuItem>
//                                 ))}
//                             </TextField>
//                             <TextField
//                                 select fullWidth name="budget" size="small"
//                                 value={quoteData.budget} onChange={handleChange}
//                                 label="Budget estimé"
//                             >
//                                 {BUDGETS.map((opt) => (
//                                     <MenuItem key={opt} value={opt}>{opt}</MenuItem>
//                                 ))}
//                             </TextField>
//                         </Box>
//
//                         <TextField
//                             select fullWidth name="delay" size="small"
//                             value={quoteData.delay} onChange={handleChange}
//                             label="Délai souhaité"
//                             sx={{ maxWidth: { sm: "50%" } }}
//                         >
//                             {DELAYS.map((opt) => (
//                                 <MenuItem key={opt} value={opt}>{opt}</MenuItem>
//                             ))}
//                         </TextField>
//
//                         <Box>
//                             <Typography variant="caption" sx={{ color: "text.secondary", fontWeight: 500, mb: 1, display: "block" }}>
//                                 Technologies souhaitées
//                                 <Box component="span" sx={{ ml: 1, color: quoteData.technologies.length >= 4 ? "warning.main" : "text.disabled" }}>
//                                     ({quoteData.technologies.length}/4)
//                                 </Box>
//                             </Typography>
//                             <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
//                                 {TECHS.map((tech) => {
//                                     const selected = quoteData.technologies.includes(tech);
//                                     const disabled = !selected && quoteData.technologies.length >= 4;
//                                     return (
//                                         <Chip
//                                             key={tech} label={tech} size="small"
//                                             onClick={() => !disabled && handleTechToggle(tech)}
//                                             variant={selected ? "filled" : "outlined"}
//                                             sx={{
//                                                 cursor: disabled ? "not-allowed" : "pointer",
//                                                 fontWeight: selected ? 600 : 400,
//                                                 fontSize: "0.75rem",
//                                                 transition: "all 0.2s",
//                                                 bgcolor: selected ? "primary.main" : "transparent",
//                                                 color: selected ? "primary.contrastText" : disabled ? "text.disabled" : "text.secondary",
//                                                 borderColor: selected
//                                                     ? "primary.main"
//                                                     : disabled
//                                                         ? (th) => alpha(th.palette.divider, 0.4)
//                                                         : (th) => alpha(th.palette.primary.main, 0.3),
//                                                 opacity: disabled ? 0.45 : 1,
//                                                 "&:hover": !disabled ? {
//                                                     borderColor: "primary.main",
//                                                     bgcolor: selected ? "primary.dark" : (th) => alpha(th.palette.primary.main, 0.08),
//                                                     color: selected ? "primary.contrastText" : "primary.main",
//                                                 } : {},
//                                                 "& .MuiChip-label": { px: 1.2 },
//                                             }}
//                                         />
//                                     );
//                                 })}
//                             </Box>
//                             {quoteData.technologies.length >= 4 && (
//                                 <FormHelperText sx={{ color: "warning.main", mt: 0.5 }}>
//                                     Maximum 4 technologies sélectionnées
//                                 </FormHelperText>
//                             )}
//                         </Box>
//
//                         <TextField
//                             fullWidth name="referenceLink" size="small"
//                             value={quoteData.referenceLink} onChange={handleChange}
//                             label="Lien de référence (optionnel)"
//                             placeholder="https://exemple.com"
//                             InputProps={{
//                                 startAdornment: (
//                                     <InputAdornment position="start">
//                                         <LinkIcon sx={{ fontSize: 18, color: "text.disabled" }} />
//                                     </InputAdornment>
//                                 ),
//                             }}
//                         />
//
//                         <TextField
//                             fullWidth name="description" multiline rows={4} required
//                             error={hasInteracted.description && errors.description.show}
//                             helperText={
//                                 hasInteracted.description
//                                     ? (errors.description.show ? errors.description.message : `${quoteData.description.length}/5000`)
//                                     : ""
//                             }
//                             value={quoteData.description} onChange={handleChange} onBlur={handleBlur}
//                             label="Description du projet *"
//                             placeholder="Décrivez votre projet, vos objectifs, les fonctionnalités souhaitées…"
//                             inputProps={{ maxLength: 5000 }}
//                         />
//                     </>
//                 )}
//
//                 <Button
//                     type="submit" variant="contained" size="large" disabled={loading}
//                     startIcon={!loading && <Send />}
//                     sx={{ py: 1.5, borderRadius: 2, fontWeight: 600, letterSpacing: "0.04em" }}
//                 >
//                     {loading ? (
//                         <><CircularProgress size={20} sx={{ mr: 1, color: "inherit" }} />{t("form.sending")}</>
//                     ) : (
//                         mode === "quote"
//                             ? t("form.submit_quote", { defaultValue: "Envoyer la demande de devis" })
//                             : t("form.submit")
//                     )}
//                 </Button>
//             </Box>
//
//             {/* ═══ Modal succès / erreur ═══ */}
//             <Dialog
//                 open={openModal}
//                 TransitionComponent={Transition}
//                 onClose={() => setOpenModal(false)}
//                 PaperProps={{
//                     sx: {
//                         borderRadius: 3, overflow: "hidden",
//                         minWidth: { xs: "90vw", sm: 400 }, maxWidth: 440,
//                         bgcolor: "background.paper",
//                         boxShadow: (t) => `0 24px 60px ${alpha(t.palette.common.black, 0.4)}`,
//                     },
//                 }}
//                 BackdropProps={{
//                     sx: { backdropFilter: "blur(6px)", backgroundColor: "rgba(0,0,0,0.5)" },
//                 }}
//             >
//                 <Box sx={{ height: 6, bgcolor: modalContent.severity === "success" ? "success.main" : "error.main" }} />
//                 <Box sx={{ p: { xs: 3, sm: 4 }, textAlign: "center" }}>
//                     <Box
//                         sx={{
//                             width: 72, height: 72, borderRadius: "50%",
//                             display: "flex", alignItems: "center", justifyContent: "center",
//                             mx: "auto", mb: 2.5,
//                             bgcolor: modalContent.severity === "success"
//                                 ? (t) => alpha(t.palette.success.main, 0.12)
//                                 : (t) => alpha(t.palette.error.main, 0.12),
//                         }}
//                     >
//                         {modalContent.severity === "success"
//                             ? <CheckCircle sx={{ fontSize: 42, color: "success.main" }} />
//                             : <ErrorIcon sx={{ fontSize: 42, color: "error.main" }} />
//                         }
//                     </Box>
//                     <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: "text.primary" }}>
//                         {modalContent.severity === "success"
//                             ? t("modal.success_title", { defaultValue: mode === "quote" ? "Demande envoyée !" : "Message envoyé !" })
//                             : t("modal.error_title", { defaultValue: "Une erreur est survenue" })}
//                     </Typography>
//                     <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.7, mb: 3.5 }}>
//                         {modalContent.message}
//                     </Typography>
//                     <Button
//                         variant="contained"
//                         color={modalContent.severity === "success" ? "success" : "error"}
//                         onClick={() => setOpenModal(false)}
//                         fullWidth
//                         sx={{ borderRadius: 2, py: 1.2, fontWeight: 600, textTransform: "none", fontSize: "0.9rem" }}
//                     >
//                         {t("modal.close", { defaultValue: "Fermer" })}
//                     </Button>
//                 </Box>
//             </Dialog>
//         </Box>
//     );
// };
import React, { useEffect, useState } from "react";
import {
    Box, Button, Chip, CircularProgress, Dialog, IconButton,
    LinearProgress, MenuItem, Slide, TextField, Typography, InputAdornment, FormHelperText, Divider
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import {
    CheckCircle, Error as ErrorIcon, Send,
    ChatBubbleOutline, RequestQuoteOutlined, BusinessCenter, Description
} from "@mui/icons-material";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import PlaceIcon from "@mui/icons-material/Place";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import CodeIcon from "@mui/icons-material/Code";
import StorageIcon from "@mui/icons-material/Storage";
import CloudIcon from "@mui/icons-material/Cloud";
import LinkIcon from "@mui/icons-material/Link";
import VerifiedIcon from '@mui/icons-material/Verified';
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

const PROJECT_TYPES = [
    "Site vitrine / Landing page",
    "Application web (SaaS)",
    "API / Backend",
    "Refonte / Migration technique",
    "Audit / Conseil",
    "Autre",
];

const BUDGETS = [
    "2 000 – 5 000 €",
    "5 000 – 15 000 €",
    "> 15 000 €",
    "À définir",
];

const DELAYS = [
    "Urgent (< 2 semaines)",
    "1 mois",
    "2 – 3 mois",
    "3 – 6 mois",
    "Flexible",
];

const TECHS = [
    "Symfony", "React", "Node.js", "Next.js", "Php", "WordPress", "Autre / Pas de préférence",
];

export const Contact = () => {
    const { t } = useTranslation("contact");
    const { data } = useSelector((state) => state.dashboard);

    const [mode, setMode] = useState("contact");

    const emptyBase = { fullname: "", email: "", message: "" };
    const emptyQuote = {
        projectType: "", budget: "", delay: "",
        technologies: [], referenceLink: "", description: "",
    };

    const [formData, setFormData] = useState({ ...emptyBase });
    const [quoteData, setQuoteData] = useState({ ...emptyQuote });

    const [errors, setErrors] = useState({
        fullname: { show: false, message: "" },
        email: { show: false, message: "" },
        message: { show: false, message: "" },
        description: { show: false, message: "" },
    });
    const [hasInteracted, setHasInteracted] = useState({
        fullname: false, email: false, message: false, description: false,
    });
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
            error = t("validation.fullname", { defaultValue: "Nom invalide (2-60 caractères, lettres uniquement)" });
        if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
            error = t("validation.email", { defaultValue: "Email invalide" });
        if ((name === "message" || name === "description") && value.length < 20)
            error = t("validation.message_min", { defaultValue: "Minimum 20 caractères" });
        if ((name === "message" || name === "description") && value.length > 5000)
            error = t("validation.message_max", { defaultValue: "Maximum 5000 caractères" });
        return { show: !!error, message: error };
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name in emptyQuote) {
            setQuoteData((prev) => ({ ...prev, [name]: value }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
        if (value && !hasInteracted[name])
            setHasInteracted((prev) => ({ ...prev, [name]: true }));
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        setHasInteracted((prev) => ({ ...prev, [name]: true }));
        if (name in errors) setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    };

    const handleTechToggle = (tech) => {
        setQuoteData((prev) => {
            const current = prev.technologies;
            if (current.includes(tech)) {
                return { ...prev, technologies: current.filter((t) => t !== tech) };
            }
            if (current.length >= 4) return prev;
            return { ...prev, technologies: [...current, tech] };
        });
    };

    const handleModeSwitch = (newMode) => {
        setMode(newMode);
        setErrors({ fullname: { show: false, message: "" }, email: { show: false, message: "" }, message: { show: false, message: "" }, description: { show: false, message: "" } });
        setHasInteracted({ fullname: false, email: false, message: false, description: false });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const textField = mode === "quote" ? "description" : "message";
        const textValue = mode === "quote" ? quoteData.description : formData.message;

        setHasInteracted({ fullname: true, email: true, message: true, description: true });
        const newErrors = {
            fullname: validateField("fullname", formData.fullname),
            email: validateField("email", formData.email),
            message: validateField("message", formData.message),
            description: validateField("description", quoteData.description),
        };
        setErrors(newErrors);

        const hasError = newErrors.fullname.show || newErrors.email.show || newErrors[textField].show;
        const isEmpty = !formData.fullname.trim() || !formData.email.trim() || !textValue.trim();
        if (hasError || isEmpty) return;

        setLoading(true);
        try {
            const baseUrl = import.meta.env.VITE_BASE_URL || "";
            const payload = mode === "quote"
                ? { ...formData, type: "quote", ...quoteData }
                : { ...formData, type: "contact" };

            const response = await fetch(`${baseUrl}/contact`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            const resData = await response.json();
            if (!response.ok) throw new Error(resData.error || t("modal.error_server", { defaultValue: "Erreur serveur" }));

            setModalContent({ severity: "success", message: resData.message || t("modal.success_message", { defaultValue: "Votre message a été envoyé avec succès !" }) });
            setOpenModal(true);
            setFormData({ ...emptyBase });
            setQuoteData({ ...emptyQuote });
            setHasInteracted({ fullname: false, email: false, message: false, description: false });
        } catch (err) {
            setModalContent({ severity: "error", message: t("modal.error_send", { defaultValue: "Erreur lors de l'envoi. Veuillez réessayer." }) });
            setOpenModal(true);
        } finally {
            setLoading(false);
        }
    };

    const contactInfo = [
        { icon: <EmailIcon />, value: data?.email },
        { icon: <PhoneIcon />, value: data?.tel_1 || data?.telephone },
        { icon: <VerifiedIcon sx={{ fontSize: 18 }} />, value: "P.IVA 04296700133" },
    ].filter((c) => c.value);

    const ModeButton = ({ value, label, icon }) => {
        const active = mode === value;
        return (
            <Box
                onClick={() => handleModeSwitch(value)}
                sx={{
                    display: "flex", alignItems: "center", gap: 1,
                    px: 2.5, py: 1.2, borderRadius: 2, cursor: "pointer",
                    transition: "all 0.25s ease",
                    border: "1.5px solid",
                    borderColor: active ? "primary.main" : (t) => alpha(t.palette.divider, 0.6),
                    bgcolor: active ? (t) => alpha(t.palette.primary.main, 0.08) : "transparent",
                    color: active ? "primary.main" : "text.secondary",
                    "&:hover": {
                        borderColor: "primary.main",
                        color: "primary.main",
                        bgcolor: (t) => alpha(t.palette.primary.main, 0.05),
                    },
                    userSelect: "none",
                }}
            >
                {icon}
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{label}</Typography>
            </Box>
        );
    };

    return (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 5 }}>
            {/* ═══ SECTION PRINCIPALE : CONTACT & DEVIS ═══ */}
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", md: "5fr 7fr" },
                    gap: { xs: 4, md: 5 },
                    alignItems: "start",
                }}
            >
                {/* ═══ Gauche ═══ */}
                <Box>
                    {/* ── Badge disponibilité ── */}
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2.5 }}>
                        <Box
                            sx={{
                                display: "inline-flex", alignItems: "center", gap: 0.8,
                                bgcolor: (t) => alpha(t.palette.success.main, 0.08),
                                color: "success.main", px: 2, py: 0.8, borderRadius: 100,
                                border: 1, borderColor: (t) => alpha(t.palette.success.main, 0.2),
                            }}
                        >
                            <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "success.main", mr: 0.5 }} />
                            <Typography variant="caption" sx={{ fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", fontSize: "0.68rem" }}>
                                Disponible — Missions Freelance
                            </Typography>
                        </Box>
                        {/* Bouton Malt */}
                        <Button
                            variant="outlined"
                            size="small"
                            href="https://www.malt.fr/profile/amarsyll"
                            target="_blank"
                            rel="noopener noreferrer"
                            startIcon={<VerifiedIcon sx={{ fontSize: 14 }} />}
                            sx={{
                                borderRadius: 100, textTransform: "none", fontSize: "0.7rem", py: 0.4, px: 1.5,
                                borderColor: (t) => alpha(t.palette.primary.main, 0.3), color: "primary.main",
                                "&:hover": { borderColor: "primary.main", bgcolor: (t) => alpha(t.palette.primary.main, 0.05) }
                            }}
                        >
                            Profil vérifié Malt
                        </Button>
                    </Box>

                    {/* ── Accroche ── */}
                    <Typography variant="h5" sx={{ color: "text.primary", mb: 1, fontWeight: 700 }}>
                        Développeur Full Stack
                    </Typography>
                    <Typography variant="body1" sx={{ color: "text.primary", mb: 1, fontWeight: 500, lineHeight: 1.75 }}>
                        Symfony & React — Infrastructure privée (VPS).
                    </Typography>
                    <Typography variant="body2" sx={{ color: "text.disabled", mb: 2.5, fontWeight: 300, lineHeight: 1.7 }}>
                        Je conçois, déploie et maintiens vos applications métiers. Présent à Grenoble et Desio (Italie).
                    </Typography>

                    {/* ── Localisation ── */}
                    <Box
                        sx={{
                            display: "inline-flex", alignItems: "center", gap: 1, mb: 3,
                            px: 1.8, py: 0.9, borderRadius: 2,
                            border: 1, borderColor: (t) => alpha(t.palette.divider, 0.2),
                            bgcolor: (t) => alpha(t.palette.primary.main, 0.03),
                        }}
                    >
                        <PlaceIcon sx={{ fontSize: 14, color: "primary.main", flexShrink: 0 }} />
                        <Typography variant="caption" sx={{ lineHeight: 1.5 }}>
                            <Box component="span" sx={{ fontWeight: 600, color: "text.primary" }}>Grenoble</Box>
                            <Box component="span" sx={{ color: "text.disabled" }}> 🇫🇷 · </Box>
                            <Box component="span" sx={{ fontWeight: 600, color: "text.primary" }}>Desio</Box>
                            <Box component="span" sx={{ color: "text.disabled" }}> 🇮🇹 · Présence régulière</Box>
                        </Typography>
                    </Box>

                    {/* ── Stack chips ── */}
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8, mb: 3 }}>
                        {[
                            { icon: <CodeIcon sx={{ fontSize: 16 }} />, label: "Symfony / React" },
                            { icon: <StorageIcon sx={{ fontSize: 16 }} />, label: "API Platform / MySQL" },
                            { icon: <CloudIcon sx={{ fontSize: 16 }} />, label: "DevOps / VPS autogéré" },
                        ].map(({ icon, label }) => (
                            <Chip
                                key={label} icon={icon} label={label} size="small" variant="outlined"
                                sx={{
                                    borderColor: (t) => alpha(t.palette.primary.main, 0.2),
                                    color: "primary.main", fontWeight: 500, fontSize: "0.72rem",
                                    "& .MuiChip-icon": { color: "primary.main" },
                                }}
                            />
                        ))}
                    </Box>

                    {/* ── Coordonnées ── */}
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 1.2 }}>
                        {contactInfo.map(({ icon, value }, i) => (
                            <Box key={i} sx={{ display: "flex", alignItems: "center", gap: 1, color: "text.secondary" }}>
                                <Box sx={{ color: "primary.main", display: "flex" }}>{icon}</Box>
                                <Typography variant="body2" sx={{ fontWeight: 400 }}>{value}</Typography>
                            </Box>
                        ))}
                    </Box>

                    {/* ── Réseaux sociaux ── */}
                    <Box sx={{ display: "flex", gap: 1, mt: 3 }}>
                        {[
                            { href: data?.github, icon: <GitHubIcon /> },
                            { href: data?.linkedin, icon: <LinkedInIcon /> },
                            { href: `mailto:${data?.email}`, icon: <EmailIcon /> },
                        ].filter((s) => s.href).map(({ href, icon }, i) => (
                            <IconButton
                                key={i} component="a" href={href} target="_blank" rel="noopener noreferrer"
                                sx={{
                                    border: 1, borderColor: (t) => alpha(t.palette.primary.main, 0.25),
                                    color: "primary.main", width: 42, height: 42, transition: "all 0.3s",
                                    "&:hover": {
                                        bgcolor: "primary.main", color: "primary.contrastText",
                                        transform: "translateY(-2px)",
                                        boxShadow: (t) => `0 4px 12px ${alpha(t.palette.primary.main, 0.3)}`,
                                    },
                                }}
                            >
                                {icon}
                            </IconButton>
                        ))}
                    </Box>
                </Box>

                {/* ═══ Droite : Formulaire ═══ */}
                <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>

                    <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", mb: 0.5 }}>
                        <ModeButton value="contact" label="Message simple" icon={<ChatBubbleOutline sx={{ fontSize: 18 }} />} />
                        <ModeButton value="quote" label="Demande de devis" icon={<RequestQuoteOutlined sx={{ fontSize: 18 }} />} />
                    </Box>

                    {loading && <LinearProgress sx={{ mb: 0.5 }} />}

                    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 1.5 }}>
                        <TextField
                            fullWidth name="fullname" size="small" required
                            error={hasInteracted.fullname && errors.fullname.show}
                            helperText={hasInteracted.fullname && errors.fullname.show ? errors.fullname.message : ""}
                            value={formData.fullname} onChange={handleChange} onBlur={handleBlur}
                            label="Nom complet"
                        />
                        <TextField
                            fullWidth name="email" type="email" size="small" required
                            error={hasInteracted.email && errors.email.show}
                            helperText={hasInteracted.email && errors.email.show ? errors.email.message : ""}
                            value={formData.email} onChange={handleChange} onBlur={handleBlur}
                            label="Email"
                        />
                    </Box>

                    {mode === "contact" && (
                        <TextField
                            fullWidth name="message" multiline rows={5} required
                            error={hasInteracted.message && errors.message.show}
                            helperText={
                                hasInteracted.message
                                    ? (errors.message.show ? errors.message.message : `${formData.message.length}/5000`)
                                    : ""
                            }
                            value={formData.message} onChange={handleChange} onBlur={handleBlur}
                            label="Message"
                            placeholder="Décrivez votre besoin, je vous répondrai dans les 24h."
                            inputProps={{ maxLength: 5000 }}
                        />
                    )}

                    {mode === "quote" && (
                        <>
                            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 1.5 }}>
                                <TextField
                                    select fullWidth name="projectType" size="small" required
                                    value={quoteData.projectType} onChange={handleChange}
                                    label="Type de projet"
                                >
                                    {PROJECT_TYPES.map((opt) => (
                                        <MenuItem key={opt} value={opt}>{opt}</MenuItem>
                                    ))}
                                </TextField>
                                <TextField
                                    select fullWidth name="budget" size="small"
                                    value={quoteData.budget} onChange={handleChange}
                                    label="Budget estimé"
                                >
                                    {BUDGETS.map((opt) => (
                                        <MenuItem key={opt} value={opt}>{opt}</MenuItem>
                                    ))}
                                </TextField>
                            </Box>

                            <TextField
                                select fullWidth name="delay" size="small"
                                value={quoteData.delay} onChange={handleChange}
                                label="Délai souhaité"
                                sx={{ maxWidth: { sm: "50%" } }}
                            >
                                {DELAYS.map((opt) => (
                                    <MenuItem key={opt} value={opt}>{opt}</MenuItem>
                                ))}
                            </TextField>

                            <Box>
                                <Typography variant="caption" sx={{ color: "text.secondary", fontWeight: 500, mb: 1, display: "block" }}>
                                    Technologies souhaitées
                                    <Box component="span" sx={{ ml: 1, color: quoteData.technologies.length >= 4 ? "warning.main" : "text.disabled" }}>
                                        ({quoteData.technologies.length}/4)
                                    </Box>
                                </Typography>
                                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
                                    {TECHS.map((tech) => {
                                        const selected = quoteData.technologies.includes(tech);
                                        const disabled = !selected && quoteData.technologies.length >= 4;
                                        return (
                                            <Chip
                                                key={tech} label={tech} size="small"
                                                onClick={() => !disabled && handleTechToggle(tech)}
                                                variant={selected ? "filled" : "outlined"}
                                                sx={{
                                                    cursor: disabled ? "not-allowed" : "pointer",
                                                    fontWeight: selected ? 600 : 400,
                                                    fontSize: "0.75rem",
                                                    transition: "all 0.2s",
                                                    bgcolor: selected ? "primary.main" : "transparent",
                                                    color: selected ? "primary.contrastText" : disabled ? "text.disabled" : "text.secondary",
                                                    borderColor: selected
                                                        ? "primary.main"
                                                        : disabled
                                                            ? (th) => alpha(th.palette.divider, 0.4)
                                                            : (th) => alpha(th.palette.primary.main, 0.3),
                                                    opacity: disabled ? 0.45 : 1,
                                                    "&:hover": !disabled ? {
                                                        borderColor: "primary.main",
                                                        bgcolor: selected ? "primary.dark" : (th) => alpha(th.palette.primary.main, 0.08),
                                                        color: selected ? "primary.contrastText" : "primary.main",
                                                    } : {},
                                                    "& .MuiChip-label": { px: 1.2 },
                                                }}
                                            />
                                        );
                                    })}
                                </Box>
                                {/*{quoteData.technologies.length >= 4 && (*/}
                                {/*    <FormHelperText sx={{ color: "warning.main", mt: 0.5 }}>*/}
                                {/*        Maximum 4 technologies sélectionnées*/}
                                {/*    </FormHelperText>*/}
                                {/*)}*/}
                            </Box>

                            <TextField
                                fullWidth name="referenceLink" size="small"
                                value={quoteData.referenceLink} onChange={handleChange}
                                label="Lien de référence (optionnel)"
                                placeholder="https://exemple.com"
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <LinkIcon sx={{ fontSize: 18, color: "text.disabled" }} />
                                        </InputAdornment>
                                    ),
                                }}
                            />

                            <TextField
                                fullWidth name="description" multiline rows={4} required
                                error={hasInteracted.description && errors.description.show}
                                helperText={
                                    hasInteracted.description
                                        ? (errors.description.show ? errors.description.message : `${quoteData.description.length}/5000`)
                                        : ""
                                }
                                value={quoteData.description} onChange={handleChange} onBlur={handleBlur}
                                label="Description du projet *"
                                placeholder="Décrivez votre projet, vos objectifs, les fonctionnalités souhaitées…"
                                inputProps={{ maxLength: 5000 }}
                            />
                        </>
                    )}

                    <Button
                        type="submit" variant="contained" size="large" disabled={loading}
                        startIcon={!loading && <Send />}
                        sx={{ py: 1.5, borderRadius: 2, fontWeight: 600, letterSpacing: "0.04em" }}
                    >
                        {loading ? (
                            <><CircularProgress size={20} sx={{ mr: 1, color: "inherit" }} />Envoi en cours...</>
                        ) : (
                            mode === "quote" ? "Envoyer la demande de devis" : "Envoyer le message"
                        )}
                    </Button>
                </Box>
            </Box>

            {/* ═══ SECTION RECRUTEURS (CDI) ═══ */}
            <Divider />

            {/*<Box*/}
            {/*    sx={{*/}
            {/*        display: "flex",*/}
            {/*        flexDirection: { xs: "column", sm: "row" },*/}
            {/*        alignItems: { xs: "stretch", sm: "center" },*/}
            {/*        justifyContent: "space-between",*/}
            {/*        gap: 3,*/}
            {/*        p: 3,*/}
            {/*        borderRadius: 3,*/}
            {/*        bgcolor: (t) => alpha(t.palette.primary.main, 0.03),*/}
            {/*        border: 1,*/}
            {/*        borderColor: (t) => alpha(t.palette.primary.main, 0.1),*/}
            {/*    }}*/}
            {/*>*/}
            {/*    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>*/}
            {/*        <Box*/}
            {/*            sx={{*/}
            {/*                width: 48, height: 48, borderRadius: "50%",*/}
            {/*                display: "flex", alignItems: "center", justifyContent: "center",*/}
            {/*                bgcolor: (t) => alpha(t.palette.primary.main, 0.1),*/}
            {/*                color: "primary.main",*/}
            {/*                flexShrink: 0,*/}
            {/*            }}*/}
            {/*        >*/}
            {/*            <BusinessCenter />*/}
            {/*        </Box>*/}
            {/*        /!*<Box>*!/*/}
            {/*        /!*    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "text.primary", mb: 0.5 }}>*!/*/}
            {/*        /!*        Opportunités CDI — Région Grenobloise*!/*/}
            {/*        /!*    </Typography>*!/*/}
            {/*        /!*    <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.6 }}>*!/*/}
            {/*        /!*        Actuellement en poste en Italie, je prévois une installation définitive à Grenoble (regroupement familial).<br />*!/*/}
            {/*        /!*        <Box component="span" sx={{ fontWeight: 500, color: "text.primary" }}>*!/*/}
            {/*        /!*            Ouvert aux postes de Lead Developer ou Architecte Logiciel.*!/*/}
            {/*        /!*        </Box>*!/*/}
            {/*        /!*    </Typography>*!/*/}
            {/*        /!*</Box>*!/*/}
            {/*    </Box>*/}
            {/*    <Button*/}
            {/*        variant="outlined"*/}
            {/*        href="/cv-amar-syll-2026.pdf" // ⚠️ À remplacer par le vrai lien vers ton CV*/}
            {/*        target="_blank"*/}
            {/*        startIcon={<Description />}*/}
            {/*        sx={{*/}
            {/*            borderRadius: 2, px: 3, py: 1.2, textTransform: "none", fontWeight: 600,*/}
            {/*            borderColor: (t) => alpha(t.palette.primary.main, 0.3), color: "primary.main",*/}
            {/*            whiteSpace: "nowrap", flexShrink: 0,*/}
            {/*            "&:hover": {*/}
            {/*                borderColor: "primary.main",*/}
            {/*                bgcolor: (t) => alpha(t.palette.primary.main, 0.05),*/}
            {/*            }*/}
            {/*        }}*/}
            {/*    >*/}
            {/*        Télécharger mon CV*/}
            {/*    </Button>*/}
            {/*</Box>*/}

            {/* ═══ Modal succès / erreur ═══ */}
            <Dialog
                open={openModal}
                TransitionComponent={Transition}
                onClose={() => setOpenModal(false)}
                PaperProps={{
                    sx: {
                        borderRadius: 3, overflow: "hidden",
                        minWidth: { xs: "90vw", sm: 400 }, maxWidth: 440,
                        bgcolor: "background.paper",
                        boxShadow: (t) => `0 24px 60px ${alpha(t.palette.common.black, 0.4)}`,
                    },
                }}
                BackdropProps={{
                    sx: { backdropFilter: "blur(6px)", backgroundColor: "rgba(0,0,0,0.5)" },
                }}
            >
                <Box sx={{ height: 6, bgcolor: modalContent.severity === "success" ? "success.main" : "error.main" }} />
                <Box sx={{ p: { xs: 3, sm: 4 }, textAlign: "center" }}>
                    <Box
                        sx={{
                            width: 72, height: 72, borderRadius: "50%",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            mx: "auto", mb: 2.5,
                            bgcolor: modalContent.severity === "success"
                                ? (t) => alpha(t.palette.success.main, 0.12)
                                : (t) => alpha(t.palette.error.main, 0.12),
                        }}
                    >
                        {modalContent.severity === "success"
                            ? <CheckCircle sx={{ fontSize: 42, color: "success.main" }} />
                            : <ErrorIcon sx={{ fontSize: 42, color: "error.main" }} />
                        }
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: "text.primary" }}>
                        {modalContent.severity === "success"
                            ? (mode === "quote" ? "Demande envoyée !" : "Message envoyé !")
                            : "Une erreur est survenue"}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.7, mb: 3.5 }}>
                        {modalContent.message}
                    </Typography>
                    <Button
                        variant="contained"
                        color={modalContent.severity === "success" ? "success" : "error"}
                        onClick={() => setOpenModal(false)}
                        fullWidth
                        sx={{ borderRadius: 2, py: 1.2, fontWeight: 600, textTransform: "none", fontSize: "0.9rem" }}
                    >
                        Fermer
                    </Button>
                </Box>
            </Dialog>
        </Box>
    );
};