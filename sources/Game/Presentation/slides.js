/**
 * Slide content — pure data, decoupled from SlideRenderer and PresentationController.
 *
 * 21-slide corporate-editorial academic presentation across 5 3D stations
 * (+ 2 optional Q&A appendix slides A1 & A2), strictly compliant with SWE Kurs B 2026
 * examination requirements (Gruppe D: Maksym, Linus, Isabel, Yevhen · 25–30 Min.):
 *
 *   Teil 1 — Maksym : Projektidee & Ziele                (Folien 01–04 · 3:00 Min.)
 *   Teil 2 — Linus  : Team & Gameplay                    (Folien 05–09 · 4:00 Min.)
 *   Teil 3 — Isabel : Herausforderungen & Lösungen       (Folien 10–13 · 4:00 Min.)
 *   Teil 4 — Yevhen : Aufwandsgegenüberstellung Plan/Ist (Folien 14–17 · 4:00 Min.)
 *   Teil 5 — Maksym : Erkenntnisse & Fazit               (Folien 18–19 · 1:00 Min.)
 *                     → Maksym gesamt: 3:00 + 1:00 = 4:00 Min.
 *   Teil 6 — Team   : Live-Demo & Fragerunde             (Folien 20–21 · 5–10 Min. + 4:00 Min. Q&A)
 *
 *   Gesamt-Vortragszeit: 16:00 Min. (4 × 4:00 Min.)
 *   Live-Demo:           5–10 Min. (Richtwert ~7–8 Min.)
 *   Fragerunde (Q&A):    4:00 Min. (1 Min. pro Person)
 *   Gesamtdauer:         25–30 Min.
 *
 * Every fact, team role, effort figure, requirement status, and test count is
 * verified against TerraGuessr repository HEAD `471f3e4` (docs/aufwandsschaetzung.pdf
 * Stand 01.12.2026, docs/ruquirements.md, docs/production.md, README.md).
 */
