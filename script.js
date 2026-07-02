// --- 1. DOM-Elemente und Spielzustand ---
const colorDisplays = document.querySelectorAll('.color-display');
const colorLists = document.querySelectorAll('.color-list');
const colorOptions = document.querySelectorAll('.color-option');
const guessesContainer = document.querySelector('#guesses');
const resultDisplay = document.querySelector('#result');
const helpBtn = document.querySelector('#help-btn');

const AVAILABLE_COLORS = ['red', 'blue', 'green', 'yellow', 'brown'];
let secretCode = [];
let currentRound = 1;
let currentGuess = [null, null, null, null]; 

// --- 2. Initialisierung des Spiels ---
function initGame() {
    guessesContainer.innerHTML = ''; // Oben startet das Feld komplett leer
    resultDisplay.innerHTML = '';
    currentRound = 1;

    // Geheimcode generieren
    secretCode = [];
    for (let i = 0; i < 4; i++) {
        const randomIndex = Math.floor(Math.random() * AVAILABLE_COLORS.length);
        secretCode.push(AVAILABLE_COLORS[randomIndex]);
    }
    
    console.log(" Geheimcode (Entwickler-Cheat):", secretCode); 

    resetSelectionRow();
    
    if (helpBtn) helpBtn.disabled = false;
    document.querySelector('#submit-guess').disabled = false;
}

// KORREKTUR: Macht die Knöpfe unten weiß UND gibt ihnen einen sichtbaren grauen Rand!
function resetSelectionRow() {
    currentGuess = [null, null, null, null];
    colorDisplays.forEach(display => {
        display.style.backgroundColor = '#ffffff'; // Weißer Kern
        display.style.border = '2px solid #ccc';     // KORREKTUR: Macht den Kreis auf weißem Grund sichtbar!
    });
}

// --- 3. Event Listener für die UI-Steuerung ---
colorDisplays.forEach((display, index) => {
    display.addEventListener('click', () => {
        colorLists[index].classList.toggle('show');
    });
});

colorOptions.forEach(option => {
    option.addEventListener('click', () => {
        const color = option.dataset.color;
        const parentList = option.parentNode;
        const allLists = Array.from(colorLists);
        const slotIndex = allLists.indexOf(parentList);

        if (slotIndex !== -1) {
            if (color) {
                currentGuess[slotIndex] = color;
                parentList.previousElementSibling.style.backgroundColor = color;
                parentList.previousElementSibling.style.border = `2px solid ${color}`; // Rand anpassen
            } else {
                currentGuess[slotIndex] = null;
                parentList.previousElementSibling.style.backgroundColor = '#ffffff';
                parentList.previousElementSibling.style.border = '2px solid #ccc'; // Zurück zu Grau
            }
            parentList.classList.toggle('show');
        }
    });
});

// --- 4. Hilfefunktion ---
if (helpBtn) {
    helpBtn.addEventListener('click', giveHelpHint);
}

function giveHelpHint() {
    let validHints = [];
    for (let i = 0; i < 4; i++) {
        if (secretCode[i] !== currentGuess[i]) {
            validHints.push(secretCode[i]);
        }
    }

    if (validHints.length === 0) {
        resultDisplay.textContent = " Du hast bereits gute Farben gewählt! Drücke auf 'Submit Guess'.";
        resultDisplay.style.color = "blue";
        return;
    }

    const randomIndex = Math.floor(Math.random() * validHints.length);
    const tipColor = validHints[randomIndex];

    const colorTranslation = {
        'red': 'Rot', 'blue': 'Blau', 'green': 'Grün', 'yellow': 'Gelb', 'brown': 'Braun'
    };
    const colorNameDe = colorTranslation[tipColor] || tipColor;

    resultDisplay.textContent = ` Tipp: Die Farbe "${colorNameDe}" ist im Code, aber noch nicht an der richtigen Position!`;
    resultDisplay.style.color = "#d35400";
}

// --- 5. Spielzug absenden (Fügt exakt EINE neue Reihe oben hinzu) ---
document.querySelector('#submit-guess').addEventListener('click', submitGuess);

function submitGuess() {
    if (currentGuess.includes(null)) {
        alert('Bitte wähle für alle 4 Positionen eine Farbe aus!');
        return;
    }

    // 1. Berechnung (Schwarz / Weiß)
    let black = 0;
    let white = 0;
    let secretUsed = [false, false, false, false];
    let guessUsed = [false, false, false, false];

    for (let i = 0; i < 4; i++) {
        if (currentGuess[i] === secretCode[i]) {
            black++;
            secretUsed[i] = true;
            guessUsed[i] = true;
        }
    }

    for (let i = 0; i < 4; i++) {
        if (!guessUsed[i]) {
            for (let j = 0; j < 4; j++) {
                if (!secretUsed[j] && currentGuess[i] === secretCode[j]) {
                    white++;
                    secretUsed[j] = true;
                    break;
                }
            }
        }
    }

    // 2. Neue Reihe oben hinzufügen
    const row = document.createElement('div');
    row.classList.add('guess-row');

    const indexNum = document.createElement('div');
    indexNum.classList.add('index-number');
    indexNum.textContent = currentRound;
    row.appendChild(indexNum);

    currentGuess.forEach(color => {
        const item = document.createElement('div');
        item.classList.add('guess-item');
        item.setAttribute('data-color', color);
        row.appendChild(item);
    });

    const resultContainer = document.createElement('div');
    resultContainer.classList.add('guess-result');

    for (let i = 0; i < black; i++) {
        const pin = document.createElement('div');
        pin.classList.add('guess-result-item');
        pin.setAttribute('data-color', 'black');
        resultContainer.appendChild(pin);
    }

    for (let i = 0; i < white; i++) {
        const pin = document.createElement('div');
        pin.classList.add('guess-result-item');
        pin.setAttribute('data-color', 'white');
        resultContainer.appendChild(pin);
    }

    const remaining = 4 - (black + white);
    for (let i = 0; i < remaining; i++) {
        const pin = document.createElement('div');
        pin.classList.add('guess-result-item');
        resultContainer.appendChild(pin);
    }

    row.appendChild(resultContainer);
    guessesContainer.appendChild(row);

    // 3. Spielende überprüfen
    if (black === 4) {
        resultDisplay.textContent = `Gewonnen! Du hast den Code geknackt! `;
        resultDisplay.style.color = 'green';
        document.querySelector('#submit-guess').disabled = true;
        if (helpBtn) helpBtn.disabled = true;
        return;
    }

    currentRound++;
    resetSelectionRow(); // Setzt die Auswahlknöpfe unten wieder auf Weiß mit grauer Linie zurück
}

// Spiel starten
window.addEventListener('DOMContentLoaded', initGame);