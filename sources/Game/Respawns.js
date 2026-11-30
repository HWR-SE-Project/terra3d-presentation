import * as THREE from 'three/webgpu'
import { Game } from './Game.js'
import { STATIONS } from './Presentation/PresentationStations.js'

export class Respawns
{
    constructor(defaultName = 'landing')
    {
        this.game = Game.getInstance()
        this.defaultName = defaultName

        this.setItems()
    }

    setItems()
    {
        this.items = new Map()

        for(const child of this.game.resources.respawnsReferencesModel.scene.children)
        {
            child.rotation.reorder('YXZ')

            let name = child.name.replace(/^respawn(.+)$/i, '$1')

            name = name.charAt(0).toLowerCase() + name.slice(1)

            // For the four station respawns, PresentationStations.js (not the
            // baked static/respawns.glb transform) is the source of truth -
            // see Areas.js. The baked rotation still reads correctly though:
            // it points from the old respawn point towards that zone's
            // landmark, and a pure translation never changes that direction.
            const station = STATIONS[name]

            const item = {
                name: name,
                position: new THREE.Vector3(
                    station ? station.standPoint.x : child.position.x,
                    4,
                    station ? station.standPoint.z : child.position.z
                ),
                rotation: child.rotation.y
            }

            this.items.set(name, item)
        }

        // Ensure every presentation station has a respawn/fast-travel anchor
        // even when not baked into static/respawns/respawnsReferences.glb.
        for(const [ name, station ] of Object.entries(STATIONS))
        {
            if(this.items.has(name))
                continue

            this.items.set(name, {
                name,
                position: new THREE.Vector3(station.standPoint.x, 4, station.standPoint.z),
                rotation: station.facingYRotation,
            })
        }
    }

    getByName(name)
    {
        return this.items.get(name)
    }

    getDefault()
    {
        return this.items.get(this.defaultName)
    }

    getClosest(position)
    {
        let closestItem = null
        let closestDistance = Infinity

        this.items.forEach((item) =>
        {
            const distance = Math.hypot(item.position.x - position.x, item.position.z - position.z)

            if(distance < closestDistance)
            {
                closestDistance = distance
                closestItem = item
            }
        })

        return closestItem
    }
}