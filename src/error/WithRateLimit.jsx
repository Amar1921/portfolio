// components/WithRateLimit.jsx
import React, { useEffect, useState, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { clearRateLimiter, selectRateLimiter, updateRateLimiter } from "@/redux/features/dashboardSlice.js";
import TooManyRequestsPage from "@/error/TooManyRequestsPage.jsx";

const WithRateLimit = (WrappedComponent) => {
    return function RateLimitProtected(props) {
        const dispatch = useDispatch();
        const rateLimiter = useSelector(selectRateLimiter);
        const [timeLeft, setTimeLeft] = useState(rateLimiter.timeLeft || 0);

        // Vérifier le stockage local au chargement
        const checkRateLimit = useCallback(() => {
            try {
                const blockedUntil = localStorage.getItem('blockedUntil');
                const savedTimeLeft = localStorage.getItem('cooldownTimeLeft');

                if (blockedUntil) {
                    const blockedDate = new Date(blockedUntil);
                    const now = new Date();

                    if (blockedDate > now) {
                        // Utiliser d'abord savedTimeLeft, sinon calculer
                        let calculatedTimeLeft = savedTimeLeft
                            ? parseInt(savedTimeLeft, 10)
                            : Math.ceil((blockedDate - now) / 1000);

                        // Valider que le temps restant est positif et cohérent
                        if (!isNaN(calculatedTimeLeft) && calculatedTimeLeft > 0) {
                            dispatch(updateRateLimiter({
                                state: true,
                                timeLeft: calculatedTimeLeft,
                                blockedUntil: blockedUntil
                            }));
                            setTimeLeft(calculatedTimeLeft);
                            return;
                        }
                    }

                    // Nettoyer si le temps est écoulé ou invalide
                    localStorage.removeItem('blockedUntil');
                    localStorage.removeItem('cooldownTimeLeft');
                    dispatch(clearRateLimiter());
                }
            } catch (error) {
                console.error('Erreur lors de la vérification du rate limit:', error);
            }
        }, [dispatch]);

        useEffect(() => {
            checkRateLimit();
        }, [checkRateLimit]);

        // Gérer le timer du rate limiter - UNIQUEMENT mettre à jour le state, pas l'afficher
        useEffect(() => {
            let timer = null;

            if (rateLimiter.state && rateLimiter.timeLeft > 0) {
                setTimeLeft(rateLimiter.timeLeft);

                timer = setInterval(() => {
                    setTimeLeft(prev => {
                        const newTime = prev - 1;

                        // Mettre à jour le localStorage
                        try {
                            localStorage.setItem('cooldownTimeLeft', newTime.toString());
                        } catch (error) {
                            console.error('Erreur lors de l\'écriture dans localStorage:', error);
                        }

                        // Mettre à jour Redux
                        dispatch(updateRateLimiter({ timeLeft: newTime }));

                        if (newTime <= 0) {
                            clearInterval(timer);
                            try {
                                localStorage.removeItem('blockedUntil');
                                localStorage.removeItem('cooldownTimeLeft');
                            } catch (error) {
                                console.error('Erreur lors du nettoyage du localStorage:', error);
                            }
                            dispatch(clearRateLimiter());
                        }

                        return newTime;
                    });
                }, 1000);
            }

            return () => {
                if (timer) {
                    clearInterval(timer);
                }
            };
        }, [rateLimiter.state, rateLimiter.timeLeft, dispatch]);

        // Si le rate limiter est actif, afficher la page 429 avec le timeLeft actuel
        if (rateLimiter.state) {
            return <TooManyRequestsPage timeLeft={timeLeft} />;
        }

        // Sinon, afficher le composant normal
        return <WrappedComponent {...props} />;
    };
};

export default WithRateLimit;