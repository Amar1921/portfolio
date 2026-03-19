// hooks/useApiWithRateLimit.js
import {useDispatch} from 'react-redux';
import axios from 'axios';
import {updateRateLimiter} from "@/redux/features/dashboardSlice.js";

const useApiWithRateLimit = () => {
    const dispatch = useDispatch();

    const apiCall = async (url, options = {}) => {
        try {
            return await axios({
                url,
                ...options
            });
        } catch (error) {
            if (error.response?.status === 429) {
                const blockedUntil = new Date(Date.now() + 180000).toISOString();
                localStorage.setItem('blockedUntil', blockedUntil);
                localStorage.setItem('cooldownTimeLeft', '180');

                dispatch(updateRateLimiter({
                    state: true,
                    timeLeft: 180,
                    blockedUntil: blockedUntil,
                    message: error.response?.data?.message || 'Trop de requêtes'
                }));
            }
            throw error;
        }
    };

    return { apiCall };
};

export default useApiWithRateLimit;