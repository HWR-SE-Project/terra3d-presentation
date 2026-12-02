import gsap from 'gsap'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(DrawSVGPlugin, SplitText)

/**
 * Restrained, executive GSAP motion director.
 *
 * Keeps animations subtle, controlled, and purposeful:
 *   - Gentle opacity + short vertical reveals (never bouncy or exaggerated).
 *   - Progressive DrawSVG for sequence diagram arrows.
 *   - Smooth tabular number counting & flat bar scaling for quantitative data.
 *   - Clean cross-fade transitions across dark, light, and split slides.
 *   - Full `prefers-reduced-motion` support.
 */

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'

export class MotionDirector
{
    constructor(slideRenderer)
    {
        this.renderer = slideRenderer
        this.root = slideRenderer.root
        this.elements = slideRenderer.elements
        this.content = slideRenderer.elements.content

        this._tweens = []
        this._splitTexts = []
        this._exitResolve = null
        this._pendingRender = null
        this._reduced = typeof window !== 'undefined' && window.matchMedia(REDUCED_QUERY).matches

        this._currentSlide = null
        this.stepIndex = 0
    }

    setReducedMotion(reduced)
    {
        this._reduced = !!reduced
        this.renderer.titleGlobe?.setReducedMotion(this._reduced)
        this.renderer.closingConfetti?.setReducedMotion(this._reduced)
        if(this._reduced)
            this.kill()
    }

    get currentSlide()
    {
        return this._currentSlide
    }

