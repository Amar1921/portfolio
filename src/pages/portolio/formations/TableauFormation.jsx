import React, { useEffect, useState } from "react";
import ReactHtmlParser from "react-html-parser";
import {
	Box,
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	IconButton,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	Typography,
	useMediaQuery,
	Skeleton,
	Fab,
} from "@mui/material";
import SortByAlphaIcon from "@mui/icons-material/SortByAlpha";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { useDispatch, useSelector } from "react-redux";
import { getDashboardData } from "@/redux/features/dashboardSlice.js";

const baseImgUrl = import.meta.env.VITE_BASE_URL || "http://localhost:8000";

export const TableFormation = ({ data }) => {
	const dispatch = useDispatch();
	const { langue, loading } = useSelector((state) => state.dashboard);
	const isSmallScreen = useMediaQuery("(max-width:600px)");
	const [sorted, setSorted] = useState(false);

	// Récupérer les formations depuis les props data ou depuis le state
	const formations = data?.currentData?.() || [];

	useEffect(() => {
		// Charger les données si aucune formation n'est disponible
		if (formations.length === 0 && !loading) {
			dispatch(getDashboardData());
		}
	}, [dispatch, formations.length, loading]);

	const sortedData = () => {
		if (!formations || formations.length === 0) return [];
		if (!sorted) return formations;
		return [...formations].sort((a, b) =>
			(a.name_fr || "").localeCompare(b.name_fr || "")
		);
	};

	const handleSortToggle = () => {
		setSorted((prev) => !prev);
	};

	const OneFormation = ({ formation }) => {
		const [openModal, setOpenModal] = useState(false);
		const images = formation?.certificats || [];

		const toggleModal = () => setOpenModal((prev) => !prev);

		const renderImageContent = () => {
			const height = isSmallScreen ? "300px" : "450px";

			if (!images || images.length === 0) {
				return (
					<Box mt={2}>
						<Skeleton
							variant="rectangular"
							width="100%"
							height={height}
							sx={{ borderRadius: 2 }}
						/>
					</Box>
				);
			}

			return (
				<Box mt={2}>
					<Carousel
						showThumbs={false}
						infiniteLoop
						useKeyboardArrows
						showArrows
						autoPlay
						interval={3000}
						emulateTouch
					>
						{images.map((img, idx) => {
							console.log(img,`${baseImgUrl}/uploads/certificats/${img.path}`);
							return (
								<div key={idx}>
									<img
										src={`${baseImgUrl}/uploads/certificats/${img.path}`}
										alt={img.name || `image-${idx}`}
										style={{
											height,
											width: "100%",
											objectFit: "contain",
											borderRadius: "8px",
										}}
									/>
								</div>
							);
						})}
					</Carousel>
				</Box>
			);
		};

		const getDescription = () => {
			if (!formation) return "";
			const desc = formation[`description_${langue}`];
			return desc || formation.description_fr || "";
		};

		const getShortDescription = () => {
			const desc = getDescription();
			if (desc.length < 100) return desc;
			return `${desc.substring(0, 299)} ...`;
		};

		return (
			<>
				<Dialog
					open={openModal}
					onClose={toggleModal}
					maxWidth="md"
					fullWidth
					scroll="paper"
				>
					<DialogTitle>{formation?.ecole || "Formation"}</DialogTitle>
					<DialogContent dividers>
						<Typography variant="h6" gutterBottom>
							{formation?.name_fr || ""}
						</Typography>

						{renderImageContent()}

						<Typography paragraph sx={{ mt: 2 }}>
							{ReactHtmlParser(getDescription())}
						</Typography>
					</DialogContent>
					<DialogActions>
						<Button onClick={toggleModal} variant="contained" color="secondary">
							Fermer
						</Button>
					</DialogActions>
				</Dialog>

				<TableRow>
					<TableCell>{formation?.name_fr || ""}</TableCell>
					{!isSmallScreen && (
						<TableCell>
							{ReactHtmlParser(getShortDescription())}
						</TableCell>
					)}
					<TableCell align="center">
						<IconButton onClick={toggleModal} color="primary">
							<VisibilityIcon />
						</IconButton>
					</TableCell>
				</TableRow>
			</>
		);
	};

	const displayData = sortedData();

	if (!displayData || displayData.length === 0) {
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
			<TableContainer>
				<Table>
					<TableHead>
						<TableRow>
							<TableCell>Diplôme</TableCell>
							{!isSmallScreen && <TableCell>Description</TableCell>}
							<TableCell align="center"> </TableCell>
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
					onClick={handleSortToggle}
					sx={{
						position: "fixed",
						bottom: 16,
						right: 16,
						boxShadow: 4,
						zIndex: 999,
					}}
				>
					<SortByAlphaIcon />
				</Fab>
			)}
		</Box>
	);
};