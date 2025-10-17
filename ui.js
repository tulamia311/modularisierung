// ui.js - UI-Modul für DOM-Manipulation
// 
// Dieses Modul ist verantwortlich für alle Darstellungslogik.
// Es kennt nur das DOM, keine Geschäftslogik.

/**
 * Zeigt eine Nachricht im <p>-Element an
 * @param {string} text - Der anzuzeigende Text
 */
export function showMessage(text) {
    // Element aus dem DOM holen
    const messageElement = document.querySelector('#message');
    
    // Text in das Element schreiben
    messageElement.textContent = text;
    
    // Optional: Sichtbarkeitsklasse hinzufügen für Animation
    messageElement.classList.add('visible');
}
