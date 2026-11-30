/**
 * Tasteful, lightweight 2D Canvas confetti system for the closing slide (Slide 20).
 *
 * Renders two depth planes (a calm background curtain behind the typography and a
 * sparse, gently parallaxed foreground layer that softens near the center text zone)
 * using TerraGuessr's dark-mode brand palette (lime, ivory, champagne gold, sage,
 * airy ocean).
 *
 * Only runs its requestAnimationFrame loop while the closing slide is mounted and
 * visible — zero CPU/GPU overhead on all other slides or during 3D exploration.
 */

const PALETTE = [
    { front: '#bae862', back: '#96c744', weight: 0.32 }, // TerraGuessr lime
    { front: '#f7f8fc', back: '#d4d9ea', weight: 0.24 }, // Crisp ivory
    { front: '#ebb054', back: '#c98e35', weight: 0.18 }, // Champagne gold
    { front: '#f4dc9e', back: '#d4ba78', weight: 0.10 }, // Pale gold
    { front: '#8fd175', back: '#6eb255', weight: 0.08 }, // Soft sage
    { front: '#84aef5', back: '#628cd4', weight: 0.08 }, // Airy ocean
]

const BACK_COUNT = 56
const FRONT_COUNT = 16

function pickColor()
{
    const r = Math.random()
    let acc = 0
    for(const entry of PALETTE)
    {
        acc += entry.weight
        if(r <= acc)
            return entry
    }
    return PALETTE[0]
}

function rand(min, max)
{
    return min + Math.random() * (max - min)
}

function clamp(value, min, max)
{
    return Math.min(Math.max(value, min), max)
}

function shuffle(array)
{
    for(let i = array.length - 1; i > 0; i--)
    {
        const j = Math.floor(Math.random() * (i + 1))
        const tmp = array[i]
        array[i] = array[j]
        array[j] = tmp
    }
    return array
}

export class ClosingConfetti
{
    constructor()
    {
        this.backCanvas = document.createElement('canvas')
        this.backCanvas.className = 'qa__confetti-canvas'
        this.backCanvas.setAttribute('aria-hidden', 'true')

        this.frontCanvas = document.createElement('canvas')
        this.frontCanvas.className = 'qa__confetti-canvas'
        this.frontCanvas.setAttribute('aria-hidden', 'true')

        this.backCtx = this.backCanvas.getContext('2d')
        this.frontCtx = this.frontCanvas.getContext('2d')

        this.backHost = null
        this.frontHost = null
        this.resizeObserver = null

        this.width = 0
        this.height = 0
        this.dpr = 1

        this.backParticles = []
        this.frontParticles = []

        this.active = false
        this.rafId = null
        this.lastTime = 0
        this.elapsed = 0
        this.reducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    }

    setReducedMotion(reduced)
    {
        this.reducedMotion = !!reduced
        if(this.reducedMotion)
        {
            this._stopLoop()
            if(this.active && this.width > 0 && this.height > 0)
                this._render()
        }
        else if(this.active)
        {
            this._startLoop()
        }
    }

    mount(backHost, frontHost)
    {
        if(!backHost || !frontHost)
            return

        this.backHost = backHost
        this.frontHost = frontHost

        if(this.backCanvas.parentElement !== backHost)
            backHost.appendChild(this.backCanvas)
        if(this.frontCanvas.parentElement !== frontHost)
            frontHost.appendChild(this.frontCanvas)

        if(this.resizeObserver)
            this.resizeObserver.disconnect()

        this.resizeObserver = new ResizeObserver(() => this._syncSize())
        this.resizeObserver.observe(backHost)

        this._syncSize(true)
        this.setActive(true)
    }

    unmount()
    {
        this.setActive(false)

        if(this.resizeObserver)
        {
            this.resizeObserver.disconnect()
            this.resizeObserver = null
        }

        if(this.backCanvas.parentElement)
            this.backCanvas.parentElement.removeChild(this.backCanvas)
        if(this.frontCanvas.parentElement)
            this.frontCanvas.parentElement.removeChild(this.frontCanvas)

        this.backHost = null
        this.frontHost = null
    }

    setActive(active)
    {
        this.active = !!active && !!this.backHost && !!this.frontHost

        if(!this.active)
        {
            this._stopLoop()
            return
        }

        this._syncSize()
        this._render()

        if(!this.reducedMotion)
            this._startLoop()
    }

    _syncSize(forceSeed = false)
    {
        if(!this.backHost)
            return

        const rect = this.backHost.getBoundingClientRect()
        const width = Math.max(1, Math.round(rect.width))
        const height = Math.max(1, Math.round(rect.height))
        const dpr = Math.min(window.devicePixelRatio || 1, 2)

        const sizeChanged = width !== this.width || height !== this.height || dpr !== this.dpr
        const prevWidth = this.width
        const prevHeight = this.height

        this.width = width
        this.height = height
        this.dpr = dpr

        if(sizeChanged)
        {
            for(const canvas of [ this.backCanvas, this.frontCanvas ])
            {
                canvas.width = Math.round(width * dpr)
                canvas.height = Math.round(height * dpr)
            }
        }

        if(forceSeed || this.backParticles.length === 0)
        {
            this.elapsed = 0
            this.backParticles = this._seedLayer(BACK_COUNT, 'back')
            this.frontParticles = this._seedLayer(FRONT_COUNT, 'front')
        }
        else if(sizeChanged && prevWidth > 0 && prevHeight > 0)
        {
            const sx = width / prevWidth
            const sy = height / prevHeight
            for(const p of [ ...this.backParticles, ...this.frontParticles ])
            {
                p.baseX *= sx
                p.y *= sy
            }
        }

        if(this.active)
            this._render()
    }

