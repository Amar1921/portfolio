import React from "react";
import {Skeleton} from "@mui/material";

export  function SkeletonFormation() {
	return (
		<div className="my-3 rounded">
			<Skeleton variant="rectangular" height={100}/>
		</div>
	);
}