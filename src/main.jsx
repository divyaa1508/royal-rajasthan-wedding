import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/gloock/400.css';
import '@fontsource/rasa/400.css';
import '@fontsource/rasa/500.css';
import '@fontsource/rasa/600.css';
import '@fontsource/rasa/700.css';
import '@fontsource/rasa/400-italic.css';
import '@fontsource/kumar-one/400.css';
import '@fontsource/rozha-one/400.css';
import '@fontsource/tiro-devanagari-hindi/400.css';
import './styles.css';
import { LangProvider } from './i18n';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LangProvider>
      <App />
    </LangProvider>
  </React.StrictMode>,
);
