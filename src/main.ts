import './style.css'
import * as THREE from 'three'
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js'
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js'

// --- orientation / state logic ---
function isLandscape() {
  return window.innerWidth > window.innerHeight
}

function updateState() {
  // Don't override immersive state
  if (document.body.dataset.state === 'immersive') return
  document.body.dataset.state = isLandscape() ? 'landscape' : 'portrait'
}

function resizeRenderer() {
  // Use visualViewport for better iOS support
  const width = window.visualViewport?.width || window.innerWidth
  const height = window.visualViewport?.height || window.innerHeight
  
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setSize(width, height)
  camera.aspect = width / height
  camera.updateProjectionMatrix()
}

// Also listen to visualViewport resize on iOS
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', resizeRenderer)
}

// Add iOS detection helper
function isIOS() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream
}

// Create audio element (place this with your other setup code, before the click handler)
const audio = new Audio('./cottage.mp3') // Adjust path to your MP3
audio.loop = true // Optional: loop the music
audio.volume = 0.5 // Optional: adjust volume (0.0 to 1.0)

document.addEventListener('click', () => {
if (document.body.dataset.state === 'landscape') {
    document.body.dataset.state = 'immersive'
    
    // Play audio
    audio.play().catch((err) => {
      console.error('Audio playback failed:', err)
    })
    
    // Handle fullscreen differently for iOS
    if (isIOS()) {
      // iOS: Just resize, no fullscreen API
      resizeRenderer()
      
      // Optional: Try to lock orientation on iOS (requires HTTPS)
      if (screen.orientation && (screen.orientation as any).lock) {
        (screen.orientation as any).lock('landscape').catch(() => {
          console.log('Orientation lock not supported')
        })
      }
    } else {
      // Non-iOS: Use fullscreen API
      const fsPromise = document.documentElement.requestFullscreen?.()
      
      fsPromise?.then(() => {
        setTimeout(resizeRenderer, 300)
      }).catch((err) => {
        console.error('Fullscreen failed:', err)
      })
    }
  }
})


window.addEventListener('resize', updateState)
window.addEventListener('orientationchange', updateState)
updateState()

// --- Three.js placeholder ---
const canvas = document.getElementById('scene') as HTMLCanvasElement

// Create canvas texture for radial gradient background
function createRadialGradientTexture() {
  const canvas = document.createElement('canvas')
  const size = 2048 // Texture resolution
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!
  
  // Create radial gradient from center
  const gradient = ctx.createRadialGradient(
    size / 2, size / 2, size * 0.1,           // Inner circle (center)
    size, size, size     // Outer circle (edge)
  )
  
  // Gradient colors: intense ruby red center -> indianred edges
  gradient.addColorStop(0, '#9B111E')    // Ruby red center
  gradient.addColorStop(0.8, '#CD5C5C')    // Indian red edges
  
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, size, size)
  
  // Add grain/noise
  const imageData = ctx.getImageData(0, 0, size, size)
  const pixels = imageData.data
  
  for (let i = 0; i < pixels.length; i += 4) {
    // Add random noise to RGB channels
    const noise = (Math.random() - 0.5) * 5 // Adjust 30 for more/less grain
    pixels[i] += noise     // R
    pixels[i + 1] += noise // G
    pixels[i + 2] += noise // B
  }
  
  ctx.putImageData(imageData, 0, 0)
  
  const texture = new THREE.CanvasTexture(canvas)
  return texture
}

const scene = new THREE.Scene()
scene.background = createRadialGradientTexture()
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  100
)
camera.position.z = 5
camera.position.y = 0
camera.position.x = 0

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
renderer.setSize(window.innerWidth, window.innerHeight)
// Set output encoding / color space in a backwards-compatible way
if ((renderer as any).outputEncoding !== undefined && (THREE as any).sRGBEncoding !== undefined) {
  (renderer as any).outputEncoding = (THREE as any).sRGBEncoding
} else if ((renderer as any).outputColorSpace !== undefined && (THREE as any).SRGBColorSpace !== undefined) {
  (renderer as any).outputColorSpace = (THREE as any).SRGBColorSpace
}
// Tone mapping (guarded so older/newer three.js builds won't error)
if ((THREE as any).ACESFilmicToneMapping !== undefined && (renderer as any).toneMapping !== undefined) {
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.0
}

