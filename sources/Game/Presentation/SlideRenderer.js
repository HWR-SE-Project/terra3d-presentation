import { Game } from '../Game.js'
import { TitleGlobe } from './TitleGlobe.js'
import { ClosingConfetti } from './ClosingConfetti.js'

/**
 * TerraGuessr Corporate-Editorial Presentation Renderer.
 *
 * Preserves the executive presentation identity (midnight cosmic indigo vs.
 * crisp white, electric lime / botanical forest accents, slanted lime dividers,
 * dark anchor bands, centered slide titles, and translucent backdrops over the
 * live 3D world) while supporting the restructured 6-part examination flow.
 */

// ---------------------------------------------------------------------------
// Minimal SVG primitives (fallback globe for standalone/print modes)
// ---------------------------------------------------------------------------

function staticTitleEarthSVG()
{
    return `
        <svg class="hero__static-earth" viewBox="18 18 564 564" aria-hidden="true">
            <defs>
                <clipPath id="earth-clip">
                    <circle cx="300" cy="300" r="196"/>
                </clipPath>
            </defs>
            <circle cx="306" cy="310" r="196" fill="rgba(5, 6, 14, 0.34)"/>
            <circle cx="300" cy="300" r="196" fill="#2a5bc2"/>
            <g clip-path="url(#earth-clip)">
                <polygon points="104,104 320,104 250,240 104,290" fill="#3569d4"/>
                <polygon points="320,104 496,104 496,260 360,295 250,240" fill="#2654b6"/>
                <polygon points="360,295 496,260 496,496 290,496" fill="#1e4296"/>
                <polygon points="104,290 250,240 360,295 290,496 104,496" fill="#234ca8"/>
                <polygon points="135,235 205,158 292,148 268,218 190,268" fill="#82c94c"/>
                <polygon points="292,148 395,152 454,218 402,272 268,218" fill="#6fb840"/>
                <polygon points="190,268 268,218 338,246 312,340 222,348" fill="#5da636"/>
                <polygon points="364,298 448,284 468,368 386,396 342,346" fill="#50942e"/>
                <polygon points="184,376 254,362 282,424 224,458 172,424" fill="#65ae3c"/>
                <polygon points="268,218 338,246 402,272 364,298 312,340" fill="#7ac446"/>
                <polygon points="214,112 300,104 388,116 342,140 248,136" fill="#eceae2"/>
                <polygon points="228,476 304,496 374,478 338,460 258,462" fill="#d8d6ce"/>
            </g>
            <polygon points="244,126 274,72 306,126" fill="#5a6173"/>
            <polygon points="274,72 290,100 258,100" fill="#f4f3ee"/>
            <polygon points="292,130 322,84 352,130" fill="#494f60"/>
            <polygon points="322,84 336,107 308,107" fill="#eceae2"/>
            <polygon points="178,162 204,108 230,162" fill="#529a32"/>
            <polygon points="204,108 218,140 190,140" fill="#82c94c"/>
            <polygon points="366,154 392,102 418,154" fill="#4b8e2d"/>
            <polygon points="392,102 406,132 378,132" fill="#77bf46"/>
            <circle cx="300" cy="300" r="196" fill="none" stroke="rgba(244, 243, 238, 0.14)" stroke-width="1.2"/>
        </svg>
    `
}

// ---------------------------------------------------------------------------
// Shared structural helpers
// ---------------------------------------------------------------------------

function slideHeader(slide, { centered = true } = {})
{
    return `
        <header class="slide-head ${centered ? 'slide-head--center' : ''}">
            ${slide.title ? `<h1 class="slide-head__title">${slide.title}</h1>` : ''}
            ${slide.subtitle ? `<p class="slide-head__subtitle">${slide.subtitle}</p>` : ''}
        </header>
    `
}

function darkAnchorBand(text)
{
    return `<div class="anchor-band"><p>${text}</p></div>`
}

function segmentedRule()
{
    return `<span class="seg-rule" aria-hidden="true"><i></i><i></i><i></i></span>`
}

function formatPt(value)
{
    const fixed = Number.isInteger(value * 100) ? value.toFixed(2) : value.toFixed(3)
    return fixed.replace('.', ',')
}

// ---------------------------------------------------------------------------
// Per-layout markup builders
// ---------------------------------------------------------------------------

function renderTitle(slide, { staticEarth = false } = {})
{
    const brandSpans = slide.title === 'TerraGuessr'
        ? `<tspan class="hero__brand-terra">Terra</tspan><tspan class="hero__brand-guessr">Guessr</tspan>`
        : `<tspan class="hero__brand-terra">${slide.title}</tspan>`

    return `
        <div class="hero hero--title">
            <div class="hero__header">
                ${slide.academicLine ? `<p class="hero__academic">${slide.academicLine}</p>` : ''}
                <h1 class="hero__name" aria-label="${slide.title}">
                    <svg class="hero__arc-svg" viewBox="0 0 1000 205" aria-hidden="true" focusable="false">
                        <defs>
                            <path id="hero-title-arc" d="M 60,249.5 A 823,823 0 0,1 940,249.5"/>
                        </defs>
                        <text class="hero__arc-text" text-anchor="middle">
                            <textPath href="#hero-title-arc" startOffset="50%">${brandSpans}</textPath>
                        </text>
                    </svg>
                </h1>
                ${slide.subtitle ? `<p class="hero__tagline">${slide.subtitle}</p>` : ''}
                <div class="hero__rule" aria-hidden="true"></div>
                ${slide.byline ? `<p class="hero__byline">${slide.byline}</p>` : ''}
            </div>
            <div class="hero__planet-stage" aria-hidden="true">
                <div class="hero__globe-host">${staticEarth ? staticTitleEarthSVG() : ''}</div>
            </div>
        </div>
    `
}

function renderAgenda(slide)
{
    const colTracks = slide.items
        .map((item) =>
        {
            const weight = item.minutes ? (0.7 + item.minutes * 0.1) : 1
            return `minmax(0, ${weight.toFixed(2)}fr)`
        })
        .join(' ')

    const steps = slide.items.map((item, idx) =>
    {
        const isLast = idx === slide.items.length - 1
        const metaMarkup = item.duration
            ? `<span class="agenda-tl__speaker">${item.speaker}</span><span class="agenda-tl__sep" aria-hidden="true">·</span><span class="agenda-tl__dur">${item.duration}</span>`
            : `<span class="agenda-tl__speaker">${item.speaker}</span>`

        return `
            <li class="agenda-tl__step ${item.active ? 'is-active' : ''} ${isLast ? 'is-last' : ''}">
                <div class="agenda-tl__top">
                    <span class="agenda-tl__num">${item.number}</span>
                </div>
                <div class="agenda-tl__rail" aria-hidden="true">
                    <span class="agenda-tl__node"></span>
                    <span class="agenda-tl__segment"></span>
                    ${isLast ? `
                        <svg class="agenda-tl__arrow" viewBox="0 0 10 14" aria-hidden="true">
                            <polyline points="2,2 8,7 2,12"/>
                        </svg>
                    ` : ''}
                </div>
                <div class="agenda-tl__body">
                    <span class="agenda-tl__stem" aria-hidden="true"></span>
                    <h2 class="agenda-tl__title">${item.label}</h2>
                    <p class="agenda-tl__meta">${metaMarkup}</p>
                </div>
            </li>
        `
    }).join('')

    const overviewMarkup = (slide.overview ?? []).length ? `
        <ul class="agenda-overview" aria-label="Gesamtstruktur">
            ${slide.overview.map((phase) => `
                <li class="agenda-overview__item is-${phase.tone ?? 'muted'}" style="flex:${phase.weight ?? 1}">
                    <span class="agenda-overview__bar" aria-hidden="true"></span>
                    <p class="agenda-overview__text">
                        ${phase.duration ? `<strong>${phase.duration}</strong> ` : ''}<span>${phase.label}</span>
                    </p>
                </li>
            `).join('')}
        </ul>
    ` : ''

    return `
        <div class="slide-frame">
            <div class="slide-body">
                ${slideHeader(slide, { centered: true })}
                <div class="agenda-roadmap">
                    <ol class="agenda-tl" style="grid-template-columns:${colTracks}">${steps}</ol>
                    ${overviewMarkup}
                </div>
            </div>
        </div>
    `
}

function renderDivider(slide)
{
    const title = slide.title ?? [ slide.titleLight, slide.titleBold ].filter(Boolean).join(' ')

    return `
        <div class="divider">
            <div class="divider__inner">
                ${slide.kicker ? `<p class="divider__kicker">${slide.kicker}</p>` : ''}
                <h1 class="divider__title">${title}</h1>
                ${slide.subtitle ? `<p class="divider__subtitle">${slide.subtitle}</p>` : ''}
            </div>
        </div>
    `
}

function renderSplitIdea(slide)
{
    const ideaLeadText = typeof slide.ideaLead === 'string'
        ? slide.ideaLead
        : slide.ideaLead?.text ?? ''

    const ideaLead = ideaLeadText
        ? `<p class="split-light__lead">${ideaLeadText}</p>`
        : ''

    return `
        <div class="split-layout split-layout--34">
            <aside class="split-layout__dark">
                <span class="split-rail__label">${slide.problemLabel}</span>
                <h2 class="split-rail__headline">${slide.problemHeadline}</h2>
            </aside>
            <section class="split-layout__light">
                <div class="idea-stage">
                    ${slide.ideaLabel ? `<span class="split-light__label">${slide.ideaLabel}</span>` : ''}
                    <h1 class="slide-head__title slide-head__title--split">${slide.ideaTitle}</h1>
                    ${ideaLead}
                </div>
            </section>
        </div>
    `
}

function kanoDiagramSVG(kano)
{
    const countOf = (key) => kano.groups.find((g) => g.key === key)?.count ?? 0

    return `
        <svg class="kano-svg" viewBox="0 0 460 400" role="img" aria-label="Kano-Modell: ${kano.xAxis} gegen ${kano.yAxis}">
            <defs>
                <clipPath id="kano-indiff-clip">
                    <rect class="kano-indiff-clip-rect" x="56" y="185" width="368" height="24"/>
                </clipPath>
            </defs>

            <!-- Subtle academic quadrant guides -->
            <g class="kano-svg__guides" aria-hidden="true">
                <line x1="148" y1="54" x2="148" y2="342"/>
                <line x1="332" y1="54" x2="332" y2="342"/>
                <line x1="62" y1="122" x2="418" y2="122"/>
                <line x1="62" y1="272" x2="418" y2="272"/>
            </g>

            <!-- Coordinate axes -->
            <g class="kano-svg__axes">
                <!-- Y-axis: Kundenzufriedenheit -->
                <line class="kano-svg__axis-line" x1="240" y1="350" x2="240" y2="44"/>
                <polyline class="kano-svg__arrow" points="235,51 240,41 245,51"/>

                <!-- X-axis: Erfüllungsgrad der Anforderungen -->
                <line class="kano-svg__axis-line" x1="48" y1="197" x2="428" y2="197"/>
                <polyline class="kano-svg__arrow" points="421,192 431,197 421,202"/>

                <!-- Origin point -->
                <circle class="kano-svg__origin" cx="240" cy="197" r="2.8"/>
            </g>

            <!-- Axis titles and polar labels -->
            <g class="kano-svg__axis-labels">
                <text class="kano-svg__axis-title" x="240" y="21" text-anchor="middle">${kano.yAxis}</text>
                <text class="kano-svg__pole" x="228" y="54" text-anchor="end">begeistert (+)</text>
                <text class="kano-svg__pole" x="252" y="346" text-anchor="start">unzufrieden (−)</text>

                <text class="kano-svg__pole" x="50" y="368" text-anchor="start">← nicht erfüllt</text>
                <text class="kano-svg__pole" x="430" y="368" text-anchor="end">voll erfüllt →</text>
                <text class="kano-svg__axis-title" x="240" y="391" text-anchor="middle">${kano.xAxis}</text>
            </g>

            <!-- Four characteristic Kano curves -->
            <g class="kano-svg__curves">
                <!-- Unerhebliche Anforderungen (2): neutral line along X-axis -->
                <path class="kano-curve kano-curve--indiff" d="M 64 197 L 412 197" clip-path="url(#kano-indiff-clip)"/>

                <!-- Basisanforderungen (13): concave below X-axis, asymptotically approaching neutral -->
                <path class="kano-curve kano-curve--basis" d="M 112 342 C 195 226, 305 206, 412 204"/>

                <!-- Leistungsanforderungen (2): linear through origin -->
                <path class="kano-curve kano-curve--perf" d="M 72 321 L 408 73"/>

                <!-- Begeisterungsanforderungen (3): convex above X-axis, rising exponentially -->
                <path class="kano-curve kano-curve--delight" d="M 68 190 C 175 188, 285 168, 368 52"/>
            </g>

            <!-- Direct on-curve labels & endpoint markers -->
            <g class="kano-label kano-label--delight">
                <circle cx="368" cy="52" r="3.8"/>
                <text x="252" y="68" text-anchor="start">Begeisterung (${countOf('delight')})</text>
            </g>

            <g class="kano-label kano-label--perf">
                <circle cx="408" cy="73" r="3.8"/>
                <text x="424" y="132" text-anchor="end">Leistung (${countOf('perf')})</text>
            </g>

            <g class="kano-label kano-label--indiff">
                <circle cx="412" cy="197" r="3.4"/>
                <text x="416" y="183" text-anchor="end">Unerheblich (${countOf('indiff')})</text>
            </g>

            <g class="kano-label kano-label--basis">
                <circle cx="412" cy="204" r="3.8"/>
                <text x="302" y="246" text-anchor="start">Basis (${countOf('basis')})</text>
            </g>
        </svg>
    `
}