    enter(slide, { restoreBackdrop = false } = {})
    {
        this.kill()
        this._currentSlide = slide
        const spec = this._spec(slide)

        if(this._reduced)
        {
            this.stepIndex = spec.steps.length
            this._set([ ...this._backdrop(), this.elements.stage ], { clearProps: 'transform,opacity,visibility' })
            return
        }

        if(restoreBackdrop)
        {
            this.track(gsap.fromTo(this._backdrop(), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, ease: 'power1.out', clearProps: 'opacity,visibility' }))
            this.track(gsap.fromTo(this.elements.stage, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, ease: 'power1.out', clearProps: 'opacity,visibility' }))
        }

        this.stepIndex = 0
        this._prepare(slide)
        this._entrance(slide)
    }

    exit(slide, mode = 'close')
    {
        this.kill()

        return new Promise((resolve) =>
        {
            this._exitResolve = resolve

            if(this._reduced)
            {
                resolve()
                this._exitResolve = null
                return
            }

            const targets = mode === 'cross'
                ? [ ...this._backdrop(), this.elements.stage ]
                : this.elements.stage

            const vars = mode === 'cross'
                ? { autoAlpha: 0, duration: 0.35, ease: 'power1.in' }
                : { autoAlpha: 0, duration: 0.24, ease: 'power1.in' }

            this.track(gsap.to(targets, {
                ...vars,
                onComplete: () =>
                {
                    this._exitResolve = null
                    resolve()
                }
            }))
        })
    }

    transition(toSlide, { backward = false, render })
    {
        this.kill()
        this._currentSlide = toSlide
        const spec = this._spec(toSlide)

        if(this._reduced)
        {
            render()
            this.stepIndex = spec.steps.length
            return
        }

        const doRender = () =>
        {
            this._pendingRender = null
            render()
            this.stepIndex = backward ? spec.steps.length : 0
            if(!backward)
                this._prepare(toSlide)

            this.track(gsap.fromTo(this.elements.stage,
                { autoAlpha: 0, x: backward ? -16 : 16 },
                { autoAlpha: 1, x: 0, duration: 0.32, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }))

            if(backward)
                this._simpleEntrance()
            else
                this._entrance(toSlide)
        }

        this._pendingRender = doRender
        this.track(gsap.to(this.elements.stage, {
            autoAlpha: 0,
            x: backward ? 16 : -16,
            duration: 0.18,
            ease: 'power1.in',
            onComplete: doRender
        }))
    }

    next(slide)
    {
        if(this._reduced)
            return false

        const spec = this._spec(slide)
        if(this.stepIndex >= spec.steps.length)
            return false

        for(const directive of spec.steps[this.stepIndex])
            this._applyDirective(directive, 'show')

        this.stepIndex++
        return true
    }

    prev(slide)
    {
        if(this._reduced)
            return false

        const spec = this._spec(slide)
        if(this.stepIndex <= 0)
            return false

        this.stepIndex--
        for(const directive of spec.steps[this.stepIndex])
            this._applyDirective(directive, 'hide')

        return true
    }

    kill()
    {
        if(this._pendingRender)
        {
            const flush = this._pendingRender
            this._pendingRender = null
            flush()
        }

        for(const tween of this._tweens)
            tween?.kill()
        this._tweens.length = 0

        for(const split of this._splitTexts)
            split?.revert()
        this._splitTexts.length = 0

        if(this._exitResolve)
        {
            const resolve = this._exitResolve
            this._exitResolve = null
            resolve()
        }

        if(this.elements.stage)
            this._set(this.elements.stage, { clearProps: 'transform,opacity,visibility' })
        if(this.elements.scrim)
            this._set(this._backdrop(), { clearProps: 'opacity,visibility' })
    }

    // -- internals ------------------------------------------------------------

    _backdrop()
    {
        return [ this.elements.scrim, this.elements.brand ].filter(Boolean)
    }

    _resolve(selector)
    {
        if(!selector)
            return []
        if(typeof selector === 'function')
            return selector(this.content, this.root)
        const nodes = this.content?.querySelectorAll?.(selector)
        return nodes && nodes.length ? Array.from(nodes) : Array.from(this.root.querySelectorAll(selector))
    }

    track(tween)
    {
        if(!tween)
            return tween
        if(Array.isArray(tween))
            this._tweens.push(...tween)
        else
            this._tweens.push(tween)
        return tween
    }

    _set(targets, vars)
    {
        gsap.set(targets, vars)
    }

    _dur(value)
    {
        return this._reduced ? 0 : value
    }

    _entrance(slide, { delay = 0 } = {})
    {
        const headerEls = this.content.querySelectorAll('.slide-head__title, .slide-head__subtitle')
        if(headerEls.length)
        {
            this.track(gsap.fromTo(headerEls,
                { autoAlpha: 0, y: 10 },
                { autoAlpha: 1, y: 0, duration: this._dur(0.42), delay, stagger: 0.06, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }))
        }

        const spec = this._spec(slide)
        for(const directive of spec.enter)
            this._applyDirective(directive, 'show', delay)
    }

    _simpleEntrance()
    {
        this.track(gsap.fromTo(this.content,
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: this._dur(0.28), ease: 'power1.out', clearProps: 'opacity,visibility' }))
    }

    _prepare(slide)
    {
        const spec = this._spec(slide)
        for(const step of spec.steps)
            for(const directive of step)
                this._applyDirective(directive, 'hide')
    }

    _applyDirective(directive, mode, delay = 0)
    {
        const targets = this._resolve(directive.q)

        if(directive.t === 'count')
        {
            if(targets.length)
            {
                if(mode === 'hide')
                    targets.forEach((el) => { el.textContent = '0' })
                else
                    targets.forEach((el) => this._count(el, directive.o, delay))
            }
            return
        }

        if(directive.t === 'custom')
        {
            if(mode === 'show')
                directive.run(this.content, this)
            else if(targets.length)
                this._set(targets, mode === 'hide' ? { autoAlpha: 0 } : { autoAlpha: 1, clearProps: 'transform,opacity,visibility' })
            return
        }

        if(!targets.length)
            return

        if(mode === 'hide')
            this._set(targets, this._hiddenVars(directive))
        else
            this._show(targets, directive, delay)
    }

    _hiddenVars(directive)
    {
        switch(directive.t)
        {
            case 'reveal': return { autoAlpha: 0, y: directive.o?.y ?? 12 }
            case 'draw': return { drawSVG: '0% 0%' }
            case 'fade': return { autoAlpha: 0 }
            default: return { autoAlpha: 0, y: 12 }
        }
    }

    _show(targets, directive, delay)
    {
        const o = directive.o ?? {}
        const dur = this._dur(o.duration ?? 0.44)

        if(directive.t === 'reveal')
        {
            this.track(gsap.to(targets, {
                autoAlpha: 1,
                y: 0,
                duration: dur,
                delay: delay + (o.delay ?? 0),
                stagger: o.stagger ?? 0.06,
                ease: o.ease ?? 'power2.out',
                clearProps: 'transform,opacity,visibility'
            }))
        }
        else if(directive.t === 'draw')
        {
            this.track(gsap.fromTo(targets,
                { drawSVG: '0% 0%' },
                {
                    drawSVG: '0% 100%',
                    duration: this._dur(o.duration ?? 0.6),
                    delay: delay + (o.delay ?? 0),
                    stagger: o.stagger ?? 0.08,
                    ease: 'power1.inOut'
                }))
        }
        else if(directive.t === 'fade')
        {
            this.track(gsap.to(targets, {
                autoAlpha: 1,
                duration: dur,
                delay: delay + (o.delay ?? 0),
                stagger: o.stagger ?? 0.05,
                ease: 'power1.out',
                clearProps: 'opacity,visibility'
            }))
        }
    }

    _count(el, o, delay = 0)
    {
        const to = parseFloat(el.dataset.to ?? '0')
        el.textContent = '0'
        const proxy = { v: 0 }
        this.track(gsap.to(proxy, {
            v: to,
            duration: this._dur(o?.duration ?? 0.78),
            delay: delay + (o?.delay ?? 0),
            ease: 'power2.out',
            onUpdate: () => { el.textContent = Math.round(proxy.v) },
            onComplete: () => { el.textContent = to }
        }))
    }

    // -- per-layout motion specs ----------------------------------------------

    _spec(slide)
    {
        switch(slide.layout)
        {
            case 'title':
                return { enter: [ { t: 'custom', run: (root) => this._titleEnter(root) } ], steps: [] }

            case 'divider':
            case 'divider-light':
                return { enter: [ { t: 'custom', run: (root) => this._dividerEnter(root) } ], steps: [] }

            case 'agenda':
                return {
                    enter: [ { t: 'custom', run: (root) => this._agendaEnter(root) } ],
                    steps: [],
                }

            case 'split-idea':
                return {
                    enter: [
                        { t: 'reveal', q: '.split-layout__dark > *', o: { y: 10, stagger: 0.06 } },
                        { t: 'reveal', q: '.split-light__label, .split-light__lead', o: { y: 12, stagger: 0.07, delay: 0.12 } },
                    ],
                    steps: [],
                }

            case 'goals':
                return {
                    enter: [ { t: 'custom', run: (root) => this._goalsEnter(root) } ],
                    steps: [],
                }

            case 'team':
                return {
                    enter: [ { t: 'custom', run: (root) => this._teamEnter(root) } ],
                    steps: [],
                }

            case 'distribution':
                return {
                    enter: [
                        { t: 'reveal', q: '.dist__row', o: { y: 10, stagger: 0.08, delay: 0.12 } },
                        { t: 'fade', q: '.dist__legend', o: { delay: 0.4 } },
                    ],
                    steps: [],
                }

            case 'collaboration':
                return {
                    enter: [ { t: 'custom', run: (root) => this._collaborationEnter(root) } ],
                    steps: [],
                }

            case 'gameplay-overview':
                return {
                    enter: [ { t: 'custom', run: (root) => this._gameplayOverviewEnter(root) } ],
                    steps: [],
                }

            case 'diorama-pivot':
                return {
                    enter: [ { t: 'custom', run: (root) => this._dioramaPivotEnter(root) } ],
                    steps: [],
                }

            case 'challenge-visual':
                return {
                    enter: [ { t: 'custom', run: (root) => this._challengeVisualEnter(root) } ],
                    steps: [],
                }

            case 'challenges':
                return {
                    enter: [ { t: 'custom', run: (root) => this._challengesEnter(root) } ],
                    steps: [],
                }

            case 'effort-summary':
                return {
                    enter: [ { t: 'custom', run: (root) => this._effortSummaryEnter(root) } ],
                    steps: [],
                }

            case 'effort-chart':
                return {
                    enter: [ { t: 'custom', run: (root) => this._effortChartEnter(root) } ],
                    steps: [],
                }

            case 'effort-deviations':
                return {
                    enter: [ { t: 'custom', run: (root) => this._effortDeviationsEnter(root) } ],
                    steps: [],
                }

            case 'learnings':
                return {
                    enter: [ { t: 'custom', run: (root) => this._learningsEnter(root) } ],
                    steps: [],
                }

            case 'statement':
                return {
                    enter: [ { t: 'custom', run: (root) => this._statementEnter(root) } ],
                    steps: [],
                }

            case 'demo':
                return {
                    enter: [
                        { t: 'reveal', q: '.demo__title, .demo__subtitle, .demo__qr', o: { y: 14, duration: 0.52, stagger: 0.12, delay: 0.08 } },
                    ],
                    steps: [],
                }

            case 'qa':
                return {
                    enter: [
                        { t: 'custom', run: (root) => this._qaEnter(root) },
                    ],
                    steps: [],
                }

            case 'appendix-audit':
            case 'appendix-effort':
                return {
                    enter: [
                        { t: 'reveal', q: '.audit__table, .aeffort__summary', o: { y: 10, stagger: 0.08, delay: 0.1 } },
                        { t: 'fade', q: '.slide-footnote', o: { delay: 0.3 } },
                    ],
                    steps: [],
                }

            default:
                return { enter: [], steps: [] }
        }
    }

    // -- bespoke controlled animation helpers ---------------------------------

    _titleEnter(root)
    {
        const tl = gsap.timeline()
        this.track(tl)

        const academic = root.querySelector('.hero__academic')
        const title = root.querySelector('.hero__name')
        const tagline = root.querySelector('.hero__tagline')
        const rule = root.querySelector('.hero__rule')
        const byline = root.querySelector('.hero__byline')
        const planetStage = root.querySelector('.hero__planet-stage')

        if(academic)
            tl.fromTo(academic, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.38, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 0.04)
        if(title)
            tl.fromTo(title, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 0.1)
        if(tagline)
            tl.fromTo(tagline, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.42, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 0.2)
        if(rule)
            tl.fromTo(rule, { scaleX: 0, transformOrigin: 'center center' }, { scaleX: 1, duration: 0.42, ease: 'power2.out', clearProps: 'transform' }, 0.28)
        if(byline)
            tl.fromTo(byline, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.38, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 0.34)
        if(planetStage)
            tl.fromTo(planetStage, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.72, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 0.14)
    }

    _dividerEnter(root)
    {
        const items = root.querySelectorAll('.divider__kicker, .divider__title, .divider__subtitle')
        if(items.length)
            this.track(gsap.fromTo(items, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }))
    }

    _qaEnter(root)
    {
        const tl = gsap.timeline()
        this.track(tl)

        const confettiHosts = root.querySelectorAll('.qa__confetti-host')
        const thanks = root.querySelector('.qa__thanks')
        const question = root.querySelector('.qa__question')

        if(confettiHosts.length)
            tl.fromTo(confettiHosts, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.9, ease: 'power1.out', clearProps: 'opacity,visibility' }, 0.04)
        if(thanks)
            tl.fromTo(thanks, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.56, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 0.08)
        if(question)
            tl.fromTo(question, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.52, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 0.24)
    }

    _agendaEnter(root)
    {
        const tl = gsap.timeline()
        this.track(tl)

        const nums = root.querySelectorAll('.agenda-tl__num')
        const nodes = root.querySelectorAll('.agenda-tl__node')
        const segments = root.querySelectorAll('.agenda-tl__segment')
        const arrow = root.querySelector('.agenda-tl__arrow')
        const bodies = root.querySelectorAll('.agenda-tl__body')
        const overviewBars = root.querySelectorAll('.agenda-overview__bar')
        const overviewTexts = root.querySelectorAll('.agenda-overview__text')

        if(nodes.length)
            tl.fromTo(nodes, { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.3, stagger: 0.08, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 0.08)

        if(segments.length)
            tl.fromTo(segments, { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.34, stagger: 0.08, ease: 'power2.out', clearProps: 'transform' }, 0.12)

        if(arrow)
            tl.fromTo(arrow, { autoAlpha: 0, x: -4 }, { autoAlpha: 1, x: 0, duration: 0.24, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 0.54)

        if(nums.length)
            tl.fromTo(nums, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.36, stagger: 0.08, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 0.1)

        if(bodies.length)
            tl.fromTo(bodies, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 0.16)

        if(overviewBars.length)
            tl.fromTo(overviewBars, { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out', clearProps: 'transform' }, 0.48)

        if(overviewTexts.length)
            tl.fromTo(overviewTexts, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.34, stagger: 0.07, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 0.56)
    }

    _goalsEnter(root)
    {
        const tl = gsap.timeline()
        this.track(tl)

        const goalHead = root.querySelector('.goals__head')
        const goalRows = root.querySelectorAll('.goals__row')
        const kanoHead = root.querySelector('.kano__head')
        const guides = root.querySelector('.kano-svg__guides')
        const axes = root.querySelectorAll('.kano-svg__axes, .kano-svg__axis-labels')
        const band = root.querySelector('.anchor-band')

        if(goalHead)
            tl.fromTo(goalHead, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.34, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 0.08)

        if(goalRows.length)
            tl.fromTo(goalRows, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.42, stagger: 0.09, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 0.14)

        if(kanoHead)
            tl.fromTo(kanoHead, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.36, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 0.18)

        if(guides)
            tl.fromTo(guides, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.36, ease: 'power1.out', clearProps: 'opacity,visibility' }, 0.24)

        if(axes.length)
            tl.fromTo(axes, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.38, stagger: 0.06, ease: 'power1.out', clearProps: 'opacity,visibility' }, 0.26)

        // Progressive Kano reveal: Basis → Leistung → Begeisterung → Unerheblich
        const sequence = [
            { key: 'basis', start: 0.44, duration: 0.54, dashed: false },
            { key: 'perf', start: 0.78, duration: 0.48, dashed: false },
            { key: 'delight', start: 1.08, duration: 0.52, dashed: false },
            { key: 'indiff', start: 1.38, duration: 0.44, dashed: true },
        ]

        for(const step of sequence)
        {
            const curve = root.querySelector(`.kano-curve--${step.key}`)
            const label = root.querySelector(`.kano-label--${step.key}`)
            const group = root.querySelector(`.kano-group--${step.key}`)

            if(step.dashed)
            {
                const clipRect = root.querySelector('.kano-indiff-clip-rect')
                if(clipRect)
                    tl.fromTo(clipRect, { attr: { width: 0 } }, { attr: { width: 368 }, duration: step.duration, ease: 'power2.out' }, step.start)
                else if(curve)
                    tl.fromTo(curve, { autoAlpha: 0 }, { autoAlpha: 1, duration: step.duration, ease: 'power1.out', clearProps: 'opacity,visibility' }, step.start)
            }
            else if(curve)
            {
                tl.fromTo(curve, { drawSVG: '0% 0%' }, { drawSVG: '0% 100%', duration: step.duration, ease: 'power2.out' }, step.start)
            }

            if(label)
                tl.fromTo(label, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.32, ease: 'power1.out', clearProps: 'opacity,visibility' }, step.start + 0.16)

            if(group)
                tl.fromTo(group, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.38, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, step.start + 0.12)
        }

        if(band)
            tl.fromTo(band, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.36, ease: 'power1.out', clearProps: 'opacity,visibility' }, 1.56)
    }

    _teamEnter(root)
    {
        const tl = gsap.timeline()
        this.track(tl)

        const portraits = root.querySelectorAll('.team__portrait')
        const metas = root.querySelectorAll('.team__meta')

        if(portraits.length)
        {
            tl.fromTo(portraits,
                { autoAlpha: 0, y: 20, scale: 0.96, transformOrigin: 'center bottom' },
                { autoAlpha: 1, y: 0, scale: 1, duration: 0.56, stagger: 0.1, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.14)
        }

        if(metas.length)
        {
            tl.fromTo(metas,
                { autoAlpha: 0, y: 10 },
                { autoAlpha: 1, y: 0, duration: 0.44, stagger: 0.1, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.26)
        }
    }

    _collaborationEnter(root)
    {
        const tl = gsap.timeline()
        this.track(tl)

        const groups = root.querySelectorAll('.collab__group')
        const forwardArrow = root.querySelector('.collab__flow--forward .collab__arrow')
        const forwardLabel = root.querySelector('.collab__flow--forward .collab__flow-label')
        const backwardArrow = root.querySelector('.collab__flow--backward .collab__arrow')
        const backwardLabel = root.querySelector('.collab__flow--backward .collab__flow-label')
        const channels = root.querySelector('.collab__channels')

        if(groups.length)
        {
            tl.fromTo(groups,
                { autoAlpha: 0, y: 10 },
                { autoAlpha: 1, y: 0, duration: 0.42, stagger: 0.1, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.08)
        }

        if(forwardArrow)
        {
            tl.fromTo(forwardArrow,
                { autoAlpha: 0, scaleX: 0, transformOrigin: 'left center' },
                { autoAlpha: 1, scaleX: 1, duration: 0.42, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.24)
        }

        if(forwardLabel)
        {
            tl.fromTo(forwardLabel,
                { autoAlpha: 0, y: 4 },
                { autoAlpha: 1, y: 0, duration: 0.32, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.26)
        }

        if(backwardArrow)
        {
            tl.fromTo(backwardArrow,
                { autoAlpha: 0, scaleX: 0, transformOrigin: 'right center' },
                { autoAlpha: 1, scaleX: 1, duration: 0.42, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.38)
        }

        if(backwardLabel)
        {
            tl.fromTo(backwardLabel,
                { autoAlpha: 0, y: 4 },
                { autoAlpha: 1, y: 0, duration: 0.32, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.40)
        }

        if(channels)
        {
            tl.fromTo(channels,
                { autoAlpha: 0, y: 8 },
                { autoAlpha: 1, y: 0, duration: 0.38, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.52)
        }
    }

    _gameplayOverviewEnter(root)
    {
        const tl = gsap.timeline()
        this.track(tl)

        const frame = root.querySelector('.gp__frame')
        const steps = root.querySelectorAll('.gp__step')
        const connectors = root.querySelectorAll('.gp__connector')

        if(frame)
        {
            tl.fromTo(frame,
                { autoAlpha: 0, y: 12 },
                { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.08)
        }

        const stepKeys = [ '01', '02', '03' ]
        stepKeys.forEach((key, idx) =>
        {
            const t = 0.26 + idx * 0.22
            const step = steps[idx]
            const connector = idx > 0 ? connectors[idx - 1] : null
            const anno = root.querySelector(`.gp__anno[data-anno="${key}"]`)

            if(connector)
            {
                tl.fromTo(connector,
                    { autoAlpha: 0, scaleX: 0, transformOrigin: 'left center' },
                    { autoAlpha: 1, scaleX: 1, duration: 0.3, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                    t - 0.08)
            }

            if(step)
            {
                tl.fromTo(step,
                    { autoAlpha: 0, y: 10 },
                    { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                    t)
            }

            if(anno)
            {
                const anchorEls = anno.querySelectorAll('.gp__anno-box, .gp__anno-ring, .gp__anno-dot')
                const line = anno.querySelector('.gp__anno-line')
                const badge = anno.querySelector('.gp__anno-badge')

                if(anchorEls.length)
                {
                    tl.fromTo(anchorEls,
                        { autoAlpha: 0 },
                        { autoAlpha: 1, duration: 0.34, ease: 'power2.out', clearProps: 'opacity,visibility' },
                        t)
                }

                if(line)
                {
                    tl.fromTo(line,
                        { drawSVG: '0% 0%', autoAlpha: 0 },
                        { drawSVG: '0% 100%', autoAlpha: 1, duration: 0.36, ease: 'power2.out', clearProps: 'opacity,visibility' },
                        t + 0.06)
                }

                if(badge)
                {
                    tl.fromTo(badge,
                        { autoAlpha: 0 },
                        { autoAlpha: 1, duration: 0.28, ease: 'power2.out', clearProps: 'opacity,visibility' },
                        t + 0.16)
                }
            }
        })
    }

    _dioramaPivotEnter(root)
    {
        const tl = gsap.timeline()
        this.track(tl)

        const frame = root.querySelector('.pivot__frame')
        const beforePanel = root.querySelector('.pivot-arch__panel--before')
        const bridge = root.querySelector('.pivot-arch__bridge')
        const bridgeLine = root.querySelector('.pivot-arch__bridge-line')
        const afterPanel = root.querySelector('.pivot-arch__panel--after')
        const cols = root.querySelectorAll('.pivot__col')
        const connectors = root.querySelectorAll('.pivot__connector')

        if(frame)
        {
            tl.fromTo(frame,
                { autoAlpha: 0, y: 12 },
                { autoAlpha: 1, y: 0, duration: 0.44, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.06)
        }

        if(beforePanel)
        {
            tl.fromTo(beforePanel,
                { autoAlpha: 0, x: -10 },
                { autoAlpha: 1, x: 0, duration: 0.42, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.14)
        }

        if(bridge)
        {
            tl.fromTo(bridge,
                { autoAlpha: 0 },
                { autoAlpha: 1, duration: 0.3, ease: 'power1.out', clearProps: 'opacity,visibility' },
                0.28)
        }

        if(bridgeLine)
        {
            tl.fromTo(bridgeLine,
                { drawSVG: '0% 0%' },
                { drawSVG: '0% 100%', duration: 0.36, ease: 'power2.out' },
                0.3)
        }

        if(afterPanel)
        {
            tl.fromTo(afterPanel,
                { autoAlpha: 0, x: 10 },
                { autoAlpha: 1, x: 0, duration: 0.44, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.36)
        }

        if(cols[0])
        {
            tl.fromTo(cols[0],
                { autoAlpha: 0, y: 10 },
                { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.34)
        }

        if(connectors[0])
        {
            tl.fromTo(connectors[0],
                { autoAlpha: 0, scaleX: 0, transformOrigin: 'left center' },
                { autoAlpha: 1, scaleX: 1, duration: 0.32, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.46)
        }

        if(cols[1])
        {
            tl.fromTo(cols[1],
                { autoAlpha: 0, y: 10 },
                { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.52)
        }

        if(connectors[1])
        {
            tl.fromTo(connectors[1],
                { autoAlpha: 0, scaleX: 0, transformOrigin: 'left center' },
                { autoAlpha: 1, scaleX: 1, duration: 0.32, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.62)
        }

        if(cols[2])
        {
            tl.fromTo(cols[2],
                { autoAlpha: 0, y: 10 },
                { autoAlpha: 1, y: 0, duration: 0.42, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.68)
        }
    }

    _effortSummaryEnter(root)
    {
        const tl = gsap.timeline()
        this.track(tl)

        const animateBar = (el, start, duration) =>
        {
            if(!el)
                return
            const yBase = parseFloat(el.dataset.yBase)
            const yFinal = parseFloat(el.dataset.yFinal)
            const hFinal = parseFloat(el.dataset.hFinal)
            tl.fromTo(el,
                { attr: { y: yBase, height: 0 } },
                { attr: { y: yFinal, height: hFinal }, duration: this._dur(duration), ease: 'power2.out' },
                start)
        }

        const animateLine = (el, start, duration) =>
        {
            if(!el)
                return
            const x1 = parseFloat(el.dataset.x1)
            const x2 = parseFloat(el.dataset.x2)
            tl.fromTo(el,
                { attr: { x2: x1 } },
                { attr: { x2 }, duration: this._dur(duration), ease: 'power2.out' },
                start)
        }

        const animateNum = (el, start, duration) =>
        {
            if(!el)
                return
            const to = parseFloat(el.dataset.to ?? '0')
            const decimals = parseInt(el.dataset.decimals ?? '2', 10)
            const prefix = el.dataset.prefix ?? ''
            const fmt = (val) => `${prefix}${val.toFixed(decimals).replace('.', ',')}`
            const finalText = fmt(to)
            const proxy = { v: 0 }

            el.textContent = fmt(0)
            tl.to(proxy, {
                v: to,
                duration: this._dur(duration),
                ease: 'power2.out',
                onUpdate: () => { el.textContent = fmt(proxy.v) },
                onComplete: () => { el.textContent = finalText },
            }, start)
        }

        const grid = root.querySelector('.ewf__grid')
        const baseline = root.querySelector('.ewf__baseline')

        const baseBar = root.querySelector('.ewf__bar--base')
        const baseVal = root.querySelector('.ewf__step--base .ewf__val')
        const baseNum = root.querySelector('.ewf__step--base .ewf__num')
        const baseLabel = root.querySelector('.ewf__step--base .ewf__label')

        const bridgeBase = root.querySelector('.ewf__bridge--base')

        const riskBar = root.querySelector('.ewf__bar--risk')
        const riskMeta = root.querySelector('.ewf__step--risk .ewf__meta')
        const riskVal = root.querySelector('.ewf__step--risk .ewf__val')
        const riskNum = root.querySelector('.ewf__step--risk .ewf__num')
        const riskLabel = root.querySelector('.ewf__step--risk .ewf__label')

        const datumLineLeft = root.querySelector('.ewf__datum-line--left')
        const datumLineRight = root.querySelector('.ewf__datum-line--right')
        const datumCopy = root.querySelectorAll('.ewf__datum-dot, .ewf__datum-val, .ewf__datum-label')

        const devBar = root.querySelector('.ewf__bar--dev')
        const devVal = root.querySelector('.ewf__step--dev .ewf__val')
        const devNum = root.querySelector('.ewf__step--dev .ewf__num')
        const devBadge = root.querySelector('.ewf__step--dev .ewf__badge')
        const devLabel = root.querySelector('.ewf__step--dev .ewf__label')

        const bridgeDev = root.querySelector('.ewf__bridge--dev')

        const actualBar = root.querySelector('.ewf__bar--actual')
        const actualVal = root.querySelector('.ewf__step--actual .ewf__val')
        const actualNum = root.querySelector('.ewf__step--actual .ewf__num')
        const actualLabel = root.querySelector('.ewf__step--actual .ewf__label')

        const note = root.querySelector('.ewf__note')

        // Beat 0: Baseline & subtle scale grid
        animateLine(baseline, 0.06, 0.44)
        if(grid)
            tl.fromTo(grid, { autoAlpha: 0 }, { autoAlpha: 1, duration: this._dur(0.36), ease: 'power1.out', clearProps: 'opacity,visibility' }, 0.12)

        // Beat 1: Geplanter Aufwand (13,00 PT)
        animateBar(baseBar, 0.22, 0.56)
        if(baseVal)
            tl.fromTo(baseVal, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: this._dur(0.36), ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 0.28)
        animateNum(baseNum, 0.28, 0.56)
        if(baseLabel)
            tl.fromTo(baseLabel, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: this._dur(0.32), ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 0.34)

        // Beat 2: Risikoreserve (+2,60 PT · +20 %) & Plan-inkl.-Risiko datum (15,60 PT)
        animateLine(bridgeBase, 0.66, 0.24)
        animateBar(riskBar, 0.80, 0.42)
        if(riskVal)
            tl.fromTo(riskVal, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: this._dur(0.34), ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 0.84)
        animateNum(riskNum, 0.84, 0.44)
        if(riskMeta)
            tl.fromTo(riskMeta, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: this._dur(0.3), ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 0.92)
        if(riskLabel)
            tl.fromTo(riskLabel, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: this._dur(0.32), ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 0.88)

        animateLine(datumLineLeft, 1.06, 0.28)
        if(datumCopy.length)
            tl.fromTo(datumCopy, { autoAlpha: 0, y: 4 }, { autoAlpha: 1, y: 0, duration: this._dur(0.32), stagger: 0.04, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 1.14)

        // Beat 3: Abweichung (+1,275 PT · +8,2 %) — focal reveal
        animateBar(devBar, 1.28, 0.36)
        if(devVal)
            tl.fromTo(devVal, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: this._dur(0.34), ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 1.32)
        animateNum(devNum, 1.32, 0.44)
        if(devBadge)
            tl.fromTo(devBadge, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: this._dur(0.36), ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 1.40)
        if(devLabel)
            tl.fromTo(devLabel, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: this._dur(0.32), ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 1.36)

        // Beat 4: Tatsächlicher Aufwand (16,875 PT)
        animateLine(bridgeDev, 1.56, 0.22)
        animateLine(datumLineRight, 1.56, 0.22)
        animateBar(actualBar, 1.66, 0.58)
        if(actualVal)
            tl.fromTo(actualVal, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: this._dur(0.36), ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 1.72)
        animateNum(actualNum, 1.72, 0.56)
        if(actualLabel)
            tl.fromTo(actualLabel, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: this._dur(0.32), ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 1.76)

        // Beat 5: Quiet methodological note
        if(note)
            tl.fromTo(note, { autoAlpha: 0 }, { autoAlpha: 1, duration: this._dur(0.38), ease: 'power1.out', clearProps: 'opacity,visibility' }, 2.10)
    }

    _effortChartEnter(root)
    {
        const tl = gsap.timeline()
        this.track(tl)

        const legend = root.querySelector('.echart__legend')
        const rows = root.querySelectorAll('.echart__row')
        const planFills = root.querySelectorAll('.echart__fill.is-plan')
        const planNums = root.querySelectorAll('.echart__num.is-plan')
        const actualFills = root.querySelectorAll('.echart__fill.is-actual')
        const actualNums = root.querySelectorAll('.echart__num.is-actual')
        const calloutVal = root.querySelector('.echart__callout-val')
        const calloutTitle = root.querySelector('.echart__callout-title')
        const splitHead = root.querySelector('.echart__split-head')
        const splitSegs = root.querySelectorAll('.echart__split-seg')

        if(legend)
            tl.fromTo(legend, { autoAlpha: 0 }, { autoAlpha: 1, duration: this._dur(0.28), ease: 'power1.out', clearProps: 'opacity,visibility' }, 0.04)

        // Beat 1: Rows & Plan baseline
        if(rows.length)
            tl.fromTo(rows, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: this._dur(0.34), stagger: 0.04, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 0.08)

        if(planFills.length)
            tl.fromTo(planFills, { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: this._dur(0.42), stagger: 0.035, ease: 'power2.out', clearProps: 'transform' }, 0.16)

        if(planNums.length)
            tl.fromTo(planNums, { autoAlpha: 0 }, { autoAlpha: 1, duration: this._dur(0.24), stagger: 0.03, ease: 'power1.out', clearProps: 'opacity,visibility' }, 0.28)

        // Beat 2: Actual bars sweep out to reveal the comparison
        if(actualFills.length)
            tl.fromTo(actualFills, { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: this._dur(0.56), stagger: 0.045, ease: 'power3.out', clearProps: 'transform' }, 0.34)

        if(actualNums.length)
            tl.fromTo(actualNums, { autoAlpha: 0, x: -4 }, { autoAlpha: 1, x: 0, duration: this._dur(0.28), stagger: 0.04, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 0.48)

        // Beat 3: Focal takeaway (56 % outside implementation) & 44 % / 56 % split
        if(calloutVal)
        {
            const target = Number(calloutVal.dataset.to)
            const numEl = calloutVal.querySelector('.echart__callout-num')
            tl.fromTo(calloutVal, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: this._dur(0.40), ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 0.56)

            if(!this._reduced && Number.isFinite(target))
            {
                const counter = { v: 0 }
                if(numEl)
                    numEl.textContent = '0'
                else
                    calloutVal.textContent = '0 %'
                tl.to(counter, {
                    v: target,
                    duration: 0.68,
                    ease: 'power2.out',
                    onUpdate: () =>
                    {
                        if(numEl)
                            numEl.textContent = `${Math.round(counter.v)}`
                        else
                            calloutVal.textContent = `${Math.round(counter.v)} %`
                    },
                    onComplete: () =>
                    {
                        if(numEl)
                            numEl.textContent = `${target}`
                        else
                            calloutVal.textContent = `${target} %`
                    },
                }, 0.58)
            }
        }

        if(calloutTitle)
            tl.fromTo(calloutTitle, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: this._dur(0.34), ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 0.68)

        if(splitHead)
            tl.fromTo(splitHead, { autoAlpha: 0 }, { autoAlpha: 1, duration: this._dur(0.28), ease: 'power1.out', clearProps: 'opacity,visibility' }, 0.78)

        if(splitSegs.length)
            tl.fromTo(splitSegs, { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: this._dur(0.48), stagger: 0.14, ease: 'power2.out', clearProps: 'transform' }, 0.80)
    }

    _effortDeviationsEnter(root)
    {
        const tl = gsap.timeline()
        this.track(tl)

        const animateNum = (el, start, duration) =>
        {
            if(!el)
                return
            const to = parseFloat(el.dataset.to ?? '0')
            const decimals = parseInt(el.dataset.decimals ?? '2', 10)
            const prefix = el.dataset.prefix ?? ''
            const fmt = (val) => `${prefix}${val.toFixed(decimals).replace('.', ',')}`
            const finalText = fmt(to)
            const proxy = { v: 0 }

            el.textContent = fmt(0)
            tl.to(proxy, {
                v: to,
                duration: this._dur(duration),
                ease: 'power2.out',
                onUpdate: () => { el.textContent = fmt(proxy.v) },
                onComplete: () => { el.textContent = finalText },
            }, start)
        }

        const zeroLine = root.querySelector('.edev__zero-line')
        const axisTop = root.querySelector('.edev__axis-top')
        const grid = root.querySelector('.edev__grid')
        const polarity = root.querySelector('.edev__polarity')
        const groupRules = root.querySelectorAll('.edev__group-rule')
        const note = root.querySelector('.edev__note')

        // Beat 0: Draw central zero spine & subtle reference axis
        if(zeroLine)
        {
            const y1 = parseFloat(zeroLine.dataset.y1)
            const y2 = parseFloat(zeroLine.dataset.y2)
            tl.fromTo(zeroLine,
                { attr: { y2: y1 } },
                { attr: { y2 }, duration: this._dur(0.52), ease: 'power2.out' },
                0.05)
        }

        if(axisTop)
        {
            const xZero = parseFloat(axisTop.dataset.xZero)
            const x1 = parseFloat(axisTop.dataset.x1)
            const x2 = parseFloat(axisTop.dataset.x2)
            tl.fromTo(axisTop,
                { attr: { x1: xZero, x2: xZero } },
                { attr: { x1, x2 }, duration: this._dur(0.46), ease: 'power2.out' },
                0.08)
        }

        if(grid)
            tl.fromTo(grid, { autoAlpha: 0 }, { autoAlpha: 1, duration: this._dur(0.36), ease: 'power1.out', clearProps: 'opacity,visibility' }, 0.14)

        if(polarity)
            tl.fromTo(polarity, { autoAlpha: 0, y: 4 }, { autoAlpha: 1, y: 0, duration: this._dur(0.34), ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, 0.16)

        if(groupRules.length)
            tl.fromTo(groupRules, { autoAlpha: 0 }, { autoAlpha: 1, duration: this._dur(0.32), stagger: 0.08, ease: 'power1.out', clearProps: 'opacity,visibility' }, 0.24)

        const revealCategory = (tone, start) =>
        {
            const rail = root.querySelector(`.edev__rail.is-${tone}`)
            const cat = root.querySelector(`.edev__cat.is-${tone}`)
            if(rail)
            {
                const hFinal = parseFloat(rail.dataset.hFinal)
                tl.fromTo(rail,
                    { attr: { height: 0 } },
                    { attr: { height: hFinal }, duration: this._dur(0.36), ease: 'power2.out' },
                    start)
            }
            if(cat)
            {
                tl.fromTo(cat,
                    { autoAlpha: 0, x: -6 },
                    { autoAlpha: 1, x: 0, duration: this._dur(0.3), ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                    start + 0.04)
            }
        }

        // Beat 1: Über Plan (rightward orange bars, largest deviation first)
        revealCategory('over', 0.26)
        const overRows = root.querySelectorAll('.edev__row.is-over')
        overRows.forEach((row, idx) =>
        {
            const t = 0.34 + idx * 0.15
            const pkg = row.querySelector('.edev__pkg')
            const guide = row.querySelector('.edev__guide')
            const bar = row.querySelector('.edev__bar')
            const val = row.querySelector('.edev__val')
            const num = row.querySelector('.edev__num')
            const cause = row.querySelector('.edev__cause')

            if(pkg)
                tl.fromTo(pkg, { autoAlpha: 0, x: -8 }, { autoAlpha: 1, x: 0, duration: this._dur(0.34), ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, t)
            if(guide)
                tl.fromTo(guide, { autoAlpha: 0 }, { autoAlpha: 1, duration: this._dur(0.28), ease: 'power1.out', clearProps: 'opacity,visibility' }, t + 0.04)
            if(bar)
            {
                const wFinal = parseFloat(bar.dataset.wFinal)
                tl.fromTo(bar,
                    { attr: { width: 0 } },
                    { attr: { width: wFinal }, duration: this._dur(idx === 0 ? 0.56 : 0.44), ease: 'power2.out' },
                    t + 0.04)
            }
            if(val)
                tl.fromTo(val, { autoAlpha: 0, x: -6 }, { autoAlpha: 1, x: 0, duration: this._dur(0.34), ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, t + 0.12)
            animateNum(num, t + 0.12, idx === 0 ? 0.52 : 0.42)
            if(cause)
                tl.fromTo(cause, { autoAlpha: 0, x: -6 }, { autoAlpha: 1, x: 0, duration: this._dur(0.36), ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, t + 0.2)
        })

        // Beat 2: Im Plan (green diamond markers anchored on zero spine)
        revealCategory('exact', 0.84)
        const exactRows = root.querySelectorAll('.edev__row.is-exact')
        exactRows.forEach((row, idx) =>
        {
            const t = 0.9 + idx * 0.09
            const pkg = row.querySelector('.edev__pkg')
            const guide = row.querySelector('.edev__guide')
            const marker = row.querySelector('.edev__marker')
            const val = row.querySelector('.edev__val')
            const cause = row.querySelector('.edev__cause')

            if(pkg)
                tl.fromTo(pkg, { autoAlpha: 0, x: -8 }, { autoAlpha: 1, x: 0, duration: this._dur(0.32), ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, t)
            if(guide)
                tl.fromTo(guide, { autoAlpha: 0 }, { autoAlpha: 1, duration: this._dur(0.26), ease: 'power1.out', clearProps: 'opacity,visibility' }, t + 0.04)
            if(marker)
            {
                const cx = marker.dataset.cx
                const cy = marker.dataset.cy
                tl.fromTo(marker,
                    { scale: 0, autoAlpha: 0, svgOrigin: `${cx} ${cy}` },
                    { scale: 1, autoAlpha: 1, duration: this._dur(0.32), ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                    t + 0.06)
            }
            if(val)
                tl.fromTo(val, { autoAlpha: 0, x: -4 }, { autoAlpha: 1, x: 0, duration: this._dur(0.3), ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, t + 0.1)
            if(cause)
                tl.fromTo(cause, { autoAlpha: 0, x: -4 }, { autoAlpha: 1, x: 0, duration: this._dur(0.32), ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, t + 0.16)
        })

        // Beat 3: Unter Plan (leftward blue bar counterweight)
        revealCategory('under', 1.2)
        const underRows = root.querySelectorAll('.edev__row.is-under')
        underRows.forEach((row, idx) =>
        {
            const t = 1.26 + idx * 0.12
            const pkg = row.querySelector('.edev__pkg')
            const bar = row.querySelector('.edev__bar')
            const val = row.querySelector('.edev__val')
            const num = row.querySelector('.edev__num')
            const cause = row.querySelector('.edev__cause')

            if(pkg)
                tl.fromTo(pkg, { autoAlpha: 0, x: -8 }, { autoAlpha: 1, x: 0, duration: this._dur(0.34), ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, t)
            if(bar)
            {
                const xOrigin = parseFloat(bar.dataset.xOrigin)
                const xFinal = parseFloat(bar.dataset.xFinal)
                const wFinal = parseFloat(bar.dataset.wFinal)
                tl.fromTo(bar,
                    { attr: { x: xOrigin, width: 0 } },
                    { attr: { x: xFinal, width: wFinal }, duration: this._dur(0.46), ease: 'power2.out' },
                    t + 0.04)
            }
            if(val)
                tl.fromTo(val, { autoAlpha: 0, x: 6 }, { autoAlpha: 1, x: 0, duration: this._dur(0.34), ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, t + 0.14)
            animateNum(num, t + 0.14, 0.44)
            if(cause)
                tl.fromTo(cause, { autoAlpha: 0, x: -6 }, { autoAlpha: 1, x: 0, duration: this._dur(0.36), ease: 'power2.out', clearProps: 'transform,opacity,visibility' }, t + 0.18)
        })

        // Beat 4: Quiet methodological footnote
        if(note)
            tl.fromTo(note, { autoAlpha: 0 }, { autoAlpha: 1, duration: this._dur(0.38), ease: 'power1.out', clearProps: 'opacity,visibility' }, 1.62)
    }

    _challengeVisualEnter(root)
    {
        const enterTl = gsap.timeline()
        this.track(enterTl)

        const panels = root.querySelectorAll('.cvis__panel')
        const topNodes = root.querySelectorAll('.cvis-node--top')
        const coreNodes = root.querySelectorAll('.cvis-node--core')
        const bottomNodes = root.querySelectorAll('.cvis-node--bottom')
        const solidLines = root.querySelectorAll('.cvis-flow-line:not(.is-dashed), .cvis-bus-line, .cvis-bus-rail')
        const dashedLines = root.querySelectorAll('.cvis-flow-line.is-dashed')
        const arrowHeads = root.querySelectorAll('.cvis-arrow-head')
        const edgeTexts = root.querySelectorAll('.cvis-flow text')
        const allPulses = root.querySelectorAll('.cvis-pulse')

        if(panels.length)
        {
            enterTl.fromTo(panels,
                { autoAlpha: 0, y: 12 },
                { autoAlpha: 1, y: 0, duration: 0.44, stagger: 0.1, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.06)
        }

        if(topNodes.length)
        {
            enterTl.fromTo(topNodes,
                { autoAlpha: 0, y: 6 },
                { autoAlpha: 1, y: 0, duration: 0.38, stagger: 0.08, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.14)
        }

        if(coreNodes.length)
        {
            enterTl.fromTo(coreNodes,
                { autoAlpha: 0, y: 8 },
                { autoAlpha: 1, y: 0, duration: 0.42, stagger: 0.08, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.22)
        }

        if(solidLines.length)
        {
            enterTl.fromTo(solidLines,
                { drawSVG: '0% 0%' },
                { drawSVG: '0% 100%', duration: 0.48, stagger: 0.025, ease: 'power2.out' },
                0.28)
        }

        if(dashedLines.length)
        {
            enterTl.fromTo(dashedLines,
                { autoAlpha: 0 },
                { autoAlpha: 1, duration: 0.36, ease: 'power1.out', clearProps: 'opacity,visibility' },
                0.42)
        }

        if(arrowHeads.length)
        {
            enterTl.fromTo(arrowHeads,
                { autoAlpha: 0 },
                { autoAlpha: 1, duration: 0.24, stagger: 0.015, ease: 'power1.out', clearProps: 'opacity,visibility' },
                0.52)
        }

        if(edgeTexts.length)
        {
            enterTl.fromTo(edgeTexts,
                { autoAlpha: 0 },
                { autoAlpha: 1, duration: 0.32, stagger: 0.02, ease: 'power1.out', clearProps: 'opacity,visibility' },
                0.46)
        }

        if(bottomNodes.length)
        {
            enterTl.fromTo(bottomNodes,
                { autoAlpha: 0, y: 8 },
                { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.42)
        }

        if(allPulses.length)
            gsap.set(allPulses, { autoAlpha: 0 })

        // Continuous subtle process animations (tracked for clean teardown on exit)
        const loopDelay = 0.9

        // 01 — Weather fetch → cache → prefetch → fast delivery + background prefetch trigger
        const fetchPulse = root.querySelector('.cvis-pulse--fetch')
        const internalPulse = root.querySelector('.cvis-pulse--internal')
        const deliverPulse = root.querySelector('.cvis-pulse--deliver')
        const triggerPulse = root.querySelector('.cvis-pulse--trigger')

        if(fetchPulse && internalPulse && deliverPulse && triggerPulse)
        {
            const weatherLoop = gsap.timeline({ delay: loopDelay, repeat: -1, repeatDelay: 0.55 })
            this.track(weatherLoop)

            weatherLoop
                .fromTo(fetchPulse,
                    { attr: { cy: 86 }, autoAlpha: 0 },
                    { attr: { cy: 118 }, autoAlpha: 1, duration: 0.65, ease: 'power1.inOut' },
                    0)
                .to(fetchPulse, { autoAlpha: 0, duration: 0.16 }, 0.52)

                .fromTo(internalPulse,
                    { attr: { cx: 280 }, autoAlpha: 0 },
                    { attr: { cx: 332 }, autoAlpha: 1, duration: 0.6, ease: 'power1.inOut' },
                    0.62)
                .to(internalPulse, { autoAlpha: 0, duration: 0.16 }, 1.1)

                .fromTo(deliverPulse,
                    { attr: { cy: 290 }, autoAlpha: 0 },
                    { attr: { cy: 322 }, autoAlpha: 1, duration: 0.62, ease: 'power1.inOut' },
                    1.2)
                .to(deliverPulse, { autoAlpha: 0, duration: 0.16 }, 1.7)

                .fromTo(triggerPulse,
                    { attr: { cy: 328 }, autoAlpha: 0 },
                    { attr: { cy: 296 }, autoAlpha: 1, duration: 0.68, ease: 'power1.inOut' },
                    1.88)
                .to(triggerPulse, { autoAlpha: 0, duration: 0.16 }, 2.44)
        }

        // 02 — Multiplayer client ⇄ server polling & lockstep state sync
        const uploadPulse = root.querySelector('.cvis-pulse--upload')
        const pollPulse = root.querySelector('.cvis-pulse--poll')
        const fanoutPulses = root.querySelectorAll('.cvis-pulse--fanout')
        const syncPulses = root.querySelectorAll('.cvis-pulse--sync')

        if(uploadPulse && pollPulse && fanoutPulses.length && syncPulses.length)
        {
            const netLoop = gsap.timeline({ delay: loopDelay + 0.15, repeat: -1, repeatDelay: 0.45 })
            this.track(netLoop)

            netLoop
                .fromTo(uploadPulse,
                    { attr: { cy: 96 }, autoAlpha: 0 },
                    { attr: { cy: 118 }, autoAlpha: 1, duration: 0.56, ease: 'power1.inOut' },
                    0)
                .to(uploadPulse, { autoAlpha: 0, duration: 0.15 }, 0.45)

                .fromTo(pollPulse,
                    { attr: { cy: 124 }, autoAlpha: 0 },
                    { attr: { cy: 102 }, autoAlpha: 1, duration: 0.56, ease: 'power1.inOut' },
                    0.66)
                .to(pollPulse, { autoAlpha: 0, duration: 0.15 }, 1.1)

                .fromTo(fanoutPulses,
                    { attr: { cy: 93 }, autoAlpha: 0 },
                    { attr: { cy: 83 }, autoAlpha: 1, duration: 0.36, ease: 'power1.out' },
                    1.08)
                .to(fanoutPulses, { autoAlpha: 0, duration: 0.16 }, 1.38)

                .fromTo(syncPulses,
                    { attr: { cy: 290 }, autoAlpha: 0 },
                    { attr: { cy: 322 }, autoAlpha: 1, duration: 0.65, ease: 'power1.inOut' },
                    0.76)
                .to(syncPulses, { autoAlpha: 0, duration: 0.16 }, 1.3)
        }

        // 02 — Server-side State Machine cycle (waiting → playing → review ↺ playing → finished)
        const ringOf = (id) => root.querySelector(`.cvis-state[data-state="${id}"] .cvis-state__ring`)
        const rWait = ringOf('waiting')
        const rPlay = ringOf('playing')
        const rRev = ringOf('review')
        const rFin = ringOf('finished')
        const loopPulse = root.querySelector('.cvis-pulse--loop')

        if(rWait && rPlay && rRev && rFin && loopPulse)
        {
            const allRings = [ rWait, rPlay, rRev, rFin ]
            gsap.set(allRings, { opacity: 0 })
            gsap.set(rWait, { opacity: 1 })

            const smLoop = gsap.timeline({ delay: loopDelay, repeat: -1, repeatDelay: 0.35 })
            this.track(smLoop)

            smLoop
                // waiting → playing
                .to(rWait, { opacity: 0, duration: 0.25 }, 0.75)
                .to(rPlay, { opacity: 1, duration: 0.28 }, 0.8)

                // playing → review
                .to(rPlay, { opacity: 0, duration: 0.25 }, 1.85)
                .to(rRev, { opacity: 1, duration: 0.28 }, 1.9)

                // review ↺ playing (next round return loop)
                .fromTo(loopPulse,
                    { attr: { cx: 383, cy: 236 }, autoAlpha: 0 },
                    { attr: { cx: 383, cy: 258 }, autoAlpha: 1, duration: 0.22, ease: 'none' },
                    2.65)
                .to(loopPulse, { attr: { cx: 237, cy: 258 }, duration: 0.44, ease: 'power1.inOut' }, 2.87)
                .to(loopPulse, { attr: { cx: 237, cy: 242 }, duration: 0.2, ease: 'none' }, 3.31)
                .to(loopPulse, { autoAlpha: 0, duration: 0.14 }, 3.42)
                .to(rRev, { opacity: 0, duration: 0.24 }, 3.25)
                .to(rPlay, { opacity: 1, duration: 0.28 }, 3.38)

                // playing → review → finished
                .to(rPlay, { opacity: 0, duration: 0.24 }, 4.25)
                .to(rRev, { opacity: 1, duration: 0.26 }, 4.3)
                .to(rRev, { opacity: 0, duration: 0.24 }, 4.95)
                .to(rFin, { opacity: 1, duration: 0.28 }, 5.0)

                // reset cleanly to waiting
                .to(rFin, { opacity: 0, duration: 0.26 }, 5.95)
                .to(rWait, { opacity: 1, duration: 0.28 }, 6.02)
        }
    }

    _challengesEnter(root)
    {
        const tl = gsap.timeline()
        this.track(tl)

        // Synchronized header reveal & center-outward seam rules
        const leftHead = root.querySelector('.split-rail__headline')
        const darkRule = root.querySelector('.challenges-head--dark .challenges-head__rule')
        const lightRule = root.querySelector('.challenges-head--light .challenges-head__rule')

        if(leftHead)
        {
            tl.fromTo(leftHead,
                { autoAlpha: 0, y: 10 },
                { autoAlpha: 1, y: 0, duration: 0.42, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.04)
        }

        if(darkRule)
        {
            tl.fromTo(darkRule,
                { scaleX: 0, transformOrigin: 'right center' },
                { scaleX: 1, duration: 0.5, ease: 'power2.out', clearProps: 'transform' },
                0.08)
        }

        if(lightRule)
        {
            tl.fromTo(lightRule,
                { scaleX: 0, transformOrigin: 'left center' },
                { scaleX: 1, duration: 0.5, ease: 'power2.out', clearProps: 'transform' },
                0.08)
        }

        // Left Stat 01 — 377 animated counter + verification meter + check
        const counterHead = root.querySelector('.qstat--counter .qstat__head')
        const counterEl = root.querySelector('.qstat__counter')
        const meterFill = root.querySelector('.qstat__meter-fill')
        const meterCheck = root.querySelector('.qstat__meter-check path')

        if(counterHead)
        {
            tl.fromTo(counterHead,
                { autoAlpha: 0, y: 10 },
                { autoAlpha: 1, y: 0, duration: 0.38, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.14)
        }

        if(counterEl)
        {
            const target = parseInt(counterEl.dataset.to ?? '377', 10)
            const proxy = { v: 0 }
            counterEl.textContent = '0'
            tl.to(proxy, {
                v: target,
                duration: 0.92,
                ease: 'power2.out',
                onUpdate: () => { counterEl.textContent = String(Math.round(proxy.v)) },
                onComplete: () => { counterEl.textContent = String(target) },
            }, 0.16)
        }

        if(meterFill)
        {
            tl.fromTo(meterFill,
                { scaleX: 0, transformOrigin: 'left center' },
                { scaleX: 1, duration: 0.92, ease: 'power2.out', clearProps: 'transform' },
                0.16)
        }

        if(meterCheck)
        {
            tl.fromTo(meterCheck,
                { drawSVG: '0% 0%' },
                { drawSVG: '0% 100%', duration: 0.28, ease: 'power2.out' },
                0.96)
        }

        // Left Stat 02 — 20/20 progressive 20-segment bar
        const segHead = root.querySelector('.qstat--segments .qstat__head')
        const doneSegs = root.querySelectorAll('.qstat__seg.is-done')
        const openSegs = root.querySelectorAll('.qstat__seg.is-open')

        if(segHead)
        {
            tl.fromTo(segHead,
                { autoAlpha: 0, y: 10 },
                { autoAlpha: 1, y: 0, duration: 0.38, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.28)
        }

        if(doneSegs.length)
        {
            tl.fromTo(doneSegs,
                { autoAlpha: 0.12, scaleY: 0.45, transformOrigin: 'bottom center' },
                { autoAlpha: 1, scaleY: 1, duration: 0.24, stagger: 0.022, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.34)
        }

        if(openSegs.length)
        {
            tl.fromTo(openSegs,
                { autoAlpha: 0 },
                { autoAlpha: 1, duration: 0.28, ease: 'power1.out', clearProps: 'opacity,visibility' },
                0.78)
        }

        // Left Stat 03 — 2x Review-Aufwand (Plan first, then Ist extending 2x)
        const ratioHead = root.querySelector('.qstat--ratio .qstat__head')
        const ratioTags = root.querySelectorAll('.qstat__ratio-tag')
        const planBar = root.querySelector('.qstat__ratio-bar.is-plan')
        const actualBar = root.querySelector('.qstat__ratio-bar.is-actual')
        const ratioRef = root.querySelector('.qstat__ratio-ref')

        if(ratioHead)
        {
            tl.fromTo(ratioHead,
                { autoAlpha: 0, y: 10 },
                { autoAlpha: 1, y: 0, duration: 0.38, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.44)
        }

        if(ratioTags.length)
        {
            tl.fromTo(ratioTags,
                { autoAlpha: 0 },
                { autoAlpha: 1, duration: 0.3, stagger: 0.08, ease: 'power1.out', clearProps: 'opacity,visibility' },
                0.48)
        }

        if(planBar)
        {
            tl.fromTo(planBar,
                { scaleX: 0, transformOrigin: 'left center' },
                { scaleX: 1, duration: 0.42, ease: 'power2.out', clearProps: 'transform' },
                0.5)
        }

        if(ratioRef)
        {
            tl.fromTo(ratioRef,
                { autoAlpha: 0 },
                { autoAlpha: 1, duration: 0.26, ease: 'power1.out', clearProps: 'opacity,visibility' },
                0.62)
        }

        if(actualBar)
        {
            tl.fromTo(actualBar,
                { scaleX: 0, transformOrigin: 'left center' },
                { scaleX: 1, duration: 0.58, ease: 'power2.out', clearProps: 'transform' },
                0.64)
        }

        // Right Panel — 3 compact visual stories revealed progressively
        const stories = root.querySelectorAll('.challenge-story')

        stories.forEach((story, idx) =>
        {
            const t0 = 0.24 + idx * 0.17
            const illu = story.querySelector('.challenge-story__illu')
            const title = story.querySelector('.challenge-story__title')
            const problem = story.querySelector('.challenge-story__problem')
            const shaft = story.querySelector('.challenge-story__arrow-shaft')
            const head = story.querySelector('.challenge-story__arrow-head')
            const solution = story.querySelector('.challenge-story__solution')

            if(illu)
            {
                tl.fromTo(illu,
                    { autoAlpha: 0, y: 8 },
                    { autoAlpha: 1, y: 0, duration: 0.38, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                    t0)
            }

            if(title)
            {
                tl.fromTo(title,
                    { autoAlpha: 0, y: 8 },
                    { autoAlpha: 1, y: 0, duration: 0.36, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                    t0 + 0.03)
            }

            if(problem)
            {
                tl.fromTo(problem,
                    { autoAlpha: 0, y: 6 },
                    { autoAlpha: 1, y: 0, duration: 0.32, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                    t0 + 0.08)
            }

            if(shaft)
            {
                tl.fromTo(shaft,
                    { drawSVG: '0% 0%' },
                    { drawSVG: '0% 100%', duration: 0.28, ease: 'power2.out' },
                    t0 + 0.16)
            }

            if(head)
            {
                tl.fromTo(head,
                    { autoAlpha: 0 },
                    { autoAlpha: 1, duration: 0.18, ease: 'power1.out', clearProps: 'opacity,visibility' },
                    t0 + 0.3)
            }

            if(solution)
            {
                tl.fromTo(solution,
                    { autoAlpha: 0, x: -5 },
                    { autoAlpha: 1, x: 0, duration: 0.34, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                    t0 + 0.24)
            }

            // Subtle topic-specific SVG micro-motion
            const kind = story.dataset.kind

            if(kind === 'schedule')
            {
                const slots = story.querySelectorAll('.story-illu__slot')
                const handoffs = story.querySelectorAll('.story-illu__handoff')
                if(slots.length)
                {
                    tl.fromTo(slots,
                        { scaleX: 0, transformOrigin: 'left center' },
                        { scaleX: 1, duration: 0.36, stagger: 0.08, ease: 'power2.out', clearProps: 'transform' },
                        t0 + 0.06)
                }
                if(handoffs.length)
                {
                    tl.fromTo(handoffs,
                        { autoAlpha: 0 },
                        { autoAlpha: 1, duration: 0.26, stagger: 0.08, ease: 'power1.out', clearProps: 'opacity,visibility' },
                        t0 + 0.24)
                }
            }
            else if(kind === 'ai-review')
            {
                const codeLines = story.querySelectorAll('.story-illu__code')
                const lens = story.querySelector('.story-illu__lens')
                const check = story.querySelector('.story-illu__check')

                if(codeLines.length)
                {
                    tl.fromTo(codeLines,
                        { drawSVG: '0% 0%' },
                        { drawSVG: '0% 100%', duration: 0.28, stagger: 0.04, ease: 'power2.out' },
                        t0 + 0.06)
                }
                if(lens)
                {
                    tl.fromTo(lens,
                        { autoAlpha: 0, scale: 0.9, svgOrigin: '75 33' },
                        { autoAlpha: 1, scale: 1, duration: 0.38, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                        t0 + 0.16)
                }
                if(check)
                {
                    tl.fromTo(check,
                        { drawSVG: '0% 0%' },
                        { drawSVG: '0% 100%', duration: 0.3, ease: 'power2.out' },
                        t0 + 0.34)
                }
            }
            else if(kind === 'keep-alive')
            {
                const wave = story.querySelector('.story-illu__wave')
                const ping = story.querySelector('.story-illu__ping')

                if(wave)
                {
                    tl.fromTo(wave,
                        { drawSVG: '0% 0%' },
                        { drawSVG: '0% 100%', duration: 0.62, ease: 'power2.out' },
                        t0 + 0.1)
                }

                if(ping && wave)
                {
                    tl.fromTo(ping,
                        { autoAlpha: 0, scale: 0.5, svgOrigin: '106 34' },
                        { autoAlpha: 1, scale: 1, duration: 0.24, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                        t0 + 0.64)

                    // Calm, restrained periodic keep-alive heartbeat pulse
                    const total = wave.getTotalLength()
                    const proxy = { t: 0 }
                    const place = () =>
                    {
                        const pt = wave.getPointAtLength(proxy.t * total)
                        ping.setAttribute('cx', pt.x.toFixed(1))
                        ping.setAttribute('cy', pt.y.toFixed(1))
                    }

                    const keepAliveLoop = gsap.timeline({ delay: 1.55, repeat: -1, repeatDelay: 1.65 })
                    this.track(keepAliveLoop)

                    keepAliveLoop
                        .call(() => { proxy.t = 0; place() }, null, 0)
                        .fromTo(ping, { autoAlpha: 0.25 }, { autoAlpha: 1, duration: 0.16, ease: 'none' }, 0)
                        .to(proxy, { t: 1, duration: 1.05, ease: 'power1.inOut', onUpdate: place }, 0)
                }
            }
        })
    }

    _statementEnter(root)
    {
        const tl = gsap.timeline()
        this.track(tl)

        // Synchronized left statement lines & center-outward seam rules
        const statementLines = root.querySelectorAll('.statement__lines span')
        const darkRule = root.querySelector('.challenges-head--dark .challenges-head__rule')
        const lightRule = root.querySelector('.challenges-head--light .challenges-head__rule')

        if(statementLines.length)
        {
            tl.fromTo(statementLines,
                { autoAlpha: 0, y: 10 },
                { autoAlpha: 1, y: 0, duration: 0.38, stagger: 0.06, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.04)
        }

        if(darkRule)
        {
            tl.fromTo(darkRule,
                { scaleX: 0, transformOrigin: 'right center' },
                { scaleX: 1, duration: 0.5, ease: 'power2.out', clearProps: 'transform' },
                0.1)
        }

        if(lightRule)
        {
            tl.fromTo(lightRule,
                { scaleX: 0, transformOrigin: 'left center' },
                { scaleX: 1, duration: 0.5, ease: 'power2.out', clearProps: 'transform' },
                0.1)
        }

        // Left Stat 01 — 20/20 progressive 20-segment bar + breakdown
        const segHead = root.querySelector('.qstat--segments .qstat__head')
        const doneSegs = root.querySelectorAll('.qstat__seg.is-done')
        const openSegs = root.querySelectorAll('.qstat__seg.is-open')
        const segBreakdown = root.querySelector('.qstat__breakdown')
        const segNote = root.querySelector('.qstat__note')

        if(segHead)
        {
            tl.fromTo(segHead,
                { autoAlpha: 0, y: 10 },
                { autoAlpha: 1, y: 0, duration: 0.38, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.16)
        }

        if(doneSegs.length)
        {
            tl.fromTo(doneSegs,
                { autoAlpha: 0.12, scaleY: 0.45, transformOrigin: 'bottom center' },
                { autoAlpha: 1, scaleY: 1, duration: 0.24, stagger: 0.022, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.22)
        }

        if(openSegs.length)
        {
            tl.fromTo(openSegs,
                { autoAlpha: 0 },
                { autoAlpha: 1, duration: 0.28, ease: 'power1.out', clearProps: 'opacity,visibility' },
                0.66)
        }

        if(segBreakdown)
        {
            tl.fromTo(segBreakdown,
                { autoAlpha: 0, y: 4 },
                { autoAlpha: 1, y: 0, duration: 0.3, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.64)
        }

        if(segNote)
        {
            tl.fromTo(segNote,
                { autoAlpha: 0, y: 4 },
                { autoAlpha: 1, y: 0, duration: 0.3, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.72)
        }

        // Left Stat 02 — 377 animated counter + verification meter + check
        const counterHead = root.querySelector('.qstat--counter .qstat__head')
        const counterEl = root.querySelector('.qstat__counter')
        const meterFill = root.querySelector('.qstat__meter-fill')
        const meterCheck = root.querySelector('.qstat__meter-check path')

        if(counterHead)
        {
            tl.fromTo(counterHead,
                { autoAlpha: 0, y: 10 },
                { autoAlpha: 1, y: 0, duration: 0.38, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.3)
        }

        if(counterEl)
        {
            const target = parseInt(counterEl.dataset.to ?? '377', 10)
            const proxy = { v: 0 }
            counterEl.textContent = '0'
            tl.to(proxy, {
                v: target,
                duration: 0.92,
                ease: 'power2.out',
                onUpdate: () => { counterEl.textContent = String(Math.round(proxy.v)) },
                onComplete: () => { counterEl.textContent = String(target) },
            }, 0.32)
        }

        if(meterFill)
        {
            tl.fromTo(meterFill,
                { scaleX: 0, transformOrigin: 'left center' },
                { scaleX: 1, duration: 0.92, ease: 'power2.out', clearProps: 'transform' },
                0.32)
        }

        if(meterCheck)
        {
            tl.fromTo(meterCheck,
                { drawSVG: '0% 0%' },
                { drawSVG: '0% 100%', duration: 0.28, ease: 'power2.out' },
                1.12)
        }

        // Left Stat 03 — 0 API-Keys indicator (crossed key + open channels)
        const zeroHead = root.querySelector('.qstat--zerokey .qstat__head')
        const zeroKey = root.querySelectorAll('.qstat__zerokey-key')
        const zeroSlash = root.querySelector('.qstat__zerokey-slash')
        const zeroChannels = root.querySelectorAll('.qstat__zerokey-channel')
        const zeroBars = root.querySelectorAll('.qstat__zerokey-bar')

        if(zeroHead)
        {
            tl.fromTo(zeroHead,
                { autoAlpha: 0, y: 10 },
                { autoAlpha: 1, y: 0, duration: 0.38, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.46)
        }

        if(zeroKey.length)
        {
            tl.fromTo(zeroKey,
                { autoAlpha: 0 },
                { autoAlpha: 1, duration: 0.28, ease: 'power1.out', clearProps: 'opacity,visibility' },
                0.5)
        }

        if(zeroSlash)
        {
            tl.fromTo(zeroSlash,
                { drawSVG: '0% 0%' },
                { drawSVG: '0% 100%', duration: 0.34, ease: 'power2.out' },
                0.58)
        }

        if(zeroChannels.length)
        {
            tl.fromTo(zeroChannels,
                { autoAlpha: 0, x: -6 },
                { autoAlpha: 1, x: 0, duration: 0.34, stagger: 0.09, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                0.54)
        }

        if(zeroBars.length)
        {
            tl.fromTo(zeroBars,
                { scaleY: 0, transformOrigin: 'bottom center' },
                { scaleY: 1, duration: 0.3, stagger: 0.09, ease: 'power2.out', clearProps: 'transform' },
                0.58)
        }

        // Right Panel — 3 compact objective evaluation rows with custom SVG micro-motion
        const stories = root.querySelectorAll('.goal-story')

        stories.forEach((story, idx) =>
        {
            const t0 = 0.24 + idx * 0.17
            const illu = story.querySelector('.challenge-story__illu')
            const title = story.querySelector('.challenge-story__title')
            const status = story.querySelector('.goal-story__status')
            const meta = story.querySelector('.goal-story__verdict, .goal-story__meta')

            if(illu)
            {
                tl.fromTo(illu,
                    { autoAlpha: 0, y: 8 },
                    { autoAlpha: 1, y: 0, duration: 0.38, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                    t0)
            }

            if(title)
            {
                tl.fromTo(title,
                    { autoAlpha: 0, y: 8 },
                    { autoAlpha: 1, y: 0, duration: 0.36, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                    t0 + 0.04)
            }

            if(status)
            {
                tl.fromTo(status,
                    { autoAlpha: 0, x: -6 },
                    { autoAlpha: 1, x: 0, duration: 0.32, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                    t0 + 0.08)
            }

            if(meta)
            {
                tl.fromTo(meta,
                    { autoAlpha: 0, y: 6 },
                    { autoAlpha: 1, y: 0, duration: 0.34, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                    t0 + 0.12)
            }

            const kind = story.dataset.kind

            if(kind === 'climate-world')
            {
                const globe = story.querySelector('.goal-illu__globe')
                const pins = story.querySelectorAll('.goal-illu__pin')
                const cloud = story.querySelector('.goal-illu__cloud')
                const biomes = story.querySelectorAll('.goal-illu__biome')

                if(globe)
                {
                    tl.fromTo(globe,
                        { drawSVG: '0% 0%' },
                        { drawSVG: '0% 100%', duration: 0.54, ease: 'power2.out' },
                        t0 + 0.05)
                }

                if(pins.length)
                {
                    tl.fromTo(pins,
                        { autoAlpha: 0, scale: 0.3, transformOrigin: 'center center' },
                        { autoAlpha: 1, scale: 1, duration: 0.28, stagger: 0.07, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                        t0 + 0.24)
                }

                if(cloud)
                {
                    tl.fromTo(cloud,
                        { drawSVG: '0% 0%' },
                        { drawSVG: '0% 100%', duration: 0.44, ease: 'power2.out' },
                        t0 + 0.14)
                }

                if(biomes.length)
                {
                    tl.fromTo(biomes,
                        { scaleY: 0, transformOrigin: 'bottom center' },
                        { scaleY: 1, duration: 0.32, stagger: 0.035, ease: 'power2.out', clearProps: 'transform' },
                        t0 + 0.22)
                }
            }
            else if(kind === 'browser-access')
            {
                const guest = story.querySelector('.goal-illu__guest')
                const shaft = story.querySelector('.goal-illu__entry-shaft')
                const head = story.querySelector('.goal-illu__entry-head')
                const portal = story.querySelector('.goal-illu__portal')

                if(guest)
                {
                    tl.fromTo(guest,
                        { autoAlpha: 0, x: -4 },
                        { autoAlpha: 1, x: 0, duration: 0.32, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                        t0 + 0.08)
                }

                if(shaft)
                {
                    tl.fromTo(shaft,
                        { drawSVG: '0% 0%' },
                        { drawSVG: '0% 100%', duration: 0.3, ease: 'power2.out' },
                        t0 + 0.16)
                }

                if(head)
                {
                    tl.fromTo(head,
                        { autoAlpha: 0 },
                        { autoAlpha: 1, duration: 0.18, ease: 'power1.out', clearProps: 'opacity,visibility' },
                        t0 + 0.3)
                }

                if(portal)
                {
                    tl.fromTo(portal,
                        { autoAlpha: 0, scale: 0.9, svgOrigin: '83 40' },
                        { autoAlpha: 1, scale: 1, duration: 0.34, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                        t0 + 0.24)
                }
            }
            else if(kind === 'fair-competition')
            {
                const bars = story.querySelectorAll('.goal-illu__bar')
                const nodes = story.querySelectorAll('.goal-illu__node')

                if(bars.length)
                {
                    tl.fromTo(bars,
                        { scaleY: 0, transformOrigin: 'bottom center' },
                        { scaleY: 1, duration: 0.42, stagger: 0.06, ease: 'power2.out', clearProps: 'transform' },
                        t0 + 0.08)
                }

                if(nodes.length)
                {
                    tl.fromTo(nodes,
                        { autoAlpha: 0, y: 4 },
                        { autoAlpha: 1, y: 0, duration: 0.28, stagger: 0.06, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                        t0 + 0.28)
                }
            }
        })
    }

    _learningsEnter(root)
    {
        const tl = gsap.timeline()
        this.track(tl)

        const items = root.querySelectorAll('.learning')

        items.forEach((item, idx) =>
        {
            const t0 = 0.14 + idx * 0.24
            const illu = item.querySelector('.learning__illu')
            const title = item.querySelector('.learning__title')
            const action = item.querySelector('.learning__action')

            if(illu)
            {
                tl.fromTo(illu,
                    { autoAlpha: 0, y: 12 },
                    { autoAlpha: 1, y: 0, duration: this._dur(0.42), ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                    t0)
            }

            if(title)
            {
                tl.fromTo(title,
                    { autoAlpha: 0, y: 10 },
                    { autoAlpha: 1, y: 0, duration: this._dur(0.4), ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                    t0 + 0.08)
            }

            if(action)
            {
                tl.fromTo(action,
                    { autoAlpha: 0, y: 8 },
                    { autoAlpha: 1, y: 0, duration: this._dur(0.36), ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                    t0 + 0.16)
            }

            const kind = item.dataset.kind

            if(kind === 'ai-review')
            {
                const spark = item.querySelector('.learn-illu__spark')
                const codeLines = item.querySelectorAll('.learn-illu__code')
                const lens = item.querySelector('.learn-illu__lens')
                const check = item.querySelector('.learn-illu__check')

                if(spark)
                {
                    tl.fromTo(spark,
                        { autoAlpha: 0, scale: 0.4, svgOrigin: '80 20' },
                        { autoAlpha: 1, scale: 1, duration: this._dur(0.3), ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                        t0 + 0.04)
                }

                if(codeLines.length)
                {
                    tl.fromTo(codeLines,
                        { drawSVG: '0% 0%' },
                        { drawSVG: '0% 100%', duration: this._dur(0.28), stagger: 0.04, ease: 'power2.out' },
                        t0 + 0.08)
                }

                if(lens)
                {
                    tl.fromTo(lens,
                        { autoAlpha: 0, scale: 0.9, svgOrigin: '124 52' },
                        { autoAlpha: 1, scale: 1, duration: this._dur(0.4), ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                        t0 + 0.22)
                }

                if(check)
                {
                    tl.fromTo(check,
                        { drawSVG: '0% 0%' },
                        { drawSVG: '0% 100%', duration: this._dur(0.32), ease: 'power2.out' },
                        t0 + 0.42)
                }
            }
            else if(kind === 'design-first')
            {
                const wfBlocks = item.querySelectorAll('.learn-illu__wf-block, .learn-illu__wf-line')
                const shaft = item.querySelector('.learn-illu__arrow-shaft')
                const head = item.querySelector('.learn-illu__arrow-head')
                const build = item.querySelector('.learn-illu__build')
                const symbols = item.querySelectorAll('.learn-illu__bracket, .learn-illu__slash')

                if(wfBlocks.length)
                {
                    tl.fromTo(wfBlocks,
                        { autoAlpha: 0, y: 4 },
                        { autoAlpha: 1, y: 0, duration: this._dur(0.28), stagger: 0.045, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                        t0 + 0.06)
                }

                if(shaft)
                {
                    tl.fromTo(shaft,
                        { drawSVG: '0% 0%' },
                        { drawSVG: '0% 100%', duration: this._dur(0.28), ease: 'power2.out' },
                        t0 + 0.26)
                }

                if(head)
                {
                    tl.fromTo(head,
                        { autoAlpha: 0 },
                        { autoAlpha: 1, duration: this._dur(0.18), ease: 'power1.out', clearProps: 'opacity,visibility' },
                        t0 + 0.42)
                }

                if(build)
                {
                    tl.fromTo(build,
                        { autoAlpha: 0, x: -6 },
                        { autoAlpha: 1, x: 0, duration: this._dur(0.34), ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                        t0 + 0.36)
                }

                if(symbols.length)
                {
                    tl.fromTo(symbols,
                        { drawSVG: '0% 0%' },
                        { drawSVG: '0% 100%', duration: this._dur(0.28), stagger: 0.06, ease: 'power2.out' },
                        t0 + 0.44)
                }
            }
            else if(kind === 'test-document')
            {
                const logs = item.querySelectorAll('.learn-illu__log')
                const probe = item.querySelector('.learn-illu__probe')
                const riskTrack = item.querySelector('.learn-illu__track.is-risk')
                const riskNode = item.querySelector('.learn-illu__risk-node')
                const safeTrack = item.querySelector('.learn-illu__track.is-safe')
                const safeDot = item.querySelector('.learn-illu__safe-dot')
                const safeBadge = item.querySelector('.learn-illu__safe-badge')
                const safeCheck = item.querySelector('.learn-illu__safe-check')

                if(logs.length)
                {
                    tl.fromTo(logs,
                        { scaleY: 0, transformOrigin: 'bottom center' },
                        { scaleY: 1, duration: this._dur(0.32), stagger: 0.045, ease: 'power2.out', clearProps: 'transform' },
                        t0 + 0.06)
                }

                if(probe)
                {
                    tl.fromTo(probe,
                        { autoAlpha: 0 },
                        { autoAlpha: 1, duration: this._dur(0.28), ease: 'power1.out', clearProps: 'opacity,visibility' },
                        t0 + 0.14)
                }

                if(riskTrack)
                {
                    tl.fromTo(riskTrack,
                        { drawSVG: '0% 0%' },
                        { drawSVG: '0% 100%', duration: this._dur(0.28), ease: 'power2.out' },
                        t0 + 0.12)
                }

                if(riskNode)
                {
                    tl.fromTo(riskNode,
                        { autoAlpha: 0, scale: 0.5, svgOrigin: '52 44' },
                        { autoAlpha: 1, scale: 1, duration: this._dur(0.28), ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                        t0 + 0.28)
                }

                if(safeTrack)
                {
                    tl.fromTo(safeTrack,
                        { drawSVG: '0% 0%' },
                        { drawSVG: '0% 100%', duration: this._dur(0.42), ease: 'power2.out' },
                        t0 + 0.34)
                }

                if(safeDot)
                {
                    tl.fromTo(safeDot,
                        { autoAlpha: 0, scale: 0.4, svgOrigin: '104 34' },
                        { autoAlpha: 1, scale: 1, duration: this._dur(0.22), ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                        t0 + 0.5)
                }

                if(safeBadge)
                {
                    tl.fromTo(safeBadge,
                        { autoAlpha: 0, scale: 0.75, svgOrigin: '150 28' },
                        { autoAlpha: 1, scale: 1, duration: this._dur(0.3), ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
                        t0 + 0.62)
                }

                if(safeCheck)
                {
                    tl.fromTo(safeCheck,
                        { drawSVG: '0% 0%' },
                        { drawSVG: '0% 100%', duration: this._dur(0.26), ease: 'power2.out' },
                        t0 + 0.74)
                }
            }
        })
    }
}