export const SLIDES = {

    // =========================================================================
    // Teil 1 — Maksym: Projektidee & Ziele (Folien 01–04 · Zielzeit: 3:00 Min.)
    // =========================================================================

    1: {
        id: 1,
        stationId: 'konzept',
        speaker: 'Maksym',
        part: 'Teil 1 · Projektidee & Ziele',
        theme: 'dark',
        layout: 'title',
        title: 'TerraGuessr',
        subtitle: 'Die Welt spielerisch entdecken.',
        byline: 'Maksym · Linus · Isabel · Yevhen',
        academicLine: 'Abschlusspräsentation · 2026',
        durationSec: 35,
        notes: [
            'Sprecher: Maksym | Zielzeit: ~35 Sek. (Teil 1 gesamt: 3:00 Min. · Maksym gesamt inkl. Teil 5: 4:00 Min.)',
            'Begrüßung & ruhiger Blickkontakt: Prüfer:in und Kommiliton:innen willkommen heißen.',
            'Publikumsaktivierung mit Bezug zum 3D-Globus (Handzeichen): „Stellen Sie sich vor: 20,6 °C, Nacht, Regen auf einer kleinen 3D-Insel — kein Ortsname, kein Foto. Wer traut sich zu, allein aus Natur und Wetter den Ort auf unserem Planeten zu finden?“ Kurze Sprechpause (2 Sek.) für Reaktionen.',
            'Überleitung zu Folie 02: „Genau das ist TerraGuessr — doch bevor wir ins Spiel schauen, zeigen wir kurz, warum uns diese Idee so wichtig war.“',
        ],
    },

    2: {
        id: 2,
        stationId: 'konzept',
        speaker: 'Maksym',
        part: 'Teil 1 · Projektidee & Ziele',
        theme: 'split',
        layout: 'split-idea',
        problemLabel: 'Problem & Motivation',
        problemHeadline: 'Man schützt, was man kennt und schätzt.',
        ideaLabel: 'Projektidee',
        ideaTitle: 'Die Welt spielerisch erleben',
        ideaLead: 'Mit TerraGuessr erkunden Spieler Regionen der Erde und stärken das Bewusstsein für unseren Planeten.',
        durationSec: 60,
        notes: [
            'Sprecher: Maksym | Zielzeit: ~60 Sek.',
            'Problemstellung & Motivation: Der Klimawandel beschäftigt unser Team sehr. Trockene Zahlen und Berichte allein schaffen jedoch selten emotionale Nähe — man schützt vor allem das, was man kennt, erlebt und schätzt.',
            'Projektidee & Vision: Mit TerraGuessr wollen wir genau diese Verbundenheit spielerisch stärken. Statt abstrakter Fakten erleben Spieler Regionen unserer Erde anhand von Natur und aktuellem Wetter und entwickeln Neugier auf die Vielfalt unseres Planeten — allein oder gemeinsam.',
            'Ehrliche Einordnung: Das Spiel senkt natürlich nicht direkt Emissionen — sein Beitrag liegt in der spielerischen Bewusstseinsbildung und Aufmerksamkeit für den Klimaschutz.',
            'Hinweis (kein Vorgriff): Spielablauf und Mechanik folgen bewusst erst bei Linus (Folie 09), technische Schnittstellen erst bei Isabel.',
        ],
    },

    3: {
        id: 3,
        stationId: 'konzept',
        speaker: 'Maksym',
        part: 'Teil 1 · Projektidee & Ziele',
        theme: 'light',
        layout: 'goals',
        title: 'Projektziele & Anforderungsanalyse',
        subtitle: 'Drei klare Leitziele – und die Einordnung unserer 20 Anforderungen nach dem Kano-Modell.',
        goalsTitle: 'Projektziele',
        goals: [
            {
                index: '01',
                title: 'Die Welt entdecken',
                text: 'Geografisches Wissen und Klimabewusstsein stärken.',
            },
            {
                index: '02',
                title: 'Einfacher Zugang',
                text: 'Direkt im Browser, ohne Installation.',
            },
            {
                index: '03',
                title: 'Fairer Wettbewerb',
                text: 'Spielspaß im Einzel- und Mehrspielermodus.',
            },
        ],
        kano: {
            title: 'Anforderungsanalyse · Kano-Modell',
            total: 20,
            pflicht: 16,
            soll: 4,
            xAxis: 'Erfüllungsgrad der Anforderungen',
            yAxis: 'Kundenzufriedenheit',
            groups: [
                {
                    key: 'delight',
                    label: 'Begeisterungsanforderungen',
                    shortLabel: 'Begeisterung',
                    count: 3,
                    items: [
                        'Schwierigkeitsgrade',
                        'Interaktives Tutorial',
                        'Multiplayer & Rangliste',
                    ],
                },
                {
                    key: 'perf',
                    label: 'Leistungsanforderungen',
                    shortLabel: 'Leistung',
                    count: 2,
                    items: [
                        'Punktesystem',
                        'Kurze Ladezeiten',
                    ],
                },
                {
                    key: 'indiff',
                    label: 'Unerhebliche Anforderungen',
                    shortLabel: 'Unerheblich',
                    count: 2,
                    items: [
                        'Ergebnisspeicherung',
                        'Trennung von UI und Spiellogik',
                    ],
                },
                {
                    key: 'basis',
                    label: 'Basisanforderungen',
                    shortLabel: 'Basis',
                    count: 13,
                    items: [
                        'Spielablauf',
                        'Wetterdaten',
                        'Sicherheit & Betrieb',
                    ],
                },
            ],
        },
        footerBar: 'Verbindlichkeit (16 Pflicht · 4 Soll) und Kano-Modell (Kundenzufriedenheit) betrachten zwei unabhängige Dimensionen',
        durationSec: 60,
        notes: [
            'Sprecher: Maksym | Zielzeit: ~60 Sek.',
            'Links unsere drei messbaren Leitziele: (1) Geografisches Wissen und Klimabewusstsein spielerisch fördern; (2) Niedrigschwelliger Zugang direkt im Browser ohne Installation; (3) Fairer Wettbewerb im Einzel- und Mehrspielermodus.',
            'Rechts die Übersetzung in 20 dokumentierte Anforderungen nach dem Kano-Modell (X-Achse: Erfüllungsgrad, Y-Achse: Kundenzufriedenheit):',
            '• 13 Basisanforderungen (alle Pflicht): selbstverständlich erwartet — fehlen sie, entsteht sofort Unzufriedenheit (Kernspielablauf, Wetterdaten, HTTPS-Zugang, serverseitige API-Schlüssel).',
            '• 2 Leistungsanforderungen (alle Pflicht): je besser erfüllt, desto höher die Zufriedenheit (faire Bewertungsformel R10, max. 2 s Ladezeit zur nächsten Runde R12).',
            '• 3 Begeisterungsanforderungen (alle Soll): schaffen Mehrwert über den Kern hinaus (Schwierigkeitsgrade R5, interaktives Tutorial R14, Mehrspieler-Lobby & Rangliste R16).',
            '• 2 Unerhebliche Anforderungen (1 Pflicht, 1 Soll): für Nutzende kaum direkt spürbar — zeigt die Trennung von Verbindlichkeit und Kano: R20 (Trennung UI/Spiellogik) ist Pflicht für Wartbarkeit, im Kano-Modell aber unerheblich; R18 (6-Monats-Speicherung) ist eine Sollanforderung.',
        ],
    },

    4: {
        id: 4,
        stationId: 'konzept',
        speaker: 'Maksym',
        part: 'Teil 1 · Projektidee & Ziele',
        theme: 'light',
        layout: 'agenda',
        title: 'Agenda',
        subtitle: 'Ablauf im 30-Minuten-Zeitrahmen',
        items: [
            { number: '01', label: 'Idee & Ziele', speaker: 'Maksym', duration: '3 Min.', minutes: 3, active: true },
            { number: '02', label: 'Team & Gameplay', speaker: 'Linus', duration: '4 Min.', minutes: 4 },
            { number: '03', label: 'Hürden & Lösungen', speaker: 'Isabel', duration: '4 Min.', minutes: 4 },
            { number: '04', label: 'Aufwand Plan / Ist', speaker: 'Yevhen', duration: '4 Min.', minutes: 4 },
            { number: '05', label: 'Erkenntnisse & Fazit', speaker: 'Maksym', duration: '1 Min.', minutes: 1 },
        ],
        overview: [
            { duration: '16 Min.', label: 'Vortrag', weight: 16, tone: 'primary' },
            { duration: '5–10 Min.', label: 'Live-Demo', weight: 8, tone: 'accent' },
            { label: 'Fragerunde', weight: 4, tone: 'muted' },
        ],
        durationSec: 25,
        notes: [
            'Sprecher: Maksym | Zielzeit: ~25 Sek.',
            'Agenda knapp als roten Faden vorstellen: Nach Motivation, Projektidee und Zielen übernimmt Linus (Team, Rollen & Gameplay), dann Isabel (Herausforderungen & Lösungen), Yevhen (Plan/Ist-Aufwand) und ich schließe mit Erkenntnissen & Fazit ab — gefolgt von Live-Demo und Fragerunde.',
            'Klare Übergabe an Linus (Station 02): „Wer hinter TerraGuessr steckt, wie wir zusammengearbeitet haben und wie das Spiel funktioniert, stellt Ihnen jetzt Linus vor.“',
        ],
    },

    // =========================================================================
    // Teil 2 — Linus: Team & Gameplay (Folien 05–09 · 4:00 Min.)
    // =========================================================================

    5: {
        id: 5,
        stationId: 'gameplay',
        speaker: 'Linus',
        part: 'Teil 2 · Team & Gameplay',
        theme: 'dark',
        layout: 'divider',
        sectionNumber: '02',
        kicker: 'Teil 2 · Linus',
        title: 'Team & Gameplay',
        subtitle: 'Rollen · Zusammenarbeit · Spielkonzept',
        durationSec: 10,
        notes: [
            'Sprecher: Linus | Zielzeit: ~10 Sek. (Teil 2 gesamt: 4:00 Min.)',
            'Kurzer Übergang nach dem Stationswechsel auf Station 02 — ruhige Sprechpause, Blickkontakt zum Publikum.',
        ],
    },

    6: {
        id: 6,
        stationId: 'gameplay',
        speaker: 'Linus',
        part: 'Teil 2 · Team & Gameplay',
        theme: 'light',
        layout: 'team',
        title: 'Unser Team',
        members: [
            {
                name: 'Maksym',
                role: 'Lead Software Architect & Developer',
                avatar: '/presentation/team/maksym.webp',
            },
            {
                name: 'Linus',
                role: 'UI/UX Designer & Project Coordinator',
                avatar: '/presentation/team/linus.webp',
            },
            {
                name: 'Isabel',
                role: 'Product Owner & Quality Assurance (QA)',
                avatar: '/presentation/team/isabel.webp',
            },
            {
                name: 'Yevhen',
                role: 'Software Developer & Technical Documentation',
                avatar: '/presentation/team/yevhen.webp',
            },
        ],
        durationSec: 55,
        notes: [
            'Sprecher: Linus | Zielzeit: ~55 Sek.',
            'Alle vier Teammitglieder persönlich und wertschätzend mit ihren Kernrollen vorstellen:',
            '• Maksym — Lead Software Architect & Developer: Systemarchitektur, 3D-Umsetzung, Frontend & Backend.',
            '• Linus — UI/UX Designer & Project Coordinator: Gestaltung, Benutzerführung & Projektkoordination.',
            '• Isabel — Product Owner & Quality Assurance (QA): Fachliche Anforderungen, Produktperspektive & Qualitätssicherung.',
            '• Yevhen — Software Developer & Technical Documentation: Softwareentwicklung, Tests, CI/CD, UML & technische Dokumentation.',
            'Diese klare Rollenteilung hielt Fachlichkeit, Gestaltung und technische Umsetzung sauber verzahnt.',
        ],
    },

    7: {
        id: 7,
        stationId: 'gameplay',
        speaker: 'Linus',
        part: 'Teil 2 · Team & Gameplay',
        theme: 'dark',
        layout: 'distribution',
        title: 'Aufgabenverteilung im Projektverlauf',
        subtitle: 'Klare Verantwortlichkeiten von der Idee bis zur Abschlusspräsentation',
        phases: [
            {
                num: '01',
                phase: 'Ideenfindung',
                owners: 'Alle 4',
                detail: 'Spielkonzept, Leitidee und Zielsetzung gemeinsam erarbeitet',
                members: [ 'M', 'L', 'I', 'Y' ],
            },
            {
                num: '02',
                phase: 'Anforderungsanalyse',
                owners: 'Linus · Isabel · Yevhen',
                detail: '20 funktionale und nicht-funktionale Anforderungen strukturiert',
                members: [ 'L', 'I', 'Y' ],
            },
            {
                num: '03',
                phase: 'Implementierung & Qualität',
                owners: 'Maksym · Yevhen',
                detail: 'Frontend, 3D-Szene, Backend, automatisierte Tests & CI/CD',
                members: [ 'M', 'Y' ],
            },
            {
                num: '04',
                phase: 'Studienartefakte & Demo',
                owners: 'Alle 4',
                detail: 'UML-Diagramm, Aufwandsschätzung, Präsentation & Live-Demo',
                members: [ 'M', 'L', 'I', 'Y' ],
            },
        ],
        legend: [
            { code: 'M', name: 'Maksym' },
            { code: 'L', name: 'Linus' },
            { code: 'I', name: 'Isabel' },
            { code: 'Y', name: 'Yevhen' },
        ],
        durationSec: 50,
        notes: [
            'Sprecher: Linus | Zielzeit: ~50 Sek.',
            'Wer trug in welcher Projektphase Verantwortung? (Werkzeuge und KI-Regeln folgen direkt auf Folie 08 — hier nicht vorgreifen!):',
            '1) Ideenfindung zu viert: Gemeinsames Brainstorming zu Spielidee und Zielsetzung.',
            '2) Anforderungsanalyse: Linus, Isabel und Yevhen strukturierten die 20 Anforderungen als verbindliche Basis.',
            '3) Implementierung & Qualität: Maksym und Yevhen entwickelten die Webanwendung inkl. automatisierter Tests parallel zu den Features (konkrete Test- und Review-Zahlen folgen bei Isabel).',
            '4) Abschlussartefakte zu viert: UML-Anwendungsfalldiagramm (12 Use Cases, 5 Akteure), Aufwandsschätzung sowie diese Präsentation und Live-Demo.',
        ],
    },

    8: {
        id: 8,
        stationId: 'gameplay',
        speaker: 'Linus',
        part: 'Teil 2 · Team & Gameplay',
        theme: 'light',
        layout: 'collaboration',
        title: 'Teamorganisation & Zusammenarbeit',
        left: {
            label: 'Anforderungsanalyse',
            tool: { id: 'google-docs', label: 'Google Docs' },
            ai: {
                tone: 'without',
                label: 'Ohne KI',
                items: [ 'Ideenfindung', 'Anforderungsanalyse' ],
            },
        },
        right: {
            label: 'Entwicklung',
            tool: { id: 'github', label: 'GitHub' },
            ai: {
                tone: 'with',
                label: 'Mit KI',
                items: [ 'Entwicklung', 'Tests', 'Dokumentation' ],
            },
        },
        exchange: {
            forward: 'Anforderungen',
            backward: 'Feedback & technische Klärung',
            channelsLabel: 'Kommunikationskanäle',
            channels: [
                { id: 'whatsapp', label: 'WhatsApp' },
                { id: 'discord', label: 'Discord' },
            ],
        },
        durationSec: 55,
        notes: [
            'Sprecher: Linus | Zielzeit: ~55 Sek.',
            'Wie haben wir konkret zusammengearbeitet — Werkzeuge, Informationsfluss und unsere KI-Richtlinie:',
            '• Werkzeuge & Kommunikation: Google Docs für die fachlichen Anforderungen, GitHub für Code, Versionierung und Reviews. Im Alltag stimmten wir uns kurz über WhatsApp ab und klärten technische Fragen gezielt in Discord-Calls.',
            '• Rückkopplung statt Einbahnstraße: Aus der Umsetzung und dem Playtesting flossen laufend Feedback und technische Klärungen zurück — so wurden Details wie Best-of-N-Tipps gezielt in den Anforderungen nachgeschärft.',
            '• Klare KI-Grenze: Ideenfindung und Anforderungsanalyse blieben bewusst reine Teamarbeit ohne KI; in Entwicklung, Tests und Dokumentation setzten wir KI gezielt als Werkzeug ein und sicherten Ergebnisse durch Reviews ab.',
            'Überleitung zu Folie 09: „Wie sich dieses Konzept aus Spielersicht anfühlt und wie eine Runde konkret abläuft, zeige ich jetzt.“',
        ],
    },

    9: {
        id: 9,
        stationId: 'gameplay',
        speaker: 'Linus',
        part: 'Teil 2 · Team & Gameplay',
        theme: 'dark',
        layout: 'gameplay-overview',
        title: 'Gameplay – Wie funktioniert TerraGuessr?',
        hero: {
            src: '/presentation/screens/gameplay-overview.webp',
            alt: 'TerraGuessr Spielansicht mit 3D-Insel-Diorama, Echtzeit-Wetterdaten und Weltkarte zur Tippabgabe',
        },
        steps: [
            {
                number: '01',
                title: 'Umgebung erkunden',
                description: '3D-Biome, Landschaft und Tageszeit',
            },
            {
                number: '02',
                title: 'Hinweise nutzen',
                description: 'Echtzeit-Wetterdaten analysieren',
            },
            {
                number: '03',
                title: 'Standort erraten',
                description: 'Tipp auf der Weltkarte abgeben',
            },
        ],
        durationSec: 70,
        notes: [
            'Sprecher: Linus | Zielzeit: ~1:10 Min. (Teil 2 gesamt: 4:00 Min.)',
            'UI/UX-Konzept und Kern-Gameplay aus Spielersicht in drei Schritten (bewusst ohne technische Backend-/Pivot-Details — die folgen bei Isabel):',
            '• 01 — Umgebung erkunden: Zu Beginn jeder Runde landet man auf einem 3D-Diorama aus 7 Biomen und 140 weltweiten Orten. Landschaft, Vegetation und Tageszeit liefern erste visuelle Hinweise — hier etwa eine tropische Küsteninsel bei Abenddämmerung.',
            '• 02 — Hinweise nutzen: Oben links zeigt das Wetterpanel aktuelle Echtzeitdaten des gesuchten Ortes — Temperatur, Niederschlag, Luftfeuchtigkeit und Wind. Optional lassen sich weitere Indizien wie Höhe oder Wolkenbedeckung freischalten.',
            '• 03 — Standort erraten: Alle Eindrücke werden kombiniert, unten rechts setzt man seinen Pin auf der Weltkarte und bestätigt den Tipp — anschließend bewertet das Spiel die Distanz mit bis zu 5.000 Punkten.',
            '• Modi & Einstieg: Direkt im Browser spielbar (auch als Gast) in drei Schwierigkeitsgraden (Easy mit 6 Städten, Medium, Hard) — sowohl im Einzelspieler als auch im Mehrspielermodus für 2–16 Personen.',
            'Klare Übergabe an Isabel (Station 03): „Welche technischen und organisatorischen Hürden uns auf dem Weg dorthin begegnet sind und wie wir sie gelöst haben, zeigt jetzt Isabel.“',
        ],
    },

    // =========================================================================
    // Teil 3 — Isabel: Herausforderungen & Lösungen (Folien 10–13 · 4:00 Min.)
    // =========================================================================

    10: {
        id: 10,
        stationId: 'engineering',
        speaker: 'Isabel',
        part: 'Teil 3 · Herausforderungen & Lösungen',
        theme: 'light',
        layout: 'divider',
        sectionNumber: '03',
        kicker: 'Teil 3 · Isabel',
        title: 'Herausforderungen & Lösungen',
        subtitle: '3D-Diorama-Pivot · Wetter & Multiplayer · Organisation & Qualität',
        durationSec: 10,
        notes: [
            'Sprecherin: Isabel | Zielzeit: ~10 Sek. (Teil 3 gesamt: 4:00 Min.)',
            'Kurzer Übergang nach dem Stationswechsel auf Station 03.',
        ],
    },

    11: {
        id: 11,
        stationId: 'engineering',
        speaker: 'Isabel',
        part: 'Teil 3 · Herausforderungen & Lösungen',
        theme: 'dark',
        layout: 'diorama-pivot',
        title: 'Vom Street-View-Risiko zum 3D-Diorama',
        pivotDiagram: {
            before: {
                kicker: 'VORHER · STREET-VIEW-PROTOTYP',
                clientTitle: 'Google Street View SDK',
                clientSub: 'Direktabruf im Browser',
                risks: [
                    { code: 'R4', text: 'Zielkoordinaten im Client sichtbar' },
                    { code: 'R19', text: 'Externe Google-API-Keys erforderlich' },
                ],
            },
            bridgeLabel: 'Architektur-Pivot',
            after: {
                kicker: 'NACHHER · SERVERSEITIGES 3D-DIORAMA',
                serverTitle: 'TerraGuessr Backend',
                serverSub: 'Zielort & Koordinaten verborgen',
                serverBadge: 'R4 geschützt',
                payloadLabel: 'Anonymisierte 3D-Szene + Wetterwerte',
                clientLeftTitle: 'Prozedurales 3D-Diorama',
                clientLeftSub: 'Kein Foto- oder Orts-Leak',
                clientRightTitle: 'Offene Leaflet-/Esri-Karte',
                clientRightSub: '0 API-Keys · R19 erfüllt',
            },
        },
        stages: [
            {
                kind: 'problem',
                title: 'Problem',
                points: [
                    'Zielkoordinaten im Browser sichtbar (R4)',
                    'Abhängigkeit von Google-API-Keys (R19)',
                ],
            },
            {
                kind: 'solution',
                title: 'Lösung',
                points: [
                    'Prozedurale 3D-Szene statt Street View',
                    'Offene Leaflet-/Esri-Karte ohne Key',
                ],
            },
            {
                kind: 'outcome',
                title: 'Ergebnis',
                points: [
                    'Zielort erst nach Rundenende sichtbar',
                    '0 externe Karten-API-Keys',
                ],
            },
        ],
        durationSec: 75,
        notes: [
            'Sprecherin: Isabel | Zielzeit: ~1:15 Min.',
            'Technische Hürde #1 direkt aus dem Projektverlauf (Spielprinzip hat Linus bereits gezeigt — hier geht es rein um das Architektur- und Sicherheitsproblem):',
            '• Ausgangsproblem (links): Unser früher Prototyp nutzte Google Street View. Dabei traten zwei kritische Konflikte auf: Das Client-SDK verriet Zielkoordinaten im Browser (Verstoß gegen R4) und verlangte Google-API-Keys (R19). Zusätzlich führten fehlende Vorab-Mockups dazu, dass mehrere frühe UI-Entwürfe verworfen wurden.',
            '• Architektur-Pivot (rechts): Wir haben Street View durch ein serverseitiges 3D-Diorama-Konzept ersetzt und für die Weltkarte auf offene Leaflet-/Esri-Kacheln umgestellt.',
            '• Ergebnis: Der Client erhält nur eine anonymisierte Szene samt Wetterwerten — Zielort und Koordinaten bleiben bis zum Rundenende sicher auf dem Server, komplett ohne externe Karten-API-Keys.',
        ],
    },

    12: {
        id: 12,
        stationId: 'engineering',
        speaker: 'Isabel',
        part: 'Teil 3 · Herausforderungen & Lösungen',
        theme: 'light',
        layout: 'challenge-visual',
        title: 'Technische Herausforderungen & Lösungen',
        weatherArch: {
            heading: 'Live-Wetter & Ladezeiten',
            kicker: 'Caching & Prefetching',
            api: {
                title: 'MET Norway API',
                badge: 'Locationforecast 2.0',
                subtitle: 'Live-Wetterdaten & Höhenprofil · ohne API-Key',
            },
            fetchLabel: 'Live-Abruf (HTTPS)',
            engineTitle: 'BACKEND · CACHING & PREFETCHING',
            cache: {
                title: 'In-Memory Cache',
                detail: 'Wetter & Höhe aus einem Abruf',
                note: 'Cache-Hit → kein API-Call',
            },
            prefetch: {
                title: 'Warm-Pool & Prefetch',
                detail: 'Warm-Pool: Runde 1 vorgewärmt',
                note: 'Prefetch: Runde N+1 vorab bereit',
            },
            deliveryLabel: 'Sofortiger Abruf',
            triggerLabel: 'Prefetch Runde N+1',
            client: {
                title: 'Spielclient',
                detail: '3D-Diorama & Live-Wetter',
            },
            target: {
                kicker: 'ZIEL',
                label: 'Rundenwechsel ≤ 2 Sekunden',
            },
        },
        multiplayerArch: {
            heading: 'Mehrspieler-Synchronisation',
            kicker: '2–16 Spieler · State Machine',
            playersHeader: '2–16 SPIELER',
            playersSub: 'Lobby-Code · Browser-Clients',
            players: [
                { label: 'Host', isHost: true },
                { label: 'Spieler 2' },
                { label: 'Spieler 3' },
                { label: 'Spieler 4–16', isGroup: true },
            ],
            uploadLabel: 'Tipps & Aktionen',
            pollLabel: 'HTTP-Polling (1 s)',
            serverTitle: 'ZENTRALER SERVER · STATE MACHINE',
            serverSub: 'Single Source of Truth',
            states: [
                { id: 'waiting', code: 'waiting', title: 'Lobby' },
                { id: 'playing', code: 'playing', title: 'Spielrunde' },
                { id: 'review', code: 'review', title: 'Auswertung' },
                { id: 'finished', code: 'finished', title: 'Rangliste' },
            ],
            loopLabel: 'Nächste Runde (N+1)',
            syncNoteLeft: 'Konsistenter Zustand',
            syncNoteRight: 'Für alle 2–16 Spieler',
            outcomeTitle: 'SYNCHRONISIERTER SPIELABLAUF',
            guarantees: [
                { title: 'Identische 3D-Runde', detail: 'Gleicher Ort & Wetter' },
                { title: 'Gemeinsamer Timer', detail: 'Private Tipps' },
                { title: 'Gemeinsamer Reveal', detail: 'Auswertung & Rangliste' },
            ],
        },
        durationSec: 80,
        notes: [
            'Sprecherin: Isabel | Zielzeit: ~1:20 Min.',
            'Links — Live-Wetter & Ladezeiten (R12/R13):',
            '• Externe Wetterdaten kommen ohne API-Key von der MET Norway API (Locationforecast 2.0, 3 s Timeout, max. 3 Orte, Aktualität ≤ 120 Min.).',
            '• Um externe Latenzen vom Spielablauf zu entkoppeln, kombiniert das Backend einen In-Memory-Cache (15–60 Min. TTL, max. 512 Orte, Request-Deduplizierung & Circuit Breaker) mit einem Warm-Pool für Runde 1 sowie Hintergrund-Prefetching der Folgerunde N+1.',
            '• Ergebnis: Beim Rundenwechsel liegt die vorvalidierte 3D-Szene samt Wetter bereit — das adressiert unser Ziel von ≤ 2 Sekunden für den Rundenwechsel.',
            'Rechts — Mehrspieler-Synchronisation (R16):',
            '• 2–16 Spieler verbinden sich per 6-stelligem Code mit dem zentralen Backend. Statt WebSockets nutzen die Clients 1-s-HTTP-Polling für den aktuellen State-Snapshot und senden ihre Tipps per POST.',
            '• Eine serverseitige State Machine auf PostgreSQL (waiting → playing → 15 s review → nächste Runde / finished) mit atomaren Transaktionen fungiert als Single Source of Truth.',
            '• Ergebnis: Alle Spieler erleben exakt dieselbe 3D-Runde, denselben Timer und einen gemeinsamen 15-s-Reveal ohne Vorab-Leak des Zielorts.',
        ],
    },

    13: {
        id: 13,
        stationId: 'engineering',
        speaker: 'Isabel',
        part: 'Teil 3 · Herausforderungen & Lösungen',
        theme: 'split',
        layout: 'challenges',
        railHeadline: 'Qualitätssicherung',
        railStats: [
            {
                kind: 'counter',
                target: 377,
                value: '377',
                label: 'Automatisierte Tests',
            },
            {
                kind: 'ratio',
                value: '2×',
                label: 'Review-Aufwand',
                planLabel: 'Plan',
                actualLabel: 'Ist',
                planRatio: 0.5,
                actualRatio: 1,
                tone: 'accent',
            },
        ],
        title: 'Herausforderungen im Projektalltag',
        items: [
            {
                kind: 'schedule',
                challenge: 'Zeitliche Abstimmung',
                problem: 'Unterschiedliche Arbeitszeiten',
                solution: 'Flexible Aufgabenverteilung',
            },
            {
                kind: 'ai-review',
                challenge: 'Arbeiten mit KI',
                problem: 'Schnelle Code-Erstellung',
                solution: 'Intensivere Code-Reviews',
                tone: 'accent',
            },
            {
                kind: 'keep-alive',
                challenge: 'Technischer Betrieb',
                problem: 'Server-Standby',
                solution: 'Keep-Alive-Anfragen',
            },
        ],
        durationSec: 75,
        notes: [
            'Sprecherin: Isabel | Zielzeit: ~1:15 Min.',
            'Neben den technischen Hürden offen über unseren Projektalltag und die Qualitätssicherung sprechen:',
            '01 Zeitliche Abstimmung: Da wir neben dem Studium zu sehr unterschiedlichen Zeiten gearbeitet haben, haben wir Aufgaben flexibel verteilt und asynchron abgestimmt.',
            '02 Arbeiten mit KI: Mit KI-Unterstützung entstand neuer Code deutlich schneller — gerade nach größeren UI-Umbauten mussten wir ihn aber gründlicher prüfen und manuell testen. Dadurch hat sich unser Review-Aufwand im Vergleich zum Plan verdoppelt (konkrete Personentage zeigt gleich Yevhen).',
            '03 Technischer Betrieb: Im Free-Tier-Hosting auf Render ging der Server bei Inaktivität in den Ruhezustand; regelmäßige Keep-Alive-Anfragen halten den Dienst erreichbar.',
            'Qualitätssicherung links einordnen: Ein gezieltes Zwischenaudit deckte reale Detailfehler auf (z. B. Distanzformat auf 0,1 km, abgeschnittene Wetter-Labels), und 377 automatisierte Tests (Unit, PostgreSQL-Integration, Playwright-E2E über 3 Browser-Engines) sichern die Stabilität dauerhaft ab.',
            'Klare Übergabe an Yevhen (Station 04): „Wie sich diese Umbauten und Prüfungen konkret in unseren Plan- und Ist-Zahlen niederschlugen, zeigt jetzt Yevhen.“',
        ],
    },

    // =========================================================================
    // Teil 4 — Yevhen: Aufwandsgegenüberstellung Plan/Ist (Folien 14–17 · 4:00 Min.)
    // =========================================================================

    14: {
        id: 14,
        stationId: 'qualitaet',
        speaker: 'Yevhen',
        part: 'Teil 4 · Aufwandsgegenüberstellung Plan/Ist',
        theme: 'dark',
        layout: 'divider',
        sectionNumber: '04',
        kicker: 'Teil 4 · Yevhen',
        title: 'Aufwand Plan / Ist',
        subtitle: 'Expertenschätzung · Visueller Vergleich · Ursachen der Abweichungen',
        durationSec: 10,
        notes: [
            'Sprecher: Yevhen | Zielzeit: ~10 Sek. (Teil 4 gesamt: 4:00 Min.)',
            'Kurzer Übergang nach dem Stationswechsel auf Station 04.',
        ],
    },

    15: {
        id: 15,
        stationId: 'qualitaet',
        speaker: 'Yevhen',
        part: 'Teil 4 · Aufwandsgegenüberstellung Plan/Ist',
        theme: 'light',
        layout: 'effort-summary',
        title: 'Aufwand: Plan vs. Ist',
        waterfall: {
            unit: 'PT',
            scaleMax: 18,
            planBase: 13.0,
            riskReserve: 2.6,
            riskPercent: 20,
            planTotal: 15.6,
            actual: 16.875,
            deviation: 1.275,
            deviationPct: 8.2,
            labels: {
                planBase: 'Geplanter Aufwand',
                riskReserve: 'Risikoreserve',
                planTotal: 'Plan inkl. Risiko',
                deviation: 'Abweichung',
                actual: 'Tatsächlicher Aufwand',
            },
        },
        methodNote: 'Expertenschätzung (1 PT = 8 h) · Ist-Werte als gerundete Näherungswerte, keine minutengenaue Zeiterfassung.',
        durationSec: 65,
        notes: [
            'Sprecher: Yevhen | Zielzeit: ~1:05 Min.',
            'Schätzgrundlage klar und fachlich sauber erklären (docs/aufwandsschaetzung.pdf, Stand 01.12.2026):',
            '• Fachterminus kurz erläutern: Wir rechneten in Personentagen (1 PT = 8 Stunden, kleinste Einheit 0,125 PT = 1 Stunde) per Expertenschätzung. Studienleistungen wie UML, Aufwandsschätzung und Präsentation sind enthalten; Wartung/Gewährleistung = 0 PT.',
            '• Gesamtergebnis im Wasserfall von links nach rechts lesen: Geplant waren 13,00 PT Basisaufwand plus 20 % Risikoreserve (+2,60 PT) = 15,60 PT Gesamtplan.',
            '• Tatsächlicher Aufwand: 16,875 PT (135 Stunden) — gegenüber dem Gesamtplan inkl. Risiko eine Abweichung von nur +1,275 PT (+8,2 %). Ohne Risikoreserve entspricht das +3,875 PT (+29,8 %); der 20-%-Zuschlag fing also rund zwei Drittel des Mehraufwands ab.',
            '• Wichtiger Transparenzpunkt: Die Ist-Werte sind keine lückenlose oder minutengenaue Zeiterfassung, sondern gerundete, gut gestützte Näherungswerte (Sitzungszeiten auf 0,125 PT gerundet; reine Code-Implementierung aus der GitHub-Historie abgeleitet).',
        ],
    },

    16: {
        id: 16,
        stationId: 'qualitaet',
        speaker: 'Yevhen',
        part: 'Teil 4 · Aufwandsgegenüberstellung Plan/Ist',
        theme: 'dark',
        layout: 'effort-chart',
        title: 'Plan vs. Ist je Arbeitspaket',
        maxVal: 8.0,
        rows: [
            { label: 'Konzeption', plan: 3.50, actual: 4.00 },
            { label: 'Implementierung', plan: 5.00, actual: 7.50, isImplementation: true },
            { label: 'Doku & Präsentation', plan: 2.25, actual: 2.125 },
            { label: 'Tests & Reviews', plan: 1.00, actual: 1.50 },
            { label: 'Deployment / CI/CD', plan: 0.50, actual: 0.50 },
            { label: 'Besprechungen', plan: 0.50, actual: 0.75 },
            { label: 'Projektmanagement', plan: 0.25, actual: 0.50 },
        ],
        callout: {
            label: 'Aufwand außerhalb der Implementierung',
        },
        durationSec: 80,
        notes: [
            'Sprecher: Yevhen | Zielzeit: ~1:20 Min.',
            'Das Balkendiagramm von oben nach unten auf Arbeitspaket-Ebene lesen (Detailursachen folgen bewusst erst auf Folie 17 — hier noch nicht vorwegnehmen!):',
            '1) AP 2 Implementierung (5,00 → 7,50 PT, inkl. direkt mit den Features entwickelter automatisierter Tests) ist absolut der größte Block und der deutlichste Zuwachs.',
            '2) Nur AP 3 Dokumentation & Präsentation blieb leicht unter Plan (2,25 → 2,125 PT); Deployment / CI/CD traf den Plan exakt (0,50 PT).',
            '3) Zentrale Struktur-Erkenntnis rechts: 56 % des Gesamtaufwands (9,375 PT) lagen außerhalb der eigentlichen Programmierung — allein Konzeption umfasste 4,00 PT, dazu Doku, Tests/Reviews, Besprechungen und Projektmanagement.',
            'Überleitung zu Folie 17: „Welche Teilpakete und konkreten Ursachen hinter diesen Abweichungen stecken, zeigt der nächste Blick.“ (Alle 16 Einzelzeilen liegen für Q&A in Anhang A2.)',
        ],
    },

    17: {
        id: 17,
        stationId: 'qualitaet',
        speaker: 'Yevhen',
        part: 'Teil 4 · Aufwandsgegenüberstellung Plan/Ist',
        theme: 'light',
        layout: 'effort-deviations',
        title: 'Abweichungen & ihre Ursachen',
        chart: {
            unit: 'PT',
            minVal: -0.5,
            maxVal: 2.0,
            groups: [
                {
                    tone: 'over',
                    tag: 'Über Plan',
                    items: [
                        { pkg: 'UI & 3D', delta: 1.75, cause: 'Mehrere Designänderungen', hero: true },
                        { pkg: 'QS, APIs & Sync', delta: 1.0, cause: 'Höherer Testaufwand und technische Anpassungen' },
                        { pkg: 'Analyse & UML', delta: 0.75, cause: 'Zusätzliche Präzisierungen' },
                    ],
                },
                {
                    tone: 'exact',
                    tag: 'Im Plan',
                    items: [
                        { pkg: 'Spiellogik & Setup', delta: 0 },
                        { pkg: 'CI/CD & Hosting', delta: 0 },
                        { pkg: 'Präsentation & Schätzung', delta: 0, retrospective: true },
                    ],
                },
                {
                    tone: 'under',
                    tag: 'Unter Plan',
                    items: [
                        { pkg: 'Projektdokumentation', delta: -0.375, cause: 'Zeitersparnis durch KI' },
                    ],
                },
            ],
        },
        methodNote: '* Retrospektiv geschätzt (keine unabhängige Zeitmessung) · Wesentliche Abweichungstreiber aus Plan/Ist (1 PT = 8 h).',
        durationSec: 85,
        notes: [
            'Sprecher: Yevhen | Zielzeit: ~1:25 Min.',
            'Das divergierende Balkendiagramm von oben (größte Überschreitung) nach unten (Unterschreitung) erklären:',
            '• Über Plan: Haupttreiber war UI & 3D (+1,75 PT: 1,25 → 3,00 PT) durch mehrere Designänderungen ohne fertige Vorab-Mockups. Dahinter folgen QS, APIs & Sync (+1,00 PT: höhere Review- und Bugfixing-Anteile von 0,25 → 0,50 PT sowie Wetter- und Multiplayer-Anpassungen) und Analyse & UML (+0,75 PT: Nachschärfungen und strenge UML-Standardprüfungen).',
            '• Im Plan: Spiellogik & Setup (2,00 PT) sowie CI/CD & Hosting (0,50 PT) trafen exakt. Selbstkritisch einordnen: Präsentation & Schätzung (1,50 PT, offener Marker) wurden retrospektiv geschätzt — nicht als unabhängige Messung missverstehen.',
            '• Unter Plan: Projektdokumentation sparte mit KI 75 % der geplanten Zeit (−0,375 PT: 0,50 → 0,125 PT).',
            'Klare Übergabe zurück an Maksym (Teil 5): „Welche Lehren wir aus diesen Erfahrungen ziehen und wie unser Gesamtfazit ausfällt, fasst jetzt Maksym zusammen.“',
        ],
    },

    // =========================================================================
    // Teil 5 — Maksym: Erkenntnisse & Fazit (Folien 18–19 · Zielzeit: 1:00 Min.)
    // =========================================================================

    18: {
        id: 18,
        stationId: 'abschluss',
        speaker: 'Maksym',
        part: 'Teil 5 · Erkenntnisse & Fazit',
        theme: 'dark',
        layout: 'learnings',
        title: 'Erkenntnisse & Lessons Learned',
        items: [
            {
                kind: 'ai-review',
                title: 'KI spart Zeit, ersetzt aber keine Prüfung.',
                action: 'Code-Reviews von Anfang an einplanen.',
            },
            {
                kind: 'design-first',
                title: 'Erst gestalten, dann entwickeln.',
                action: 'UI-Prototypen vor der Implementierung abstimmen.',
            },
            {
                kind: 'test-document',
                title: 'Früher testen, laufend dokumentieren.',
                action: 'Aufwand kontinuierlich erfassen und technische Risiken frühzeitig prüfen.',
            },
        ],
        durationSec: 30,
        notes: [
            'Sprecher: Maksym | Zielzeit: ~30 Sek. (Teil 5 gesamt: 1:00 Min. → Maksym gesamt: 3:00 + 1:00 = 4:00 Min.)',
            'Drei konkrete Schlussfolgerungen für künftige Projekte herausstellen — bewusst ohne erneute Plan/Ist-Zahlen von Yevhen:',
            '• KI spart Zeit, ersetzt aber keine Prüfung: Schnelle Umsetzung zahlt sich nur aus, wenn Reviews und manuelles Testen von Beginn an fest eingeplant sind.',
            '• Erst gestalten, dann entwickeln: Künftig stimmen wir zuerst klickbare UI-Prototypen im Team ab, bevor wir produktiven Frontend-Code schreiben.',
            '• Früher testen, laufend dokumentieren: Aufwand fortlaufend direkt während der Arbeit erfassen und externe Schnittstellen-Risiken früh unter Realbedingungen prüfen.',
        ],
    },

    19: {
        id: 19,
        stationId: 'abschluss',
        speaker: 'Maksym',
        part: 'Teil 5 · Erkenntnisse & Fazit',
        theme: 'split',
        layout: 'statement',
        statementLines: [ 'Entdecken.', 'Erleben.', 'Schützen.' ],
        railStats: [
            {
                kind: 'segments',
                done: 20,
                total: 20,
                value: '20/20',
                label: 'Anforderungen umgesetzt',
                breakdown: '16/16 Pflicht · 4/4 Soll',
            },
        ],
        title: 'Zielerreichung & Fazit',
        objectives: [
            {
                kind: 'climate-world',
                title: 'Welt entdecken & Bewusstsein',
                status: 'Konzeptionell erreicht',
                statusTone: 'partial',
                verdict: '7 Biome, 140 Orte & Live-Wetter umgesetzt — Wirkung nicht empirisch gemessen',
            },
            {
                kind: 'browser-access',
                title: 'Einfacher Browser-Zugang',
                status: 'Vollständig erreicht',
                statusTone: 'done',
                verdict: 'Direktstart & Gastmodus live über HTTPS und moderne Browser verfügbar',
            },
            {
                kind: 'fair-competition',
                title: 'Fairer Wettbewerb',
                status: 'Vollständig erreicht',
                statusTone: 'done',
                verdict: 'Einzel- & Mehrspieler (2–16) mit einheitlicher Wertung & Rangliste realisiert',
            },
        ],
        durationSec: 30,
        notes: [
            'Sprecher: Maksym | Zielzeit: ~30 Sek.',
            'Originalziele aus Teil 1 ehrlich bewerten statt sie nur zu wiederholen (ohne Test- oder Aufwandszahlen von Isabel/Yevhen nochmals aufzuzählen):',
            '• Anforderungen links: Alle 20 von 20 Anforderungen (16/16 Pflicht, 4/4 Soll) sind vollständig umgesetzt.',
            '• Zielbewertung rechts: (1) Welt entdecken & Bewusstsein ist konzeptionell erreicht — 7 Biome, 140 Orte und Live-Wetter machen die Erde erlebbar, eine empirische Messung von Klimabewusstsein lag aber außerhalb des Projektumfangs; (2) Einfacher Browser-Zugang ist vollständig erreicht (Direktstart, Gastmodus & Live-HTTPS-Deployment laufen in modernen Browsern); (3) Fairer Wettbewerb im Einzel- und Mehrspielermodus (2–16 Spieler) ist vollständig erreicht.',
            '• Dynamische Überleitung zur Live-Demo: „Statt weiter über TerraGuessr zu sprechen, erleben wir es jetzt live — und laden Sie gleich zum Mitraten ein.“',
        ],
    },

    // =========================================================================
    // Teil 6 — Live-Demo & Fragerunde | Gesamtes Team (Folien 20–21)
    // =========================================================================

    20: {
        id: 20,
        stationId: 'abschluss',
        speaker: 'Team',
        part: 'Teil 6 · Live-Demo',
        theme: 'dark',
        layout: 'demo',
        title: 'Live-Demo',
        subtitle: 'Die Welt gemeinsam entdecken.',
        durationSec: 450,
        notes: [
            'Sprecher: Gesamtes Team | Zielzeit: 5–10 Min. (Richtwert ~7–8 Min.)',
            'VORBEREITUNG VOR PRÜFUNGSBEGINN: 1) Live-URL (Vercel/Render/Neon) ODER lokal `docker compose up -d` + `npm run dev --prefix frontend` (:8080) vorab testen. 2) Zweites Browserfenster für Mehrspieler-Lobby bereithalten. 3) Kein Karten-/Wetter-API-Key nötig.',
            'Publikumsaktivierung: Eine echte Runde (Medium oder Easy) im Browser starten, Biom-Diorama drehen, Wetterdaten vorlesen und das Publikum aktiv raten lassen, bevor der Pin gesetzt wird.',
            'Notfall-Backup bei Netzausfall: Lokale Docker-Instanz oder verifizierter Gameplay-Screenshot auf Folie 09. Nach der Demo weiter zu Folie 21 („Vielen Dank. Fragen?“).',
        ],
    },

    21: {
        id: 21,
        stationId: 'abschluss',
        speaker: 'Team',
        part: 'Abschluss · Fragerunde',
        theme: 'dark',
        layout: 'qa',
        title: 'Vielen Dank.',
        question: 'Haben Sie Fragen?',
        durationSec: 240,
        notes: [
            'Sprecher: Gesamtes Team | Zielzeit: 4:00 Min. Q&A (1 Min. pro Teammitglied).',
            'Diese Folie NACH Abschluss der Live-Demo einblenden — klare Einladung zu Fragen („Vielen Dank für Ihre Aufmerksamkeit — welche Fragen haben Sie an uns?“).',
            'Fragen fair auf alle vier Teammitglieder verteilen.',
            'Bei Detailfragen: Taste A öffnet Anhang A1 (alle 20 Anforderungen); Pfeil rechts zeigt Anhang A2 (vollständige 18-Zeilen-Aufwandstabelle aus docs/aufwandsschaetzung.pdf).',
        ],
    },
}

