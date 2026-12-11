import * as THREE from 'three'
import { Timer } from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

export type Phase = 'patrol' | 'hover' | 'scan' | 'alert'

export interface PhaseInfo {
  phase: Phase
  scanProgress: number
}

const CYCLE = 16
const PATROL_END = 7
const HOVER_END = 8.5
const SCAN_END = 12
void 15.5 // ALERT_END — reserved for future animation phase

export class UAVTwinScene {
  private scene: THREE.Scene
  private camera: THREE.PerspectiveCamera
  private renderer: THREE.WebGLRenderer
  private controls: OrbitControls
  private drone: THREE.Group
  private droneMat: THREE.MeshStandardMaterial
  private scanRings: THREE.Mesh[]
  private animId = 0
  private timer = new Timer()
  private container: HTMLDivElement
  private onResize: () => void
  private onPhaseChange: (info: PhaseInfo) => void

  constructor(container: HTMLDivElement, onPhaseChange: (info: PhaseInfo) => void) {
    this.container = container
    this.onPhaseChange = onPhaseChange

    const w = container.clientWidth
    const h = container.clientHeight

    this.scene = new THREE.Scene()
    this.scene.background = new THREE.Color(0x050a14)
    this.scene.fog = new THREE.Fog(0x050a14, 28, 55)

    this.camera = new THREE.PerspectiveCamera(55, w / h, 0.1, 200)
    this.camera.position.set(16, 10, 16)
    this.camera.lookAt(0, 0, 0)

    this.renderer = new THREE.WebGLRenderer({ antialias: true })
    this.renderer.setSize(w, h)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFShadowMap
    container.appendChild(this.renderer.domElement)

    this.controls = new OrbitControls(this.camera, this.renderer.domElement)
    this.controls.enableDamping = true
    this.controls.dampingFactor = 0.05
    this.controls.minDistance = 8
    this.controls.maxDistance = 45
    this.controls.maxPolarAngle = Math.PI / 2.1
    this.controls.target.set(0, 1, 0)
    this.controls.update()

    this.buildEnvironment()
    this.buildFacility()

    const { group, mat } = this.buildDrone()
    this.drone = group
    this.droneMat = mat
    this.scene.add(this.drone)

    this.scanRings = this.buildScanRings()
    this.scanRings.forEach((r) => this.scene.add(r))

    this.onResize = () => {
      const nw = container.clientWidth
      const nh = container.clientHeight
      this.camera.aspect = nw / nh
      this.camera.updateProjectionMatrix()
      this.renderer.setSize(nw, nh)
    }
    window.addEventListener('resize', this.onResize)
  }

  private buildEnvironment() {
    this.scene.add(new THREE.AmbientLight(0x334466, 2.5))

    const key = new THREE.PointLight(0x4488ff, 4, 35)
    key.position.set(10, 15, 10)
    key.castShadow = true
    this.scene.add(key)

    const fill = new THREE.PointLight(0x06b6d4, 2, 25)
    fill.position.set(-8, 8, -5)
    this.scene.add(fill)

    const grid = new THREE.GridHelper(32, 32, 0x1e293b, 0x0f172a)
    this.scene.add(grid)

    const groundGeo = new THREE.PlaneGeometry(32, 32)
    const groundMat = new THREE.MeshStandardMaterial({ color: 0x0a1428, roughness: 1 })
    const ground = new THREE.Mesh(groundGeo, groundMat)
    ground.rotation.x = -Math.PI / 2
    ground.position.y = -0.02
    ground.receiveShadow = true
    this.scene.add(ground)
  }

