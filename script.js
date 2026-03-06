const scene = new THREE.Scene()

const camera = new THREE.PerspectiveCamera(
75,
window.innerWidth / window.innerHeight,
0.1,
1000
)

const renderer = new THREE.WebGLRenderer({
canvas: document.querySelector('#bg'),
antialias:true
})

renderer.setSize(window.innerWidth, window.innerHeight)
renderer.setPixelRatio(window.devicePixelRatio)

camera.position.setZ(60)


// LIGHT (SUN LIGHT)
const sunLight = new THREE.PointLight(0xffffff,2)
scene.add(sunLight)


// STAR FIELD
function addStar(){

const geometry = new THREE.SphereGeometry(0.25,24,24)
const material = new THREE.MeshStandardMaterial({color:0xffffff})

const star = new THREE.Mesh(geometry,material)

const [x,y,z] = Array(3).fill().map(()=>THREE.MathUtils.randFloatSpread(400))

star.position.set(x,y,z)

scene.add(star)

}

Array(2000).fill().forEach(addStar)



// TEXTURE LOADER
const loader = new THREE.TextureLoader()


// SUN
const sunTexture = loader.load("https://threejsfundamentals.org/threejs/resources/images/sun.jpg")

const sun = new THREE.Mesh(
new THREE.SphereGeometry(10,64,64),
new THREE.MeshBasicMaterial({map:sunTexture})
)

scene.add(sun)



// EARTH
const earthTexture = loader.load("https://threejsfundamentals.org/threejs/resources/images/earth.jpg")

const earth = new THREE.Mesh(
new THREE.SphereGeometry(4,64,64),
new THREE.MeshStandardMaterial({map:earthTexture})
)

scene.add(earth)



// MOON
const moonTexture = loader.load("https://threejsfundamentals.org/threejs/resources/images/moon.jpg")

const moon = new THREE.Mesh(
new THREE.SphereGeometry(1.2,32,32),
new THREE.MeshStandardMaterial({map:moonTexture})
)

scene.add(moon)



// SATURN
const saturnTexture = loader.load("https://threejsfundamentals.org/threejs/resources/images/saturn.jpg")

const saturn = new THREE.Mesh(
new THREE.SphereGeometry(6,64,64),
new THREE.MeshStandardMaterial({map:saturnTexture})
)

scene.add(saturn)



// SATURN RING
const ringGeometry = new THREE.RingGeometry(8,12,64)

const ringMaterial = new THREE.MeshBasicMaterial({
color:0xaaaaaa,
side:THREE.DoubleSide
})

const ring = new THREE.Mesh(ringGeometry,ringMaterial)

ring.rotation.x = Math.PI/2

saturn.add(ring)



// ORBIT VARIABLES
let earthOrbit = 25
let moonOrbit = 6
let saturnOrbit = 45



// MOUSE INTERACTION
document.addEventListener("mousemove",(e)=>{

const x = (e.clientX/window.innerWidth)*2 -1
const y = -(e.clientY/window.innerHeight)*2 +1

camera.position.x = x*10
camera.position.y = y*5

})



// ANIMATION
function animate(){

requestAnimationFrame(animate)

let time = Date.now()*0.0005

sun.rotation.y += 0.002

earth.position.x = Math.cos(time)*earthOrbit
earth.position.z = Math.sin(time)*earthOrbit

earth.rotation.y += 0.02


moon.position.x = earth.position.x + Math.cos(time*3)*moonOrbit
moon.position.z = earth.position.z + Math.sin(time*3)*moonOrbit

moon.rotation.y += 0.01


saturn.position.x = Math.cos(time*0.5)*saturnOrbit
saturn.position.z = Math.sin(time*0.5)*saturnOrbit

saturn.rotation.y += 0.01


renderer.render(scene,camera)

}

animate()