function renderGoals(slide)
{
    const goals = slide.goals.map((g) => `
        <li class="goals__row">
            <span class="goals__idx">${g.index}</span>
            <div class="goals__copy">
                <h2>${g.title}</h2>
                <p>${g.text}</p>
            </div>
        </li>
    `).join('')

    const kano = slide.kano
    const groupsMarkup = kano.groups.map((group) => `
        <li class="kano-group kano-group--${group.key}">
            <h3 class="kano-group__head">
                <span class="kano-group__name">${group.label}</span>
                <span class="kano-group__count">(${group.count})</span>
            </h3>
            <ul class="kano-group__items">
                ${(group.items ?? []).map((item) => `<li class="kano-keyword">${item}</li>`).join('')}
            </ul>
        </li>
    `).join('')

    return `
        <div class="slide-frame slide-frame--with-band">
            <div class="slide-body">
                ${slideHeader(slide, { centered: true })}
                <div class="goals">
                    <section class="goals__col">
                        <div class="goals__head">
                            <p class="goals__kicker">${slide.goalsTitle ?? 'Projektziele'}</p>
                        </div>
                        <ol class="goals__list">${goals}</ol>
                    </section>
                    <section class="kano">
                        <div class="kano__head">
                            <p class="kano__kicker">${kano.title}</p>
                            <p class="kano__prio">
                                <strong>${kano.total} Anforderungen</strong>
                                <span class="kano__prio-sep" aria-hidden="true">·</span>
                                <span>${kano.pflicht} Pflicht</span>
                                <span class="kano__prio-sep" aria-hidden="true">·</span>
                                <span>${kano.soll} Soll</span>
                            </p>
                        </div>
                        <div class="kano__content">
                            <div class="kano__chart">${kanoDiagramSVG(kano)}</div>
                            <ul class="kano__groups">${groupsMarkup}</ul>
                        </div>
                    </section>
                </div>
            </div>
            ${darkAnchorBand(slide.footerBar)}
        </div>
    `
}

function renderTeam(slide)
{
    const formatRole = (role) =>
    {
        const parts = role.split(' & ')
        if(parts.length === 2)
            return `<span class="team__role-line">${parts[0]}</span><span class="team__role-line">&amp; ${parts[1]}</span>`
        return role
    }

    const members = slide.members.map((m) => `
        <li class="team__member">
            <figure class="team__portrait">
                <img src="${m.avatar}" alt="3D-Avatar von ${m.name}" width="720" height="750" loading="eager" decoding="async">
            </figure>
            <div class="team__meta">
                <h2 class="team__name">${m.name}</h2>
                <p class="team__role">${formatRole(m.role)}</p>
                ${m.focus ? `<p class="team__focus">${m.focus}</p>` : ''}
            </div>
        </li>
    `).join('')

    return `
        <div class="slide-frame">
            <div class="slide-body">
                <div class="team__stage">
                    ${slideHeader(slide, { centered: true })}
                    <ul class="team__grid">${members}</ul>
                </div>
            </div>
        </div>
    `
}

function renderDistribution(slide)
{
    const allCodes = (slide.legend ?? []).map((l) => l.code)

    const rows = slide.phases.map((p) =>
    {
        const chips = allCodes.map((code) =>
        {
            const active = p.members.includes(code)
            return `<span class="dist__chip ${active ? 'is-active' : ''}" aria-label="${code}: ${active ? 'aktiv' : 'nicht beteiligt'}">${code}</span>`
        }).join('')

        return `
            <li class="dist__row">
                <span class="dist__num">${p.num}</span>
                <div class="dist__main">
                    <h2>${p.phase}</h2>
                    <p>${p.detail}</p>
                </div>
                <span class="dist__owners">${p.owners}</span>
                <div class="dist__matrix">${chips}</div>
            </li>
        `
    }).join('')

    const legend = (slide.legend ?? []).map((l) => `
        <li><span>${l.code}</span>${l.name}</li>
    `).join('')

    return `
        <div class="slide-frame">
            <div class="slide-body">
                ${slideHeader(slide, { centered: true })}
                <ol class="dist__list">${rows}</ol>
                <ul class="dist__legend">${legend}</ul>
            </div>
        </div>
    `
}

function toolLogoSVG(id)
{
    switch(id)
    {
        case 'github':
            return `
                <svg class="collab__logo collab__logo--github" viewBox="0 0 24 24" role="img" aria-label="GitHub Logo">
                    <path fill="#181717" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                </svg>
            `
        case 'google-docs':
            return `
                <svg class="collab__logo collab__logo--gdocs" viewBox="0 0 48 48" role="img" aria-label="Google Docs Logo">
                    <path fill="#4285F4" d="M11 4C9.34 4 8 5.34 8 7v34c0 1.66 1.34 3 3 3h26c1.66 0 3-1.34 3-3V15L29 4H11z"/>
                    <path fill="#1967D2" d="M29 4v11h11L29 4z"/>
                    <rect fill="#FFFFFF" x="14" y="21.5" width="20" height="2.8" rx="0.6"/>
                    <rect fill="#FFFFFF" x="14" y="27.5" width="20" height="2.8" rx="0.6"/>
                    <rect fill="#FFFFFF" x="14" y="33.5" width="13.5" height="2.8" rx="0.6"/>
                </svg>
            `
        case 'whatsapp':
            return `
                <svg class="collab__logo collab__logo--whatsapp" viewBox="0 0 24 24" role="img" aria-label="WhatsApp Logo">
                    <path fill="#25D366" d="M12.031 1C5.946 1 1 5.946 1 12.031c0 1.946.508 3.845 1.473 5.518L1 23l5.588-1.466A10.97 10.97 0 0 0 12.031 23C18.116 23 23 18.116 23 12.031S18.116 1 12.031 1z"/>
                    <path fill="#FFFFFF" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                </svg>
            `
        case 'discord':
            return `
                <svg class="collab__logo collab__logo--discord" viewBox="0 0 24 24" role="img" aria-label="Discord Logo">
                    <path fill="#5865F2" d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
                </svg>
            `
        default:
            return ''
    }
}

function renderCollabTool(item, variant = 'primary')
{
    return `
        <div class="collab__tool collab__tool--${variant}">
            <span class="collab__logo-wrap">${toolLogoSVG(item.id)}</span>
            <span class="collab__tool-name">${item.label}</span>
        </div>
    `
}

function renderCollabGroup(group, side)
{
    const items = group.ai.items
        .map((item) => `<span>${item}</span>`)
        .join('<span class="collab__dot" aria-hidden="true">·</span>')

    return `
        <section class="collab__group collab__group--${side}">
            <h2 class="collab__group-title">${group.label}</h2>
            ${renderCollabTool(group.tool, 'primary')}
            <div class="collab__ai is-${group.ai.tone}">
                <span class="collab__ai-label">${group.ai.label}</span>
                <span class="collab__ai-items">${items}</span>
            </div>
        </section>
    `
}

function renderCollaboration(slide)
{
    const { left, right, exchange } = slide

    const channelItems = exchange.channels
        .map((ch) => `<li class="collab__channel">${renderCollabTool(ch, 'channel')}</li>`)
        .join('')

    return `
        <div class="slide-frame">
            <div class="slide-body">
                <div class="collab__stage">
                    ${slideHeader(slide, { centered: true })}

                    <div class="collab__diagram" role="group" aria-label="Zusammenarbeit zwischen ${left.label} und ${right.label}">
                        <div class="collab__main">
                            ${renderCollabGroup(left, 'left')}

                            <div class="collab__exchange" aria-label="Austausch zwischen beiden">
                                <div class="collab__flow collab__flow--forward">
                                    <span class="collab__flow-label">${exchange.forward}</span>
                                    <div class="collab__arrow" aria-hidden="true">
                                        <span class="collab__arrow-line"></span>
                                        <svg class="collab__arrow-head" viewBox="0 0 12 14">
                                            <polyline points="2,1.5 9.5,7 2,12.5" />
                                        </svg>
                                    </div>
                                </div>

                                <div class="collab__flow collab__flow--backward">
                                    <div class="collab__arrow" aria-hidden="true">
                                        <svg class="collab__arrow-head" viewBox="0 0 12 14">
                                            <polyline points="10,1.5 2.5,7 10,12.5" />
                                        </svg>
                                        <span class="collab__arrow-line"></span>
                                    </div>
                                    <span class="collab__flow-label">${exchange.backward}</span>
                                </div>
                            </div>

                            ${renderCollabGroup(right, 'right')}
                        </div>

                        <div class="collab__channels">
                            ${exchange.channelsLabel ? `<span class="collab__channels-label">${exchange.channelsLabel}</span>` : ''}
                            <ul class="collab__channel-list">${channelItems}</ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `
}

function renderGameplayOverview(slide)
{
    const hero = slide.hero

    const stepsMarkup = (slide.steps ?? []).map((step, idx) =>
    {
        const connector = idx > 0 ? `
            <li class="gp__connector" aria-hidden="true">
                <svg viewBox="0 0 44 12" focusable="false">
                    <line x1="1" y1="6" x2="39" y2="6"/>
                    <polyline points="34.5,1.75 39.5,6 34.5,10.25"/>
                </svg>
            </li>
        ` : ''

        return `
            ${connector}
            <li class="gp__step" data-step="${step.number}">
                <h2 class="gp__step-head">
                    <span class="gp__step-num">${step.number}</span>
                    <span class="gp__step-dash" aria-hidden="true">—</span>
                    <span class="gp__step-title">${step.title}</span>
                </h2>
                <p class="gp__step-desc">${step.description}</p>
            </li>
        `
    }).join('')

    return `
        <div class="slide-frame">
            <div class="slide-body">
                <div class="gp__stage">
                    ${slideHeader(slide, { centered: true })}

                    <div class="gp__hero">
                        <figure class="gp__figure">
                            <div class="gp__frame">
                                <img src="${hero.src}" alt="${hero.alt}" width="1508" height="740" loading="eager" decoding="async">
                                <svg class="gp__annotations" viewBox="0 0 1508 740" aria-hidden="true" focusable="false">
                                    <!-- 01: 3D-Biome, Landschaft und Tageszeit (Zentrum) -->
                                    <g class="gp__anno" data-anno="01">
                                        <circle class="gp__anno-ring" cx="892" cy="288" r="14"/>
                                        <circle class="gp__anno-dot" cx="892" cy="288" r="4.5"/>
                                        <path class="gp__anno-line" d="M 882 277 L 838 220 L 800 220"/>
                                        <g class="gp__anno-badge" transform="translate(776, 220)">
                                            <circle class="gp__anno-badge-bg" cx="0" cy="0" r="21"/>
                                            <text class="gp__anno-badge-num" x="0" y="6.5" text-anchor="middle">01</text>
                                        </g>
                                    </g>

                                    <!-- 02: Echtzeit-Wetterdaten (oben links) -->
                                    <g class="gp__anno" data-anno="02">
                                        <rect class="gp__anno-box" x="5" y="36" width="215" height="238" rx="14"/>
                                        <circle class="gp__anno-dot" cx="220" cy="155" r="4.2"/>
                                        <path class="gp__anno-line" d="M 220 155 L 274 155"/>
                                        <g class="gp__anno-badge" transform="translate(298, 155)">
                                            <circle class="gp__anno-badge-bg" cx="0" cy="0" r="21"/>
                                            <text class="gp__anno-badge-num" x="0" y="6.5" text-anchor="middle">02</text>
                                        </g>
                                    </g>

                                    <!-- 03: Weltkarte zur Tippabgabe (unten rechts) -->
                                    <g class="gp__anno" data-anno="03">
                                        <rect class="gp__anno-box" x="1278" y="481" width="225" height="254" rx="14"/>
                                        <circle class="gp__anno-dot" cx="1390" cy="481" r="4.2"/>
                                        <path class="gp__anno-line" d="M 1390 481 L 1390 427"/>
                                        <g class="gp__anno-badge" transform="translate(1390, 403)">
                                            <circle class="gp__anno-badge-bg" cx="0" cy="0" r="21"/>
                                            <text class="gp__anno-badge-num" x="0" y="6.5" text-anchor="middle">03</text>
                                        </g>
                                    </g>
                                </svg>
                            </div>
                        </figure>
                    </div>

                    <ol class="gp__steps">${stepsMarkup}</ol>
                </div>
            </div>
        </div>
    `
}

