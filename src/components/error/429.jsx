import {createRoot} from "react-dom/client";
import React, { useState, useEffect } from 'react';

// Traductions
const translations = {
    fr: {
        title: "Trop de requêtes",
        message: "Vous avez atteint la limite de 5 requêtes toutes les 3 minutes.",
        details: "Cette limitation protège notre serveur contre les abus. Merci de votre compréhension.",
        cooldown: "Réessayez dans :",
        retry: "Réessayer"
    },
    en: {
        title: "Too Many Requests",
        message: "You have reached the limit of 5 requests every 3 minutes.",
        details: "This limitation protects our server from abuse. Thank you for your understanding.",
        cooldown: "Retry in:",
        retry: "Retry"
    },
    it: {
        title: "Troppe Richieste",
        message: "Hai raggiunto il limite di 5 richieste ogni 3 minuti.",
        details: "Questa limitazione protegge il nostro server dagli abusi. Grazie per la comprensione.",
        cooldown: "Riprova tra:",
        retry: "Riprova"
    }
};

const TooManyRequestsPage = () => {
    // État pour la langue sélectionnée
    const [language, setLanguage] = useState('fr');
    // État pour le temps restant (3 minutes = 180 secondes)
    const [timeLeft, setTimeLeft] = useState(() => {
        // Récupérer le temps restant depuis localStorage ou utiliser 180s par défaut
        const savedTime = localStorage.getItem('cooldownTimeLeft');
        return savedTime ? parseInt(savedTime) : 180;
    });
    // État pour afficher ou non le bouton de réessai
    const [showRetryButton, setShowRetryButton] = useState(timeLeft <= 0);

    // Effet pour le compte à rebours
    useEffect(() => {
        // Si le temps est écoulé, on ne fait rien
        if (timeLeft <= 0) {
            setShowRetryButton(true);
            return;
        }

        // Configurer l'intervalle
        const timer = setInterval(() => {
            setTimeLeft(prevTime => {
                const newTime = prevTime - 1;

                // Sauvegarder dans localStorage
                localStorage.setItem('cooldownTimeLeft', newTime.toString());

                // Si le temps est écoulé
                if (newTime <= 0) {
                    clearInterval(timer);
                    setShowRetryButton(true);
                    localStorage.removeItem('cooldownTimeLeft');
                    return 0;
                }

                return newTime;
            });
        }, 1000);

        // Nettoyer l'intervalle lors du démontage du composant
        return () => clearInterval(timer);
    }, []);

    // Formater le temps en MM:SS
    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    // Calculer le pourcentage de progression
    const progressPercent = (timeLeft / 180) * 100;

    // Gérer le changement de langue
    const handleLanguageChange = (lang) => {
        setLanguage(lang);
    };

    // Gérer le clic sur le bouton de réessai
    const handleRetry = () => {
        window.location.reload();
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
                <p style={styles.p}>{translations[language].message}</p>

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
                            width: `${progressPercent}%`,
                            transition: timeLeft === 180 ? 'none' : 'width 1s linear'
                        }}
                        id="progressBar"
                    />
                </div>

                {/* Sélecteur de langue */}
                <div style={styles.languageSelector}>
                    <button
                        style={language === 'fr' ? styles.activeLanguageButton : styles.languageButton}
                        onClick={() => handleLanguageChange('fr')}
                    >
                        FR
                    </button>
                    <button
                        style={language === 'en' ? styles.activeLanguageButton : styles.languageButton}
                        onClick={() => handleLanguageChange('en')}
                    >
                        EN
                    </button>
                    <button
                        style={language === 'it' ? styles.activeLanguageButton : styles.languageButton}
                        onClick={() => handleLanguageChange('it')}
                    >
                        IT
                    </button>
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
          @keyframes rotate {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
            </style>
        </div>
    );
};

// Styles
const styles = {
    root:{
        background: 'linear-gradient(135deg, #3a86ff, #ff3a3a)',
        backgroundSize: '400% 400%',
        animation: 'gradient 15s ease infinite',
        height: '100vh',
        width: '100vw',
        overflow: 'hidden',
        position: 'fixed',
        top: 0,
        left: 0,
    },
    html:{
        backgroundSize: '400% 400%',
        background: 'rgba(43, 45, 66, 0.8)',
        animation: 'gradient 15s ease infinite',
        height: '100vh',
        width: '100vw',
        overflow: 'hidden',
        position: 'fixed',
        margin: 0,
        padding: 0,
        boxSizing: 'border-box'
    },
    body: {
        fontFamily: "'Poppins', sans-serif",
        backgroundColor: '#2b2d42',
        color: '#f8f9fa',
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        margin: 0,
        padding: 0,
        boxSizing: 'border-box'
    },
    errorContainer: {
        textAlign: 'center',
        maxWidth: '600px',
        // padding: '2rem',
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



const root = createRoot(document.getElementById("root"));

root.render(<TooManyRequestsPage/>)