// Create a 2D heart shape and extrude it to make a 3D heart
const heartShape = new THREE.Shape();
heartShape.moveTo( 25, 25 );
heartShape.bezierCurveTo( 25, 25, 20, 0, 0, 0 );
heartShape.bezierCurveTo( - 30, 0, - 30, 35, - 30, 35 );
heartShape.bezierCurveTo( - 30, 55, - 10, 77, 25, 95 );
heartShape.bezierCurveTo( 60, 77, 80, 55, 80, 35 );
heartShape.bezierCurveTo( 80, 35, 80, 0, 50, 0 );
heartShape.bezierCurveTo( 35, 0, 25, 25, 25, 25 );
const extrudeSettings = {
	depth: 8,
	bevelEnabled: true,
	bevelSegments: 2,
	steps: 2,
	bevelSize: 4,
	bevelThickness: 4
};
const geometry = new THREE.ExtrudeGeometry( heartShape, extrudeSettings );
// Center the geometry
geometry.center()

const material = new THREE.MeshStandardMaterial({
  color: 0xDC143C,
  emissive: 0x220000,
  emissiveIntensity: 0.35,
  roughness: 0.25,
  metalness: 0.05
})

const mesh = new THREE.Mesh(geometry, material)

// Scale the heart down to fit the camera/view
mesh.scale.set(0.03, 0.03, 0.03)
scene.add(mesh)

const light = new THREE.PointLight(0xffffff, 0.8)
light.position.set(5, 5, 5)
scene.add(light)

// Add a subtle ambient light so materials are visible even when direct light
const ambient = new THREE.AmbientLight(0xffffff, 0.5)
scene.add(ambient)

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.6)
directionalLight.position.set(-3, 3, 2)
scene.add(directionalLight)

// Create text that orbits the heart
const textGroup = new THREE.Group()
scene.add(textGroup)

const fontLoader = new FontLoader()
fontLoader.load('./node_modules/three/examples/fonts/helvetiker_bold.typeface.json', (font) => {
  console.log('Font loaded successfully')
  
  const text = 'Will you be my Valentine? '
  const textMaterial = new THREE.MeshStandardMaterial({
    color: 'azure',
    emissive: 0x4682B4,
    emissiveIntensity: 0.4,
    roughness: 0.7,
    metalness: 0.3
  })
  
  // Create a circular path for the text
  const radius = 2
  const angleStep = (Math.PI * 2) / text.length
  
  // Create individual character meshes positioned along a circle
  for (let i = 0; i < text.length; i++) {
    const char = text[(text.length - (i + 1))]
    const charGeometry = new TextGeometry(char, {
      font: font,
      size: 0.20,
      depth: 0.04,
      curveSegments: 8,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.01,
      bevelSegments: 3
    })
    
    charGeometry.center()
    const charMesh = new THREE.Mesh(charGeometry, textMaterial)
    
    // Position character along circular path
    const angle = angleStep * i
    charMesh.position.x = Math.cos(angle) * radius
    charMesh.position.y = 0
    charMesh.position.z = Math.sin(angle) * radius
    
    // Rotate character to face outward from circle
    // charMesh.rotation.x = Math.PI * 1.5
    charMesh.rotation.y = -angle + Math.PI/2

    textGroup.add(charMesh)
  }
  
  console.log('Text mesh added to scene')
}, undefined, (error) => {
  console.error('Font loading failed:', error)
})

// Setup clock
const clock = new THREE.Clock

function animate() {
  requestAnimationFrame(animate)
    // Flip the heart upright (was upside-down) and give a small tilt
    mesh.rotation.x = Math.PI
    mesh.rotation.y += Math.PI * 0.004
    // Rotate the text around the vertical axis
    textGroup.rotation.y -= Math.PI * 0.002
    // Bounce text group letters
    const time = clock.getElapsedTime();
    const speed = 2;
    const height = 0.2
    textGroup.children.forEach((letter, index) => {
      const offset = (index / textGroup.children.length) * Math.PI * 2;
      letter.position.y = Math.abs(Math.sin(time * speed + offset)) * height
    });

  renderer.render(scene, camera)

    camera.lookAt(0, 0, 0)
    camera.updateProjectionMatrix()
}

animate()