function renderPivotArchSVG(d)
{
    const before = d.before
    const after = d.after

    const riskRows = (before.risks ?? []).map((r, i) =>
    {
        const y = 218 + i * 74
        const hasCode = Boolean(r.code)
        const badgeMarkup = hasCode
            ? `
                <rect class="pivot-arch__badge-bg is-risk" x="66" y="${y + 17}" width="46" height="24" rx="2"/>
                <text class="pivot-arch__badge-text is-risk" x="89" y="${y + 33}" text-anchor="middle">${r.code}</text>
            `
            : ''
        return `
            <g class="pivot-arch__risk" data-risk="${i}">
                <rect class="pivot-arch__risk-box" x="48" y="${y}" width="376" height="58" rx="3"/>
                <rect class="pivot-arch__risk-bar" x="48" y="${y}" width="4" height="58" rx="1.5"/>
                ${badgeMarkup}
                <text class="pivot-arch__risk-text" x="${hasCode ? 126 : 68}" y="${y + 34}">${r.text}</text>
            </g>
        `
    }).join('')

    return `
        <svg class="pivot-arch__svg" viewBox="0 0 1160 404" role="img" aria-label="Architekturvergleich: Vorher Google Street View SDK im Client mit sichtbaren Zielkoordinaten und API-Key-Pflicht; Nachher TerraGuessr Backend mit verborgenem Zielort, anonymisierter 3D-Szene und offener Leaflet-/Esri-Karte ohne API-Key">
            <!-- LEFT PANEL: Vorher (Street-View-Prototyp) -->
            <g class="pivot-arch__panel pivot-arch__panel--before">
                <rect class="pivot-arch__card is-before" x="18" y="16" width="436" height="372" rx="4"/>
                <rect class="pivot-arch__top-rule is-risk" x="19" y="16" width="434" height="3.5" rx="1.5"/>
                <text class="pivot-arch__kicker is-risk" x="48" y="54">${before.kicker}</text>
                <line class="pivot-arch__rule" x1="48" y1="68" x2="424" y2="68"/>

                <!-- Street View Client Box -->
                <rect class="pivot-arch__node is-before" x="48" y="88" width="376" height="82" rx="3"/>
                <g transform="translate(68, 109)" aria-hidden="true">
                    <rect x="0" y="0" width="40" height="40" rx="3" fill="rgba(255, 170, 76, 0.1)" stroke="rgba(255, 170, 76, 0.4)" stroke-width="1.2"/>
                    <path d="M 20 9 C 15.2 9 11.8 12.6 11.8 17.2 C 11.8 22.8 20 31.2 20 31.2 C 20 31.2 28.2 22.8 28.2 17.2 C 28.2 12.6 24.8 9 20 9 Z" fill="none" stroke="#ffaa4c" stroke-width="1.6" stroke-linejoin="round"/>
                    <circle cx="20" cy="17" r="3" fill="none" stroke="#ffaa4c" stroke-width="1.5"/>
                </g>
                <text class="pivot-arch__node-title" x="124" y="124">${before.clientTitle}</text>
                <text class="pivot-arch__node-sub" x="124" y="148">${before.clientSub}</text>

                <!-- Connector to risk boxes -->
                <line class="pivot-arch__flow is-risk" x1="236" y1="170" x2="236" y2="206"/>
                <polygon class="pivot-arch__arrow-head is-risk" points="230,204 236,214 242,204"/>

                ${riskRows}
            </g>

            <!-- CENTER BRIDGE: Architektur-Pivot -->
            <g class="pivot-arch__bridge">
                <text class="pivot-arch__bridge-label" x="526" y="176" text-anchor="middle">${d.bridgeLabel}</text>
                <line class="pivot-arch__bridge-line" x1="468" y1="202" x2="574" y2="202"/>
                <polygon class="pivot-arch__arrow-head is-lime" points="570,194 584,202 570,210"/>
            </g>

            <!-- RIGHT PANEL: Nachher (Serverseitiges 3D-Diorama) -->
            <g class="pivot-arch__panel pivot-arch__panel--after">
                <rect class="pivot-arch__card is-after" x="598" y="16" width="544" height="372" rx="4"/>
                <rect class="pivot-arch__top-rule is-lime" x="599" y="16" width="542" height="3.5" rx="1.5"/>
                <text class="pivot-arch__kicker is-lime" x="628" y="54">${after.kicker}</text>
                <line class="pivot-arch__rule" x1="628" y1="68" x2="1112" y2="68"/>

                <!-- Server Authoritative Node -->
                <rect class="pivot-arch__node is-server" x="628" y="88" width="484" height="86" rx="3"/>
                <g transform="translate(648, 111)" aria-hidden="true">
                    <rect x="0" y="0" width="40" height="40" rx="3" fill="rgba(186, 232, 98, 0.12)" stroke="rgba(186, 232, 98, 0.45)" stroke-width="1.2"/>
                    <rect x="11" y="18" width="18" height="13" rx="2" fill="none" stroke="#bae862" stroke-width="1.6"/>
                    <path d="M 15 18 V 14 A 5 5 0 0 1 25 14 V 18" fill="none" stroke="#bae862" stroke-width="1.6"/>
                    <circle cx="20" cy="24.5" r="1.7" fill="#bae862"/>
                </g>
                <text class="pivot-arch__node-title" x="704" y="124">${after.serverTitle}</text>
                <text class="pivot-arch__node-sub" x="704" y="148">${after.serverSub}</text>

                ${after.serverBadge ? `
                <rect class="pivot-arch__badge-bg is-lime" x="984" y="114" width="108" height="28" rx="2"/>
                <text class="pivot-arch__badge-text is-lime" x="1038" y="132" text-anchor="middle">${after.serverBadge}</text>
                ` : ''}

                <!-- Server -> Client anonymized payload flow -->
                <line class="pivot-arch__flow is-lime" x1="870" y1="174" x2="870" y2="232"/>
                <line class="pivot-arch__flow is-lime" x1="744" y1="232" x2="996" y2="232"/>
                <line class="pivot-arch__flow is-lime" x1="744" y1="232" x2="744" y2="254"/>
                <line class="pivot-arch__flow is-lime" x1="996" y1="232" x2="996" y2="254"/>
                <polygon class="pivot-arch__arrow-head is-lime" points="738,252 744,262 750,252"/>
                <polygon class="pivot-arch__arrow-head is-lime" points="990,252 996,262 1002,252"/>
                <rect class="pivot-arch__pill" x="720" y="191" width="300" height="26" rx="2"/>
                <text class="pivot-arch__pill-text" x="870" y="208" text-anchor="middle">${after.payloadLabel}</text>

                <!-- Client Left: Procedural 3D Diorama -->
                <rect class="pivot-arch__node is-client" x="628" y="264" width="232" height="96" rx="3"/>
                <rect class="pivot-arch__client-bar" x="628" y="264" width="4" height="96" rx="1.5"/>
                <text class="pivot-arch__client-title" x="648" y="302">${after.clientLeftTitle}</text>
                <text class="pivot-arch__client-sub" x="648" y="328">${after.clientLeftSub}</text>

                <!-- Client Right: Open Leaflet/Esri Map -->
                <rect class="pivot-arch__node is-client" x="880" y="264" width="232" height="96" rx="3"/>
                <rect class="pivot-arch__client-bar" x="880" y="264" width="4" height="96" rx="1.5"/>
                <text class="pivot-arch__client-title" x="900" y="302">${after.clientRightTitle}</text>
                <text class="pivot-arch__client-sub" x="900" y="328">${after.clientRightSub}</text>
            </g>
        </svg>
    `
}

function renderDioramaPivot(slide)
{
    const stagesMarkup = (slide.stages ?? []).map((stage, idx) =>
    {
        const connector = idx > 0 ? `
            <div class="pivot__connector" aria-hidden="true">
                <svg viewBox="0 0 44 12" focusable="false">
                    <line x1="1" y1="6" x2="39" y2="6"/>
                    <polyline points="34.5,1.75 39.5,6 34.5,10.25"/>
                </svg>
            </div>
        ` : ''

        return `
            ${connector}
            <section class="pivot__col is-${stage.kind}">
                ${stage.tag ? `<span class="pivot__tag">${stage.tag}</span>` : ''}
                <h2 class="pivot__heading">${stage.title}</h2>
                <ul class="pivot__points">
                    ${stage.points.map((pt) => `<li>${pt}</li>`).join('')}
                </ul>
            </section>
        `
    }).join('')

    const heroMarkup = slide.pivotDiagram
        ? `<div class="pivot__frame pivot__frame--diagram">${renderPivotArchSVG(slide.pivotDiagram)}</div>`
        : `
            <figure class="pivot__figure">
                <div class="pivot__frame">
                    <img src="${slide.hero.src}" alt="${slide.hero.alt}" width="1600" height="794" loading="eager" decoding="async">
                </div>
            </figure>
        `

    return `
        <div class="slide-frame">
            <div class="slide-body">
                <div class="pivot__stage">
                    ${slideHeader(slide, { centered: true })}

                    <div class="pivot__hero">
                        ${heroMarkup}
                    </div>

                    <div class="pivot__flow">${stagesMarkup}</div>
                </div>
            </div>
        </div>
    `
}

function renderWeatherArchSVG(w)
{
    return `
        <svg class="cvis__svg cvis__svg--weather" viewBox="0 0 620 420" role="img" aria-label="Architekturdiagramm Live-Wetter und Ladezeiten: MET Norway API über In-Memory Cache und Warm-Pool/Prefetch zum Spielclient mit Ziel Rundenwechsel unter 2 Sekunden">
            <!-- TIER 1: MET Norway API -->
            <g class="cvis-node cvis-node--top">
                <rect class="cvis-box cvis-box--light" x="12" y="10" width="596" height="72" rx="3"/>
                <rect class="cvis-accent cvis-accent--ocean" x="13" y="10" width="594" height="3.5" rx="1.5"/>

                <!-- Minimal geometric weather emblem -->
                <g class="cvis-emblem" transform="translate(32, 24)" aria-hidden="true">
                    <rect x="0" y="0" width="44" height="44" rx="3" fill="rgba(59, 111, 212, 0.08)" stroke="rgba(59, 111, 212, 0.24)" stroke-width="1"/>
                    <circle cx="27" cy="16" r="5.5" fill="none" stroke="#3b6fd4" stroke-width="1.7"/>
                    <path d="M 11 31 H 32 A 5.2 5.2 0 0 0 31 20.8 A 7.8 7.8 0 0 0 16.5 19.5 A 5.8 5.8 0 0 0 11 31 Z" fill="#ffffff" stroke="#3b6fd4" stroke-width="1.7" stroke-linejoin="round"/>
                </g>

                <text class="cvis-t-heading" x="92" y="45">${w.api.title}</text>

                <g class="cvis-pill">
                    <rect x="430" y="25" width="160" height="23" rx="3" fill="rgba(59, 111, 212, 0.08)" stroke="rgba(59, 111, 212, 0.26)" stroke-width="1"/>
                    <text class="cvis-t-pill is-ocean" x="510" y="40.5" text-anchor="middle">${w.api.badge}</text>
                </g>

                <text class="cvis-t-body" x="92" y="67">${w.api.subtitle}</text>
            </g>

            <!-- FLOW BAND 1: Live API Fetch -->
            <g class="cvis-flow cvis-flow--fetch">
                <path class="cvis-flow-line is-ocean" d="M 157 82 L 157 119"/>
                <polygon class="cvis-arrow-head is-ocean" points="151,117 157,127 163,117"/>
                <circle class="cvis-pulse cvis-pulse--fetch is-ocean" cx="157" cy="102" r="4.2"/>

                <text class="cvis-t-edge is-ocean" x="176" y="110">${w.fetchLabel}</text>
            </g>

            <!-- TIER 2: Central Backend Engine (Caching & Prefetching) -->
            <g class="cvis-node cvis-node--core">
                <rect class="cvis-box cvis-box--navy" x="12" y="128" width="596" height="158" rx="3"/>
                <rect class="cvis-accent cvis-accent--lime" x="13" y="128" width="594" height="3.5" rx="1.5"/>

                <text class="cvis-t-core-kicker" x="32" y="154">${w.engineTitle}</text>
                <line class="cvis-core-rule" x1="32" y1="166" x2="588" y2="166"/>

                <!-- Left Module: In-Memory Cache -->
                <g class="cvis-module">
                    <rect class="cvis-box cvis-box--navy-inner" x="32" y="178" width="244" height="92" rx="3"/>
                    <g transform="translate(48, 193)" aria-hidden="true">
                        <rect x="0" y="1" width="20" height="4.5" fill="none" stroke="#bae862" stroke-width="1.4"/>
                        <rect x="0" y="8" width="20" height="4.5" fill="none" stroke="#bae862" stroke-width="1.4"/>
                        <rect x="0" y="15" width="20" height="4.5" fill="#bae862"/>
                    </g>
                    <text class="cvis-t-mod-title" x="80" y="209">${w.cache.title}</text>
                    <text class="cvis-t-mod-body" x="48" y="234">${w.cache.detail}</text>
                    <text class="cvis-t-mod-accent" x="48" y="255">${w.cache.note}</text>
                </g>

                <!-- Internal Flow: Cache → Warm-Pool & Prefetch -->
                <g class="cvis-flow cvis-flow--internal">
                    <path class="cvis-flow-line is-lime" d="M 278 224 L 332 224"/>
                    <polygon class="cvis-arrow-head is-lime" points="330,218 340,224 330,230"/>
                    <circle class="cvis-pulse cvis-pulse--internal is-lime" cx="306" cy="224" r="4"/>
                </g>

                <!-- Right Module: Warm-Pool & Prefetch -->
                <g class="cvis-module">
                    <rect class="cvis-box cvis-box--navy-inner is-highlight" x="344" y="178" width="244" height="92" rx="3"/>
                    <g transform="translate(360, 193)" aria-hidden="true">
                        <rect x="0" y="2" width="5.5" height="16" fill="#bae862"/>
                        <rect x="8" y="2" width="5.5" height="16" fill="rgba(186, 232, 98, 0.55)"/>
                        <rect x="16" y="2" width="5.5" height="16" fill="none" stroke="#bae862" stroke-width="1.4" stroke-dasharray="2 2"/>
                    </g>
                    <text class="cvis-t-mod-title" x="392" y="209">${w.prefetch.title}</text>
                    <text class="cvis-t-mod-body" x="360" y="234">${w.prefetch.detail}</text>
                    <text class="cvis-t-mod-accent" x="360" y="255">${w.prefetch.note}</text>
                </g>
            </g>

            <!-- FLOW BAND 2: Fast-Path Delivery & Background Prefetch Trigger -->
            <g class="cvis-flow cvis-flow--deliver">
                <path class="cvis-flow-line is-forest" d="M 366 286 L 366 323"/>
                <polygon class="cvis-arrow-head is-forest" points="360,321 366,331 372,321"/>
                <circle class="cvis-pulse cvis-pulse--deliver is-forest" cx="366" cy="306" r="4.2"/>

                <text class="cvis-t-edge is-forest" x="348" y="314" text-anchor="end">${w.deliveryLabel}</text>
            </g>

            <g class="cvis-flow cvis-flow--trigger">
                <path class="cvis-flow-line is-ocean is-dashed" d="M 432 332 L 432 295"/>
                <polygon class="cvis-arrow-head is-ocean" points="426,297 432,287 438,297"/>
                <circle class="cvis-pulse cvis-pulse--trigger is-ocean" cx="432" cy="312" r="3.8"/>

                <text class="cvis-t-edge is-ocean" x="450" y="314">${w.triggerLabel}</text>
            </g>

            <!-- TIER 3: Client & Target -->
            <g class="cvis-node cvis-node--bottom">
                <rect class="cvis-box cvis-box--outcome" x="12" y="332" width="596" height="78" rx="3"/>
                <rect class="cvis-accent cvis-accent--forest" x="12" y="333" width="4.5" height="76" rx="1.5"/>

                <text class="cvis-t-client-title" x="34" y="366">${w.client.title}</text>
                <text class="cvis-t-body" x="34" y="389">${w.client.detail}</text>

                <g class="cvis-target-box">
                    <rect x="322" y="344" width="270" height="54" rx="3" fill="rgba(43, 110, 53, 0.08)" stroke="#2b6e35" stroke-width="1.4"/>
                    <text class="cvis-t-target-kicker" x="457" y="364" text-anchor="middle">${w.target.kicker}</text>
                    <text class="cvis-t-target-val" x="457" y="387" text-anchor="middle">${w.target.label}</text>
                </g>
            </g>
        </svg>
    `
}

