import React from 'react';
import { CircularProgress, Box, Typography } from '@mui/material';

const LoadingScreen = () => {
    return (
        <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            minHeight="100vh"
        >
            <CircularProgress size={60} thickness={5} />
            <Typography variant="h6" mt={2}>
                Chargement en cours...
            </Typography>
        </Box>
    );
};

export default LoadingScreen;
