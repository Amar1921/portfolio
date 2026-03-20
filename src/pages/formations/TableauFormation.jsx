// import React, { useEffect, useState } from "react";
// import ReactHtmlParser from "react-html-parser";
// import {
// 	Box,
// 	Button,
// 	Dialog,
// 	DialogActions,
// 	DialogContent,
// 	DialogTitle,
// 	IconButton,
// 	Table,
// 	TableBody,
// 	TableCell,
// 	TableContainer,
// 	TableHead,
// 	TableRow,
// 	Typography,
// 	useMediaQuery,
// 	Skeleton,
// 	Fab,
// } from "@mui/material";
// import SortByAlphaIcon from "@mui/icons-material/SortByAlpha";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import { Carousel } from "react-responsive-carousel";
// import "react-responsive-carousel/lib/styles/carousel.min.css";
// import { useDispatch, useSelector } from "react-redux";
// import { getDashboardData } from "@/redux/features/dashboardSlice.js";
//
// const baseImgUrl = import.meta.env.VITE_BASE_URL || "http://localhost:8000";
//
// export const TableFormation = ({ data }) => {
// 	const dispatch = useDispatch();
// 	const { langue, loading } = useSelector((state) => state.dashboard);
// 	const isSmallScreen = useMediaQuery("(max-width:600px)");
// 	const [sorted, setSorted] = useState(false);
//
// 	// Récupérer les formations depuis les props data ou depuis le state
// 	const formations = data?.currentData?.() || [];
//
// 	useEffect(() => {
// 		// Charger les données si aucune formation n'est disponible
// 		if (formations.length === 0 && !loading) {
// 			dispatch(getDashboardData());
// 		}
// 	}, [dispatch, formations.length, loading]);
//
// 	const sortedData = () => {
// 		if (!formations || formations.length === 0) return [];
// 		if (!sorted) return formations;
// 		return [...formations].sort((a, b) =>
// 			(a.name_fr || "").localeCompare(b.name_fr || "")
// 		);
// 	};
//
// 	const handleSortToggle = () => {
// 		setSorted((prev) => !prev);
// 	};
//
// 	const OneFormation = ({ formation }) => {
// 		const [openModal, setOpenModal] = useState(false);
// 		const images = formation?.certificats || [];
//
// 		const toggleModal = () => setOpenModal((prev) => !prev);
//
// 		const renderImageContent = () => {
// 			const height = isSmallScreen ? "300px" : "450px";
//
// 			if (!images || images.length === 0) {
// 				return (
// 					<Box mt={2}>
// 						<Skeleton
// 							variant="rectangular"
// 							width="100%"
// 							height={height}
// 							sx={{ borderRadius: 2 }}
// 						/>
// 					</Box>
// 				);
// 			}
//
// 			return (
// 				<Box mt={2}>
// 					<Carousel
// 						showThumbs={false}
// 						infiniteLoop
// 						useKeyboardArrows
// 						showArrows
// 						autoPlay
// 						interval={3000}
// 						emulateTouch
// 					>
// 						{images.map((img, idx) => {
// 							console.log(img,`${baseImgUrl}/uploads/certificats/${img.path}`);
// 							return (
// 								<div key={idx}>
// 									<img
// 										src={`${baseImgUrl}/uploads/certificats/${img.path}`}
// 										alt={img.name || `image-${idx}`}
// 										style={{
// 											height,
// 											width: "100%",
// 											objectFit: "contain",
// 											borderRadius: "8px",
// 										}}
// 									/>
// 								</div>
// 							);
// 						})}
// 					</Carousel>
// 				</Box>
// 			);
// 		};
//
// 		const getDescription = () => {
// 			if (!formation) return "";
// 			const desc = formation[`description_${langue}`];
// 			return desc || formation.description_fr || "";
// 		};
//
// 		const getShortDescription = () => {
// 			const desc = getDescription();
// 			if (desc.length < 100) return desc;
// 			return `${desc.substring(0, 299)} ...`;
// 		};
//
// 		return (
// 			<>
// 				<Dialog
// 					open={openModal}
// 					onClose={toggleModal}
// 					maxWidth="md"
// 					fullWidth
// 					scroll="paper"
// 				>
// 					<DialogTitle>{formation?.ecole || "Formation"}</DialogTitle>
// 					<DialogContent dividers>
// 						<Typography variant="h6" gutterBottom>
// 							{formation?.name_fr || ""}
// 						</Typography>
//
// 						{renderImageContent()}
//
// 						<Typography paragraph sx={{ mt: 2 }}>
// 							{ReactHtmlParser(getDescription())}
// 						</Typography>
// 					</DialogContent>
// 					<DialogActions>
// 						<Button onClick={toggleModal} variant="contained" color="secondary">
// 							Fermer
// 						</Button>
// 					</DialogActions>
// 				</Dialog>
//
// 				<TableRow>
// 					<TableCell>{formation?.name_fr || ""}</TableCell>
// 					{!isSmallScreen && (
// 						<TableCell>
// 							{ReactHtmlParser(getShortDescription())}
// 						</TableCell>
// 					)}
// 					<TableCell align="center">
// 						<IconButton onClick={toggleModal} color="primary">
// 							<VisibilityIcon />
// 						</IconButton>
// 					</TableCell>
// 				</TableRow>
// 			</>
// 		);
// 	};
//
// 	const displayData = sortedData();
//
// 	if (!displayData || displayData.length === 0) {
// 		return (
// 			<Box textAlign="center" py={4}>
// 				<Typography variant="h6" color="text.secondary">
// 					Aucune formation disponible
// 				</Typography>
// 			</Box>
// 		);
// 	}
//
// 	return (
// 		<Box position="relative">
// 			<TableContainer>
// 				<Table>
// 					<TableHead>
// 						<TableRow>
// 							<TableCell>Diplôme</TableCell>
// 							{!isSmallScreen && <TableCell>Description</TableCell>}
// 							<TableCell align="center"> </TableCell>
// 						</TableRow>
// 					</TableHead>
// 					<TableBody>
// 						{displayData.map((form, index) => (
// 							<OneFormation key={form.id || index} formation={form} />
// 						))}
// 					</TableBody>
// 				</Table>
// 			</TableContainer>
//
// 			{isSmallScreen && (
// 				<Fab
// 					color="primary"
// 					aria-label="sort"
// 					onClick={handleSortToggle}
// 					sx={{
// 						position: "fixed",
// 						bottom: 16,
// 						right: 16,
// 						boxShadow: 4,
// 						zIndex: 999,
// 					}}
// 				>
// 					<SortByAlphaIcon />
// 				</Fab>
// 			)}
// 		</Box>
// 	);
// };
import React, { useEffect, useState } from "react";
import ReactHtmlParser from "react-html-parser";
import {
	Box, Button, Dialog, DialogActions, DialogContent, DialogTitle,
	IconButton, Table, TableBody, TableCell, TableContainer, TableHead,
	TableRow, Typography, useMediaQuery, Skeleton, Fab, Chip
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import SortByAlphaIcon from "@mui/icons-material/SortByAlpha";
import VisibilityIcon from "@mui/icons-material/Visibility";
import SchoolIcon from "@mui/icons-material/School";
import CloseIcon from "@mui/icons-material/Close";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { useDispatch, useSelector } from "react-redux";
import { getDashboardData } from "@/redux/features/dashboardSlice.js";

const BASE_URL = import.meta.env.VITE_BASE_URL || "http://localhost:8000";

/**
 * Construire l'URL d'une image certificat
 * API retourne { path: "/uploads/certificats/xxx.jpg" } ou juste "xxx.jpg"
 */
const getCertImageUrl = (img) => {
	if (!img?.path) return null;
	if (img.path.startsWith("http")) return img.path;
	if (img.path.startsWith("/")) return `${BASE_URL}${img.path}`;
	return `${BASE_URL}/uploads/certificats/${img.path}`;
};

export const TableFormation = ({ data }) => {
	const dispatch = useDispatch();
	const { langue, loading } = useSelector((state) => state.dashboard);
	const isSmallScreen = useMediaQuery("(max-width:600px)");
	const [sorted, setSorted] = useState(false);

	const formations = data?.currentData?.() || [];

	useEffect(() => {
		if (formations.length === 0 && !loading) {
			dispatch(getDashboardData());
		}
	}, [dispatch, formations.length, loading]);

	const sortedData = () => {
		if (!formations?.length) return [];
		if (!sorted) return formations;
		return [...formations].sort((a, b) => (a.name_fr || "").localeCompare(b.name_fr || ""));
	};

	const OneFormation = ({ formation }) => {
		const [openModal, setOpenModal] = useState(false);
		const images = formation?.certificats || [];
		const toggleModal = () => setOpenModal((prev) => !prev);

		const getDescription = () => {
			if (!formation) return "";
			return formation[`description_${langue}`] || formation.description_fr || "";
		};

		const getShortDescription = () => {
			const desc = getDescription();
			if (desc.length < 100) return desc;
			return `${desc.substring(0, 250)}…`;
		};

		const imgHeight = isSmallScreen ? "300px" : "450px";

		return (
			<>
				{/* ─── Dialog gold themed ─── */}
				<Dialog
					open={openModal}
					onClose={toggleModal}
					maxWidth="md"
					fullWidth
					scroll="paper"
					PaperProps={{
						sx: {
							borderRadius: 3,
							border: 1,
							borderColor: (t) => alpha(t.palette.primary.main, 0.15),
						},
					}}
				>
					<DialogTitle
						sx={{
							display: "flex",
							justifyContent: "space-between",
							alignItems: "center",
							borderBottom: 1,
							borderColor: "divider",
							pb: 2,
						}}
					>
						<Box>
							<Typography
								variant="overline"
								sx={{ color: "primary.main", display: "block", letterSpacing: "0.2em" }}
							>
								{formation?.ecole || "Formation"}
							</Typography>
							<Typography
								variant="h5"
								sx={{
									fontFamily: "'Cormorant Garamond', serif",
									fontWeight: 500,
									fontSize: { xs: "1.2rem", md: "1.5rem" },
								}}
							>
								{formation?.name_fr || ""}
							</Typography>
						</Box>
						<IconButton onClick={toggleModal} sx={{ color: "text.secondary" }}>
							<CloseIcon />
						</IconButton>
					</DialogTitle>

					<DialogContent sx={{ pt: 3 }}>
						{/* Images carousel */}
						{images.length > 0 ? (
							<Box sx={{ mb: 3, borderRadius: 2, overflow: "hidden" }}>
								<Carousel
									showThumbs={false}
									infiniteLoop
									useKeyboardArrows
									showArrows
									autoPlay
									interval={3000}
									emulateTouch
								>
									{images.map((img, idx) => (
										<div key={idx}>
											<img
												src={getCertImageUrl(img)}
												alt={img.name || `certificat-${idx}`}
												style={{
													height: imgHeight,
													width: "100%",
													objectFit: "contain",
													borderRadius: "8px",
												}}
											/>
										</div>
									))}
								</Carousel>
							</Box>
						) : (
							<Box sx={{ mb: 3 }}>
								<Skeleton variant="rectangular" width="100%" height={imgHeight} sx={{ borderRadius: 2 }} />
							</Box>
						)}

						{/* Description */}
						<Box
							sx={{
								color: "text.secondary",
								lineHeight: 1.8,
								fontWeight: 300,
								"& p": { mb: 1.5 },
								"& ul": { pl: 2 },
								"& li": { mb: 0.5 },
								"& a": { color: "primary.main", textDecoration: "none", "&:hover": { textDecoration: "underline" } },
							}}
						>
							{ReactHtmlParser(getDescription())}
						</Box>
					</DialogContent>

					<DialogActions sx={{ px: 3, py: 2, borderTop: 1, borderColor: "divider" }}>
						<Button
							onClick={toggleModal}
							variant="contained"
							sx={{ borderRadius: 100, px: 3 }}
						>
							Fermer
						</Button>
					</DialogActions>
				</Dialog>

				{/* ─── Table row ─── */}
				<TableRow
					hover
					sx={{
						cursor: "pointer",
						transition: "all 0.2s ease",
						"&:hover": {
							bgcolor: (t) => alpha(t.palette.primary.main, 0.04),
						},
						"&:hover .view-btn": {
							color: "primary.main",
							bgcolor: (t) => alpha(t.palette.primary.main, 0.1),
						},
					}}
					onClick={toggleModal}
				>
					<TableCell>
						<Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
							<SchoolIcon sx={{ fontSize: 18, color: "primary.main", opacity: 0.6 }} />
							<Box>
								<Typography
									sx={{
										fontFamily: "'Cormorant Garamond', serif",
										fontWeight: 500,
										fontSize: "1rem",
									}}
								>
									{formation?.name_fr || ""}
								</Typography>
								{formation?.ecole && (
									<Typography variant="caption" sx={{ color: "primary.main", fontWeight: 500 }}>
										{formation.ecole}
									</Typography>
								)}
							</Box>
						</Box>
					</TableCell>
					{!isSmallScreen && (
						<TableCell>
							<Typography
								variant="body2"
								sx={{ color: "text.secondary", fontWeight: 300, lineHeight: 1.6 }}
							>
								{ReactHtmlParser(getShortDescription())}
							</Typography>
						</TableCell>
					)}
					<TableCell align="center">
						<IconButton className="view-btn" size="small" sx={{ transition: "all 0.2s" }}>
							<VisibilityIcon sx={{ fontSize: 18 }} />
						</IconButton>
					</TableCell>
				</TableRow>
			</>
		);
	};

	const displayData = sortedData();

	if (!displayData?.length) {
		return (
			<Box textAlign="center" py={4}>
				<Typography variant="h6" color="text.secondary">
					Aucune formation disponible
				</Typography>
			</Box>
		);
	}

	return (
		<Box position="relative">
			<TableContainer
				sx={{
					borderRadius: 2,
					border: 1,
					borderColor: "divider",
				}}
			>
				<Table>
					<TableHead>
						<TableRow
							sx={{
								bgcolor: (t) => alpha(t.palette.primary.main, 0.04),
								"& .MuiTableCell-head": {
									fontWeight: 600,
									fontSize: "0.75rem",
									textTransform: "uppercase",
									letterSpacing: "0.1em",
									color: "primary.main",
									borderBottom: 2,
									borderColor: (t) => alpha(t.palette.primary.main, 0.15),
									py: 1.5,
								},
							}}
						>
							<TableCell>Diplôme</TableCell>
							{!isSmallScreen && <TableCell>Description</TableCell>}
							<TableCell align="center" sx={{ width: 60 }}> </TableCell>
						</TableRow>
					</TableHead>
					<TableBody>
						{displayData.map((form, index) => (
							<OneFormation key={form.id || index} formation={form} />
						))}
					</TableBody>
				</Table>
			</TableContainer>

			{isSmallScreen && (
				<Fab
					color="primary"
					aria-label="sort"
					onClick={() => setSorted((p) => !p)}
					size="medium"
					sx={{
						position: "fixed",
						bottom: 20,
						right: 20,
						zIndex: 999,
					}}
				>
					<SortByAlphaIcon />
				</Fab>
			)}
		</Box>
	);
};