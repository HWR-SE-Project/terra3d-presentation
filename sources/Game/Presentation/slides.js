/**
 * Slide content — pure data, decoupled from SlideRenderer and PresentationController.
 *
 * 20-slide corporate-editorial academic presentation across 4 stations
 * (+ 1 optional Q&A appendix slide A1), strictly aligned with SWE Kurs B 2026
 * assessment rules (Gruppe D: Maksym, Linus, Yevhen, Isabelle · 30-Minuten-Slot):
 *
 *   01 — Konzept            | Maksym   (Slides 01–04, 4:00 Min.)
 *   02 — Team & Produkt     | Linus    (Slides 05–09, 4:00 Min. · inkl. Divider)
 *   03 — Engineering        | Yevhen   (Slides 10–13, 4:00 Min. · inkl. Divider)
 *   04 — Aufwand & Qualität | Isabelle (Slides 14–18, 4:00 Min. · inkl. Divider)
 *   Live-Demo               | Team     (Slide  19,    5–10 Min., Richtwert ~8:00 Min.)
 *   Fragerunde (Q&A)        | Team     (Slide  20,    4:00 Min. = 1 Min./Person)
 *
 * Visual-first, sparse copy: headlines, numbers, diagrams, and large current
 * screenshots carry each slide; detailed verbal narration lives strictly in
 * speaker `notes` (never rendered in the audience DOM).
 *
 * Every technical claim, version, requirement status, and test count is verified
 * directly against TerraGuessr repository HEAD `b877221` (27.11.2026).
 * Plan/Ist on slides 15–16 comes from the final Aufwandsschätzung; Ist values
 * were estimated retrospectively, not logged continuously. Unconfirmed
 * individual roles stay explicitly marked rather than invented.
 */