/**
 * Optional Q&A appendix slides — strictly outside the main timed presentation flow.
 * Accessible on demand during Q&A via key `A` (step with ArrowRight/ArrowLeft)
 * and included at the end of the static PDF export (?print=1).
 */
export const APPENDIX_SLIDES = [
    {
        id: 'A1',
        stationId: 'qualitaet',
        theme: 'light',
        layout: 'appendix-audit',
        title: 'Alle 20 Anforderungen im Überblick',
        subtitle: 'Anhang A1 · Abgleich docs/ruquirements.md gegen Commit 7e47ffa',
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
            { nr: 17, text: 'Öffentliches HTTPS-Deployment & Browser-Kompatibilität', obligation: 'muss', kano: 'Basis', status: 'umgesetzt' },
            { nr: 18, text: '6-Monats-Archivierung (Konten) & täglicher Cron-Purge', obligation: 'sollte', kano: 'Unerheblich', status: 'umgesetzt' },
            { nr: 19, text: 'Geheime Keys nur serverseitig (0 Karten-/Wetter-Keys)', obligation: 'muss', kano: 'Basis', status: 'umgesetzt' },
            { nr: 20, text: 'Trennung UI (services/index.ts) & reine Domain-Logik', obligation: 'muss', kano: 'Unerheblich', status: 'umgesetzt' },
        ],
        footnote: 'Gesamt: 20/20 Anforderungen umgesetzt & getestet (377 Testfälle · 16/16 Pflicht · 4/4 Soll) · Deployment über Vercel/Render/Neon & 3 Browser verifiziert.',
    },
    {
        id: 'A2',
        stationId: 'qualitaet',
        theme: 'light',
        layout: 'appendix-effort',
        title: 'Detailtabelle Aufwandsschätzung (Plan / Ist)',
        subtitle: 'Anhang A2 · Quelle: docs/aufwandsschaetzung.pdf (Stand 01.12.2026 · 1 PT = 8 h)',
        rows: [
            { nr: '1.1', label: 'Ideenfindung & Anforderungsanalyse', plan: '3,00', actual: '3,50', delta: '+0,50' },
            { nr: '1.2', label: 'Technische Grundstruktur', plan: '0,50', actual: '0,50', delta: '0,00' },
            { nr: '2.1', label: 'Spiellogik & Einzelspieler-Modus', plan: '1,50', actual: '1,50', delta: '0,00' },
            { nr: '2.2', label: 'Benutzeroberfläche & Spielansicht (Frontend / 3D)', plan: '1,25', actual: '3,00', delta: '+1,75', highlight: true },
            { nr: '2.3', label: 'Externe Daten (Wetter & Karte) inkl. Caching', plan: '0,50', actual: '0,75', delta: '+0,25' },
            { nr: '2.4', label: 'Mehrspieler-Modus', plan: '0,75', actual: '1,00', delta: '+0,25' },
            { nr: '2.5', label: 'Benutzerkonten, Statistiken & Zusatzfunktionen', plan: '1,00', actual: '1,25', delta: '+0,25' },
            { nr: '3.1', label: 'Projektdokumentation (README, Architektur, Deploy)', plan: '0,50', actual: '0,125', delta: '−0,375', under: true },
            { nr: '3.2', label: 'UML-Diagramm inkl. Beschreibung', plan: '0,25', actual: '0,50', delta: '+0,25' },
            { nr: '3.3', label: 'Präsentation (Folienerstellung & Durchlauf)', plan: '1,00', actual: '1,00', delta: '0,00' },
            { nr: '3.4', label: 'Aufwandsschätzung', plan: '0,50', actual: '0,50', delta: '0,00' },
            { nr: '4.1', label: 'Manuelles Testen & Fehlerbehebung', plan: '0,75', actual: '1,00', delta: '+0,25' },
            { nr: '4.2', label: 'Code-Review & Qualitätssicherung', plan: '0,25', actual: '0,50', delta: '+0,25' },
            { nr: '5.1', label: 'CI/CD & Cloud-Hosting', plan: '0,50', actual: '0,50', delta: '0,00' },
            { nr: '6.1', label: 'Interne Besprechungen & Code-Abstimmungen', plan: '0,50', actual: '0,75', delta: '+0,25' },
            { nr: '7.1', label: 'Aufgabenkoordination & Projektverfolgung', plan: '0,25', actual: '0,50', delta: '+0,25' },
        ],
        summary: [
            { label: 'Summe ohne Risiko', plan: '13,00 PT', actual: '16,875 PT', delta: '+3,875 PT (+29,8 %)' },
            { label: 'Risiko (20 % Zuschlag)', plan: '2,60 PT', actual: '—', delta: 'Reserve in Planung' },
            { label: 'Gesamt inkl. Risiko', plan: '15,60 PT', actual: '16,875 PT', delta: '+1,275 PT (+8,2 %)' },
        ],
        footnote: 'Expertenschätzung · 0,00 PT Wartung & Gewährleistung (Studienprojekt) · Ist-Werte als gerundete Näherungswerte, keine minutengenaue Zeiterfassung.',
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