function renderMultiplayerArchSVG(m)
{
    const playerCenters = [ 80.5, 233.5, 386.5, 539.5 ]
    const playerCards = m.players.map((p, i) =>
    {
        const x = 12 + i * 153
        const cx = playerCenters[i]
        const barClass = p.isHost ? 'cvis-accent--lime-mid' : (p.isGroup ? 'cvis-accent--ocean' : 'cvis-accent--ink')
        const boxClass = p.isGroup ? 'cvis-box cvis-box--light is-dashed' : 'cvis-box cvis-box--light'
        const iconColor = p.isHost ? '#6b9e24' : (p.isGroup ? '#3b6fd4' : '#121429')

        const icon = p.isGroup
            ? `
                <circle cx="${cx - 6}" cy="46" r="3.6" fill="none" stroke="${iconColor}" stroke-width="1.5"/>
                <path d="M ${cx - 12} 57 C ${cx - 12} 53, ${cx} 53, ${cx} 57" fill="none" stroke="${iconColor}" stroke-width="1.5"/>
                <circle cx="${cx + 6}" cy="46" r="3.6" fill="none" stroke="${iconColor}" stroke-width="1.5"/>
                <path d="M ${cx} 57 C ${cx} 53, ${cx + 12} 53, ${cx + 12} 57" fill="none" stroke="${iconColor}" stroke-width="1.5"/>
            `
            : `
                <circle cx="${cx}" cy="46" r="4" fill="none" stroke="${iconColor}" stroke-width="1.6"/>
                <path d="M ${cx - 7.5} 57 C ${cx - 7.5} 52.5, ${cx + 7.5} 52.5, ${cx + 7.5} 57" fill="none" stroke="${iconColor}" stroke-width="1.6"/>
            `

        return `
            <g class="cvis-player ${p.isHost ? 'is-host' : ''}">
                <rect class="${boxClass}" x="${x}" y="30" width="137" height="52" rx="3"/>
                <rect class="cvis-accent ${barClass}" x="${x + 1}" y="30" width="135" height="3" rx="1.2"/>
                <g aria-hidden="true">${icon}</g>
                <text class="cvis-t-player-name" x="${cx}" y="73" text-anchor="middle">${p.label}</text>
            </g>
        `
    }).join('')

    const stateNodes = m.states.map((s, i) =>
    {
        const x = 32 + i * 146
        const cx = x + 59
        return `
            <g class="cvis-state" data-state="${s.id}">
                <rect class="cvis-state__bg" x="${x}" y="178" width="118" height="56" rx="3"/>
                <rect class="cvis-state__ring" x="${x}" y="178" width="118" height="56" rx="3"/>
                <text class="cvis-t-state-code" x="${cx}" y="199" text-anchor="middle">${s.code}</text>
                <text class="cvis-t-state-title" x="${cx}" y="221" text-anchor="middle">${s.title}</text>
            </g>
        `
    }).join('')

    const guaranteeCols = m.guarantees.map((g, i) =>
    {
        const x = 34 + i * 194
        const divider = i > 0
            ? `<line class="cvis-outcome-sep" x1="${x - 16}" y1="362" x2="${x - 16}" y2="400"/>`
            : ''
        return `
            ${divider}
            <g class="cvis-guarantee">
                <text class="cvis-t-guar-title" x="${x}" y="378">${g.title}</text>
                <text class="cvis-t-guar-detail" x="${x}" y="397">${g.detail}</text>
            </g>
        `
    }).join('')

    return `
        <svg class="cvis__svg cvis__svg--multiplayer" viewBox="0 0 620 420" role="img" aria-label="Architekturdiagramm Mehrspieler-Synchronisation: 2 bis 16 Spieler kommunizieren per HTTP-Polling mit einer serverseitigen State Machine für einen synchronisierten Spielablauf">
            <!-- TIER 1: 2–16 Connected Players -->
            <g class="cvis-node cvis-node--top">
                <text class="cvis-t-group-kicker" x="12" y="21">${m.playersHeader}</text>
                <text class="cvis-t-mono" x="608" y="21" text-anchor="end">${m.playersSub}</text>
                ${playerCards}
            </g>

            <!-- FLOW BAND 1: Converging Bus (Player Actions & 1s HTTP Polling) -->
            <g class="cvis-flow cvis-flow--bus">
                <path class="cvis-bus-line" d="M 80.5 82 L 80.5 94"/>
                <path class="cvis-bus-line" d="M 233.5 82 L 233.5 94"/>
                <path class="cvis-bus-line" d="M 386.5 82 L 386.5 94"/>
                <path class="cvis-bus-line" d="M 539.5 82 L 539.5 94"/>
                <path class="cvis-bus-rail" d="M 80.5 94 L 539.5 94"/>

                <!-- Downward trunk: Player guesses & actions -->
                <path class="cvis-flow-line is-ocean" d="M 252 94 L 252 119"/>
                <polygon class="cvis-arrow-head is-ocean" points="246,117 252,127 258,117"/>
                <circle class="cvis-pulse cvis-pulse--upload is-ocean" cx="252" cy="108" r="4.2"/>

                <text class="cvis-t-edge is-ocean" x="236" y="116" text-anchor="end">${m.uploadLabel}</text>

                <!-- Upward trunk: 1s HTTP Polling -->
                <path class="cvis-flow-line is-forest" d="M 368 128 L 368 103"/>
                <polygon class="cvis-arrow-head is-forest" points="362,105 368,95 374,105"/>
                <circle class="cvis-pulse cvis-pulse--poll is-forest" cx="368" cy="112" r="4.2"/>

                <!-- Fan-out sync pulses to all players -->
                <circle class="cvis-pulse cvis-pulse--fanout is-forest" cx="80.5" cy="88" r="3"/>
                <circle class="cvis-pulse cvis-pulse--fanout is-forest" cx="233.5" cy="88" r="3"/>
                <circle class="cvis-pulse cvis-pulse--fanout is-forest" cx="386.5" cy="88" r="3"/>
                <circle class="cvis-pulse cvis-pulse--fanout is-forest" cx="539.5" cy="88" r="3"/>

                <text class="cvis-t-edge is-forest" x="384" y="116">${m.pollLabel}</text>
            </g>

            <!-- TIER 2: Central Server & State Machine -->
            <g class="cvis-node cvis-node--core">
                <rect class="cvis-box cvis-box--navy" x="12" y="128" width="596" height="158" rx="3"/>
                <rect class="cvis-accent cvis-accent--lime" x="13" y="128" width="594" height="3.5" rx="1.5"/>

                <text class="cvis-t-core-kicker" x="32" y="154">${m.serverTitle}</text>
                <text class="cvis-t-core-sub" x="588" y="154" text-anchor="end">${m.serverSub}</text>
                <line class="cvis-core-rule" x1="32" y1="166" x2="588" y2="166"/>

                ${stateNodes}

                <!-- Forward state transitions -->
                <g class="cvis-flow cvis-flow--sm">
                    <path class="cvis-flow-line is-lime-dim" d="M 150 206 L 170 206"/>
                    <polygon class="cvis-arrow-head is-lime" points="168,201 177,206 168,211"/>

                    <path class="cvis-flow-line is-lime-dim" d="M 296 206 L 316 206"/>
                    <polygon class="cvis-arrow-head is-lime" points="314,201 323,206 314,211"/>

                    <path class="cvis-flow-line is-lime-dim" d="M 442 206 L 462 206"/>
                    <polygon class="cvis-arrow-head is-lime" points="460,201 469,206 460,211"/>

                    <!-- Next round return loop: review → playing -->
                    <path class="cvis-flow-line cvis-flow-line--loop is-lime" d="M 383 234 L 383 258 L 237 258 L 237 242"/>
                    <polygon class="cvis-arrow-head is-lime" points="232,244 237,235 242,244"/>
                    <circle class="cvis-pulse cvis-pulse--loop is-lime" cx="310" cy="258" r="3.6"/>
                </g>

                <text class="cvis-t-sm-loop" x="310" y="275" text-anchor="middle">${m.loopLabel}</text>
            </g>

            <!-- FLOW BAND 2: Lockstep Synchronized Output -->
            <g class="cvis-flow cvis-flow--sync">
                <path class="cvis-flow-line is-forest" d="M 114 286 L 114 323"/>
                <polygon class="cvis-arrow-head is-forest" points="108,321 114,331 120,321"/>
                <circle class="cvis-pulse cvis-pulse--sync is-forest" cx="114" cy="306" r="3.8"/>

                <path class="cvis-flow-line is-forest" d="M 310 286 L 310 323"/>
                <polygon class="cvis-arrow-head is-forest" points="304,321 310,331 316,321"/>
                <circle class="cvis-pulse cvis-pulse--sync is-forest" cx="310" cy="306" r="3.8"/>

                <path class="cvis-flow-line is-forest" d="M 506 286 L 506 323"/>
                <polygon class="cvis-arrow-head is-forest" points="500,321 506,331 512,321"/>
                <circle class="cvis-pulse cvis-pulse--sync is-forest" cx="506" cy="306" r="3.8"/>

                <text class="cvis-t-edge is-forest" x="212" y="314" text-anchor="middle">${m.syncNoteLeft}</text>
                <text class="cvis-t-mono" x="408" y="314" text-anchor="middle">${m.syncNoteRight}</text>
            </g>

            <!-- TIER 3: Synchronized Game Flow Outcome -->
            <g class="cvis-node cvis-node--bottom">
                <rect class="cvis-box cvis-box--outcome" x="12" y="332" width="596" height="78" rx="3"/>
                <rect class="cvis-accent cvis-accent--forest" x="12" y="333" width="4.5" height="76" rx="1.5"/>

                <text class="cvis-t-target-kicker" x="34" y="354">${m.outcomeTitle}</text>
                ${guaranteeCols}
            </g>
        </svg>
    `
}

function renderChallengeVisual(slide)
{
    const w = slide.weatherArch
    const m = slide.multiplayerArch

    return `
        <div class="slide-frame">
            <div class="slide-body">
                ${slideHeader(slide, { centered: true })}
                <div class="cvis">
                    <section class="cvis__panel cvis__panel--weather">
                        <div class="cvis__panel-head">
                            <h2 class="cvis__panel-title">${w.heading}</h2>
                            <span class="cvis__panel-kicker">${w.kicker}</span>
                        </div>
                        <div class="cvis__canvas">
                            ${renderWeatherArchSVG(w)}
                        </div>
                    </section>
                    <section class="cvis__panel cvis__panel--multiplayer">
                        <div class="cvis__panel-head">
                            <h2 class="cvis__panel-title">${m.heading}</h2>
                            <span class="cvis__panel-kicker">${m.kicker}</span>
                        </div>
                        <div class="cvis__canvas">
                            ${renderMultiplayerArchSVG(m)}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    `
}

