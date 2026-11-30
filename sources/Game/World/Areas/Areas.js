import * as THREE from 'three/webgpu'
import { Game } from '../../Game.js'
import { Area } from './Area.js'
import { STATIONS } from '../../Presentation/PresentationStations.js'

export class Areas
{
    constructor()
    {
        this.game = Game.getInstance()

        const model = [...this.game.resources.areasModel.scene.children]

        for(const child of model)
        {
            // PresentationStations.js is the single source of truth for where
            // each station zone actually sits in the world - it no longer
            // mirrors the as-authored areas.glb transform. Moving the zone
            // root here (before Area's constructor reads it) drags every one
            // of its baked props/fences/colliders along rigidly, since
            // Area.setObjects() positions each child as
            // child.position + this.model.position.
            const station = STATIONS[child.name]
            if(station)
            {
                child.position.x = station.center.x
                child.position.z = station.center.z
            }

            const area = new Area(child)
            this[child.name] = area
        }

        // Synthesize area anchors for stations defined purely in
        // PresentationStations.js without a baked group in areas.glb.
        for(const [ id, station ] of Object.entries(STATIONS))
        {
            if(this[id])
                continue

            const group = new THREE.Group()
            group.name = id
            group.position.set(station.center.x, 0, station.center.z)
            this[id] = new Area(group)
        }
    }
}