export const SLIDES = {

    // =========================================================================
    // Station 01 — Konzept | Maksym (01–04 · Zielzeit: 4:00 Min.)
    // =========================================================================

    1: {
        id: 1,
        stationId: 'konzept',
        theme: 'dark',
        layout: 'title',
        title: 'TerraGuessr',
        subtitle: 'Wo auf der Welt bist du?',
        byline: 'Maksym · Linus · Yevhen · Isabelle',
        academicLine: 'Abschlusspräsentation · SWE Kurs B · Gruppe D · 2026',
        durationSec: 35,
        notes: [
            'Zielzeit: ~35 Sek. | Pünktlicher Beginn, kurze Begrüßung von Prüfer:in und Kommiliton:innen.',
            'Einstieg & Publikumsaktivierung (Handzeichen): „Kurze Frage zum Einstieg — wer kennt Geo-Guessing-Spiele? Stellt euch vor, ihr landet nachts bei 20,6 °C im Regen auf einer kleinen 3D-Insel — ohne Ortsnamen, nur mit Biom, Live-Wetter und Weltkarte. Findet ihr heraus, wo ihr seid?“',
            'Überleitung: Genau aus dieser Frage entstand unser Software-Engineering-Projekt TerraGuessr.',
        ],
    },

    2: {
        id: 2,
        stationId: 'konzept',
        theme: 'light',
        layout: 'agenda',
        title: 'Aufbau der Präsentation',
        subtitle: 'Vier Stationen im 30-Minuten-Slot',
        items: [
            { number: '01', label: 'Konzept', speaker: 'Maksym · 4 Min.', topics: [ 'Ausgangslage & Idee', 'Projektziele', '20 Anforderungen' ] },
            { number: '02', label: 'Team & Produkt', speaker: 'Linus · 4 Min.', topics: [ 'Team & Rollen', 'Einstieg & Solo', 'Mehrspieler & Extras' ] },
            { number: '03', label: 'Engineering', speaker: 'Yevhen · 4 Min.', topics: [ 'Architektur & Stack', 'Runden-Datenfluss', 'Herausforderungen' ] },
            { number: '04', label: 'Aufwand & Qualität', speaker: 'Isabelle · 4 Min.', topics: [ 'Plan / Ist & Risiken', 'Reflexion & Tests', 'Fazit' ] },
        ],
        footerBar: 'Im Anschluss: Live-Demo mit dem Publikum (5–10 Min.) · Diskussion & Fragen (4 Min.)',
        durationSec: 25,
        notes: [
            'Zielzeit: ~25 Sek. | Vier gleichmäßige 4-Minuten-Blöcke knapp benennen: Maksym (Konzept), Linus (Team & Produkt), Yevhen (Engineering), Isabelle (Aufwand & Qualität).',
            'Zeitbudget transparent machen: 16 Min. Vortrag, 5–10 Min. Live-Demo mit Publikumsrunde, 4 Min. Diskussion & Q&A (1 Min. pro Person).',
        ],
    },

    3: {
        id: 3,
        stationId: 'konzept',
        theme: 'split',
        layout: 'split-idea',
        problemLabel: 'Ausgangssituation',
        problemHeadline: 'Geografie erleben statt nur auswendig lernen.',
        problemQuote: 'Beobachten. Kombinieren. Verorten.',
        clues: [ '3D-Biom-Diorama', 'Live-Wetter', 'Höhe & Tageszeit', 'Weltkarte' ],
        ideaTitle: 'Die Welt als Indizien-Spiel',
        steps: [
            { number: '01', title: 'Erkunden', text: '7 Biome · 140 globale Orte · Echtzeit-Wetter (MET Norway)' },
            { number: '02', title: 'Raten', text: 'Indizien kombinieren · Best-of-N auf Weltkarte oder aus 6 Städten' },
            { number: '03', title: 'Vergleichen', text: 'Haversine-Distanz (0,1 km) · 0–5.000 Punkte · Lobby-Rangliste' },
        ],
        durationSec: 90,
        notes: [
            'Zielzeit: ~1:30 Min. | Motivation sachlich einordnen: Reines Faktenpauken trennt geografisches Wissen oft von Klima, Landschaft und Wetter.',
            'Projektidee: TerraGuessr ist eine browserbasierte Geografie-App. Statt Fotos oder Koordinaten liefert jede Runde ein prozedurales 3D-Biom-Diorama (7 Biome wie Wüste, Tundra, Küste, Gebirge) kombiniert mit aktuellen MET-Norway-Wetterdaten.',
            'Spielprinzip in drei Schritten: Erkunden (3D-Insel + Wetter + optionale Zusatzdaten wie Höhe/UV), Raten (Best-of-N auf Leaflet-Weltkarte oder aus 6 Städten bei Easy), Vergleichen (Distanz auf 0,1 km, bis 5.000 Punkte, Solo oder in der Lobby).',
        ],
    },

    4: {
        id: 4,
        stationId: 'konzept',
        theme: 'light',
        layout: 'goals',
        title: 'Projektziele & Anforderungen',
        goals: [
            { index: '01', title: 'Indizien-Gameplay', text: '3D-Biome & Echtzeit-Wetter statt Auswendiglernen' },
            { index: '02', title: 'Niedrige Hürde', text: 'Direkt im Browser · Gastmodus, optionales Konto & Tutorial' },
            { index: '03', title: 'Fairer Wettbewerb', text: 'Einheitliches Scoring im Einzel- & Mehrspieler (2–16)' },
        ],
        kpi: {
            value: '20',
            label: 'Anforderungen',
            sub: '16 Pflicht · 4 Soll',
            segments: [
                { label: 'Basis', count: 13, tone: 'base' },
                { label: 'Leistung', count: 2, tone: 'perf' },
                { label: 'Begeisterung', count: 3, tone: 'delight' },
                { label: 'Unerheblich', count: 2, tone: 'indiff' },
            ],
        },
        footerBar: 'Kano-Priorisierung als roter Faden — die vollständige Umsetzungsbilanz folgt in Station 04',
        durationSec: 90,
        notes: [
            'Zielzeit: ~1:30 Min. | Ziele klar von empirischer Lernmessung abgrenzen — wir zeigen, was das Produkt konkret ermöglicht.',
            'Drei konkrete Projektziele: (1) Klimatische & landschaftliche Indizien spielerisch verknüpfen; (2) Sofort spielbar im Browser ohne Installation und ohne Karten-API-Key; (3) Einheitliche, serverseitig geprüfte Fairness im Einzel- und Mehrspieler.',
            'Kano-Modell kurz erklären: 20 dokumentierte Anforderungen (13 Basis-, 2 Leistungs-, 3 Begeisterungs-, 2 unerhebliche Merkmale; verbindlich 16 Pflicht- und 4 Soll-Anforderungen).',
            'Übergabe an Linus (Station 02): Wer steckt hinter dem Projekt und wie sieht das fertige Produkt aus?',
        ],
    },

    // =========================================================================
    // Station 02 — Team & Produkt | Linus (05–09 · Zielzeit: 4:00 Min.)
    // =========================================================================

    5: {
        id: 5,
        stationId: 'gameplay',
        theme: 'dark',
        layout: 'divider',
        sectionNumber: '02',
        kicker: 'Station 02 · Linus',
        title: 'Team & Produkt',
        subtitle: 'Rollenverteilung · Einzelspieler · Mehrspieler',
        durationSec: 10,
        notes: [
            'Kurzer Übergang (~5–10 Sek.) auf Station 02 — Linus übernimmt.',
        ],
    },

    6: {
        id: 6,
        stationId: 'gameplay',
        theme: 'light',
        layout: 'team',
        title: 'Projektteam & Rollenverteilung',
        subtitle: 'SWE Kurs B · Gruppe D',
        members: [
            {
                number: '01',
                name: 'Maksym',
                presentationRole: 'Konzept · 4 Min.',
                projectRole: 'Entwicklung (245 Commits belegt) · finale Rollenmatrix im Team bestätigen',
                verified: true,
            },
            {
                number: '02',
                name: 'Linus',
                presentationRole: 'Team & Produkt · 4 Min.',
                projectRole: 'Projektrolle im Team vor Abgabe ergänzen',
                pending: true,
            },
            {
                number: '03',
                name: 'Yevhen',
                presentationRole: 'Engineering · 4 Min.',
                projectRole: 'Entwicklung & Docs (102 Commits belegt) · finale Rollenmatrix im Team bestätigen',
                verified: true,
            },
            {
                number: '04',
                name: 'Isabelle',
                presentationRole: 'Aufwand & Qualität · 4 Min.',
                projectRole: 'Projektrolle im Team vor Abgabe ergänzen',
                pending: true,
            },
        ],
        footerBar: 'Transparenz: Git belegt 245 Commits (Maksym) und 102 Commits (Yevhen) — verbindliche Arbeitsverteilung für alle 4 Mitglieder vor Abgabe eintragen',
        durationSec: 50,
        notes: [
            'Zielzeit: ~50 Sek. | WICHTIG VOR ABGABE: Die tatsächlichen Projekt- und Arbeitspaket-Rollen aller vier Teammitglieder (z. B. Anforderungsanalyse, UI/UX, Frontend, Backend, QA, Dokumentation) gemeinsam abstimmen und in slides.js eintragen.',
            'Transparenzregel eingehalten: Nichts erfunden. Git-Historie belegt 245 Commits von Maksym und 102 Commits von Yevhen (Stand b877221); nicht im Repo sichtbare Beiträge (z. B. Analyse, Konzept, Testing, Doku) müssen explizit vom Team bestätigt werden.',
        ],
    },

    7: {
        id: 7,
        stationId: 'gameplay',
        theme: 'dark',
        layout: 'versus',
        title: 'Direkt im Browser starten',
        screenshots: [
            {
                src: '/presentation/screens/home-hero.webp',
                alt: 'TerraGuessr Startseite mit 3D-Globus, Explorer-Avatar und Einzel-/Mehrspieler-Auswahl',
                step: '01',
                label: 'Startseite & 3D-Avatar',
                text: 'Kein Download · Gastmodus · Avatar-Editor & Tutorial',
            },
            {
                src: '/presentation/screens/singleplayer-setup.webp',
                alt: 'Einzelspieler-Konfiguration mit Easy, Medium, Hard sowie Rundenwahl oder Endless-Modus',
                step: '02',
                label: 'Schwierigkeit & Runden',
                text: 'Easy (6 Städte) · Medium / Hard (Weltkarte) · 3–10 Runden oder Endless',
            },
        ],
        durationSec: 55,
        notes: [
            'Zielzeit: ~55 Sek. | Links: Echter Startbildschirm mit rotierendem Low-Poly-Globus und 3D-Explorer-Avatar (Head-Tracking, eigener Avatar-Editor unter /avatar). Spielbar als Gast oder mit optionalem Konto.',
            'Rechts: Einzelspieler-Setup (R5) — Easy: 7 Min., 3 Versuche, 6 markierte Städte auf der Karte, kostenlose Zusatzdaten; Medium: 4 Min., 2 Versuche, Weltkarte, Zusatzdaten −100 Pkt.; Hard: 2 Min., 1 Versuch, Weltkarte, Zusatzdaten −20 Sek.',
            'Feste Rundenzahl (3–10 Runden, Standard 5) oder Endless-Modus · WebGL-Fallback & Tastaturbedienung integriert.',
        ],
    },

    8: {
        id: 8,
        stationId: 'gameplay',
        theme: 'light',
        layout: 'product-mosaic',
        title: 'Einzelspieler: 3D-Diorama & Auswertung',
        primary: {
            src: '/presentation/screens/gameplay-diorama.webp',
            alt: 'Aktive 3D-Spielrunde mit Regen-Diorama, Geographic-Intelligence-Wetterpanel und Leaflet-Weltkarte',
            step: '01',
            label: '3D-Biom-Diorama, Live-Wetter & Leaflet-Karte',
            detail: 'Best-of-N Versuche · freischaltbare Zusatzdaten (Höhe, UV, 24h-Trend)',
        },
        secondary: [
            {
                src: '/presentation/screens/round-result.webp',
                alt: 'Runden-Auswertung für Cusco mit 10.515,0 km Distanz, +2.383 Punkten und Großkreislinie auf der Karte',
                step: '02',
                label: 'Runden-Auswertung · 0,1 km & 0–5.000 Pkt.',
            },
            {
                src: '/presentation/screens/session-summary.webp',
                alt: 'Spielabschluss-Übersicht mit Gesamtpunktzahl, bester Runde und Rundenliste',
                step: '03',
                label: 'Spielabschluss & Runden-Breakdown',
            },
        ],
        durationSec: 70,
        notes: [
            'Zielzeit: ~1:10 Min. | Links: Aktive Spielrunde — drehbares 3D-Biom-Diorama (hier Regen bei Nacht, 20,6 °C, Avatar mit Schirm, Kompass), links Geographic Intelligence (Temperatur, Niederschlag, Luftfeuchte, Wind + freischaltbares Station Dossier mit Höhe, 24h-Trend, UV, Taupunkt, Luftdruck), rechts Leaflet/Esri-Weltkarte mit „Submit guess“ (Versuch) und „Final submit“.',
            'Oben rechts: Runden-Auswertung (R9–R11) — exakter Zielort (Cusco), Haversine-Distanz auf eine Nachkommastelle (10.515,0 km), Punkte (+2.383) und Großkreislinie.',
            'Unten rechts: Abschlussübersicht („Well explored!“) mit Gesamtscore, bester Runde, Durchschnitt und Runden-Breakdown.',
        ],
    },

    9: {
        id: 9,
        stationId: 'gameplay',
        theme: 'dark',
        layout: 'showcase',
        title: 'Mehrspieler & Ökosystem',
        primaryShot: {
            src: '/presentation/screens/multiplayer-join.webp',
            alt: 'Mehrspieler-Lobby-Ansicht zum Erstellen oder Beitreten per 6-stelligem Code für 2 bis 16 Spieler',
            caption: 'Lobby-Hub · 2–16 Spieler · Beitritt per 6-stelligem Code',
        },
        points: [
            {
                tag: 'R16',
                label: 'Synchronisierte Partien',
                text: 'Identisches 3D-Diorama & Timer · 15-s-Review mit Early-Continue & Rematch',
            },
            {
                tag: 'R14',
                label: 'Tutorial & Field Guide',
                text: '2-Runden-Praxistutorial (wiederholbar) & Leitfaden unter /how-to-play',
            },
            {
                tag: 'R18',
                label: 'Statistiken & Konto',
                text: '6-Monats-Archiv & Karten-Replays (/stats) · E-Mail/Passwort & Google OAuth',
            },
        ],
        durationSec: 55,
        notes: [
            'Zielzeit: ~55 Sek. | Links: Der aktuelle Mehrspieler-Hub (/multiplayer) — Host erstellt eine Lobby für 2–16 Spieler mit Schwierigkeit & Rundenzahl (3–10) oder tritt per 6-stelligem Code bei.',
            'Rechts: (1) Synchronisierte Runden mit gemeinsamem 15-Sekunden-Review (alle Tipps auf der Karte, sofortiges Weiter sobald alle bereit sind) und Rematch; (2) 2-Runden-Praxistutorial & Ultimate Field Guide; (3) 6-Monats-Archiv, Biom-Quoten und interaktive Karten-Replays unter /stats plus Datenschutzseite (/privacy).',
            'Übergabe an Yevhen (Station 03): Wie ist TerraGuessr technisch aufgebaut, und wie wurden diese Anforderungen umgesetzt?',
        ],
    },

    // =========================================================================
    // Station 03 — Engineering | Yevhen (10–13 · Zielzeit: 4:00 Min.)
    // =========================================================================

    10: {
        id: 10,
        stationId: 'engineering',
        theme: 'light',
        layout: 'divider',
        sectionNumber: '03',
        kicker: 'Station 03 · Yevhen',
        title: 'Engineering',
        subtitle: 'Architektur · Datenfluss · Herausforderungen',
        durationSec: 10,
        notes: [
            'Kurzer Übergang (~5–10 Sek.) auf Station 03 — Yevhen übernimmt.',
        ],
    },

    11: {
        id: 11,
        stationId: 'engineering',
        theme: 'dark',
        layout: 'architecture',
        title: 'Schichtenarchitektur & Stack',
        layers: [
            {
                num: '01',
                name: 'Frontend SPA',
                role: '3D-Biom-Dioramen · Leaflet-Karte · zentrale Service-Grenze',
                stack: 'React 19 · TypeScript · Vite 8 · Tailwind 4 · R3F / Three.js · Leaflet 1.9',
            },
            {
                num: '02',
                name: 'Backend REST-API',
                role: 'TypeBox-Validierung · Rate-Limits · reine Domain-Module',
                stack: 'Fastify 5 · TypeScript 5 · Prisma 5 · TypeBox · Node 22',
            },
            {
                num: '03',
                name: 'Persistenz',
                role: 'Konten · Partien · Lobbys · 6-Monats-Archiv (Cron-Purge)',
                stack: 'PostgreSQL 16 · Neon (Prod)',
            },
        ],
        external: [ 'MET Norway (Wetter & Höhe · 0 Keys)', 'Esri ArcGIS Tiles (Karte · 0 Keys)', 'SMTP & Google OAuth (optional)' ],
        ops: 'Vitest 5 · Playwright · Docker · GitHub Actions · Render + Vercel',
        principle: 'R20: Frameworkfreie Domain-Module (Scoring, Haversine, Spielregeln, 3D-Szene) — identisch in Solo & Multiplayer.',
        footnote: 'Abgrenzung: Diese 3D-Präsentationswelt ist ein separates Vortragswerkzeug; die App rendert eigene R3F-Dioramen.',
        durationSec: 70,
        notes: [
            'Zielzeit: ~1:10 Min. | Dreischichtige Architektur verständlich erläutern:',
            '1) Frontend SPA (React 19, Vite 8, Tailwind 4, React Three Fiber für 3D-Dioramen, Leaflet für die Weltkarte): Alle API-Aufrufe laufen über genau eine Service-Grenze (src/services/index.ts).',
            '2) Backend REST-API (Fastify 5, TypeBox = typsichere Schema-Validierung, Prisma 5 = typsicheres ORM): Geschäftslogik (Haversine-Distanz, Punkteformel, Best-of-N, 3D-Szenenableitung) liegt frameworkfrei in backend/src/domain/.',
            '3) Persistenz (PostgreSQL 16, lokal per Docker, produktiv auf Neon) + node-cron (stündlicher Session-Cleanup, tägliche 6-Monats-Löschung um 03:00 UTC).',
            '4) Externe Dienste ohne Karten-API-Key: MET Norway Locationforecast 2.0 und Esri ArcGIS Kacheln; SMTP & Google OAuth optional und rein serverseitig.',
        ],
    },

    12: {
        id: 12,
        stationId: 'engineering',
        theme: 'light',
        layout: 'sequence',
        title: 'Datenfluss einer Spielrunde',
        lanes: [ 'Client (React + R3F)', 'Backend (Fastify)', 'MET Norway & Postgres' ],
        messages: [
            { id: 1, from: 0, to: 1, kind: 'req', label: '1 · Neue Runde anfordern' },
            { id: 2, from: 1, to: 2, kind: 'req', label: '2 · Ort wählen & Live-Wetter (≤ 3 s, max. 3×)' },
            { id: 3, from: 1, to: 0, kind: 'res', label: '3 · Anonymisierte 3D-Szene & Wetter (ohne Zielkoordinaten)' },
            { id: 4, from: 0, to: 1, kind: 'req', label: '4 · Tipp senden (Submit Guess / Final Submit)' },
            { id: 5, from: 1, to: 2, kind: 'req', label: '5 · Best-of-N · Haversine · 0–5.000 Pkt. · Archiv' },
            { id: 6, from: 1, to: 0, kind: 'res', label: '6 · Zielort, Distanz (0,1 km) & Punktzahl' },
        ],
        facts: [
            { label: 'Standortverbergung (R4)', text: 'Zielkoordinaten & Ortsname bleiben bis Rundenende strikt serverseitig' },
            { label: 'Latenz & Sync (R12 / R16)', text: 'Round-1-Warm-Pool & Prefetch · Multiplayer per HTTP-Polling (1 s)' },
        ],
        durationSec: 55,
        notes: [
            'Zielzeit: ~55 Sek. | Die sechs Schritte entlang der drei Lebenslinien zügig erklären:',
            '1–2: Server wählt per kryptografischem Zufall (randomInt) einen der 140 Landstandorte (≥ 400 km Abstand zur Vorrunde) und ruft MET Norway mit 3-Sekunden-Timeout & Circuit-Breaker ab (max. 3 Versuche, R13). Für Runde 1 greift ein Warm-Pool (bis 3 vorvalidierte Orte), für Folgerunden Prefetching (R12).',
            '3: Der Client erhält nur eine anonymisierte RoundScene + Wetterdaten — niemals Zielkoordinaten oder Ortsnamen (R4).',
            '4–6: Erst nach Finalisierung, letztem Versuch oder Timeout wertet das Backend den besten Versuch (Best-of-N) per Haversine aus, archiviert bei Konten in GameResult (R18) und gibt Zielort & Punkte frei.',
        ],
    },

    13: {
        id: 13,
        stationId: 'engineering',
        theme: 'split',
        layout: 'challenges',
        railLabel: 'Engineering',
        railHeadline: 'Drei zentrale Hürden — gelöst im Code.',
        railQuote: 'Stand Commit b877221',
        title: 'Herausforderungen & Lösungen',
        items: [
            {
                number: '01',
                challenge: 'Standortverbergung & API-Keys (R4 / R19)',
                problem: 'Street-View-SDK legte Koordinaten im Client offen & brauchte Keys',
                solution: 'Pivot auf 3D-Biom-Dioramen (140 Orte), MET Norway & Leaflet/Esri → 0 Karten-Keys',
            },
            {
                number: '02',
                challenge: 'Mehrspieler-Sync & Ladezeit (R12 / R16)',
                problem: 'Faire Runden (2–16 Spieler) ohne WebSocket-Overhead & Wetter-Latenzen',
                solution: 'Server-State-Machine, 1-s-Polling, 15-s-Review · Warm-Pool & Prefetching',
            },
            {
                number: '03',
                challenge: 'Zwischenaudit-Befunde (R2 / R9 / R15 / R17)',
                problem: 'Detailabweichungen bei Versuchen, Distanzformat, Label-Clipping & Deploy',
                solution: 'Best-of-N, 0,1-km-Format, wrap-anywhere & Backend-First-CI/CD umgesetzt',
            },
        ],
        durationSec: 105,
        notes: [
            'Zielzeit: ~1:45 Min. | Pflichtinhalt „Herausforderungen & Lösungen“ — direkt aus dem realen Projektverlauf belegt (Problem → Lösung):',
            '01 (Architektur-Pivot): Früher Prototyp nutzte Google Street View. Audit deckte kritisches Problem auf: Client-SDK löste Zielkoordinaten im Browser auf (R4) und brauchte Google-API-Keys (R19). Lösung: Vollständiger Wechsel auf eigene 3D-Biom-Dioramen (7 Biome × 20 Orte = 140 Standorte, inkl. Same-Biome-Distraktoren bei Easy) + MET Norway + Leaflet/Esri.',
            '02 (Multiplayer & Latenz): Bewusster Trade-off — serverseitige Lobby-State-Machine mit 1-Sekunden-HTTP-Polling vermeidet WebSocket-Betriebskomplexität; gemeinsames 15-s-Review mit Early-Continue hält alle synchron; Warm-Pool & Prefetching halten Rundenstarts schnell.',
            '03 (Zwischenaudit → Nachbesserung): Das Zwischenaudit vom 24.11. zeigte konkrete Detailabweichungen. Best-of-N vereinheitlicht, formatDistance auf 0,1 km angepasst, truncate durch wrap-anywhere ersetzt und Backend-First-CI/CD (Neon → Render → Vercel) eingerichtet.',
            'Übergabe an Isabelle (Station 04): Wie bewerten wir Aufwand, Erkenntnisse und Softwarequalität?',
        ],
    },

    // =========================================================================
    // Station 04 — Aufwand & Qualität | Isabelle (14–18 · Zielzeit: 4:00 Min.)
    // =========================================================================

    14: {
        id: 14,
        stationId: 'qualitaet',
        theme: 'dark',
        layout: 'divider',
        sectionNumber: '04',
        kicker: 'Station 04 · Isabelle',
        title: 'Aufwand & Qualität',
        subtitle: 'Aufwandsvergleich · Qualitätssicherung · Reflexion & Fazit',
        durationSec: 10,
        notes: [
            'Kurzer Übergang (~10 Sek.). Isabelle übernimmt: Aufwandsvergleich, Qualitätssicherung, Reflexion und Fazit.',
        ],
    },

    15: {
        id: 15,
        stationId: 'qualitaet',
        theme: 'light',
        layout: 'hours',
        title: 'Aufwandsvergleich Plan / Ist',
        subtitle: 'Personentage je Arbeitspaket · finale Aufwandsschätzung',
        items: [
            { label: 'Konzeption & Anforderungen', plan: '3,50', actual: '4,00', delta: '+0,50' },
            { label: 'Implementierung', plan: '5,00', actual: '7,50', delta: '+2,50' },
            { label: 'Dokumentation & Präsentation', plan: '2,25', actual: '2,125', delta: '−0,125' },
            { label: 'Test & Qualitätssicherung', plan: '1,00', actual: '1,50', delta: '+0,50' },
            { label: 'Produktivsetzung & Deployment', plan: '0,50', actual: '0,50', delta: '0,00' },
            { label: 'Besprechungen', plan: '0,50', actual: '0,75', delta: '+0,25' },
            { label: 'Projektmanagement', plan: '0,25', actual: '0,50', delta: '+0,25' },
        ],
        summary: [
            { label: 'Gesamt ohne Risikozuschlag', plan: '13,00', actual: '16,875', delta: '+3,875', tone: 'subtotal' },
            { label: 'Risikozuschlag (20 %)', plan: '2,60', actual: '–', delta: '–', tone: 'risk' },
            { label: 'Gesamt inkl. Risikozuschlag', plan: '15,60', actual: '16,875', delta: '+1,275', tone: 'total' },
        ],
        note: '1 PT = 8 Personenstunden · Ist-Werte rückblickend geschätzt',
        asideTitle: 'Ursachen für Planabweichungen',
        risks: [
            { title: 'UI & Design', delta: '+1,75 PT', emphasis: true, text: 'Mehrfache Überarbeitung der Benutzeroberfläche und Wechsel zur 3D-Ansicht.' },
            { title: 'Externe Schnittstellen', delta: '+0,25 PT', text: 'Wechsel des Wetteranbieters und Optimierung der Ladezeiten.' },
            { title: 'Qualitätssicherung', delta: '+0,50 PT', text: 'Erneute Funktionstests und Überprüfung KI-generierten Codes.' },
            { title: 'Konzeption & Anforderungen', delta: '+0,50 PT', text: 'Nachträgliche Konkretisierung einzelner Anforderungen.' },
        ],
        highlights: [
            { value: '+29,8 %', label: 'Aufwand gegenüber der ursprünglichen Schätzung' },
            { value: '+8,2 %', label: 'Aufwand gegenüber der Schätzung inkl. Risikozuschlag' },
        ],
        bandNote: 'Der Risikozuschlag hat den Großteil des Mehraufwands aufgefangen.',
        durationSec: 65,
        notes: [
            'Zielzeit: ~65 Sek. Einheit ist Personentage. 1 PT = 8 Personenstunden. Ist-Werte rückblickend geschätzt, nicht fortlaufend erfasst.',
            'Ohne Puffer +29,8 % (13,00 → 16,875 PT). Mit 20 % Risikozuschlag nur noch +8,2 % (15,60 → 16,875 PT, +1,275 PT). Der Zuschlag hat den Großteil aufgefangen.',
            'Die vier Punkte rechts sind Ursachen, die sich im Projektverlauf gezeigt haben — nicht eine Liste von Risiken, die zu Beginn alle vorhergesehen waren.',
            'Größte einzelne Ursache: UI & Design, +1,75 PT. Oberfläche mehrfach überarbeitet, Wechsel auf die 3D-Ansicht. Danach kurz: Wetteranbieter und Ladezeiten +0,25, erneute Tests und KI-Code +0,50, nachträgliche Anforderungen +0,50.',
        ],
    },

    16: {
        id: 16,
        stationId: 'qualitaet',
        theme: 'dark',
        layout: 'learnings',
        title: 'Erkenntnisse & Reflexion',
        items: [
            {
                tag: '#planung',
                title: 'Konzeption & Planung',
                points: [
                    'Konkrete UI-Konzepte vor Entwicklungsbeginn',
                    'Reduzierung vermeidbarer Überarbeitungen',
                    'Kontinuierliche Zeiterfassung',
                ],
            },
            {
                tag: '#ki-einsatz',
                title: 'Verlagerung des Aufwands',
                points: [
                    'Beschleunigung der Implementierung und technischen Dokumentation durch KI',
                    'Prüf- und Korrekturaufwand berücksichtigen',
                ],
            },
            {
                tag: '#architektur',
                title: 'Entkopplung & Modularität',
                points: [
                    'Trennung von Spiellogik und visueller Darstellung',
                    'Flexibilität bei Konzeptänderungen',
                    'Begrenzung des Anpassungsaufwands beim Wechsel zur 3D-Ansicht',
                ],
            },
        ],
        distribution: {
            share: 44.4,
            slices: [
                { label: 'Implementierung inkl. automatisierter Tests', value: '7,50 PT', pct: '44,4 %', tone: 'accent' },
                { label: 'Sonstiger Projektaufwand', value: '9,375 PT', pct: '55,6 %', tone: 'rest' },
            ],
            aside: 'Ideenfindung & Anforderungsanalyse: 3,50 PT · rund 21 % des Gesamtaufwands · ohne KI-Unterstützung',
            quote: 'KI beschleunigt die Codegenerierung, ersetzt aber weder die Anforderungsanalyse noch die Qualitätssicherung.',
        },
        durationSec: 55,
        notes: [
            'Zielzeit: ~55 Sek. Drei Erkenntnisse, dann die Verteilung, dann den Satz.',
            'Konzeption und Planung: UI-Konzepte früher hätten vermeidbare Überarbeitungen kleiner gehalten. Zeiterfassung lief nicht fortlaufend — die Ist-Werte sind eine Rückschau.',
            'KI hat Implementierung und technische Dokumentation beschleunigt. Prüf- und Korrekturaufwand bleibt. Nicht behaupten, KI habe den Gesamtaufwand gesenkt — ein Vergleich ohne KI liegt nicht vor.',
            'Donut: 7,50 PT Implementierung inkl. automatisierter Tests (44,4 %), 9,375 PT sonstiger Aufwand (55,6 %). Rund 21 % (3,50 PT) waren Ideenfindung und Anforderungsanalyse, ohne KI.',
            'Architektur: Spiellogik und Darstellung waren getrennt. Das hielt Konzeptänderungen flexibel und begrenzte den Anpassungsaufwand beim Wechsel auf die 3D-Ansicht.',
            'Schlussthese wörtlich: „KI beschleunigt die Codegenerierung, ersetzt aber weder die Anforderungsanalyse noch die Qualitätssicherung.“',
        ],
    },

    17: {
        id: 17,
        stationId: 'qualitaet',
        theme: 'light',
        layout: 'quality',
        title: 'Tests & Qualitätssicherung',
        subtitle: 'Automatisierte und manuelle Prüfverfahren',
        automated: {
            total: 377,
            // pct is only the bar width relative to the largest suite, not a pass rate or coverage.
            bars: [
                { label: 'Unit-Tests · Backend', count: 173, pct: 100 },
                { label: 'Unit-Tests · Frontend', count: 112, pct: 65 },
                { label: 'Integrationstests', count: 86, pct: 50 },
                { label: 'End-to-End-Tests', count: 6, pct: 12 },
            ],
            practice: 'Entwicklungsbegleitend erstellt',
        },
        manual: {
            progress: {
                kicker: 'Entwicklung des Umsetzungsstands',
                from: 8,
                to: 19,
                total: 20,
                note: '19 von 20 Anforderungen sind im Code umgesetzt.',
            },
            points: [
                'Kontinuierlicher Anforderungsabgleich',
                'Manuelle Funktionstests',
                { text: 'Prüfung von Sonderfällen', example: 'z. B. Zeitablauf ohne Standortauswahl, Beitritt mit ungültigem Lobby-Code' },
                'Code-Reviews & Fehlerbehebung',
            ],
        },
        closing: 'Automatisierte Tests ergänzen die manuelle Qualitätssicherung, ersetzen sie jedoch nicht.',
        durationSec: 40,
        notes: [
            'Zielzeit: 30–45 Sek. Nicht alle Suites als bestanden bezeichnen und keine Coverage-Quote nennen.',
            'Links: 377 automatisierte Testfälle, entwicklungsbegleitend. Aufteilung: 173 Backend-Unit, 112 Frontend-Unit, 86 Integration, 6 End-to-End. Die Balken zeigen nur die Anzahl.',
            'Rechts: Umsetzungsstand von 8/20 auf 19/20. Das heißt im Code umgesetzt, nicht vollständig abgenommen.',
            'Manuell blieb nötig: Anforderungsabgleich, Funktionstests, Sonderfälle, Reviews. Schlusssatz: automatisierte Tests ergänzen die manuelle Sicherung, ersetzen sie nicht.',
        ],
    },

    18: {
        id: 18,
        stationId: 'qualitaet',
        theme: 'split',
        layout: 'statement',
        statementLines: [ 'Entdecken.', 'Raten.', 'Dazulernen.' ],
        eyebrow: 'Fazit',
        achieved: [
            'Interaktives, wetterbasiertes Geografie-Spiel',
            'Zentrale Spielmechaniken im Einzel- und Mehrspielermodus',
            'Anbindung externer Wetter- und Kartendienste',
            'Modulare Softwarearchitektur',
            'Entwicklungsbegleitende Qualitätssicherung',
        ],
        open: [
            'Erweiterung des Standortpools',
            'Weiterentwicklung und Balancing der Spielmechaniken',
            'Erweiterung der Testabdeckung auf zusätzliche Sonderfälle',
        ],
        durationSec: 50,
        notes: [
            'Zielzeit: ~50 Sek. Ergebnis, nicht die Feature-Liste aus Engineering wiederholen.',
            'Erreicht: ein spielbares Geografie-Spiel auf Wetterindizien, Solo und Mehrspieler, externe Wetter- und Kartendienste, eine modulare Architektur, Tests und Reviews während der Entwicklung.',
            'Nicht behaupten, alle 20 Anforderungen seien vollständig umgesetzt oder live abgenommen. 19/20 sind im Code belegt, R17 war zum Stand b877221 nur konfiguriert.',
            'Weiterentwicklungsmöglichkeiten: Standortpool erweitern, Spielmechaniken weiterentwickeln und balancen, Testabdeckung auf zusätzliche Sonderfälle ausweiten. Kein Live-Deploy und keine Team-Rollenmatrix — das sind keine Produktziele.',
            'Überleitung zur Live-Demo: „Statt weiter über TerraGuessr zu sprechen, spielen wir jetzt gemeinsam eine Runde.“',
        ],
    },

    // =========================================================================
    // Live-Demo & Q&A | Gesamtes Team (19–20)
    // =========================================================================

    19: {
        id: 19,
        stationId: 'qualitaet',
        theme: 'dark',
        layout: 'demo',
        title: 'TerraGuessr live',
        subtitle: 'Live-Demo · 5–10 Minuten',
        steps: [
            { number: '01', title: 'Start & 3D-Avatar', text: 'Globus, Explorer-Avatar & Direktstart' },
            { number: '02', title: 'Setup', text: 'Easy / Medium / Hard & Rundenwahl' },
            { number: '03', title: 'Publikumsrunde', text: 'Biom & Live-Wetter gemeinsam deuten' },
            { number: '04', title: 'Auswertung', text: 'Zielort, 0,1-km-Distanz & Punkte' },
            { number: '05', title: 'Mehrspieler-Lobby', text: '6-stelliger Code, 2 Clients & 15-s-Review' },
        ],
        prompt: {
            label: 'Publikumsrunde',
            question: 'Wo auf der Welt sind wir?',
            hint: 'Deuten Sie Biom, Wetter & Tageszeit — wir setzen den Tipp gemeinsam auf der Karte.',
            clues: [ '3D-Biom', 'Temperatur & Regen', 'Wind & Tageszeit', 'Höhe & UV' ],
        },
        durationSec: 480,
        notes: [
            'Zielzeit: 5–10 Min. (Richtwert ~8 Min.) | Pflichtbestandteil & zentrale Publikumsaktivierung.',
            'VORBEREITUNG VOR DEM VORTRAG: 1) `docker compose up -d` & `npm run dev --prefix frontend` (:8080) starten — ODER Live-URL prüfen. 2) Keine Google-Maps-API-Keys nötig. 3) Zweites Browserfenster für Mehrspieler-Beitritt bereithalten.',
            'Notfall-Backup bei Netzausfall: Aktuelle Screenshots auf Folien 07–09. Danach weiter zu Folie 20 („Vielen Dank. Fragen?“).',
        ],
    },

    20: {
        id: 20,
        stationId: 'qualitaet',
        theme: 'dark',
        layout: 'qa',
        title: 'Vielen Dank.',
        question: 'Fragen?',
        byline: 'Maksym · Linus · Yevhen · Isabelle',
        academicLine: 'TerraGuessr · SWE Kurs B · Gruppe D · 2026',
        hint: '4 Min. Diskussion & Q&A · Taste A für Anhang A1 (20 Anforderungen)',
        durationSec: 240,
        notes: [
            'Zielzeit: 4 Min. Q&A (1 Min. pro Teammitglied).',
            'Diese Folie erst NACH Abschluss der Live-Demo einblenden; Fragen fair im 4er-Team aufteilen.',
            'Bei Detailfragen zu einzelnen der 20 Anforderungen: Taste A öffnet Anhang A1 (Vollständige Anforderungsmatrix Stand b877221).',
        ],
    },
}

