import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Button from "@mui/material/Button";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { setLangue } from "@/redux/features/dashboardSlice.js";
import { useTranslation } from "react-i18next";

const base_img = import.meta.env.VITE_BASE_URL;

export const Langue = () => {
	const dispatch = useDispatch();
	const { i18n } = useTranslation();
	const { langues, langue } = useSelector((state) => state.dashboard);

	const lg = langues.find((lg) => lg.name === langue);
	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);

	// Change la langue de i18next lorsqu'on change celle dans Redux
	useEffect(() => {
		if (langue) {
			i18n.changeLanguage(langue);
		}
	}, [langue, i18n]);

	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};

	const handleClose = () => {
		setAnchorEl(null);
	};

	const handleLangChange = (langueItem) => {
		dispatch(setLangue(langueItem.name));
		handleClose();
	};

	return (
		<div>
			<Button
				id="lang-button"
				aria-controls={open ? "lang-menu" : undefined}
				aria-haspopup="true"
				aria-expanded={open ? "true" : undefined}
				onClick={handleClick}
				endIcon={<KeyboardArrowDownIcon />}
			>
				{lg && (
					<img
						src={`${base_img}/images/flag/drapeau-${lg.flag}.png`}
						width="25"
						alt={lg.name}
					/>
				)}
			</Button>
			<Menu
				id="lang-menu"
				anchorEl={anchorEl}
				open={open}
				onClose={handleClose}
				MenuListProps={{
					"aria-labelledby": "lang-button",
				}}
			>
				{langues.map((item) =>
					item.name !== langue ? (
						<MenuItem key={item.name} onClick={() => handleLangChange(item)}>
							{item.name.toUpperCase()}
						</MenuItem>
					) : null
				)}
			</Menu>
		</div>
	);
};
