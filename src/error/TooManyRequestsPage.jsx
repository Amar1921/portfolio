// components/TooManyRequestsPage.jsx
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useDispatch } from 'react-redux';
import {clearRateLimiter} from "@/redux/features/dashboardSlice.js";

// Traductions (inchangées)
const translations = {
    fr: {
        title: "Trop de requêtes",
        message: "Vous avez atteint la limite de requêtes.",
        details: "Cette limitation protège notre serveur contre les abus. Merci de votre compréhension.",
        cooldown: "Réessayez dans :",
        retry: "Réessayer"
    },
    en: {
        title: "Too Many Requests",
        message: "You have reached the request limit.",
        details: "This limitation protects our server from abuse. Thank you for your understanding.",
        cooldown: "Retry in:",
        retry: "Retry"
    },
    it: {
        title: "Troppe Richieste",
        message: "Hai raggiunto il limite di richieste.",
        details: "Questa limitazione protegge il nostro server dagli abusi. Grazie per la comprensione.",
        cooldown: "Riprova tra:",
        retry: "Riprova"
    }
};

const TooManyRequestsPage = ({ timeLeft: initialTimeLeft = 0, message = "" }) => {
    const dispatch = useDispatch();
    const [language, setLanguage] = useState(() => {
        try {
            return localStorage.getItem('langue') || 'fr';
        } catch {
            return 'fr';
        }
    });

    // Utiliser directement la prop timeLeft sans timer interne
    const [timeLeft, setTimeLeft] = useState(initialTimeLeft);
    const [showRetryButton, setShowRetryButton] = useState(initialTimeLeft <= 0);

    // Mettre à jour timeLeft quand la prop change
    useEffect(() => {
        setTimeLeft(initialTimeLeft);
        setShowRetryButton(initialTimeLeft <= 0);
    }, [initialTimeLeft]);

    // Écouter les changements dans localStorage pour rester synchronisé
    useEffect(() => {
        const handleStorageChange = () => {
            try {
                const savedTimeLeft = localStorage.getItem('cooldownTimeLeft');
                if (savedTimeLeft) {
                    const newTime = parseInt(savedTimeLeft, 10);
                    if (!isNaN(newTime)) {
                        setTimeLeft(newTime);
                        setShowRetryButton(newTime <= 0);
                    }
                }
            } catch (error) {
                console.error('Erreur lors de la lecture du localStorage:', error);
            }
        };

        window.addEventListener('storage', handleStorageChange);

        // Vérifier immédiatement
        handleStorageChange();

        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
    }, []);

    // Formater le temps en MM:SS
    const formatTime = useCallback((seconds) => {
        const mins = Math.floor(Math.max(0, seconds) / 60);
        const secs = Math.max(0, seconds) % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }, []);

    // Calculer le pourcentage de progression
    const progressPercent = useMemo(() => {
        if (initialTimeLeft <= 0) return 0;
        return Math.min(100, Math.max(0, (timeLeft / initialTimeLeft) * 100));
    }, [timeLeft, initialTimeLeft]);

    // Gérer le changement de langue
    const handleLanguageChange = useCallback((lang) => {
        setLanguage(lang);
        try {
            localStorage.setItem('langue', lang);
        } catch (error) {
            console.error('Erreur lors du changement de langue:', error);
        }
    }, []);

    // Gérer le clic sur le bouton de réessai
    const handleRetry = useCallback(() => {
        dispatch(clearRateLimiter());
        window.location.reload();
    }, [dispatch]);

    // Styles (inchangés)
    const styles = {
        body: {
            fontFamily: "'Poppins', sans-serif",
            background: 'linear-gradient(135deg, #3a86ff, #ff3a3a)',
            backgroundSize: '400% 400%',
            animation: 'gradient 15s ease infinite',
            color: '#f8f9fa',
            height: '100vh',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            overflow: 'hidden',
            margin: 0,
            padding: 0,
            boxSizing: 'border-box',
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw'
        },
        errorContainer: {
            textAlign: 'center',
            maxWidth: '600px',
            padding: '2rem',
            background: 'rgba(43, 45, 66, 0.8)',
            borderRadius: '15px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            position: 'relative',
            overflow: 'hidden',
            zIndex: 1
        },
        h1: {
            fontSize: '5rem',
            color: '#ff3a3a',
            marginBottom: '1rem',
            textShadow: '0 0 10px rgba(255, 58, 58, 0.5)'
        },
        h2: {
            fontSize: '2rem',
            marginBottom: '1.5rem'
        },
        p: {
            fontSize: '1.1rem',
            marginBottom: '2rem',
            lineHeight: '1.6'
        },
        btn: {
            padding: '0.8rem 2rem',
            background: '#3a86ff',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '50px',
            fontWeight: '600',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 15px rgba(58, 134, 255, 0.4)',
            border: 'none',
            cursor: 'pointer',
            fontSize: '1rem',
            marginTop: '1rem'
        },
        errorDetails: {
            marginTop: '2rem',
            padding: '1rem',
            background: 'rgba(255, 58, 58, 0.1)',
            borderRadius: '8px',
            borderLeft: '4px solid #ff3a3a'
        },
        cooldownTimer: {
            fontSize: '1.5rem',
            margin: '1rem 0',
            color: '#3a86ff',
            fontWeight: '600'
        },
        progressBar: {
            width: '100%',
            height: '8px',
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '4px',
            margin: '1rem 0',
            overflow: 'hidden'
        },
        progress: {
            height: '100%',
            background: '#3a86ff',
            transition: 'width 1s linear'
        },
        particles: {
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: -2
        },
        particle: {
            position: 'absolute',
            background: 'rgba(255, 255, 255, 0.5)',
            borderRadius: '50%',
            pointerEvents: 'none'
        },
        languageSelector: {
            marginTop: '1rem',
            display: 'flex',
            justifyContent: 'center',
            gap: '0.5rem'
        },
        languageButton: {
            padding: '0.3rem 0.8rem',
            background: 'transparent',
            color: '#f8f9fa',
            border: '1px solid #f8f9fa',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
        },
        activeLanguageButton: {
            padding: '0.3rem 0.8rem',
            background: '#3a86ff',
            color: 'white',
            border: '1px solid #3a86ff',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
        }
    };

    return (
        <div style={styles.body}>
            {/* Particules */}
            <div style={styles.particles} id="particles">
                {[...Array(30)].map((_, i) => {
                    const size = Math.random() * 5 + 2;
                    const posX = Math.random() * 100;
                    const posY = Math.random() * 100;
                    const delay = Math.random() * 5;
                    const duration = Math.random() * 10 + 10;

                    return (
                        <div
                            key={i}
                            style={{
                                ...styles.particle,
                                width: `${size}px`,
                                height: `${size}px`,
                                left: `${posX}%`,
                                top: `${posY}%`,
                                opacity: Math.random() * 0.5 + 0.1,
                                animation: `float ${duration}s ease-in-out ${delay}s infinite alternate`
                            }}
                        />
                    );
                })}
            </div>

            {/* Conteneur principal */}
            <div style={styles.errorContainer}>
                <h1 style={styles.h1}>429</h1>
                <h2 style={styles.h2}>{translations[language].title}</h2>
                <p style={styles.p}>{message || translations[language].message}</p>

                <div style={styles.errorDetails}>
                    <p style={styles.p}>{translations[language].details}</p>
                </div>

                <div style={styles.cooldownTimer}>
                    {translations[language].cooldown} <span id="countdown">{formatTime(timeLeft)}</span>
                </div>

                <div style={styles.progressBar}>
                    <div
                        style={{
                            ...styles.progress,
                            width: `${progressPercent}%`
                        }}
                        id="progressBar"
                    />
                </div>

                {/* Sélecteur de langue */}
                <div style={styles.languageSelector}>
                    {['fr', 'en', 'it'].map(lang => (
                        <button
                            key={lang}
                            style={language === lang ? styles.activeLanguageButton : styles.languageButton}
                            onClick={() => handleLanguageChange(lang)}
                        >
                            {lang.toUpperCase()}
                        </button>
                    ))}
                </div>

                {showRetryButton && (
                    <button
                        style={styles.btn}
                        id="retryButton"
                        onClick={handleRetry}
                    >
                        {translations[language].retry}
                    </button>
                )}
            </div>

            {/* Styles CSS pour les animations */}
            <style>
                {`
                    @keyframes float {
                        0% { transform: translateY(0) translateX(0); }
                        50% { transform: translateY(-20px) translateX(10px); }
                        100% { transform: translateY(0) translateX(0); }
                    }
                    @keyframes gradient {
                        0% { background-position: 0% 50%; }
                        50% { background-position: 100% 50%; }
                        100% { background-position: 0% 50%; }
                    }
                `}
            </style>
        </div>
    );
};

export default TooManyRequestsPage;