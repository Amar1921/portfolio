import React from "react";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Skeleton from "@mui/material/Skeleton";
import Box from "@mui/material/Box";


export const SkeletonWork = () => {
	return (
		<Grid container spacing={4} sx={{display: 'flex', flexDirection: 'row', justifyContent: 'center'}}>
			{
				[1,2,3].map((index)=>{
						return(
							<Grid item xs={10} sm={5} md={4} key={index}>
								<Card
									sx={{height: '100%', display: 'flex', flexDirection: 'column'}}
								>
									<CardContent sx={{flexGrow: 1}}>
										<Skeleton variant="rectangular" width={290} height={200}/>
											<Box sx={{width: 280}}>
												<Skeleton/>
											</Box>
											<Box sx={{width: 280}}>
												<Skeleton/>
											</Box>
									</CardContent>
								</Card>
							</Grid>
						)
					}
				)
			}
		</Grid>
	
	)
	
}