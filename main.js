// main.js - Hauptmodul
//
// Dieses Modul verbindet die verschiedenen Module miteinander
// und koordiniert die Anwendungslogik.

// Funktion aus ui.js importieren
import { showMessage } from './ui.js';

// Warten bis DOM vollständig geladen ist
document.addEventListener('DOMContentLoaded', () => {
    // Button-Element aus DOM holen
    const button = document.querySelector('#clickButton');
    
    // Event-Listener für Button-Klick hinzufügen
    button.addEventListener('click', () => {
        // Nachricht über importierte Funktion anzeigen
        showMessage('Module helfen, JavaScript-Projekte sauber zu strukturieren.');
    });
});
