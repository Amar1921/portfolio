import {Skeleton} from "@mui/material";
import Box from "@mui/material/Box";

export const PresentationSkeleton = () =>
    <Box sx={{width: 450}} align="center" alignContent="center">
        <Skeleton variant="text" sx={{fontSize: '1.1rem'}} align="center"/>
        <Skeleton variant="text" sx={{fontSize: '1.1rem'}} align="center"/>
        <Skeleton variant="text" sx={{fontSize: '1.1rem'}} align="center"/>
        <Skeleton variant="text" sx={{fontSize: '1.1rem'}} align="center"/>
        <Skeleton variant="text" sx={{fontSize: '1.1rem'}} align="center"/>
    </Box>;