function renderChallengeStoryIllustration(kind)
{
    switch(kind)
    {
        case 'schedule':
            return `
                <svg class="story-illu__svg story-illu__svg--schedule" viewBox="0 0 112 68" aria-hidden="true">
                    <!-- Subtle time-lane guides & calibrated baseline -->
                    <line class="story-illu__guide" x1="6" y1="16" x2="106" y2="16"/>
                    <line class="story-illu__guide" x1="6" y1="32" x2="106" y2="32"/>
                    <line class="story-illu__guide" x1="6" y1="48" x2="106" y2="48"/>
                    <line class="story-illu__axis" x1="6" y1="60" x2="106" y2="60"/>
                    <path class="story-illu__ticks" d="M 6 57 V 62 M 31 58 V 62 M 56 57 V 62 M 81 58 V 62 M 106 57 V 62"/>

                    <!-- Async handoff connectors -->
                    <path class="story-illu__handoff is-forest" d="M 42 21 V 27"/>
                    <path class="story-illu__handoff is-lime" d="M 73 37 V 43"/>

                    <!-- Staggered flexible work windows -->
                    <rect class="story-illu__slot is-ink" x="8" y="11" width="34" height="10" rx="1.5"/>
                    <rect class="story-illu__slot is-forest" x="42" y="27" width="31" height="10" rx="1.5"/>
                    <rect class="story-illu__slot is-lime" x="73" y="43" width="31" height="10" rx="1.5"/>
                </svg>
            `

        case 'ai-review':
            return `
                <svg class="story-illu__svg story-illu__svg--ai" viewBox="0 0 112 68" aria-hidden="true">
                    <!-- Minimal code gutter & fast-generated code lines -->
                    <line class="story-illu__axis" x1="10" y1="12" x2="10" y2="56"/>
                    <line class="story-illu__code" x1="18" y1="18" x2="46" y2="18"/>
                    <line class="story-illu__code is-soft" x1="24" y1="28" x2="58" y2="28"/>
                    <line class="story-illu__code is-soft" x1="24" y1="38" x2="54" y2="38"/>
                    <line class="story-illu__code" x1="18" y1="48" x2="48" y2="48"/>

                    <!-- Minimal geometric AI spark -->
                    <path class="story-illu__spark" d="M 52 8 Q 52 14 58 14 Q 52 14 52 20 Q 52 14 46 14 Q 52 14 52 8 Z"/>

                    <!-- Focused review inspection lens (amber link to 2x Review-Aufwand) -->
                    <g class="story-illu__lens">
                        <line class="story-illu__lens-handle" x1="88" y1="46" x2="101" y2="59"/>
                        <circle class="story-illu__lens-ring" cx="75" cy="33" r="18.5"/>
                        <path class="story-illu__check" d="M 66.5 33.5 L 72.2 39.2 L 83.5 27.2"/>
                    </g>
                </svg>
            `

        case 'keep-alive':
            return `
                <svg class="story-illu__svg story-illu__svg--keepalive" viewBox="0 0 112 68" aria-hidden="true">
                    <!-- Minimalist 2-unit server rack -->
                    <g class="story-illu__server">
                        <rect class="story-illu__rack" x="8" y="17" width="30" height="12" rx="1.5"/>
                        <circle class="story-illu__led" cx="14.5" cy="23" r="1.8"/>
                        <line class="story-illu__vent" x1="20" y1="23" x2="32" y2="23"/>

                        <rect class="story-illu__rack" x="8" y="35" width="30" height="12" rx="1.5"/>
                        <circle class="story-illu__led" cx="14.5" cy="41" r="1.8"/>
                        <line class="story-illu__vent" x1="20" y1="41" x2="32" y2="41"/>
                    </g>

                    <!-- Keep-alive heartbeat baseline & live pulse path -->
                    <line class="story-illu__baseline" x1="42" y1="34" x2="106" y2="34"/>
                    <path class="story-illu__wave" d="M 42 34 L 54 34 L 59 20 L 65 47 L 70 30 L 74 34 L 84 34 L 89 23 L 94 43 L 98 34 L 106 34"/>
                    <circle class="story-illu__ping" cx="106" cy="34" r="3"/>
                </svg>
            `

        default:
            return ''
    }
}

function renderQualityStat(stat)
{
    if(stat.kind === 'counter')
    {
        return `
            <li class="qstat qstat--counter">
                <div class="qstat__head">
                    <strong class="qstat__value qstat__counter" data-to="${stat.target}">${stat.value}</strong>
                    <span class="qstat__label">${stat.label}</span>
                </div>
                <div class="qstat__viz qstat__viz--meter" aria-hidden="true">
                    <div class="qstat__meter-track">
                        <span class="qstat__meter-fill"></span>
                    </div>
                    <svg class="qstat__meter-check" viewBox="0 0 16 16">
                        <path d="M 3 8.5 L 6.5 12 L 13 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </div>
            </li>
        `
    }

    if(stat.kind === 'segments')
    {
        const total = stat.total ?? 20
        const done = stat.done ?? 20
        const segments = Array.from({ length: total }, (_, i) =>
            `<span class="qstat__seg ${i < done ? 'is-done' : 'is-open'}"></span>`
        ).join('')

        return `
            <li class="qstat qstat--segments">
                <div class="qstat__head">
                    <strong class="qstat__value">${done}<span class="qstat__denom">/${total}</span></strong>
                    <span class="qstat__label">${stat.label}</span>
                </div>
                <div class="qstat__viz-stack">
                    <div class="qstat__viz qstat__viz--segments" role="img" aria-label="${done} von ${total} Anforderungen umgesetzt">
                        ${segments}
                    </div>
                    ${stat.breakdown ? `<p class="qstat__breakdown">${stat.breakdown}</p>` : ''}
                    ${stat.note ? `
                        <p class="qstat__note">
                            <span class="qstat__note-swatch" aria-hidden="true"></span>
                            <span>${stat.note}</span>
                        </p>
                    ` : ''}
                </div>
            </li>
        `
    }

    if(stat.kind === 'zero-keys')
    {
        const channels = (stat.channels ?? []).map((ch) => `
            <span class="qstat__zerokey-channel">
                <i class="qstat__zerokey-bar" aria-hidden="true"></i>
                <em class="qstat__zerokey-name">${ch.name}</em>
                <span class="qstat__zerokey-status">${ch.status}</span>
            </span>
        `).join('')

        return `
            <li class="qstat qstat--zerokey">
                <div class="qstat__head">
                    <strong class="qstat__value">${stat.value}</strong>
                    <span class="qstat__label">${stat.label}</span>
                </div>
                <div class="qstat__viz qstat__viz--zerokey" role="img" aria-label="Keine externen Karten- oder Wetter-API-Keys erforderlich">
                    <svg class="qstat__zerokey-icon" viewBox="0 0 22 22" aria-hidden="true">
                        <circle class="qstat__zerokey-key" cx="7.5" cy="11" r="3.4"/>
                        <path class="qstat__zerokey-key" d="M 10.9 11 H 18.8 M 15.8 11 V 13.7 M 18.2 11 V 12.9"/>
                        <line class="qstat__zerokey-slash" x1="3.5" y1="18.5" x2="18.5" y2="3.5"/>
                    </svg>
                    <div class="qstat__zerokey-channels">${channels}</div>
                </div>
            </li>
        `
    }

    if(stat.kind === 'ratio')
    {
        const planPct = Math.round((stat.planRatio ?? 0.5) * 100)
        const actualPct = Math.round((stat.actualRatio ?? 1) * 100)

        return `
            <li class="qstat qstat--ratio ${stat.tone ? `is-${stat.tone}` : ''}">
                <div class="qstat__head">
                    <strong class="qstat__value">${stat.value}</strong>
                    <span class="qstat__label">${stat.label}</span>
                </div>
                <div class="qstat__viz qstat__viz--ratio" role="img" aria-label="Review-Aufwand Vergleich: ${stat.actualLabel} ist doppelt so hoch wie ${stat.planLabel}">
                    <div class="qstat__ratio-grid">
                        <span class="qstat__ratio-ref" style="--ref:${planPct}%" aria-hidden="true"></span>
                        <div class="qstat__ratio-row">
                            <span class="qstat__ratio-tag">${stat.planLabel}</span>
                            <div class="qstat__ratio-track">
                                <span class="qstat__ratio-bar is-plan" style="--w:${planPct}%"></span>
                            </div>
                        </div>
                        <div class="qstat__ratio-row">
                            <span class="qstat__ratio-tag is-actual">${stat.actualLabel}</span>
                            <div class="qstat__ratio-track">
                                <span class="qstat__ratio-bar is-actual" style="--w:${actualPct}%"></span>
                            </div>
                        </div>
                    </div>
                </div>
            </li>
        `
    }

    return `
        <li class="qstat">
            <div class="qstat__head">
                <strong class="qstat__value">${stat.value}</strong>
                <span class="qstat__label">${stat.label}</span>
            </div>
        </li>
    `
}

function renderChallenges(slide)
{
    const stats = slide.railStats ?? []
    const railStats = stats.length ? `
        <ul class="qstats" data-count="${stats.length}">
            ${stats.map((s) => renderQualityStat(s)).join('')}
        </ul>
    ` : ''

    const rows = slide.items.map((item) => `
        <li class="challenge-story ${item.tone ? `is-${item.tone}` : ''}" data-kind="${item.kind ?? ''}">
            <div class="challenge-story__illu">
                ${renderChallengeStoryIllustration(item.kind)}
            </div>
            <div class="challenge-story__body">
                <h2 class="challenge-story__title">${item.challenge}</h2>
                <p class="challenge-story__flow">
                    <span class="challenge-story__problem">${item.problem}</span>
                    <span class="challenge-story__arrow" aria-hidden="true">
                        <svg viewBox="0 0 28 12" width="28" height="12">
                            <line class="challenge-story__arrow-shaft" x1="1" y1="6" x2="23" y2="6"/>
                            <polyline class="challenge-story__arrow-head" points="19,2 25,6 19,10"/>
                        </svg>
                    </span>
                    <span class="challenge-story__solution">${item.solution}</span>
                </p>
            </div>
        </li>
    `).join('')

    return `
        <div class="split-layout split-layout--40">
            <aside class="split-layout__dark">
                <header class="challenges-head challenges-head--dark">
                    <h2 class="split-rail__headline">${slide.railHeadline}</h2>
                    <span class="challenges-head__rule" aria-hidden="true"></span>
                </header>
                ${railStats}
            </aside>
            <section class="split-layout__light">
                <header class="challenges-head challenges-head--light">
                    <h1 class="slide-head__title slide-head__title--split">${slide.title}</h1>
                    <span class="challenges-head__rule" aria-hidden="true"></span>
                </header>
                <ul class="challenge-stories">${rows}</ul>
            </section>
        </div>
    `
}

