import React, { useEffect, useState } from 'react';
import { LinearProgress, Box } from '@mui/material';
import { styled } from '@mui/material/styles';

// Barre de progression personnalisée
const StyledLinearProgress = styled(LinearProgress)(({ theme }) => ({
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: 3,
    zIndex: 1200,
    '& .MuiLinearProgress-bar': {
        backgroundColor: theme.palette.primary.main,
    },
}));

const ScrollProgressBar = () => {
    const [scrollProgress, setScrollProgress] = useState(0);

    const handleScroll = () => {
        const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
        const totalScroll = scrollTop;
        const height = scrollHeight - clientHeight;
        const progress = (totalScroll / height) * 100;
        setScrollProgress(progress);
    };

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <Box>
            <StyledLinearProgress sx={{
                height : 10
            }} variant="determinate" value={scrollProgress} />
        </Box>
    );
};

export default ScrollProgressBar;
