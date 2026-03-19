// src/utils/safeUtils.jsx
import _ from 'lodash';

// Sécuriser l'accès aux propriétés d'objets
export const safeGet = (object, path, defaultValue = null) => {
    return _.get(object, path, defaultValue);
};

// Sécuriser les tableaux
export const safeMap = (array, callback, defaultValue = []) => {
    if (!_.isArray(array)) return defaultValue;
    return _.map(array, callback);
};

// Sécuriser les fonctions
export const safeCall = (fn, ...args) => {
    if (!_.isFunction(fn)) return null;
    try {
        return fn(...args);
    } catch (error) {
        console.warn('Function call failed:', error);
        return null;
    }
};

// Sécuriser les chaînes
export const safeString = (value, defaultValue = '') => {
    return _.isString(value) ? value : defaultValue;
};

// Sécuriser les nombres
export const safeNumber = (value, defaultValue = 0) => {
    return _.isNumber(value) ? value : defaultValue;
};

// Sécuriser les booléens
export const safeBoolean = (value, defaultValue = false) => {
    return _.isBoolean(value) ? value : defaultValue;
};

// Sécuriser les dates
export const safeDate = (value, defaultValue = new Date()) => {
    try {
        return _.isDate(value) ? value : new Date(value);
    } catch {
        return defaultValue;
    }
};

// Sécuriser les composants avec gestion d'erreurs
export const withErrorBoundary = (Component, fallback = null) => {
    return (props) => {
        try {
            return Component(props);
        } catch (error) {
            console.error('Component error:', error);
            return fallback || <div>Erreur de rendu</div>
        }
    };
};