    _seedLayer(count, layer)
    {
        const yIndices = shuffle(Array.from({ length: count }, (_, i) => i))
        const particles = []

        for(let i = 0; i < count; i++)
        {
            const xFrac = (i + rand(0.12, 0.88)) / count
            const yFrac = (yIndices[i] + rand(0.1, 0.9)) / count
            particles.push(this._createParticle(layer, xFrac * this.width, yFrac * (this.height + 40) - 20))
        }

        return particles
    }

    _createParticle(layer, x, y)
    {
        const isFront = layer === 'front'
        const scale = clamp(this.width / 1440, 0.8, 1.25)
        const isSquare = !isFront && Math.random() < 0.2
        const w = (isFront ? rand(12, 18) : rand(8, 13.5)) * scale
        const h = isSquare ? w * rand(0.76, 0.9) : w * rand(0.38, 0.54)

        return {
            color: pickColor(),
            baseX: x,
            y,
            w,
            h,
            vy: (isFront ? rand(48, 74) : rand(28, 52)) * scale,
            vx: rand(-7, 9) * scale,
            swayAmp: (isFront ? rand(20, 38) : rand(14, 30)) * scale,
            swaySpeed: isFront ? rand(0.55, 1.0) : rand(0.45, 0.9),
            swayPhase: rand(0, Math.PI * 2),
            rotation: rand(0, Math.PI * 2),
            spinSpeed: rand(-1.15, 1.15),
            tilt: rand(0, Math.PI * 2),
            tiltSpeed: isFront ? rand(1.45, 2.55) : rand(1.25, 2.35),
            alpha: isFront ? rand(0.58, 0.86) : rand(0.42, 0.76),
        }
    }

    _resetParticleToTop(p, layer)
    {
        const fresh = this._createParticle(layer, rand(0, this.width), -rand(16, 48))
        Object.assign(p, fresh)
    }

    _startLoop()
    {
        if(this.rafId !== null)
            return

        this.lastTime = performance.now()
        const tick = (now) =>
        {
            if(!this.active || this.reducedMotion)
            {
                this.rafId = null
                return
            }

            const dt = Math.min((now - this.lastTime) * 0.001, 0.05)
            this.lastTime = now
            this.elapsed += dt

            this._stepLayer(this.backParticles, 'back', dt)
            this._stepLayer(this.frontParticles, 'front', dt)
            this._render()

            this.rafId = window.requestAnimationFrame(tick)
        }

        this.rafId = window.requestAnimationFrame(tick)
    }

    _stopLoop()
    {
        if(this.rafId !== null)
        {
            window.cancelAnimationFrame(this.rafId)
            this.rafId = null
        }
    }

    _stepLayer(particles, layer, dt)
    {
        const margin = 36
        for(const p of particles)
        {
            p.y += p.vy * dt
            p.baseX += p.vx * dt
            p.rotation += p.spinSpeed * dt
            p.tilt += p.tiltSpeed * dt

            if(p.baseX < -margin)
                p.baseX = this.width + margin * 0.6
            else if(p.baseX > this.width + margin)
                p.baseX = -margin * 0.6

            if(p.y > this.height + margin)
                this._resetParticleToTop(p, layer)
        }
    }

    _render()
    {
        this._renderLayer(this.backCtx, this.backParticles, false)
        this._renderLayer(this.frontCtx, this.frontParticles, true)
    }

    _renderLayer(ctx, particles, softenCenter)
    {
        if(!ctx || this.width <= 0 || this.height <= 0)
            return

        ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0)
        ctx.clearRect(0, 0, this.width, this.height)

        const topFade = this.height * 0.06
        const bottomFadeStart = this.height * 0.90
        const bottomFadeSpan = this.height * 0.12
        const cx = this.width * 0.5
        const cy = this.height * 0.5
        const safeRx = this.width * 0.30
        const safeRy = this.height * 0.22

        for(const p of particles)
        {
            const x = p.baseX + Math.sin(this.elapsed * p.swaySpeed + p.swayPhase) * p.swayAmp
            const y = p.y

            // Seamless vertical entry & exit fade
            let edgeAlpha = 1
            if(y < topFade)
                edgeAlpha = clamp((y + 20) / (topFade + 20), 0, 1)
            else if(y > bottomFadeStart)
                edgeAlpha = clamp(1 - (y - bottomFadeStart) / bottomFadeSpan, 0, 1)

            if(edgeAlpha <= 0.005)
                continue

            // Softly attenuate foreground pieces near the central text so legibility stays crisp
            let centerAtten = 1
            if(softenCenter)
            {
                const dx = (x - cx) / safeRx
                const dy = (y - cy) / safeRy
                const distSq = dx * dx + dy * dy
                if(distSq < 1)
                {
                    const t = clamp(distSq, 0, 1)
                    centerAtten = 0.20 + 0.80 * t * t
                }
            }

            const flip = Math.cos(p.tilt)
            const scaleY = Math.abs(flip) * 0.88 + 0.12
            const fill = flip >= 0 ? p.color.front : p.color.back
            const finalAlpha = p.alpha * edgeAlpha * centerAtten * (this.reducedMotion ? 0.65 : 1)

            ctx.save()
            ctx.translate(x, y)
            ctx.rotate(p.rotation)
            ctx.scale(1, scaleY)
            ctx.globalAlpha = finalAlpha
            ctx.fillStyle = fill
            ctx.fillRect(-p.w * 0.5, -p.h * 0.5, p.w, p.h)
            ctx.restore()
        }
    }
}
