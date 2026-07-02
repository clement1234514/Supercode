#  Supercode (Mastermind Spiel)

Willkommen bei **Supercode**, einer modernen JavaScript-Adaption des klassischen Logik- und Codeknacker-Spiels **Mastermind**. Deine Mission ist es, einen geheimen 4-stelligen Farbcode zu entschlüsseln, der vom Computer zufällig generiert wird.

---

##  Features

* **Zufälliger Geheimcode:** Der Code wird bei jedem Spielstart neu generiert[cite: 2]. Farben können sich dabei auch wiederholen[cite: 2], was das Spiel besonders spannend macht!
* **Intuitive UI-Steuerung:** Wähle deine Farben ganz einfach über interaktive, kreisförmige Dropdown-Menüs aus[cite: 2, 3].
* **Fortschrittshistorie:** Deine vergangenen Versuche werden Reihe für Reihe übersichtlich aufgelistet[cite: 2, 3], damit du deine Logik Schritt für Schritt verfeinern kannst.
* **Integrierte Hilfefunktion (Tipp-Button):** Steckst du mal fest? Der "Hilfe"-Button gibt dir einen nützlichen Hinweis auf Deutsch über eine Farbe, die sich im Code befindet, aber noch nicht am richtigen Platz ist[cite: 2, 3].
* **Schickes, minimalistisches Design:** Ein sauber zentriertes Spielfeld mit ansprechenden CSS-Animationen und klaren Farbelementen[cite: 4].

---

##  Spielregeln

Für jeden abgegebenen Versuch erhältst du auf der rechten Seite Feedback in Form von kleinen Kontrollstiften (Pins)[cite: 2, 3, 4]:

| Feedback-Pin | Bedeutung |
| :--- | :--- |
| ** Schwarzer Pin** | Eine deiner gewählten Farben ist **richtig** und steht bereits an der **richtigen Position**[cite: 2, 4]. |
| ** Weißer Pin** | Eine deiner Farben ist **im Geheimcode enthalten**, steht aber noch an der **falschen Position**[cite: 2, 4]. |
| ** Grauer / Leerer Pin** | Diese Farbe ist **überhaupt nicht** im Geheimcode vorhanden[cite: 2, 4]. |

>  **Wichtig:** Die Reihenfolge der Feedback-Pins entspricht *nicht* der Reihenfolge deiner eingegebenen Farben! Du musst selbst durch Logik herausfinden, welcher Pin zu welcher Farbe gehört.

---

##  Projektstruktur

Das Spiel besteht aus den folgenden drei Hauptdateien:

* `index.html`: Definiert die Struktur des Spielfelds, die Historie der Runden und die Eingabeleiste für die Farbauswahl[cite: 3].
* `style.css`: Holt das Design heraus – zuständig für das Layout, die Zentrierung des Boards und die dynamische Einfärbung der Kreise via HTML5-`data-color`-Attributen[cite: 4].
* `script.js`: Das Gehirn des Spiels. Hier läuft die komplette Logik (Generierung des Codes, Berechnung von Schwarz/Weiß-Pins, Steuerung der UI-Menüs und die Hilfefunktion)[cite: 2, 3].

---

##  Spiel starten

1. Lade die Dateien `index.html`, `style.css` und `script.js` herunter und speichere sie zusammen in **einem** gemeinsamen Ordner[cite: 3].
2. Mache einen Doppelklick auf die `index.html`, um das Spiel direkt in deinem Lieblings-Webbrowser zu öffnen[cite: 3].
3. *Entwickler-Tipp (Cheat):* Wenn du die Entwicklerkonsole deines Browsers öffnest (`F12` oder `Rechtsklick -> Untersuchen -> Konsole`), kannst du den generierten Geheimcode direkt sehen, um das Spiel zu testen[cite: 2]!
Der link zum Github: https://clement1234514.me/Supercode/

---

##  Verfügbare Farben

Das Spiel arbeitet mit einem Pool aus **5 verschiedenen Farben**[cite: 2]:
* 🔴 Rot (*red*)[cite: 2, 3, 4]
* 🔵 Blau (*blue*)[cite: 2, 3, 4]
* 🟢 Grün (*green*)[cite: 2, 3, 4]
* 🟡 Gelb (*yellow*)[cite: 2, 3, 4]
* 🟤 Braun (*brown*)[cite: 2, 3, 4]
