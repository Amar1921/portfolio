import React from "react";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Skeleton from "@mui/material/Skeleton";


export const SkeletonSkill = () => {
    return (
        <Grid container spacing={2} sx={{display: 'flex', flexDirection: 'row', justifyContent: 'center'}}>
            {
                [1,2,3,5,4,6].map((index)=>{
                        return(
                            <Grid item xs={5} sm={3} md={2} key={index}>
                                <Card
                                    sx={{height: '100%', display: 'flex', flexDirection: 'column'}}
                                >
                                    <CardContent sx={{flexGrow: 1}}>
                                        <Skeleton variant="rectangular" width={300} height={200}/>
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