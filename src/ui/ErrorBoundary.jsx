// src/components/common/ErrorBoundary.jsx
import React, { Component } from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = {
            hasError: false,
            error: null,
            errorInfo: null
        };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error('ErrorBoundary caught an error:', error, errorInfo);
        this.setState({ errorInfo });

        // Vous pouvez envoyer l'erreur à un service de tracking ici
        // Sentry.captureException(error, { extra: errorInfo });
    }

    handleRefresh = () => {
        window.location.reload();
    };

    handleGoHome = () => {
        window.location.href = '/';
    };

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
                    <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-6 md:p-8">
                        <div className="text-center">
                            <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                                <AlertTriangle className="text-red-600" size={32} />
                            </div>

                            <h2 className="text-2xl font-bold text-gray-900 mb-2">
                                Oups ! Une erreur est survenue
                            </h2>

                            <p className="text-gray-600 mb-6">
                                Désolé, quelque chose s'est mal passé. Notre équipe a été notifiée.
                            </p>

                            {process.env.NODE_ENV === 'development' && this.state.error && (
                                <div className="mb-6 p-4 bg-red-50 rounded-lg text-left">
                                    <p className="text-sm font-medium text-red-800 mb-2">
                                        Détails de l'erreur (développement) :
                                    </p>
                                    <code className="text-xs text-red-700 whitespace-pre-wrap">
                                        {this.state.error.toString()}
                                    </code>
                                </div>
                            )}

                            <div className="space-y-3">
                                <button
                                    onClick={this.handleRefresh}
                                    className="w-full inline-flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                                >
                                    <RefreshCw size={18} className="mr-2" />
                                    Rafraîchir la page
                                </button>

                                <button
                                    onClick={this.handleGoHome}
                                    className="w-full inline-flex items-center justify-center px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
                                >
                                    <Home size={18} className="mr-2" />
                                    Retour à l'accueil
                                </button>
                            </div>

                            <div className="mt-6 pt-6 border-t border-gray-200">
                                <p className="text-sm text-gray-500">
                                    Si le problème persiste, contactez le support technique.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