  private buildFacility() {
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.7, metalness: 0.3 })
    const wireMat = new THREE.LineBasicMaterial({ color: 0x3b82f6 })
    const cyanWire = new THREE.LineBasicMaterial({ color: 0x06b6d4 })

    const addBox = (x: number, y: number, z: number, w: number, h: number, d: number) => {
      const geo = new THREE.BoxGeometry(w, h, d)
      const mesh = new THREE.Mesh(geo, bodyMat)
      mesh.position.set(x, y, z)
      mesh.castShadow = true
      mesh.receiveShadow = true
      this.scene.add(mesh)
      const wire = new THREE.LineSegments(new THREE.EdgesGeometry(geo), wireMat)
      wire.position.copy(mesh.position)
      this.scene.add(wire)
    }

    const addCyl = (x: number, y: number, z: number, r: number, h: number, wire = cyanWire) => {
      const geo = new THREE.CylinderGeometry(r, r, h, 16)
      const mesh = new THREE.Mesh(geo, bodyMat)
      mesh.position.set(x, y, z)
      mesh.castShadow = true
      this.scene.add(mesh)
      const w = new THREE.LineSegments(new THREE.EdgesGeometry(geo), wire)
      w.position.copy(mesh.position)
      this.scene.add(w)
    }

    // Main buildings
    addBox(-2, 0.85, -1, 4.5, 1.7, 3.2)
    addBox(2.8, 0.65, 0.5, 2.8, 1.3, 2.4)
    addBox(-3.2, 0.5, 2.8, 3.2, 1.0, 2.2)
    addBox(0.5, 0.4, 3.5, 2.5, 0.8, 1.8)

    // Industrial equipment
    addCyl(1.8, 1.5, -4, 0.75, 3.0)
    addCyl(-0.6, 2.4, -3.2, 0.3, 4.8)
    addCyl(3.8, 0.9, -2.2, 0.55, 1.8)
    addCyl(-4.5, 0.6, 0, 0.4, 1.2)

    // Fence line
    for (let i = -5; i <= 5; i += 2.5) {
      addCyl(i, 0.55, 5.5, 0.06, 1.1, wireMat)
      addCyl(i, 0.55, -5.5, 0.06, 1.1, wireMat)
      addCyl(5.5, 0.55, i, 0.06, 1.1, wireMat)
      addCyl(-5.5, 0.55, i, 0.06, 1.1, wireMat)
    }
  }

  private buildDrone(): { group: THREE.Group; mat: THREE.MeshStandardMaterial } {
    const group = new THREE.Group()

    const mat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.4,
      roughness: 0.3,
      metalness: 0.7,
    })

    const bodyGeo = new THREE.BoxGeometry(0.5, 0.14, 0.5)
    const body = new THREE.Mesh(bodyGeo, mat)
    group.add(body)

    const bodyWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(bodyGeo),
      new THREE.LineBasicMaterial({ color: 0x38bdf8 })
    )
    group.add(bodyWire)

    const armMat = new THREE.MeshStandardMaterial({ color: 0x1e40af, roughness: 0.6 })
    const propMat = new THREE.MeshStandardMaterial({
      color: 0x93c5fd,
      transparent: true,
      opacity: 0.65,
      roughness: 0.2,
    })

    const positions: [number, number, number][] = [
      [0.42, 0, 0.42],
      [-0.42, 0, 0.42],
      [0.42, 0, -0.42],
      [-0.42, 0, -0.42],
    ]

    positions.forEach(([ax, , az]) => {
      const armGeo = new THREE.BoxGeometry(0.42, 0.04, 0.04)
      const arm = new THREE.Mesh(armGeo, armMat)
      arm.position.set(ax * 0.5, 0, az * 0.5)
      arm.rotation.y = Math.atan2(az, ax)
      group.add(arm)

      const propGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.025, 8)
      const prop = new THREE.Mesh(propGeo, propMat)
      prop.position.set(ax, 0.1, az)
      group.add(prop)
    })

    // Drone light
    const light = new THREE.PointLight(0x0ea5e9, 1.5, 4)
    group.add(light)

    return { group, mat }
  }

  private buildScanRings(): THREE.Mesh[] {
    return [0, 0.4, 0.8].map((offset) => {
      const geo = new THREE.TorusGeometry(1, 0.025, 8, 48)
      const mat = new THREE.MeshBasicMaterial({
        color: 0x00ffcc,
        transparent: true,
        opacity: 0,
      })
      const ring = new THREE.Mesh(geo, mat)
      ring.rotation.x = Math.PI / 2
      ring.userData.offset = offset
      return ring
    })
  }

  start() {
    const loop = (timestamp: number) => {
      this.animId = requestAnimationFrame(loop)
      this.timer.update(timestamp)
      const elapsed = this.timer.getElapsed()
      const t = elapsed % CYCLE
      this.tick(t, elapsed)
      this.controls.update()
      this.renderer.render(this.scene, this.camera)
    }
    requestAnimationFrame(loop)
  }

  private tick(t: number, elapsed: number) {
    if (t < PATROL_END) {
      const angle = (t / PATROL_END) * Math.PI * 2
      this.drone.position.set(
        Math.cos(angle) * 6.5,
        3.6 + Math.sin(elapsed * 2.5) * 0.18,
        Math.sin(angle) * 4.5
      )
      this.drone.rotation.y = -angle + Math.PI / 2
      this.droneMat.color.setHex(0x0ea5e9)
      this.droneMat.emissive.setHex(0x0ea5e9)
      this.droneMat.emissiveIntensity = 0.4
      this.hideScanRings()
      this.onPhaseChange({ phase: 'patrol', scanProgress: 0 })
    } else if (t < HOVER_END) {
      const p = (t - PATROL_END) / (HOVER_END - PATROL_END)
      const startX = Math.cos(Math.PI * 2) * 6.5
      this.drone.position.set(
        startX * (1 - p),
        3.6 + Math.sin(elapsed * 3) * 0.1,
        0
      )
      this.hideScanRings()
      this.onPhaseChange({ phase: 'hover', scanProgress: 0 })
    } else if (t < SCAN_END) {
      const scanProgress = (t - HOVER_END) / (SCAN_END - HOVER_END)
      const p = Math.min(1, scanProgress * 2)
      this.drone.position.set(
        6.5 * (1 - p),
        4.0 + Math.sin(elapsed * 4) * 0.06,
        0
      )
      this.drone.rotation.y = elapsed * 1.5
      this.updateScanRings(this.drone.position, elapsed, 0x00ffcc, scanProgress)
      this.onPhaseChange({ phase: 'scan', scanProgress })
    } else {
      const pulse = (Math.sin(elapsed * 8) + 1) * 0.5
      this.drone.position.set(0, 4.0 + pulse * 0.25, 0)
      this.droneMat.color.setHex(0xef4444)
      this.droneMat.emissive.setHex(0xef4444)
      this.droneMat.emissiveIntensity = 0.4 + pulse * 0.6
      this.updateScanRings(this.drone.position, elapsed, 0xef4444, 1)
      this.onPhaseChange({ phase: 'alert', scanProgress: 1 })
    }
  }

  private hideScanRings() {
    this.scanRings.forEach((r) => {
      ;(r.material as THREE.MeshBasicMaterial).opacity = 0
    })
  }

  private updateScanRings(center: THREE.Vector3, elapsed: number, color: number, intensity: number) {
    this.scanRings.forEach((ring) => {
      const offset = ring.userData.offset as number
      const phase = ((elapsed * 0.6 + offset) % 1)
      const scale = 0.5 + phase * 4
      ring.position.set(center.x, center.y - 0.5, center.z)
      ring.scale.set(scale, scale, scale)
      const mat = ring.material as THREE.MeshBasicMaterial
      mat.color.setHex(color)
      mat.opacity = (1 - phase) * 0.6 * intensity
    })
  }

  dispose() {
    cancelAnimationFrame(this.animId)
    window.removeEventListener('resize', this.onResize)
    this.controls.dispose()
    this.renderer.dispose()
    if (this.container.contains(this.renderer.domElement)) {
      this.container.removeChild(this.renderer.domElement)
    }
  }
}
