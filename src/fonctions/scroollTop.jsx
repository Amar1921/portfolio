import useScrollTrigger from "@mui/material/useScrollTrigger";
import Fade from "@mui/material/Fade";
import Box from "@mui/material/Box";
import * as React from "react";
import $ from "jquery";


export function ScrollTop(props) {
	const { children, window } = props;
	// Note that you normally won't need to set the window ref as useScrollTrigger
	// will default to window.
	// This is only being set here because the demo is in an iframe.
	const trigger = useScrollTrigger({
		target: window ? window() : undefined,
		disableHysteresis: true,
		threshold: 100,
	});

	
	return (
		<Fade in={trigger}>
			<Box
				onClick={()=>{
					navigateTo('home')
				}}
				role="presentation"
				sx={{ position: 'fixed', bottom: 16, right: 16 }}
			>
				{children}
			</Box>
		</Fade>
	);
}

export function navigateTo(anchor_id) {
	//let path = $(id).scrollToAnchor({ duration: 500, easing: 'easeInOutQuart' })
	//console.log(anchor_id)
	
	let tag = $(`#${anchor_id}`);
	//console.log(tag)
	
	$('html,body').animate({scrollTop: tag.offset().top},'slow');
	//window.location.href = `${anchor_id}`
	
}
