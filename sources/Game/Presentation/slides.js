/**
 * Slide content — pure data, decoupled from SlideRenderer and PresentationController.
 *
 * 20-slide corporate-editorial academic presentation across 4 3D stations
 * (+ 2 optional Q&A appendix slides A1 & A2), strictly compliant with SWE Kurs B 2026
 * examination requirements (Gruppe D: Maksym, Linus, Isabel, Yevhen · 25–30 Min.):
 *
 *   Teil 1 — Maksym : Projektidee & Ziele                (Folien 01–04 · 3:00 Min.)
 *   Teil 2 — Linus  : Projektteam & Rollenverteilung     (Folien 05–08 · 4:00 Min.)
 *   Teil 3 — Isabel : Herausforderungen & Lösungen       (Folien 09–12 · 4:00 Min.)
 *   Teil 4 — Yevhen : Aufwandsgegenüberstellung Plan/Ist (Folien 13–16 · 4:00 Min.)
 *   Teil 5 — Maksym : Erkenntnisse & Abschluss           (Folien 17–18 · 1:00 Min.)
 *                     → Maksym gesamt: 3:00 + 1:00 = 4:00 Min.
 *   Teil 6 — Team   : Live-Demo & Fragerunde             (Folien 19–20 · 5–10 Min. + 4:00 Min. Q&A)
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
        durationSec: 40,
        notes: [
            'Sprecher: Maksym | Zielzeit: ~40 Sek. (Teil 1 gesamt: 3:00 Min. · Maksym gesamt inkl. Teil 5: 4:00 Min.)',
            'Begrüßung & ruhiger Blickkontakt: Prüfer:in und Kommiliton:innen willkommen heißen.',
            'Emotionaler Einstieg (Storytelling mit Bezug zum 3D-Globus): „Der Klimawandel beschäftigt unser Team sehr. Doch abstrakte Zahlen allein schaffen selten Nähe — man schützt vor allem das, was man kennt, erlebt und schätzt.“',
            'Publikumsaktivierung (Handzeichen): „Stellen Sie sich vor: 20,6 °C, Nacht, Regen auf einer kleinen 3D-Insel — kein Ortsname, kein Foto. Wer traut sich zu, allein aus Natur und Live-Wetter den Ort auf unserem Planeten zu finden?“ Kurze Sprechpause (2 Sek.) für Reaktionen.',
            'Überleitung: „Genau aus diesem Gedanken entstand TerraGuessr — ein interaktives Geografie-Spiel, das Neugier auf unsere Erde weckt und Aufmerksamkeit für den Klimaschutz schafft.“',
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
            'Problemstellung & Motivation klar verbinden: Unser Team ist besorgt über den Klimawandel. Gleichzeitig zeigt sich: Trockene Fakten allein wecken selten emotionale Nähe zu unserem Planeten. Unsere Motivation ist deshalb Klimaschutz und gesellschaftliches Bewusstsein für den Klimawandel.',
            'Projektidee direkt daraus ableiten: Mit einem interaktiven Geografie-Spiel wollen wir die Welt spielerisch entdecken lassen und gleichzeitig das Bewusstsein für unseren Planeten stärken. Indem Spieler verschiedene Regionen erkunden und sich mit der Vielfalt der Erde beschäftigen, stärken wir ihre Verbundenheit zur Erde und lenken Aufmerksamkeit auf die Bedeutung ihres Schutzes.',
            'Umsetzung in 3 Schritten: Statt Street-View-Fotos generiert TerraGuessr pro Runde ein 3D-Biom-Diorama (7 Biome, 140 globale Orte) mit aktuellem Live-Wetter von MET Norway. Spieler verknüpfen Natur- und Wetterindizien, tippen auf der offenen Weltkarte und vergleichen ihre Ergebnisse im Solo- oder Mehrspielermodus.',
            'Ehrliche Einordnung: Das Spiel senkt natürlich nicht direkt Emissionen — sein Beitrag liegt in der spielerischen Bewusstseinsbildung und Aufmerksamkeit für unsere Erde.',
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
        durationSec: 55,
        notes: [
            'Sprecher: Maksym | Zielzeit: ~55 Sek.',
            'Links unsere drei klar verständlichen Projektziele: (1) Die Welt spielerisch entdecken, um geografisches Wissen zu erweitern und Bewusstsein für unseren Planeten und den Klimaschutz zu stärken; (2) Einfacher Zugang für alle – intuitiv direkt im Browser ohne komplizierte Einrichtung; (3) Gemeinsam spielen und sich messen – fairer Wettbewerb im Einzel- und Mehrspielermodus.',
            'Rechts die Übersetzung in 20 dokumentierte Anforderungen nach dem Kano-Modell (X-Achse: Erfüllungsgrad, Y-Achse: Kundenzufriedenheit):',
            '• 13 Basisanforderungen (alle Pflicht): selbstverständlich erwartet – fehlen sie, entsteht sofort Unzufriedenheit (Kernspielablauf R1/R2/R4/R7/R8/R9/R11, Wetterdaten R3/R6/R13/R15, HTTPS-Browserzugang R17, serverseitige API-Schlüssel R19).',
            '• 2 Leistungsanforderungen (alle Pflicht): je besser erfüllt, desto höher die Zufriedenheit (faire Bewertungsformel R10, max. 2 s Ladezeit zur nächsten Runde R12).',
            '• 3 Begeisterungsanforderungen (alle Soll): schaffen echte Begeisterung über den Kern hinaus (Schwierigkeitsgrade R5, interaktives Tutorial R14, Mehrspieler-Lobby & Rangliste R16).',
            '• 2 Unerhebliche Anforderungen (1 Pflicht, 1 Soll): für Nutzende kaum direkt spürbar – wichtig zur Trennung von Verbindlichkeit und Kano: R20 (Trennung Oberfläche/Spiellogik) ist aus Wartbarkeitssicht eine Pflichtanforderung, bleibt im Kano-Modell aber unerheblich; R18 (6-Monats-Speicherung) ist eine Sollanforderung.',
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
            { number: '02', label: 'Team & Rollen', speaker: 'Linus', duration: '4 Min.', minutes: 4 },
            { number: '03', label: 'Hürden & Lösungen', speaker: 'Isabel', duration: '4 Min.', minutes: 4 },
            { number: '04', label: 'Aufwand Plan / Ist', speaker: 'Yevhen', duration: '4 Min.', minutes: 4 },
            { number: '05', label: 'Fazit & Live-Demo', speaker: 'Maksym', duration: '1 Min.', minutes: 1 },
        ],
        overview: [
            { duration: '16 Min.', label: 'Vortrag', weight: 16, tone: 'primary' },
            { duration: '5–10 Min.', label: 'Live-Demo', weight: 8, tone: 'accent' },
            { label: 'Fragerunde', weight: 4, tone: 'muted' },
        ],
        durationSec: 25,
        notes: [
            'Sprecher: Maksym | Zielzeit: ~25 Sek.',
            'Agenda knapp als roten Faden vorstellen: Nach unserer Klimaschutz-Motivation, der Projektidee und den Zielen übernimmt Linus (Team & Rollen), dann Isabel (Herausforderungen & Lösungen), Yevhen (Plan/Ist-Aufwand) und ich schließe mit Erkenntnissen & Fazit ab — gefolgt von der Live-Demo und Ihrer Fragerunde.',
            'Klare Übergabe an Linus (Station 02): „Wer hinter TerraGuessr steckt und wie wir zusammengearbeitet haben, stellt Ihnen jetzt Linus vor.“',
        ],
    },

    // =========================================================================
    // Teil 2 — Linus: Projektteam & Rollenverteilung (Folien 05–08 · 4:00 Min.)
    // =========================================================================

    5: {
        id: 5,
        stationId: 'gameplay',
        speaker: 'Linus',
        part: 'Teil 2 · Projektteam & Rollenverteilung',
        theme: 'dark',
        layout: 'divider',
        sectionNumber: '02',
        kicker: 'Teil 2 · Linus',
        title: 'Projektteam & Rollen',
        subtitle: 'Verantwortlichkeiten · Aufgabenverteilung · Zusammenarbeit',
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
        part: 'Teil 2 · Projektteam & Rollenverteilung',
        theme: 'light',
        layout: 'team',
        title: 'Unser Team',
        members: [
            {
                name: 'Maksym',
                role: 'Entwicklung',
                focus: 'Frontend · Backend · 3D',
                avatar: '/presentation/team/maksym.webp',
            },
            {
                name: 'Linus',
                role: 'Anforderungsanalyse',
                focus: 'Konzeption · Anforderungen',
                avatar: '/presentation/team/linus.webp',
            },
            {
                name: 'Isabel',
                role: 'Anforderungsanalyse',
                focus: 'Konzeption · Anforderungen',
                avatar: '/presentation/team/isabel.webp',
            },
            {
                name: 'Yevhen',
                role: 'Entwicklung',
                focus: 'Backend · Tests · CI/CD · UML',
                avatar: '/presentation/team/yevhen.webp',
            },
        ],
        durationSec: 80,
        notes: [
            'Sprecher: Linus | Zielzeit: ~1:20 Min.',
            'Alle vier Teammitglieder persönlich und wertschätzend vorstellen — direkt aus docs/aufwandsschaetzung.pdf verifiziert:',
            '• Linus & Isabel: Schwerpunkt Anforderungsanalyse — haben die Projektidee mitentwickelt und gemeinsam mit Yevhen die 20 fachlichen Anforderungen eigenständig ohne KI formuliert.',
            '• Maksym & Yevhen: Schwerpunkt Entwicklung — gesamte technische Umsetzung (Frontend, 3D-Dioramen, Backend, Datenbank, automatisierte Tests, Deployment) sowie spätere Präzisierung einzelner Anforderungen (Git: 245 Commits Maksym, 104 Commits Yevhen).',
            '• Yevhen betreute zudem die UML-Modellierung und konsolidierte die Aufwandsschätzung.',
            'Bezug zur Problemstellung: Diese klare Rollenteilung hielt Fachlichkeit (Was soll das Spiel leisten?) und Technik (Wie setzen wir es sauber um?) sauber getrennt.',
        ],
    },

    7: {
        id: 7,
        stationId: 'gameplay',
        speaker: 'Linus',
        part: 'Teil 2 · Projektteam & Rollenverteilung',
        theme: 'dark',
        layout: 'distribution',
        title: 'Aufgabenverteilung im Projektverlauf',
        subtitle: 'Von der gemeinsamen Idee bis zur fertigen Webanwendung',
        phases: [
            {
                num: '01',
                phase: 'Ideenfindung',
                owners: 'Alle 4',
                detail: 'Spielprinzip, Biome & Wetter-Indizien gemeinsam entwickelt',
                members: [ 'M', 'L', 'I', 'Y' ],
            },
            {
                num: '02',
                phase: 'Anforderungsanalyse',
                owners: 'Linus · Isabel · Yevhen',
                detail: '20 Anforderungen eigenständig ohne KI in Google Docs · später präzisiert',
                members: [ 'L', 'I', 'Y' ],
            },
            {
                num: '03',
                phase: 'Implementierung & Tests',
                owners: 'Maksym · Yevhen',
                detail: 'Frontend, 3D-Dioramen, Backend, CI/CD, 377 Tests & Code-Reviews',
                members: [ 'M', 'Y' ],
            },
            {
                num: '04',
                phase: 'Studienartefakte & Demo',
                owners: 'Alle 4',
                detail: 'UML-Diagramm, Plan/Ist-Schätzung, Präsentation & Live-Demo',
                members: [ 'M', 'L', 'I', 'Y' ],
            },
        ],
        legend: [
            { code: 'M', name: 'Maksym' },
            { code: 'L', name: 'Linus' },
            { code: 'I', name: 'Isabel' },
            { code: 'Y', name: 'Yevhen' },
        ],
        durationSec: 75,
        notes: [
            'Sprecher: Linus | Zielzeit: ~1:15 Min.',
            'Phasenweise Verantwortung erklären — jede Phase hat klare Ansprechpartner:',
            '1) Ideenfindung zu viert: Gemeinsames Brainstorming zu Spielidee und Zielsetzung.',
            '2) Anforderungsanalyse: Linus, Isabel und Yevhen schrieben die 20 Anforderungen bewusst ohne KI-Hilfe in Google Docs; während der Entwicklung wurden Details wie Best-of-N (R2/R8) und Multiplayer-Review (R16) präzisiert.',
            '3) Implementierung & Tests: Maksym und Yevhen setzten die gesamte Anwendung um — automatisierte Tests (Unit, Integration, E2E) entstanden direkt mit jedem Feature, ergänzt durch manuelle Tests und Reviews.',
            '4) Abschlussartefakte: UML-Anwendungsfalldiagramm (12 Use Cases, 5 Akteure), Aufwandsschätzung und diese Präsentation mit Live-Demo.',
        ],
    },

    8: {
        id: 8,
        stationId: 'gameplay',
        speaker: 'Linus',
        part: 'Teil 2 · Projektteam & Rollenverteilung',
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
        durationSec: 75,
        notes: [
            'Sprecher: Linus | Zielzeit: ~1:15 Min.',
            'Wie hat die Zusammenarbeit im Alltag konkret funktioniert — nicht nur welche Tools, sondern wie wir Informationen ausgetauscht haben:',
            '• Werkzeuge & Koordination: GitHub für Code-Austausch, Versionierung & Reviews; Google Docs für die gemeinsame Anforderungsanalyse; WhatsApp für die laufende Abstimmung im Alltag und Discord für gezielte Besprechungen & technische Klärungen (~6 h gesamt / 0,75 PT).',
            '• Austausch zwischen den Teams: Die Anforderungsanalyse (Linus, Isabel & Yevhen) lieferte die 20 Anforderungen an die Entwicklung (Maksym & Yevhen). Aus der Umsetzung und dem Playtesting flossen Feedback und technische Klärungen zurück — etwa beim 3D-Diorama-Pivot (R4/R19), bei Best-of-N (R2/R8) und beim 15-s-Multiplayer-Review (R16), wodurch Anforderungen gezielt präzisiert wurden.',
            '• KI-Einsatz (ergänzend): Bewusste Trennung — Ideenfindung und fachliche Anforderungsanalyse blieben reine Teamarbeit ohne KI; in Entwicklung, Tests und Dokumentation nutzten wir KI gezielt und sicherten Ergebnisse durch Reviews und manuelles Testen ab.',
            'Klare Übergabe an Isabel (Station 03): „Welche konkreten Hürden uns dabei begegnet sind und wie wir sie gelöst haben, zeigt jetzt Isabel.“',
        ],
    },

    // =========================================================================
    // Teil 3 — Isabel: Herausforderungen & Lösungen (Folien 09–12 · 4:00 Min.)
    // =========================================================================

    9: {
        id: 9,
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

    10: {
        id: 10,
        stationId: 'engineering',
        speaker: 'Isabel',
        part: 'Teil 3 · Herausforderungen & Lösungen',
        theme: 'dark',
        layout: 'diorama-pivot',
        title: 'Vom Street-View-Risiko zum 3D-Diorama',
        hero: {
            src: '/presentation/screens/gameplay-diorama.webp',
            alt: 'Aktive 3D-Spielrunde mit 3D-Biom-Diorama, Live-Wetter und offener Weltkarte',
        },
        stages: [
            {
                kind: 'problem',
                title: 'Problem',
                points: [
                    'Sichtbare Zielkoordinaten',
                    'Abhängigkeit von externen API-Keys',
                ],
            },
            {
                kind: 'solution',
                title: 'Lösung',
                points: [
                    'Eigene 3D-Dioramen',
                    'Wetter und Landschaft als Hinweise',
                ],
            },
            {
                kind: 'outcome',
                title: 'Ergebnis',
                points: [
                    'Eigenständiges Gameplay',
                    'Serverseitig geschützte Zielorte',
                ],
            },
        ],
        durationSec: 80,
        notes: [
            'Sprecherin: Isabel | Zielzeit: ~1:20 Min.',
            'Konkretes Beispiel #1 direkt aus dem Projektverlauf:',
            '• Ausgangsproblem (Vorher): Unser früher Prototyp setzte auf Google Street View. Dabei traten zwei kritische Konflikte auf: Das Client-SDK verriet Zielkoordinaten im Browser (Verstoß gegen R4) und verlangte Google-API-Keys (R19). Zusätzlich hatten wir vorab kein fertiges UI-Design, sodass mehrere Oberflächen-Entwürfe verworfen wurden.',
            '• Unsere Lösung (Nachher): Statt Street View entwickelten wir eigene prozedurale 3D-Biom-Dioramen (7 Biome × 20 Orte = 140 Standorte) kombiniert mit Live-Wetter und einer offenen Leaflet/Esri-Weltkarte. Der Client erhält nur eine anonymisierte Szene — Zielort und Koordinaten bleiben bis zum Rundenende auf dem Server.',
            '• Ergebnis (auf den großen Screenshot zeigen): Links das Live-Wetterpanel, in der Mitte das eigenständige 3D-Diorama und rechts die offene Weltkarte für die Tippabgabe — komplett ohne Karten-API-Key.',
        ],
    },

    11: {
        id: 11,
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
        durationSec: 75,
        notes: [
            'Sprecherin: Isabel | Zielzeit: ~1:15 Min.',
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

    12: {
        id: 12,
        stationId: 'engineering',
        speaker: 'Isabel',
        part: 'Teil 3 · Herausforderungen & Lösungen',
        theme: 'split',
        layout: 'challenges',
        railHeadline: 'Qualität in Zahlen',
        railStats: [
            {
                kind: 'counter',
                target: 377,
                value: '377',
                label: 'Automatisierte Tests',
            },
            {
                kind: 'segments',
                done: 19,
                total: 20,
                value: '19/20',
                label: 'Anforderungen',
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
            'Neben den technischen Hürden offen über unseren Projektalltag sprechen:',
            '01 Zeitliche Abstimmung: Da wir neben dem Studium zu sehr unterschiedlichen Zeiten gearbeitet haben, haben wir Aufgaben flexibel verteilt und uns asynchron über GitHub, WhatsApp und kurze Discord-Calls abgestimmt.',
            '02 Arbeiten mit KI: Mit KI-Unterstützung entstand neuer Code deutlich schneller — gerade nach größeren UI-Umbauten mussten wir ihn aber gründlicher prüfen und manuell testen. Dadurch hat sich der Aufwand für Code-Reviews von 0,25 auf 0,50 PT verdoppelt.',
            '03 Technischer Betrieb: Im Free-Tier-Hosting auf Render ging der Server bei Inaktivität in den Ruhezustand; regelmäßige Keep-Alive-Anfragen halten den Dienst erreichbar.',
            'Zahlen links einordnen: Ein Zwischenaudit gegen alle 20 Anforderungen deckte reale Detailfehler auf (z. B. Distanzformat auf 0,1 km, abgeschnittene Wetter-Labels). Zusammen mit 377 automatisierten Tests (Unit, PostgreSQL-Integration, Playwright-E2E) sind 19/20 Anforderungen direkt im Code umgesetzt (R17 CI/CD-Pipeline konfiguriert).',
            'Klare Übergabe an Yevhen (Station 04): „Wie sich diese Umbauten und Prüfungen konkret in unseren Plan- und Ist-Zahlen niederschlugen, zeigt jetzt Yevhen.“',
        ],
    },

    // =========================================================================
    // Teil 4 — Yevhen: Aufwandsgegenüberstellung Plan/Ist (Folien 13–16 · 4:00 Min.)
    // =========================================================================

    13: {
        id: 13,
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

    14: {
        id: 14,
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

    15: {
        id: 15,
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
        durationSec: 85,
        notes: [
            'Sprecher: Yevhen | Zielzeit: ~1:25 Min.',
            'Das Balkendiagramm von oben nach unten gezielt lesen — nicht jede Zahl ablesen, sondern die 3 wichtigsten Muster herausarbeiten:',
            '1) AP 2 Implementierung (+2,50 PT) ist absolut die größte Abweichung — davon allein +1,75 PT im Teilpaket UI & 3D-Spielansicht (1,25 → 3,00 PT). Hinweis: Automatisierte Tests entstanden direkt mit jedem Feature und zählen zu AP 2.',
            '2) AP 3 Dokumentation & Präsentation ist das einzige Paket unter Plan (−0,125 PT): Technische Doku sank durch KI von 0,50 auf 0,125 PT (−0,375), während UML wegen strenger Standardprüfungen um +0,25 PT stieg.',
            '3) Bemerkenswerte Gesamtverteilung: 56 % des Gesamtaufwands (9,375 PT) lagen außerhalb der eigentlichen Implementierung — allein 3,50 PT (21 %) in der ohne KI erarbeiteten Ideenfindung & Anforderungsanalyse.',
            'Hinweis für Q&A: Alle 18 Einzelzeilen aus docs/aufwandsschaetzung.pdf liegen in Anhang A2 (Taste A → →).',
        ],
    },

    16: {
        id: 16,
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
        durationSec: 80,
        notes: [
            'Sprecher: Yevhen | Zielzeit: ~1:20 Min.',
            'Das divergierende Balkendiagramm von oben (größte Überschreitung) nach unten (Unterschreitung) erklären:',
            '• Über Plan: Haupttreiber war UI & 3D (+1,75 PT) durch mehrere Designänderungen ohne fertige Vorab-Mockups. QS, APIs & Sync (+1,00 PT: doppelte Reviews, Bugfixing, Wetter-API & Multiplayer-Timing) sowie Analyse & UML (+0,75 PT: Nachschärfung ohne KI & Standardprüfungen) folgten.',
            '• Im Plan: Spiellogik & Setup (2,00 PT) sowie CI/CD & Hosting (0,50 PT) trafen exakt. Selbstkritisch einordnen: Präsentation & Schätzung (1,50 PT, offener Marker) wurden retrospektiv geschätzt — nicht als unabhängige Messung missverstehen.',
            '• Unter Plan: Projektdokumentation sparte mit KI 75 % der geplanten Zeit (−0,375 PT: 0,50 → 0,125 PT).',
            'Klare Übergabe zurück an Maksym (Teil 5): „Welche Lehren wir aus diesen Zahlen ziehen und wie unser Gesamtfazit ausfällt, fasst jetzt Maksym zusammen.“',
        ],
    },

    // =========================================================================
    // Teil 5 — Maksym: Erkenntnisse & Abschluss (Folien 17–18 · Zielzeit: 1:00 Min.)
    // =========================================================================

    17: {
        id: 17,
        stationId: 'qualitaet',
        speaker: 'Maksym',
        part: 'Teil 5 · Erkenntnisse & Abschluss',
        theme: 'dark',
        layout: 'learnings',
        title: 'Erkenntnisse & Lessons Learned',
        subtitle: 'Was uns der Plan/Ist-Vergleich und das Projekt gelehrt haben',
        items: [
            {
                tag: '01 · KI-Effekt',
                title: 'Prüfen skaliert nicht wie Generieren',
                text: 'KI verkürzte Code & Tech-Doku stark — aber 56 % des Aufwands lagen außerhalb der Implementierung, und Code-Reviews verdoppelten sich.',
            },
            {
                tag: '02 · Design First',
                title: 'UI-Entwürfe vor dem Code klären',
                text: 'Fehlende Mockups verursachten die größte Abweichung (+1,75 PT). Künftig zuerst klickbare Prototypen abstimmen, dann implementieren.',
            },
            {
                tag: '03 · Messung & Realbetrieb',
                title: 'Laufend tracken & früh real testen',
                text: 'Zeiten kontinuierlich je Arbeitspaket erfassen statt nachzuschätzen; externe APIs & Multiplayer-Timing früh unter Realbedingungen prüfen.',
            },
        ],
        durationSec: 30,
        notes: [
            'Sprecher: Maksym | Zielzeit: ~30 Sek. (Teil 5 gesamt: 1:00 Min. → Maksym gesamt: 3:00 + 1:00 = 4:00 Min.)',
            'Direkt an Yevhens Plan/Ist-Vergleich anknüpfen:',
            '1) KI verschiebt den Engpass: Code entsteht schnell, aber Anforderungsanalyse, Architektur-Entscheidungen, Reviews und manuelle Tests bestimmen über die Hälfte des Gesamtaufwands.',
            '2) Design vor Implementierung: Die größte Kostenstelle (+1,75 PT) kam nicht aus der Spiellogik, sondern aus fehlenden UI-Mockups.',
            '3) Laufende Zeiterfassung & frühe Realtests: Retrospektive Nachschätzung macht Abweichungen unscharf; externe APIs und Sync-Timing deckt man nur im laufenden Betrieb rechtzeitig auf.',
        ],
    },

    18: {
        id: 18,
        stationId: 'qualitaet',
        speaker: 'Maksym',
        part: 'Teil 5 · Erkenntnisse & Abschluss',
        theme: 'split',
        layout: 'statement',
        statementLines: [ 'Entdecken.', 'Erleben.', 'Schützen.' ],
        railStats: [
            {
                kind: 'segments',
                done: 19,
                total: 20,
                value: '19/20',
                label: 'Anforderungen',
                note: 'R17 offen: Live- & Browser-Check',
            },
            {
                kind: 'counter',
                target: 377,
                value: '377',
                label: 'automatisierte Tests',
            },
            {
                kind: 'zero-keys',
                value: '0',
                label: 'Karten-/Wetter-API-Keys',
                channels: [
                    { name: 'Karte', status: 'offen' },
                    { name: 'Wetter', status: 'offen' },
                ],
            },
        ],
        title: 'Unsere Projektziele',
        objectives: [
            {
                kind: 'climate-world',
                title: 'Geografisches Wissen & Klimabewusstsein',
                highlights: [ '7 Biome', '140 Orte', 'Live-Wetter' ],
            },
            {
                kind: 'browser-access',
                title: 'Einfacher Zugang',
                highlights: [ 'Direkt im Browser', 'Gastmodus' ],
            },
            {
                kind: 'fair-competition',
                title: 'Fairer Wettbewerb',
                highlights: [ 'Einzelspieler', '2–16 Spieler' ],
            },
        ],
        durationSec: 30,
        notes: [
            'Sprecher: Maksym | Zielzeit: ~30 Sek.',
            'Roten Faden zurück zu Teil 1 (Motivation & Projektziele) sauber schließen:',
            '• Unsere drei Projektziele im Überblick: (1) Geografisches Wissen & Klimabewusstsein adressieren — 7 Biome, 140 Orte und Live-Wetter machen die Vielfalt der Erde spielerisch erlebbar (eine empirische Messung von gestiegenem Klimabewusstsein war nicht Teil des Projekts); (2) Einfacher Zugang direkt im Browser inklusive Gastmodus; (3) Fairer Wettbewerb im Einzelspieler und für 2–16 Spieler im Mehrspielermodus.',
            '• Qualitätsbilanz links: 19 von 20 Anforderungen direkt im Code umgesetzt — als einziger offener Punkt bleibt transparent R17 (abschließender Live- & Browser-Check); abgesichert durch 377 automatisierte Tests und 0 externe Karten-/Wetter-API-Keys.',
            '• Kurze Sprechpause, dann dynamische Überleitung zur Live-Demo: „Statt weiter über TerraGuessr zu sprechen, erleben wir es jetzt live — und laden Sie gleich zum Mitraten ein. Im Anschluss stehen wir gerne für alle Ihre Fragen bereit.“',
        ],
    },

    // =========================================================================
    // Teil 6 — Live-Demo & Fragerunde | Gesamtes Team (Folien 19–20)
    // =========================================================================

    19: {
        id: 19,
        stationId: 'qualitaet',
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
            'Publikumsaktivierung in Schritt 03: Eine echte Runde (Medium oder Easy) im Browser starten, Biom-Diorama drehen, Wetterdaten vorlesen und das Publikum aktiv raten lassen, bevor der Pin gesetzt wird.',
            'Notfall-Backup bei Netzausfall: Verifizierte Screenshots auf Folien 02, 10 und 11. Nach der Demo weiter zu Folie 20 („Vielen Dank. Fragen?“).',
        ],
    },

    20: {
        id: 20,
        stationId: 'qualitaet',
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
            { nr: 17, text: 'Öffentliches HTTPS-Deployment & Browser-Kompatibilität', obligation: 'muss', kano: 'Basis', status: 'konfiguriert' },
            { nr: 18, text: '6-Monats-Archivierung (Konten) & täglicher Cron-Purge', obligation: 'sollte', kano: 'Unerheblich', status: 'umgesetzt' },
            { nr: 19, text: 'Geheime Keys nur serverseitig (0 Karten-/Wetter-Keys)', obligation: 'muss', kano: 'Basis', status: 'umgesetzt' },
            { nr: 20, text: 'Trennung UI (services/index.ts) & reine Domain-Logik', obligation: 'muss', kano: 'Unerheblich', status: 'umgesetzt' },
        ],
        footnote: 'Gesamt: 19/20 direkt im Code umgesetzt & getestet (377 Testfälle) · R17 als Vercel/Render/Neon-CI/CD + Playwright (3 Browser) konfiguriert.',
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
