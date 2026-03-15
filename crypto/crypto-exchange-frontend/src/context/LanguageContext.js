import React, { createContext, useState, useContext, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};

// Translation dictionary
const translations = {
  en: {
    // Navigation
    overview: 'Overview',
    deposit: 'Deposit',
    withdraw: 'Withdraw',
    transfer: 'Transfer',
    swap: 'Swap',
    staking: 'Staking',
    history: 'History',
    
    // Wallet
    wallet: 'Wallet',
    totalBalance: 'Total Balance',
    availableBalance: 'Available Balance',
    manageAssets: 'Manage your crypto assets',
    
    // Actions
    buy: 'Buy',
    sell: 'Sell',
    send: 'Send',
    receive: 'Receive',
    
    // Common
    cancel: 'Cancel',
    confirm: 'Confirm',
    save: 'Save',
    close: 'Close',
    search: 'Search',
    filter: 'Filter',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success'
  },
  es: {
    // Navigation
    overview: 'Resumen',
    deposit: 'Depositar',
    withdraw: 'Retirar',
    transfer: 'Transferir',
    swap: 'Intercambiar',
    staking: 'Staking',
    history: 'Historial',
    
    // Wallet
    wallet: 'Billetera',
    totalBalance: 'Saldo Total',
    availableBalance: 'Saldo Disponible',
    manageAssets: 'Administra tus activos cripto',
    
    // Actions
    buy: 'Comprar',
    sell: 'Vender',
    send: 'Enviar',
    receive: 'Recibir',
    
    // Common
    cancel: 'Cancelar',
    confirm: 'Confirmar',
    save: 'Guardar',
    close: 'Cerrar',
    search: 'Buscar',
    filter: 'Filtrar',
    loading: 'Cargando...',
    error: 'Error',
    success: 'Éxito'
  },
  fr: {
    // Navigation
    overview: 'Aperçu',
    deposit: 'Dépôt',
    withdraw: 'Retrait',
    transfer: 'Transfert',
    swap: 'Échanger',
    staking: 'Staking',
    history: 'Historique',
    
    // Wallet
    wallet: 'Portefeuille',
    totalBalance: 'Solde Total',
    availableBalance: 'Solde Disponible',
    manageAssets: 'Gérez vos actifs crypto',
    
    // Actions
    buy: 'Acheter',
    sell: 'Vendre',
    send: 'Envoyer',
    receive: 'Recevoir',
    
    // Common
    cancel: 'Annuler',
    confirm: 'Confirmer',
    save: 'Enregistrer',
    close: 'Fermer',
    search: 'Rechercher',
    filter: 'Filtrer',
    loading: 'Chargement...',
    error: 'Erreur',
    success: 'Succès'
  },
  de: {
    // Navigation
    overview: 'Übersicht',
    deposit: 'Einzahlen',
    withdraw: 'Abheben',
    transfer: 'Übertragen',
    swap: 'Tauschen',
    staking: 'Staking',
    history: 'Verlauf',
    
    // Wallet
    wallet: 'Wallet',
    totalBalance: 'Gesamtsaldo',
    availableBalance: 'Verfügbarer Saldo',
    manageAssets: 'Verwalten Sie Ihre Krypto-Assets',
    
    // Actions
    buy: 'Kaufen',
    sell: 'Verkaufen',
    send: 'Senden',
    receive: 'Empfangen',
    
    // Common
    cancel: 'Abbrechen',
    confirm: 'Bestätigen',
    save: 'Speichern',
    close: 'Schließen',
    search: 'Suchen',
    filter: 'Filtern',
    loading: 'Laden...',
    error: 'Fehler',
    success: 'Erfolg'
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('language') || 'en';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.setAttribute('lang', language);
  }, [language]);

  const t = (key) => {
    return translations[language]?.[key] || translations.en[key] || key;
  };

  const changeLanguage = (lang) => {
    if (translations[lang]) {
      setLanguage(lang);
    }
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