function renderEffortSummary(slide)
{
    const wf = slide.waterfall
    const scaleMax = wf.scaleMax || 18
    const unit = wf.unit || 'PT'

    const y0 = 440
    const ySpan = 306
    const yOf = (v) => +(y0 - (v / scaleMax) * ySpan).toFixed(2)

    const yBase = yOf(wf.planBase)
    const hBase = +(y0 - yBase).toFixed(2)

    const yPlanTotal = yOf(wf.planTotal)
    const hRisk = +(yBase - yPlanTotal).toFixed(2)

    const yActual = yOf(wf.actual)
    const hDev = +(yPlanTotal - yActual).toFixed(2)
    const hActual = +(y0 - yActual).toFixed(2)

    const barW = 148
    const c1 = 184
    const c2 = 448
    const c3 = 712
    const c4 = 976
    const x1 = c1 - barW / 2
    const x2 = c2 - barW / 2
    const x3 = c3 - barW / 2
    const x4 = c4 - barW / 2
    const bridgeInset = 4
    const xDatumMid = Math.round(((x2 + barW) + x3) / 2)

    const gridTicks = [ 6, 12 ]
    const gridMarkup = gridTicks.map((val) =>
    {
        const y = yOf(val)
        return `
            <line class="ewf__grid-line" x1="62" y1="${y}" x2="1098" y2="${y}"/>
            <text class="ewf__tick" x="48" y="${+(y + 4.5).toFixed(2)}" text-anchor="end">${val}</text>
        `
    }).join('')

    const pctFormatted = `+${wf.deviationPct.toFixed(1).replace('.', ',')}\u202F%`
    const riskPctFormatted = `+${wf.riskPercent}\u202F%`
    const ariaSummary = `${wf.labels.planBase} ${formatPt(wf.planBase)} ${unit}, plus ${wf.riskPercent} Prozent ${wf.labels.riskReserve} (${formatPt(wf.riskReserve)} ${unit}) ergibt ${formatPt(wf.planTotal)} ${unit}; ${wf.labels.deviation} plus ${formatPt(wf.deviation)} ${unit} (${pctFormatted}) führt zu ${wf.labels.actual} ${formatPt(wf.actual)} ${unit}.`

    return `
        <div class="slide-frame">
            <div class="slide-body">
                ${slideHeader(slide, { centered: true })}

                <div class="ewf">
                    <svg class="ewf__svg" viewBox="0 28 1160 470" role="img" aria-label="${ariaSummary}">
                        <defs>
                            <pattern id="ewf-risk-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                                <rect width="10" height="10" fill="#2b6e35"/>
                                <line x1="5" y1="0" x2="5" y2="10" stroke="rgba(186, 232, 98, 0.28)" stroke-width="1.4"/>
                            </pattern>
                        </defs>

                        <!-- Subtle scale reference grid & true-zero baseline -->
                        <g class="ewf__grid" aria-hidden="true">
                            ${gridMarkup}
                            <text class="ewf__tick" x="48" y="${y0 + 4.5}" text-anchor="end">0</text>
                        </g>
                        <line class="ewf__baseline" x1="62" y1="${y0}" x2="1098" y2="${y0}" data-x1="62" data-x2="1098"/>

                        <!-- Step 1: Geplanter Aufwand (0 → 13,00 PT) -->
                        <g class="ewf__step ewf__step--base">
                            <rect
                                class="ewf__bar ewf__bar--base"
                                x="${x1}" y="${yBase}" width="${barW}" height="${hBase}"
                                data-y-final="${yBase}" data-y-base="${y0}" data-h-final="${hBase}"
                            />
                            <text class="ewf__val is-base" x="${c1}" y="${yBase - 24}" text-anchor="middle">
                                <tspan class="ewf__num" data-to="${wf.planBase}" data-decimals="2" data-prefix="">${formatPt(wf.planBase)}</tspan><tspan class="ewf__unit" dx="7">${unit}</tspan>
                            </text>
                            <text class="ewf__label is-base" x="${c1}" y="${y0 + 38}" text-anchor="middle">${wf.labels.planBase}</text>
                        </g>

                        <!-- Bridge 1 → 2 at 13,00 PT -->
                        <line
                            class="ewf__bridge ewf__bridge--base"
                            x1="${x1 + barW + bridgeInset}" y1="${yBase}" x2="${x2 - bridgeInset}" y2="${yBase}"
                            data-x1="${x1 + barW + bridgeInset}" data-x2="${x2 - bridgeInset}"
                        />

                        <!-- Step 2: Risikoreserve (13,00 → 15,60 PT · +20 %) -->
                        <g class="ewf__step ewf__step--risk">
                            <rect
                                class="ewf__bar ewf__bar--risk"
                                x="${x2}" y="${yPlanTotal}" width="${barW}" height="${hRisk}"
                                fill="url(#ewf-risk-hatch)"
                                data-y-final="${yPlanTotal}" data-y-base="${yBase}" data-h-final="${hRisk}"
                            />
                            <text class="ewf__meta is-risk" x="${c2}" y="${yPlanTotal - 70}" text-anchor="middle">${riskPctFormatted}</text>
                            <text class="ewf__val is-risk" x="${c2}" y="${yPlanTotal - 24}" text-anchor="middle">
                                <tspan class="ewf__num" data-to="${wf.riskReserve}" data-decimals="2" data-prefix="+">+${formatPt(wf.riskReserve)}</tspan><tspan class="ewf__unit" dx="7">${unit}</tspan>
                            </text>
                            <text class="ewf__label is-risk" x="${c2}" y="${y0 + 38}" text-anchor="middle">${wf.labels.riskReserve}</text>
                        </g>

                        <!-- Plan inkl. Risiko datum threshold at 15,60 PT (split cleanly around bars 3 & 4) -->
                        <g class="ewf__datum">
                            <line
                                class="ewf__datum-line ewf__datum-line--left"
                                x1="${x2 + barW + bridgeInset}" y1="${yPlanTotal}" x2="${x3 - bridgeInset}" y2="${yPlanTotal}"
                                data-x1="${x2 + barW + bridgeInset}" data-x2="${x3 - bridgeInset}"
                            />
                            <line
                                class="ewf__datum-line ewf__datum-line--right"
                                x1="${x3 + barW + bridgeInset}" y1="${yPlanTotal}" x2="${x4 - bridgeInset}" y2="${yPlanTotal}"
                                data-x1="${x3 + barW + bridgeInset}" data-x2="${x4 - bridgeInset}"
                            />
                            <circle class="ewf__datum-dot" cx="${xDatumMid}" cy="${yPlanTotal}" r="3.2"/>
                            <text class="ewf__datum-val" x="${xDatumMid}" y="${yPlanTotal + 22}" text-anchor="middle">${formatPt(wf.planTotal)}<tspan class="ewf__datum-unit" dx="3.5">${unit}</tspan></text>
                            <text class="ewf__datum-label" x="${xDatumMid}" y="${yPlanTotal + 38}" text-anchor="middle">${wf.labels.planTotal}</text>
                        </g>

                        <!-- Step 3: Abweichung (15,60 → 16,875 PT · +8,2 %) -->
                        <g class="ewf__step ewf__step--dev">
                            <rect
                                class="ewf__bar ewf__bar--dev"
                                x="${x3}" y="${yActual}" width="${barW}" height="${hDev}"
                                data-y-final="${yActual}" data-y-base="${yPlanTotal}" data-h-final="${hDev}"
                            />
                            <g class="ewf__badge">
                                <rect x="${c3 - 45}" y="${yActual - 102}" width="90" height="30"/>
                                <text x="${c3}" y="${+(yActual - 87.8).toFixed(2)}" dominant-baseline="central" text-anchor="middle">${pctFormatted}</text>
                            </g>
                            <text class="ewf__val is-dev" x="${c3}" y="${yActual - 24}" text-anchor="middle">
                                <tspan class="ewf__num" data-to="${wf.deviation}" data-decimals="3" data-prefix="+">+${formatPt(wf.deviation)}</tspan><tspan class="ewf__unit" dx="7">${unit}</tspan>
                            </text>
                            <text class="ewf__label is-dev" x="${c3}" y="${y0 + 38}" text-anchor="middle">${wf.labels.deviation}</text>
                        </g>

                        <!-- Bridge 3 → 4 at 16,875 PT -->
                        <line
                            class="ewf__bridge ewf__bridge--dev"
                            x1="${x3 + barW + bridgeInset}" y1="${yActual}" x2="${x4 - bridgeInset}" y2="${yActual}"
                            data-x1="${x3 + barW + bridgeInset}" data-x2="${x4 - bridgeInset}"
                        />

                        <!-- Step 4: Tatsächlicher Aufwand (0 → 16,875 PT) -->
                        <g class="ewf__step ewf__step--actual">
                            <rect
                                class="ewf__bar ewf__bar--actual"
                                x="${x4}" y="${yActual}" width="${barW}" height="${hActual}"
                                data-y-final="${yActual}" data-y-base="${y0}" data-h-final="${hActual}"
                            />
                            <text class="ewf__val is-actual" x="${c4}" y="${yActual - 24}" text-anchor="middle">
                                <tspan class="ewf__num" data-to="${wf.actual}" data-decimals="3" data-prefix="">${formatPt(wf.actual)}</tspan><tspan class="ewf__unit" dx="7">${unit}</tspan>
                            </text>
                            <text class="ewf__label is-actual" x="${c4}" y="${y0 + 38}" text-anchor="middle">${wf.labels.actual}</text>
                        </g>
                    </svg>
                </div>

                ${slide.methodNote ? `<p class="ewf__note">${slide.methodNote}</p>` : ''}
            </div>
        </div>
    `
}

function renderEffortChart(slide)
{
    const maxVal = slide.maxVal || 8.0
    const plotScale = 0.88

    const totalActual = slide.rows.reduce((sum, r) => sum + r.actual, 0)
    const implActual = slide.rows
        .filter((r) => r.isImplementation)
        .reduce((sum, r) => sum + r.actual, 0)
    const implShare = totalActual > 0 ? (implActual / totalActual) * 100 : 0
    const otherShare = 100 - implShare
    const implPct = Math.round(implShare)
    const otherPct = 100 - implPct

    const rows = slide.rows.map((r) =>
    {
        const planW = (r.plan / maxVal) * plotScale * 100
        const actualW = (r.actual / maxVal) * plotScale * 100
        const focalClass = r.isImplementation ? 'is-focal' : ''

        return `
            <li class="echart__row ${focalClass}">
                <div class="echart__label">
                    <strong>${r.label}</strong>
                </div>
                <div class="echart__bars">
                    <div class="echart__bar-line is-plan">
                        <span class="echart__fill is-plan" style="--w:${planW.toFixed(2)}%"></span>
                        <em class="echart__num is-plan">${formatPt(r.plan)}</em>
                    </div>
                    <div class="echart__bar-line is-actual">
                        <span class="echart__fill is-actual" style="--w:${actualW.toFixed(2)}%"></span>
                        <em class="echart__num is-actual">${formatPt(r.actual)}</em>
                    </div>
                </div>
            </li>
        `
    }).join('')

    const c = slide.callout || {}

    return `
        <div class="slide-frame">
            <div class="slide-body">
                ${slideHeader(slide, { centered: true })}
                <div class="echart">
                    <div class="echart__main">
                        <div class="echart__legend">
                            <div class="echart__legend-items">
                                <span><i class="is-plan"></i>Plan</span>
                                <span><i class="is-actual"></i>Ist</span>
                                <span class="echart__unit">in PT</span>
                            </div>
                        </div>
                        <ol class="echart__list">${rows}</ol>
                    </div>
                    <aside class="echart__callout">
                        <span class="echart__callout-val" data-to="${otherPct}"><span class="echart__callout-num">${otherPct}</span><span class="echart__callout-pct">%</span></span>
                        <h2 class="echart__callout-title">${c.label || 'Aufwand außerhalb der Implementierung'}</h2>
                        <div class="echart__split">
                            <div class="echart__split-head">
                                <span class="is-impl">${implPct}&thinsp;%</span>
                                <span class="is-other">${otherPct}&thinsp;%</span>
                            </div>
                            <div class="echart__split-bar" aria-hidden="true">
                                <span class="echart__split-seg is-impl" style="flex:${implShare.toFixed(2)}"></span>
                                <span class="echart__split-seg is-other" style="flex:${otherShare.toFixed(2)}"></span>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    `
}

function renderEffortDeviations(slide)
{
    const chart = slide.chart
    const unit = chart.unit || 'PT'
    const xZero = 500
    const pxPerPt = 210
    const xOf = (v) => +(xZero + v * pxPerPt).toFixed(2)

    const yAxisTop = 60
    const yAxisBottom = 516
    const xMin = xOf(chart.minVal ?? -0.5)
    const xMax = xOf(chart.maxVal ?? 2.0)

    const ticks = [ -0.5, 0, 0.5, 1.0, 1.5, 2.0 ]
    const tickLabel = (v) =>
    {
        if(v === 0) return '0'
        const abs = Math.abs(v).toFixed(1).replace('.', ',')
        return v > 0 ? `+${abs}` : `−${abs}`
    }

    const gridMarkup = ticks.map((val) =>
    {
        const x = xOf(val)
        if(val === 0)
        {
            return `<text class="edev__tick is-zero" x="${x}" y="46" text-anchor="middle">0 ${unit}</text>`
        }
        return `
            <line class="edev__grid-line" x1="${x}" y1="${yAxisTop}" x2="${x}" y2="${yAxisBottom}"/>
            <text class="edev__tick" x="${x}" y="46" text-anchor="middle">${tickLabel(val)}</text>
        `
    }).join('')

    // Layout geometry per category band (generous vertical rhythm, zero crowding)
    const groupLayouts = {
        over: { tagY: 86, railTop: 74, railBottom: 248, rowYs: [ 124, 180, 234 ], dividerY: 266 },
        exact: { tagY: 294, railTop: 282, railBottom: 420, rowYs: [ 326, 368, 410 ], dividerY: 436 },
        under: { tagY: 462, railTop: 450, railBottom: 510, rowYs: [ 494 ], dividerY: null },
    }

    const groupMarkup = chart.groups.map((group) =>
    {
        const gl = groupLayouts[group.tone]
        const railHeight = gl.railBottom - gl.railTop

        const rowsMarkup = group.items.map((item, idx) =>
        {
            const cy = gl.rowYs[idx]
            const absVal = Math.abs(item.delta)
            const decimals = Number.isInteger(absVal * 100) ? 2 : 3
            const formatted = formatPt(absVal)

            if(group.tone === 'over')
            {
                const barW = +(absVal * pxPerPt).toFixed(2)
                const barH = item.hero ? 36 : 26
                const barY = +(cy - barH / 2).toFixed(2)
                const valX = +(xZero + barW + 16).toFixed(2)
                const causeX = +(valX + (item.hero ? 102 : 90)).toFixed(2)

                return `
                    <g class="edev__row is-over ${item.hero ? 'is-hero' : ''}" data-tone="over" data-index="${idx}">
                        <line class="edev__guide" x1="262" y1="${cy}" x2="${xZero - 12}" y2="${cy}"/>
                        <text class="edev__pkg ${item.hero ? 'is-hero' : ''}" x="18" y="${cy + 7}">${item.pkg}</text>
                        <rect
                            class="edev__bar is-over ${item.hero ? 'is-hero' : ''}"
                            x="${xZero}" y="${barY}" width="${barW}" height="${barH}"
                            data-x-origin="${xZero}" data-x-final="${xZero}" data-w-final="${barW}"
                        />
                        <text class="edev__val is-over ${item.hero ? 'is-hero' : ''}" x="${valX}" y="${cy + (item.hero ? 8 : 7)}">
                            <tspan class="edev__num" data-to="${absVal}" data-decimals="${decimals}" data-prefix="+">+${formatted}</tspan><tspan class="edev__unit" dx="5">${unit}</tspan>
                        </text>
                        <text class="edev__cause ${item.hero ? 'is-hero' : ''}" x="${causeX}" y="${cy + 6}">
                            <tspan class="edev__dash">—</tspan><tspan dx="8">${item.cause}</tspan>
                        </text>
                    </g>
                `
            }

            if(group.tone === 'exact')
            {
                const r = 8.5
                const pts = `${xZero},${cy - r} ${xZero + r},${cy} ${xZero},${cy + r} ${xZero - r},${cy}`
                const markerClass = item.retrospective ? 'edev__marker is-retro' : 'edev__marker is-exact'

                return `
                    <g class="edev__row is-exact ${item.retrospective ? 'is-retro' : ''}" data-tone="exact" data-index="${idx}">
                        <line class="edev__guide" x1="262" y1="${cy}" x2="${xZero - 16}" y2="${cy}"/>
                        <text class="edev__pkg" x="18" y="${cy + 6}">${item.pkg}</text>
                        <polygon
                            class="${markerClass}"
                            points="${pts}"
                            data-cx="${xZero}" data-cy="${cy}"
                        />
                        <text class="edev__val is-exact" x="${xZero + 24}" y="${cy + 6}">
                            <tspan class="edev__num">0,00</tspan><tspan class="edev__unit" dx="5">${unit}${item.retrospective && slide.methodNote ? '*' : ''}</tspan>
                        </text>
                        ${item.retrospective ? `
                            <text class="edev__cause is-retro" x="${xZero + 104}" y="${cy + 5}">
                                <tspan class="edev__dash">—</tspan><tspan dx="8">retrospektiv geschätzt</tspan>
                            </text>
                        ` : ''}
                    </g>
                `
            }

            // tone === 'under'
            const barW = +(absVal * pxPerPt).toFixed(2)
            const barH = 30
            const barY = +(cy - barH / 2).toFixed(2)
            const barX = +(xZero - barW).toFixed(2)
            const valX = +(barX - 16).toFixed(2)

            return `
                <g class="edev__row is-under" data-tone="under" data-index="${idx}">
                    <text class="edev__pkg is-under" x="18" y="${cy + 7}">${item.pkg}</text>
                    <rect
                        class="edev__bar is-under"
                        x="${barX}" y="${barY}" width="${barW}" height="${barH}"
                        data-x-origin="${xZero}" data-x-final="${barX}" data-w-final="${barW}"
                    />
                    <text class="edev__val is-under" x="${valX}" y="${cy + 7}" text-anchor="end">
                        <tspan class="edev__num" data-to="${absVal}" data-decimals="${decimals}" data-prefix="−">−${formatted}</tspan><tspan class="edev__unit" dx="5">${unit}</tspan>
                    </text>
                    <text class="edev__cause is-under" x="${xZero + 24}" y="${cy + 6}">
                        <tspan class="edev__dash">—</tspan><tspan dx="8">${item.cause}</tspan>
                    </text>
                </g>
            `
        }).join('')

        return `
            <g class="edev__group is-${group.tone}" data-group="${group.tone}">
                <rect
                    class="edev__rail is-${group.tone}"
                    x="0" y="${gl.railTop}" width="3.5" height="${railHeight}"
                    data-h-final="${railHeight}"
                />
                <text class="edev__cat is-${group.tone}" x="18" y="${gl.tagY}">${group.tag}</text>
                ${rowsMarkup}
            </g>
            ${gl.dividerY ? `<line class="edev__group-rule" x1="0" y1="${gl.dividerY}" x2="1256" y2="${gl.dividerY}"/>` : ''}
        `
    }).join('')

    const ariaSummary = 'Divergierendes Balkendiagramm der Aufwandsabweichungen in Personentagen: Über Plan liegen UI & 3D (+1,75 PT, Mehrere Designänderungen), QS, APIs & Sync (+1,00 PT, Höherer Testaufwand und technische Anpassungen) und Analyse & UML (+0,75 PT, Zusätzliche Präzisierungen). Im Plan (0,00 PT) liegen Spiellogik & Setup, CI/CD & Hosting sowie Präsentation & Schätzung. Unter Plan liegt Projektdokumentation (−0,375 PT, Zeitersparnis durch KI).'

    return `
        <div class="slide-frame">
            <div class="slide-body">
                ${slideHeader(slide, { centered: true })}

                <div class="edev">
                    <svg class="edev__svg" viewBox="0 0 1260 526" role="img" aria-label="${ariaSummary}">
                        <!-- Top polarity header flanking the zero spine -->
                        <g class="edev__polarity" aria-hidden="true">
                            <text class="edev__dir is-under" x="${xZero - 22}" y="20" text-anchor="end">← Unter Plan</text>
                            <text class="edev__dir is-over" x="${xZero + 22}" y="20" text-anchor="start">Über Plan →</text>
                        </g>

                        <!-- Scale reference grid & top axis rule -->
                        <g class="edev__grid" aria-hidden="true">
                            ${gridMarkup}
                            <line class="edev__axis-top" x1="${xMin}" y1="${yAxisTop}" x2="${xMax}" y2="${yAxisTop}" data-x-zero="${xZero}" data-x1="${xMin}" data-x2="${xMax}"/>
                        </g>

                        <!-- Central zero spine (drawn behind markers so diamonds cut crisply across it) -->
                        <line
                            class="edev__zero-line"
                            x1="${xZero}" y1="${yAxisTop - 6}" x2="${xZero}" y2="${yAxisBottom}"
                            data-y1="${yAxisTop - 6}" data-y2="${yAxisBottom}"
                        />

                        <!-- Diverging categories, bars, markers & inline causes -->
                        ${groupMarkup}
                    </svg>
                </div>

                ${slide.methodNote ? `<p class="edev__note">${slide.methodNote}</p>` : ''}
            </div>
        </div>
    `
}

