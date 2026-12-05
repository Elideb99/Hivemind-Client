# HiveMind – Frontend

HiveMind è una web application in stile social network per condividere idee, commentarle e valutarle tramite like e dislike.

## Tecnologie

- React
- JavaScript
- React Router
- Axios
- React Context API
- React Markdown
- TinyMCE / Quill
- CSS

## Funzionalità

- Registrazione, login e recupero password
- Visualizzazione e paginazione delle idee
- Pubblicazione di nuove idee
- Commenti alle idee
- Like e dislike
- Profilo utente

## Struttura

- `src/Components/`: schermate e componenti dell'interfaccia
- `src/AuthContext.js`: stato condiviso dell'autenticazione
- `src/App.js`: routing dell'applicazione

## Avvio

Sono necessari Node.js e npm.

```bash
npm install
npm start
```

L'applicazione è disponibile su `http://localhost:3000`.

## Backend

Il frontend comunica con il backend Spring Boot. Avvia il backend e configura l'indirizzo API per l'ambiente in cui esegui l'applicazione. Le chiamate attualmente presenti nel codice usano l'endpoint locale `http://localhost:8080`; per test su dispositivi o deployment diversi è necessario centralizzare e configurare la base URL.

Il backend è disponibile nel repository [HiveMind Server](https://github.com/Elideb99/HiveMind-Server).

> Progetto universitario dimostrativo.
