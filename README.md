# ChatJo - KI-gestützter ChatBot für www.jochenkootz.de

**Version 1.0.0**

## Inhaltsverzeichnis

1.  [Projektübersicht](#projektübersicht)
2.  [Features](#features)
3.  [Technische Architektur](#technische-architektur)
4.  [Verzeichnisstruktur](#verzeichnisstruktur)
5.  [Einrichtung und lokale Ausführung](#einrichtung-und-lokale-ausführung)
6.  [Deployment (Bereitstellung)](#deployment-bereitstellung)
7.  [Integration in Ihre Website](#integration-in-ihre-website)
8.  [Konfiguration und Anpassung](#konfiguration-und-anpassung)

---

## 1. Projektübersicht

ChatJo ist ein maßgeschneiderter, KI-gestützter ChatBot, der entwickelt wurde, um die Website [www.jochenkootz.de](https://www.jochenkootz.de) zu bereichern. Er dient als primärer Ansprechpartner für Besucher, beantwortet Fragen zu den Angeboten von Prof. Dr. Jochen Kootz und fungiert als hybrider Partner für die berufliche Neuorientierung.

Der Bot nutzt die leistungsstarke OpenAI GPT-Technologie, um kontextbezogene und empathische Antworten zu geben, die auf einer speziell erstellten Wissensdatenbank basieren.

## 2. Features

-   **Intelligente FAQ-Beantwortung**: Beantwortet Fragen zu Job Change Coaching, Research-Partnerschaften, Publikationen und der Betreuung von Abschlussarbeiten.
-   **Hybrider Berater**: Bietet erste Orientierung und Unterstützung bei Fragen zur beruflichen Neuorientierung.
-   **Personalisierte Tonalität**: Kommuniziert in der "Du"-Ansprache, passend zum Stil der Website.
-   **Einfache Integration**: Kann als modernes, responsives Chat-Widget mit nur wenigen Codezeilen in jede Website eingebunden werden.
-   **Wissensbasiert**: Greift auf eine detaillierte `knowledge_base.json` zurück, um genaue und konsistente Informationen zu liefern.
-   **Skalierbar**: Die Architektur ist für zukünftige Erweiterungen wie direkte Terminbuchungen oder erweiterte Coaching-Module ausgelegt.

## 3. Technische Architektur

| Komponente        | Technologie/Format | Beschreibung                                                                                             |
| ----------------- | ------------------ | -------------------------------------------------------------------------------------------------------- |
| **Frontend**      | HTML, CSS, JS      | Ein eigenständiges, responsives Chat-Widget, das keine externen Frameworks benötigt.                     |
| **Backend**       | Python (Flask)     | Eine leichtgewichtige API, die Anfragen vom Widget entgegennimmt und mit der KI-Engine kommuniziert.      |
| **KI-Engine**     | OpenAI GPT-4.1-mini | Verarbeitet die Anfragen der Benutzer und generiert natürliche, kontextbezogene Antworten.                |
| **Wissensdatenbank** | JSON               | Eine strukturierte Datei, die alle relevanten Informationen über die Angebote und die Expertise enthält. |

## 4. Verzeichnisstruktur

```
/chatjo/
├── app.py                  # Flask Backend-Anwendung
├── chatjo-widget.html      # Demo-Seite zum Testen des Widgets
├── chatjo-widget.js        # Der JavaScript-Code für das Frontend-Widget
├── integration-code.html   # Code-Snippet zur Einbindung in Ihre Website
├── knowledge_base.json     # Die Wissensdatenbank für den ChatBot
├── requirements.txt        # Python-Abhängigkeiten
├── Procfile                # Konfiguration für Deployment-Plattformen (z.B. Manus Deploy)
├── runtime.txt             # Spezifiziert die Python-Version für das Deployment
├── README.md               # Diese Dokumentation
└── .gitignore              # Ignoriert unnötige Dateien bei der Versionskontrolle
```

## 5. Einrichtung und lokale Ausführung

Um ChatJo auf Ihrem lokalen Computer zu testen, folgen Sie diesen Schritten:

1.  **Voraussetzungen**: Stellen Sie sicher, dass Python 3.10 oder höher installiert ist.

2.  **Abhängigkeiten installieren**:
    Öffnen Sie ein Terminal im `chatjo`-Verzeichnis und führen Sie aus:
    ```bash
    pip install -r requirements.txt
    ```

3.  **OpenAI API-Schlüssel einrichten**:
    Das Backend benötigt einen OpenAI API-Schlüssel. Erstellen Sie eine Umgebungsvariable:
    ```bash
    export OPENAI_API_KEY=\'IHR_OPENAI_API_SCHLÜSSEL\'
    ```
    Ersetzen Sie `IHR_OPENAI_API_SCHLÜSSEL` durch Ihren tatsächlichen Schlüssel.

4.  **Backend starten**:
    Führen Sie im Terminal aus:
    ```bash
    python app.py
    ```
    Der Server läuft nun standardmäßig auf `http://localhost:5000`.

5.  **Widget testen**:
    Öffnen Sie die Datei `chatjo-widget.html` in Ihrem Webbrowser. Das Chat-Widget erscheint in der unteren rechten Ecke und ist voll funktionsfähig.

## 6. Deployment (Bereitstellung)

Damit der ChatBot auf Ihrer Website funktioniert, muss das Backend auf einem Server im Internet laufen. Hier sind zwei gängige Optionen:

### Option A: Manus Deploy (Empfohlen)

Die einfachste Methode ist die Verwendung von **Manus Deploy**. Die Plattform ist für solche Anwendungen optimiert und erfordert nur wenige Schritte:

1.  Laden Sie das gesamte `chatjo`-Verzeichnis auf die Manus-Plattform hoch.
2.  Starten Sie einen neuen Deployment-Job und wählen Sie das `chatjo`-Verzeichnis als Quelle aus.
3.  Manus erkennt automatisch die `Procfile`- und `runtime.txt`-Dateien und konfiguriert den Server entsprechend.
4.  Fügen Sie Ihren `OPENAI_API_KEY` als "Secret" bzw. Umgebungsvariable in der Deployment-Konfiguration hinzu.
5.  Nach dem Deployment erhalten Sie eine öffentliche URL für Ihr Backend (z.B. `https://chatjo-backend-xyz.manus.app`). Diese URL benötigen Sie für die Integration.

### Option B: Eigener Server (z.B. Heroku, DigitalOcean)

Wenn Sie über eigene Server-Infrastruktur verfügen, können Sie das Backend dort bereitstellen. Die `Procfile` ist mit Plattformen wie Heroku kompatibel. Stellen Sie sicher, dass Sie einen WSGI-Server wie `gunicorn` verwenden, um die Flask-Anwendung produktiv zu betreiben.

## 7. Integration in Ihre Website

Die Einbindung in Ihre Website `www.jochenkootz.de` ist unkompliziert:

1.  Öffnen Sie die Datei `integration-code.html`. Sie enthält das notwendige HTML-Snippet.
2.  **Ersetzen Sie den Platzhalter `https://[IHR-BACKEND-URL]`** in beiden `src`- und `apiUrl`-Attributen mit der öffentlichen URL Ihres bereitgestellten Backends (siehe Schritt 6).
3.  Kopieren Sie den gesamten Code-Block.
4.  Fügen Sie den Code in den HTML-Code Ihrer Website ein, direkt **vor dem schließenden `</body>`-Tag**.

Sobald der Code eingefügt ist, wird das Chat-Widget automatisch auf Ihrer Website geladen und angezeigt.

## 8. Konfiguration und Anpassung

Sie können das Aussehen und Verhalten des Widgets direkt im Integrations-Snippet anpassen:

```javascript
ChatJo.init({
  // URL Ihres Backends (erforderlich)
  apiUrl: 'https://ihre-backend-url.com/api',
  
  // Hauptfarbe des Widgets (Hex-Code)
  primaryColor: '#667eea',
  
  // Position auf dem Bildschirm
  // Optionen: 'bottom-right', 'bottom-left', 'top-right', 'top-left'
  position: 'bottom-right',
  
  // Erste Nachricht, die der Bot anzeigt
  welcomeMessage: 'Hallo! 👋 Wie kann ich Dir helfen?',
  
  // Platzhaltertext im Eingabefeld
  placeholder: 'Stelle eine Frage...',
  
  // Titel und Untertitel im Chat-Fenster
  title: 'ChatJo',
  subtitle: 'Dein Begleiter für berufliche Neuorientierung'
});
```

### Anpassung der Wissensdatenbank

Um die Antworten des Bots zu aktualisieren oder zu erweitern, bearbeiten Sie die Datei `knowledge_base.json`. Fügen Sie neue Dienstleistungen, Publikationen oder häufig gestellte Fragen (FAQ) hinzu. Nach einer Änderung müssen Sie das Backend neu bereitstellen, damit die neuen Informationen wirksam werden.