function renderLearningIllustration(kind)
{
    switch(kind)
    {
        case 'ai-review':
            return `
                <svg class="learn-illu__svg learn-illu__svg--ai" viewBox="0 0 180 116" aria-hidden="true">
                    <!-- Calibrated baseline & vertical review boundary -->
                    <line class="learn-illu__axis" x1="14" y1="102" x2="166" y2="102"/>
                    <path class="learn-illu__ticks" d="M 14 99 V 105 M 98 99 V 105 M 166 99 V 105"/>
                    <line class="learn-illu__gate" x1="98" y1="22" x2="98" y2="96"/>

                    <!-- Fast AI-generated code stream -->
                    <line class="learn-illu__gutter" x1="20" y1="22" x2="20" y2="88"/>
                    <path class="learn-illu__spark" d="M 80 12 Q 80 20 88 20 Q 80 20 80 28 Q 80 20 72 20 Q 80 20 80 12 Z"/>
                    <line class="learn-illu__code is-ink" x1="29" y1="30" x2="66" y2="30"/>
                    <line class="learn-illu__code is-soft" x1="36" y1="42" x2="84" y2="42"/>
                    <line class="learn-illu__code is-flag" x1="36" y1="54" x2="88" y2="54"/>
                    <line class="learn-illu__code is-soft" x1="36" y1="66" x2="76" y2="66"/>
                    <line class="learn-illu__code is-ink" x1="29" y1="78" x2="68" y2="78"/>

                    <!-- Deliberate human code-review lens & verification -->
                    <g class="learn-illu__lens">
                        <line class="learn-illu__lens-handle" x1="143" y1="71" x2="160" y2="88"/>
                        <circle class="learn-illu__lens-ring" cx="124" cy="52" r="26"/>
                        <path class="learn-illu__lens-arc" d="M 106 42 A 21 21 0 0 1 124 31"/>
                        <path class="learn-illu__check" d="M 112 52.5 L 120.5 61 L 137 43.5"/>
                    </g>
                </svg>
            `

        case 'design-first':
            return `
                <svg class="learn-illu__svg learn-illu__svg--design" viewBox="0 0 180 116" aria-hidden="true">
                    <!-- Calibrated baseline -->
                    <line class="learn-illu__axis" x1="14" y1="102" x2="166" y2="102"/>
                    <path class="learn-illu__ticks" d="M 14 99 V 105 M 104 99 V 105 M 166 99 V 105"/>

                    <!-- Stage 1: Agreed UI prototype / wireframe -->
                    <g class="learn-illu__wireframe">
                        <rect class="learn-illu__wf-frame" x="16" y="18" width="74" height="70" rx="2"/>
                        <line class="learn-illu__wf-bar" x1="16" y1="31" x2="90" y2="31"/>
                        <circle class="learn-illu__wf-dot is-lime" cx="23.5" cy="24.5" r="1.7"/>
                        <circle class="learn-illu__wf-dot" cx="30" cy="24.5" r="1.5"/>
                        <circle class="learn-illu__wf-dot" cx="36.5" cy="24.5" r="1.5"/>

                        <rect class="learn-illu__wf-block is-nav" x="22" y="37" width="18" height="45" rx="1.5"/>
                        <rect class="learn-illu__wf-block is-hero" x="45" y="37" width="39" height="26" rx="1.5"/>
                        <line class="learn-illu__wf-line is-soft" x1="51" y1="47" x2="78" y2="47"/>
                        <line class="learn-illu__wf-line is-lime" x1="51" y1="55" x2="72" y2="55"/>
                        <rect class="learn-illu__wf-block is-sub" x="45" y="68" width="17" height="14" rx="1.5"/>
                        <rect class="learn-illu__wf-block is-sub" x="67" y="68" width="17" height="14" rx="1.5"/>
                    </g>

                    <!-- Sequence transition: prototype → implementation -->
                    <line class="learn-illu__arrow-shaft" x1="96" y1="53" x2="112" y2="53"/>
                    <polyline class="learn-illu__arrow-head" points="107,47.5 113,53 107,58.5"/>

                    <!-- Stage 2: Clean implementation module -->
                    <g class="learn-illu__build">
                        <rect class="learn-illu__build-frame" x="119" y="24" width="46" height="58" rx="2"/>
                        <path class="learn-illu__bracket" d="M 134 44 L 126.5 53 L 134 62"/>
                        <path class="learn-illu__slash" d="M 145 42 L 139 64"/>
                        <path class="learn-illu__bracket" d="M 150 44 L 157.5 53 L 150 62"/>
                    </g>
                </svg>
            `

        case 'test-document':
            return `
                <svg class="learn-illu__svg learn-illu__svg--test" viewBox="0 0 180 116" aria-hidden="true">
                    <!-- Subtle horizontal scale guides & calibrated baseline -->
                    <line class="learn-illu__guide" x1="14" y1="34" x2="166" y2="34"/>
                    <line class="learn-illu__guide" x1="14" y1="58" x2="166" y2="58"/>
                    <line class="learn-illu__guide" x1="14" y1="82" x2="166" y2="82"/>
                    <line class="learn-illu__axis" x1="14" y1="102" x2="166" y2="102"/>
                    <path class="learn-illu__ticks" d="M 26 99 V 105 M 52 99 V 105 M 78 99 V 105 M 104 99 V 105 M 130 99 V 105 M 156 99 V 105"/>

                    <!-- Continuous effort logging bars across timeline -->
                    <rect class="learn-illu__log" x="20" y="83" width="12" height="15" rx="1.5"/>
                    <rect class="learn-illu__log is-early" x="46" y="76" width="12" height="22" rx="1.5"/>
                    <rect class="learn-illu__log" x="72" y="80" width="12" height="18" rx="1.5"/>
                    <rect class="learn-illu__log" x="98" y="75" width="12" height="23" rx="1.5"/>
                    <rect class="learn-illu__log" x="124" y="79" width="12" height="19" rx="1.5"/>
                    <rect class="learn-illu__log is-done" x="150" y="74" width="12" height="24" rx="1.5"/>

                    <!-- Early risk verification vertical probe -->
                    <line class="learn-illu__probe" x1="52" y1="18" x2="52" y2="98"/>

                    <!-- Early risk detection → stabilized verified trajectory -->
                    <path class="learn-illu__track is-risk" d="M 22 58 L 38 58 L 52 44"/>
                    <path class="learn-illu__track is-safe" d="M 52 44 L 104 34 L 138.5 28"/>

                    <g class="learn-illu__risk-node">
                        <circle class="learn-illu__risk-ring" cx="52" cy="44" r="9"/>
                        <circle class="learn-illu__risk-core" cx="52" cy="44" r="3"/>
                    </g>

                    <circle class="learn-illu__safe-dot" cx="104" cy="34" r="3.5"/>

                    <g class="learn-illu__safe-badge">
                        <circle class="learn-illu__safe-ring" cx="150" cy="28" r="11.5"/>
                        <path class="learn-illu__safe-check" d="M 144.8 28.4 L 148.4 32 L 155.5 24.4"/>
                    </g>
                </svg>
            `

        default:
            return ''
    }
}

function renderLearnings(slide)
{
    const items = slide.items.map((item) => `
        <li class="learning" data-kind="${item.kind ?? ''}">
            <div class="learning__illu">
                ${renderLearningIllustration(item.kind)}
            </div>
            <h2 class="learning__title">${item.title}</h2>
            <p class="learning__action">${item.action}</p>
        </li>
    `).join('')

    return `
        <div class="slide-frame">
            <div class="slide-body">
                <div class="learnings__stage">
                    ${slideHeader(slide, { centered: true })}
                    <ul class="learnings__grid">${items}</ul>
                </div>
            </div>
        </div>
    `
}

