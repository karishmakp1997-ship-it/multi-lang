import React from "react";
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n';
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import "./styles.css";

function AppContent() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
    </div>
  );
}

function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <AppContent />
    </I18nextProvider>
  );
}

export default App;