/**
 * Optional appendix slide — strictly outside the main timed presentation flow.
 * Accessible on demand during Q&A via key `A` and included as an appendix in the static PDF export.
 */
export const APPENDIX_SLIDES = [
    {
        id: 'A1',
        stationId: 'qualitaet',
        theme: 'light',
        layout: 'appendix-audit',
        title: 'Alle 20 Anforderungen im Überblick',
        subtitle: 'Anhang A1 · Abgleich docs/ruquirements.md gegen Commit b877221 (27.11.2026)',
        rows: [
            { nr: 1, text: 'Zufälliger Landstandort (140 Orte · 7 Biome · ≥ 400 km)', obligation: 'muss', kano: 'Basis', status: 'umgesetzt' },
            { nr: 2, text: 'Submit Guess / Final Submit · Best-of-N · Sperre', obligation: 'muss', kano: 'Basis', status: 'umgesetzt' },
            { nr: 3, text: 'Live-Wetterdaten via MET Norway (≤ 120 Min.)', obligation: 'muss', kano: 'Basis', status: 'umgesetzt' },
            { nr: 4, text: 'Zielort bis Rundenende serverseitig verborgen', obligation: 'muss', kano: 'Basis', status: 'umgesetzt' },
            { nr: 5, text: 'Easy (6 Städte) · Medium (−100 Pkt.) · Hard (−20 s)', obligation: 'sollte', kano: 'Begeisterung', status: 'umgesetzt' },
            { nr: 6, text: 'Kern-Wetterdaten mit Einheiten bei Rundenstart', obligation: 'muss', kano: 'Basis', status: 'umgesetzt' },
            { nr: 7, text: 'Tipp über 6-Städte-Auswahl oder Leaflet-Weltkarte', obligation: 'muss', kano: 'Basis', status: 'umgesetzt' },
            { nr: 8, text: 'Beliebiges Ändern vor Bestätigung · Timeout-Wertung', obligation: 'muss', kano: 'Basis', status: 'umgesetzt' },
            { nr: 9, text: 'Haversine-Distanz in km (1 Dezimalstelle)', obligation: 'muss', kano: 'Basis', status: 'umgesetzt' },
            { nr: 10, text: 'Punkteformel (0–5.000 · ≤ 100 km = 5.000 · monoton)', obligation: 'muss', kano: 'Leistung', status: 'umgesetzt' },
            { nr: 11, text: 'Zielort, bester Tipp & alle Versuche auf Karte', obligation: 'muss', kano: 'Basis', status: 'umgesetzt' },
            { nr: 12, text: 'Nächste Runde ≤ 2 s (Warm-Pool & Prefetching)', obligation: 'muss', kano: 'Leistung', status: 'umgesetzt' },
            { nr: 13, text: 'Wetter-Timeout 3 s · max. 3 Orte · sauberer Abbruch', obligation: 'muss', kano: 'Basis', status: 'umgesetzt' },
            { nr: 14, text: 'Interaktives 2-Runden-Tutorial & Field Guide', obligation: 'sollte', kano: 'Begeisterung', status: 'umgesetzt' },
            { nr: 15, text: 'Einheitliche, responsive Wetteranzeige (ohne Clipping)', obligation: 'muss', kano: 'Basis', status: 'umgesetzt' },
            { nr: 16, text: 'Mehrspieler (2–16) · 15-s-Review · Rangliste & Rematch', obligation: 'sollte', kano: 'Begeisterung', status: 'umgesetzt' },
            { nr: 17, text: 'Öffentliches HTTPS-Deployment & Browser-Kompatibilität', obligation: 'muss', kano: 'Basis', status: 'konfiguriert' },
            { nr: 18, text: '6-Monats-Archivierung (Konten) & täglicher Cron-Purge', obligation: 'sollte', kano: 'Unerheblich', status: 'umgesetzt' },
            { nr: 19, text: 'Geheime Keys nur serverseitig (0 Karten-/Wetter-Keys)', obligation: 'muss', kano: 'Basis', status: 'umgesetzt' },
            { nr: 20, text: 'Trennung UI (services/index.ts) & reine Domain-Logik', obligation: 'muss', kano: 'Unerheblich', status: 'umgesetzt' },
        ],
        footnote: 'Gesamt: 19/20 direkt im Code umgesetzt & getestet · R17 als Vercel/Render/Neon-CI/CD + Playwright (Chromium/Firefox/WebKit) konfiguriert.',
    },
]

export function getSlide(id)
{
    return SLIDES[id] ?? null
}

export function getDefinedSlideIds()
{
    return Object.keys(SLIDES).map(Number).sort((a, b) => a - b)
}