function renderObjectiveIllustration(kind)
{
    switch(kind)
    {
        case 'climate-world':
            return `
                <svg class="story-illu__svg goal-illu__svg goal-illu__svg--world" viewBox="0 0 112 68" aria-hidden="true">
                    <!-- Minimal wireframe Earth globe -->
                    <circle class="goal-illu__globe" cx="35" cy="34" r="23.5"/>
                    <ellipse class="goal-illu__meridian" cx="35" cy="34" rx="11.2" ry="23.5"/>
                    <line class="goal-illu__meridian" x1="11.5" y1="34" x2="58.5" y2="34"/>
                    <path class="goal-illu__meridian" d="M 15.5 21.5 Q 35 25.5 54.5 21.5"/>
                    <path class="goal-illu__meridian" d="M 15.5 46.5 Q 35 42.5 54.5 46.5"/>

                    <!-- Global location markers -->
                    <circle class="goal-illu__pin is-forest" cx="26" cy="24" r="2.8"/>
                    <circle class="goal-illu__pin is-lime" cx="43" cy="33" r="3.1"/>
                    <circle class="goal-illu__pin is-forest" cx="31" cy="44" r="2.6"/>

                    <!-- Live-weather motif (sun & geometric cloud) -->
                    <circle class="goal-illu__sun" cx="92" cy="18" r="4.8"/>
                    <path class="goal-illu__cloud" d="M 73 33 H 96 A 5.2 5.2 0 0 0 95 22.8 A 7.6 7.6 0 0 0 80.5 21.5 A 5.8 5.8 0 0 0 73 33 Z"/>

                    <!-- Calibrated 7-biome spectrum bars -->
                    <line class="story-illu__axis" x1="68" y1="55" x2="105" y2="55"/>
                    <rect class="goal-illu__biome is-ink" x="70" y="48" width="3.2" height="7" rx="0.8"/>
                    <rect class="goal-illu__biome is-forest" x="75.2" y="44" width="3.2" height="11" rx="0.8"/>
                    <rect class="goal-illu__biome is-lime" x="80.4" y="46" width="3.2" height="9" rx="0.8"/>
                    <rect class="goal-illu__biome is-ink" x="85.6" y="42" width="3.2" height="13" rx="0.8"/>
                    <rect class="goal-illu__biome is-forest" x="90.8" y="47" width="3.2" height="8" rx="0.8"/>
                    <rect class="goal-illu__biome is-lime" x="96" y="45" width="3.2" height="10" rx="0.8"/>
                    <rect class="goal-illu__biome is-muted" x="101.2" y="49" width="3.2" height="6" rx="0.8"/>
                </svg>
            `

        case 'browser-access':
            return `
                <svg class="story-illu__svg goal-illu__svg goal-illu__svg--browser" viewBox="0 0 112 68" aria-hidden="true">
                    <!-- Minimalist browser viewport -->
                    <rect class="goal-illu__frame" x="10" y="9" width="92" height="50" rx="1.5"/>
                    <line class="story-illu__axis" x1="10" y1="21" x2="102" y2="21"/>
                    <circle class="goal-illu__dot is-forest" cx="17" cy="15" r="1.6"/>
                    <circle class="goal-illu__dot is-muted" cx="23" cy="15" r="1.4"/>
                    <circle class="goal-illu__dot is-muted" cx="29" cy="15" r="1.4"/>
                    <line class="goal-illu__url" x1="38" y1="15" x2="68" y2="15"/>

                    <!-- Guest profile mark (zero login friction) -->
                    <g class="goal-illu__guest">
                        <circle class="goal-illu__guest-stroke" cx="31" cy="34.5" r="4.6"/>
                        <path class="goal-illu__guest-stroke" d="M 22.8 49.5 C 22.8 43.2 39.2 43.2 39.2 49.5"/>
                    </g>

                    <!-- Direct-entry flow arrow -->
                    <line class="goal-illu__entry-shaft" x1="45" y1="40" x2="64.5" y2="40"/>
                    <polyline class="goal-illu__entry-head" points="60.5,35.5 66,40 60.5,44.5"/>

                    <!-- Active instant-start viewport portal -->
                    <g class="goal-illu__portal">
                        <rect class="goal-illu__portal-box" x="72" y="29" width="22" height="22" rx="1.5"/>
                        <polygon class="goal-illu__play" points="80,34.8 89,40 80,45.2"/>
                    </g>
                </svg>
            `

        case 'fair-competition':
            return `
                <svg class="story-illu__svg goal-illu__svg goal-illu__svg--compete" viewBox="0 0 112 68" aria-hidden="true">
                    <!-- Calibrated horizontal guides & baseline -->
                    <line class="story-illu__guide" x1="8" y1="22" x2="104" y2="22"/>
                    <line class="story-illu__guide" x1="8" y1="39" x2="104" y2="39"/>
                    <line class="story-illu__axis" x1="8" y1="56" x2="104" y2="56"/>
                    <path class="story-illu__ticks" d="M 8 54 V 58 M 40 54 V 58 M 104 54 V 58"/>

                    <!-- Vertical separator: Solo | 2–16 Multiplayer -->
                    <line class="goal-illu__split" x1="40" y1="14" x2="40" y2="53"/>

                    <!-- Einzelspieler column & marker -->
                    <rect class="goal-illu__bar is-ink" x="17" y="31" width="13" height="25" rx="1.5"/>
                    <circle class="goal-illu__node is-ink" cx="23.5" cy="23" r="3.1"/>

                    <!-- 2–16 Spieler fair ranked comparison bars & markers -->
                    <rect class="goal-illu__bar is-forest" x="50" y="31" width="13" height="25" rx="1.5"/>
                    <circle class="goal-illu__node is-forest" cx="56.5" cy="23" r="3"/>

                    <rect class="goal-illu__bar is-lime" x="68" y="19" width="13" height="37" rx="1.5"/>
                    <circle class="goal-illu__node is-lime" cx="74.5" cy="11" r="3.2"/>

                    <rect class="goal-illu__bar is-muted" x="86" y="39" width="13" height="17" rx="1.5"/>
                    <circle class="goal-illu__node is-muted" cx="92.5" cy="31" r="2.9"/>
                </svg>
            `

        default:
            return ''
    }
}

function renderStatement(slide)
{
    const stats = slide.railStats ?? []
    const railStats = stats.length ? `
        <ul class="qstats" data-count="${stats.length}">
            ${stats.map((s) => renderQualityStat(s)).join('')}
        </ul>
    ` : ''

    const rows = (slide.objectives ?? []).map((item) =>
    {
        const statusMarkup = item.status
            ? `<span class="goal-story__status is-${item.statusTone ?? 'done'}">${item.status}</span>`
            : ''

        const metaMarkup = item.verdict
            ? `<p class="goal-story__verdict">${item.verdict}</p>`
            : `<p class="goal-story__meta">${(item.highlights ?? []).map((h) => `<span class="goal-story__tag">${h}</span>`).join('<span class="goal-story__sep" aria-hidden="true">·</span>')}</p>`

        return `
            <li class="challenge-story goal-story" data-kind="${item.kind ?? ''}">
                <div class="challenge-story__illu">
                    ${renderObjectiveIllustration(item.kind)}
                </div>
                <div class="challenge-story__body">
                    <div class="goal-story__head">
                        <h2 class="challenge-story__title">${item.title}</h2>
                        ${statusMarkup}
                    </div>
                    ${metaMarkup}
                </div>
            </li>
        `
    }).join('')

    return `
        <div class="split-layout split-layout--40">
            <aside class="split-layout__dark statement__left">
                <header class="challenges-head challenges-head--dark statement__head">
                    <h2 class="statement__lines">
                        ${slide.statementLines.map((line, i) => `<span class="${i === slide.statementLines.length - 1 ? 'is-accent' : ''}">${line}</span>`).join('')}
                    </h2>
                    <span class="challenges-head__rule" aria-hidden="true"></span>
                </header>
                ${railStats}
            </aside>
            <section class="split-layout__light statement__right">
                <header class="challenges-head challenges-head--light">
                    <h1 class="slide-head__title slide-head__title--split">${slide.title}</h1>
                    <span class="challenges-head__rule" aria-hidden="true"></span>
                </header>
                <ul class="challenge-stories goal-stories">${rows}</ul>
            </section>
        </div>
    `
}

function renderDemo(slide)
{
    const qrMarkup = slide.qr ? `
        <div class="demo__qr">
            <div class="demo__qr-frame">
                <img class="demo__qr-img" src="${slide.qr.src}" alt="${slide.qr.alt ?? 'QR-Code'}">
            </div>
        </div>
    ` : ''

    return `
        <div class="demo">
            <div class="demo__inner">
                <h1 class="demo__title">${slide.title}</h1>
                <p class="demo__subtitle">${slide.subtitle}</p>
                ${qrMarkup}
            </div>
        </div>
    `
}

function renderQA(slide)
{
    return `
        <div class="qa">
            <div class="qa__confetti-host qa__confetti-host--back" aria-hidden="true"></div>
            <div class="qa__inner">
                <h1 class="qa__thanks">${slide.title}</h1>
                <p class="qa__question">${slide.question}</p>
            </div>
            <div class="qa__confetti-host qa__confetti-host--front" aria-hidden="true"></div>
        </div>
    `
}

function renderAppendixAudit(slide)
{
    const left = slide.rows.slice(0, 10)
    const right = slide.rows.slice(10)

    const buildTable = (rows) => `
        <table class="audit__table">
            <thead><tr><th>Nr.</th><th>Anforderung</th><th>Typ</th><th>Status</th></tr></thead>
            <tbody>
                ${rows.map((r) => `
                    <tr data-status="${r.status}">
                        <td class="audit__nr">${String(r.nr).padStart(2, '0')}</td>
                        <td>${r.text}</td>
                        <td class="audit__type">${r.obligation} · ${r.kano}</td>
                        <td class="audit__status is-${r.status}">${r.status}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `

    return `
        <div class="slide-frame">
            <div class="slide-body">
                ${slideHeader(slide, { centered: true })}
                <div class="audit__tables">
                    ${buildTable(left)}
                    ${buildTable(right)}
                </div>
                <p class="slide-footnote">${slide.footnote}</p>
            </div>
        </div>
    `
}

function renderAppendixEffort(slide)
{
    const mid = Math.ceil(slide.rows.length / 2)
    const left = slide.rows.slice(0, mid)
    const right = slide.rows.slice(mid)

    const buildTable = (rows) => `
        <table class="audit__table">
            <thead><tr><th>AP</th><th>Unterarbeitspaket</th><th>Plan</th><th>Ist</th><th>Δ</th></tr></thead>
            <tbody>
                ${rows.map((r) => `
                    <tr class="${r.highlight ? 'is-highlight' : (r.under ? 'is-under' : '')}">
                        <td class="audit__nr">${r.nr}</td>
                        <td>${r.label}</td>
                        <td class="audit__type">${r.plan}</td>
                        <td class="audit__type">${r.actual}</td>
                        <td class="audit__status ${r.highlight ? 'is-konfiguriert' : (r.under ? 'is-umgesetzt' : '')}">${r.delta}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `

    const summary = (slide.summary ?? []).map((s) => `
        <li>
            <strong>${s.label}</strong>
            <span>Plan ${s.plan} · Ist ${s.actual} · <em>${s.delta}</em></span>
        </li>
    `).join('')

    return `
        <div class="slide-frame">
            <div class="slide-body">
                ${slideHeader(slide, { centered: true })}
                <div class="audit__tables">
                    ${buildTable(left)}
                    ${buildTable(right)}
                </div>
                <ul class="aeffort__summary">${summary}</ul>
                <p class="slide-footnote">${slide.footnote}</p>
            </div>
        </div>
    `
}

export function renderSlideMarkup(slide, options = {})
{
    switch(slide.layout)
    {
        case 'title': return renderTitle(slide, options)
        case 'agenda': return renderAgenda(slide)
        case 'divider':
        case 'divider-light':
            return renderDivider(slide)
        case 'split-idea': return renderSplitIdea(slide)
        case 'goals': return renderGoals(slide)
        case 'team': return renderTeam(slide)
        case 'distribution': return renderDistribution(slide)
        case 'collaboration': return renderCollaboration(slide)
        case 'gameplay-overview': return renderGameplayOverview(slide)
        case 'diorama-pivot': return renderDioramaPivot(slide)
        case 'challenge-visual': return renderChallengeVisual(slide)
        case 'challenges': return renderChallenges(slide)
        case 'effort-summary': return renderEffortSummary(slide)
        case 'effort-chart': return renderEffortChart(slide)
        case 'effort-deviations': return renderEffortDeviations(slide)
        case 'learnings': return renderLearnings(slide)
        case 'statement': return renderStatement(slide)
        case 'demo': return renderDemo(slide)
        case 'qa': return renderQA(slide)
        case 'appendix-audit': return renderAppendixAudit(slide)
        case 'appendix-effort': return renderAppendixEffort(slide)
        default: return ''
    }
}

// ---------------------------------------------------------------------------
// SlideRenderer public class
// ---------------------------------------------------------------------------

export class SlideRenderer
{
    constructor({ standalone = false } = {})
    {
        this.standalone = standalone
        this.game = standalone ? null : Game.getInstance()
        this.onStationSelect = null
        this.onClose = null
        this.titleGlobe = standalone ? null : new TitleGlobe(this.game)
        this.closingConfetti = new ClosingConfetti()

        this.build()
    }

    build()
    {
        this.root = document.createElement('div')
        this.root.className = 'presentation'
        if(this.standalone)
            this.root.dataset.standalone = 'true'

        this.root.innerHTML = `
            <div class="presentation__scrim"></div>
            <div class="presentation__brand" aria-hidden="true"><span>TERRA</span><em>GUESSR</em></div>
            <div class="presentation__stage">
                <div class="presentation__stage-inner">
                    <div class="presentation__content"></div>
                </div>
            </div>
            <div class="presentation__footer-chrome">
                <span class="presentation__slide-num"></span>
            </div>
        `

        this.elements = {
            scrim: this.root.querySelector('.presentation__scrim'),
            brand: this.root.querySelector('.presentation__brand'),
            stage: this.root.querySelector('.presentation__stage-inner'),
            content: this.root.querySelector('.presentation__content'),
            slideNum: this.root.querySelector('.presentation__slide-num'),
        }

        document.body.appendChild(this.root)
    }

    setActiveStation()
    {
        // Intentionally quiet — zero floating station HUD chrome on slides.
    }

    fillStage(slide)
    {
        this.root.dataset.layout = slide.layout
        this.root.dataset.theme = slide.theme ?? 'light'
        this.elements.content.innerHTML = renderSlideMarkup(slide, { staticEarth: this.standalone })

        const numLabel = typeof slide.id === 'number'
            ? String(slide.id)
            : `Anhang ${slide.id}`
        this.elements.slideNum.textContent = numLabel

        if(this.titleGlobe)
        {
            if(slide.layout === 'title')
            {
                const globeHost = this.elements.content.querySelector('.hero__globe-host')
                if(globeHost)
                    this.titleGlobe.mount(globeHost)
            }
            else
            {
                this.titleGlobe.unmount()
            }
        }

        if(this.closingConfetti)
        {
            if(slide.layout === 'qa')
            {
                const backHost = this.elements.content.querySelector('.qa__confetti-host--back')
                const frontHost = this.elements.content.querySelector('.qa__confetti-host--front')
                if(backHost && frontHost)
                    this.closingConfetti.mount(backHost, frontHost)
            }
            else
            {
                this.closingConfetti.unmount()
            }
        }
    }

    setFlow(flow)
    {
        this.root.dataset.flow = flow
    }

    setVisible(visible)
    {
        this.root.classList.toggle('is-visible', visible)

        if(this.titleGlobe)
        {
            if(!visible)
                this.titleGlobe.setActive(false)
            else if(this.root.dataset.layout === 'title')
                this.titleGlobe.setActive(true)
        }

        if(this.closingConfetti)
        {
            if(!visible)
                this.closingConfetti.setActive(false)
            else if(this.root.dataset.layout === 'qa')
                this.closingConfetti.setActive(true)
        }
    }

    get isVisible()
    {
        return this.root.classList.contains('is-visible')
    }
}
