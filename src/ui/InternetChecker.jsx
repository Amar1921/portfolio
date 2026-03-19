import React, { useState, useEffect } from 'react';
import {
    Alert,
    Box,
    Typography,
    Slide,
    Paper
} from '@mui/material';
import WifiOffIcon from '@mui/icons-material/WifiOff';
import SignalWifiOffIcon from '@mui/icons-material/SignalWifiOff';

const InternetChecker = () => {
    const [isOffline, setIsOffline] = useState(!navigator.onLine);
    const [showBanner, setShowBanner] = useState(!navigator.onLine);

    useEffect(() => {
        const handleOnline = () => {
            setIsOffline(false);
            // On cache le message après 2 secondes quand on revient en ligne
            setTimeout(() => {
                setShowBanner(false);
            }, 2000);
        };

        const handleOffline = () => {
            setIsOffline(true);
            setShowBanner(true);
        };

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    // Ne rien afficher si on est en ligne
    if (!showBanner) return null;

    return (
        <>
            {/* Bandeau en haut de la page */}


            {/* Badge flottant en bas à droite (uniquement quand hors ligne) */}
            {isOffline && (
                <Box
                    sx={{
                        position: 'fixed',
                        bottom: 20,
                        right: 20,
                        zIndex: 9998,
                        animation: 'pulse 2s infinite',
                        '@keyframes pulse': {
                            '0%': {
                                opacity: 0.7,
                                transform: 'scale(1)'
                            },
                            '50%': {
                                opacity: 1,
                                transform: 'scale(1.05)'
                            },
                            '100%': {
                                opacity: 0.7,
                                transform: 'scale(1)'
                            }
                        }
                    }}
                >
                    <Paper
                        elevation={6}
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1.5,
                            padding: '12px 20px',
                            backgroundColor: '#805cef',
                            color: 'white',
                            borderRadius: '50px',
                            border: '2px solid white'
                        }}
                    >
                        <SignalWifiOffIcon />
                        <Typography variant="subtitle1" fontWeight="bold">
                            Mode hors ligne
                        </Typography>
                    </Paper>
                </Box>
            )}
        </>
    );
};

export default InternetChecker;