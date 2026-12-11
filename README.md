# Fisio Coach Personale

App personale per il dolore muscolare e la postura: mappa del dolore, esercizi, routine guidate, diario e grafici.
Tutti i dati restano sul dispositivo (`localStorage`). Nessun account, nessun server, nessun costo.

> **Progetto per uso personale. Non è un dispositivo medico** e non va usato per diagnosi o cure.
>
> Le indicazioni sono **informative**: non sono una diagnosi e non sostituiscono medico o fisioterapista.
> Esercizi, tempi di recupero e consigli sono stati scritti per questa app e non sono stati validati da un professionista.

## Avvio sul computer

Serve Node.js 22 o più recente.

```
npm install
npm run dev
```

Poi apri http://localhost:3000. In modalità sviluppo l'uso offline è disattivato.

| Comando | Cosa fa |
|---|---|
| `npm test` | controlla dati, calcoli e regole |
| `npm run build` | crea il sito in `out/` con il service worker |
| `npm run build:apk` | prepara il progetto Android in `android/` |
| `npm start` | serve `out/` su http://localhost:3000 (qui funziona anche offline) |

## Installarla sul telefono

Il telefono richiede un indirizzo **https**. Il modo gratuito è GitHub Pages:

1. Crea un repository su GitHub e pubblica questa cartella (ramo `main`) con GitHub Desktop.
2. Nel repository: **Settings → Pages → Source: GitHub Actions**.
3. Attendi la spunta verde in **Actions**, poi apri l'indirizzo `https://<utente>.github.io/<repository>/`.
4. Android (Chrome): menu ⋮ → **Installa app**. iPhone (Safari): Condividi → **Aggiungi alla schermata Home**.

Il sito è pubblico, ma i tuoi dati non vengono caricati: restano nel telefono.

## APK per Android

La PWA si installa già dal browser. L'APK serve se vuoi un file da installare e i promemoria **anche ad app chiusa**.

GitHub lo compila a ogni push (workflow **Crea APK Android**) e lo mette nelle **Releases**. Per poterlo aggiornare
senza reinstallare, prima del push aggiungi in **Settings → Secrets and variables → Actions**:

| Secret | Valore |
|---|---|
| `ANDROID_KEYSTORE_BASE64` | contenuto del file della chiave in base64 |
| `ANDROID_KEYSTORE_PASSWORD` | password della chiave (alias `rotta`, la stessa dell'app Rotta) |

Senza questi due valori esce solo `fisio-coach-prova.apk`, firmato con una chiave temporanea: per aggiornarlo va
disinstallato, perdendo i dati (esporta prima il backup). La chiave non va mai messa nel repository.

PWA e APK hanno **dati separati**: per passare dall'una all'altro usa Esporta e Importa backup.

## Limiti da sapere

- **Promemoria:** nel browser e nella PWA arrivano solo ad app aperta o in secondo piano; nell’APK anche ad app chiusa,
  eventualmente con qualche minuto di ritardo.
- **Video:** di base il pulsante apre una ricerca su YouTube (serve internet). Per usare un video preciso incolla il
  collegamento nella scheda dell'esercizio, oppure mettilo in `data/video.json`: compaiono miniatura e anteprima.
- **Dati:** se cancelli i dati del browser li perdi. Esporta ogni tanto il backup da **Impostazioni**.
- **Miniature e illustrazioni:** sono icone, non disegni anatomici dei movimenti.
- **Calorie:** sono una stima grossolana.

## Struttura

```
app/          una cartella per schermata (App Router, esportazione statica)
components/   guscio con menu, corpo SVG, grafici, video, promemoria; ui/ = shadcn
data/         esercizi (57), routine (18), programmi (10), percorsi (18), zone (27), video.json
lib/          tipi, salvataggio e backup, calcoli, regole dei consigli, test
public/       manifest e icone
android/      progetto per l’APK (Capacitor)
scripts/      icone, service worker, server locale
```

## Come estenderla

- **Nuovo consiglio:** aggiungi una voce a `REGOLE` in `lib/regole.ts` (condizione, priorità, suggerimenti).
- **Nuovo esercizio:** aggiungi una riga in `data/esercizi.ts` e la sua chiave in `data/video.json`.
- **Nuova routine, programma o percorso:** una riga nel file corrispondente in `data/`.

`npm test` segnala identificativi o zone inesistenti.
