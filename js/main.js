import * as THREE from 'https://unpkg.com/three/build/three.module.js';
import { Agent } from './Agent.js';

// ESCENA
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b3d91);

// CAMARA
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.set(0, 15, 25);
camera.lookAt(0, 0, 0);

// RENDERER
const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

document.body.appendChild(
    renderer.domElement
);

// LUZ AMBIENTAL
const ambientLight = new THREE.AmbientLight(
    0xffffff,
    1
);

scene.add(ambientLight);

// LUZ DIRECCIONAL
const directionalLight =
    new THREE.DirectionalLight(
        0xffffff,
        2
    );

directionalLight.position.set(
    10,
    20,
    10
);

scene.add(directionalLight);

// SUELO
const groundGeometry =
    new THREE.PlaneGeometry(
        50,
        50
    );

const groundMaterial = new THREE.MeshStandardMaterial({
    color: 0x1e90ff,
    transparent: true,
    opacity: 0.8
});

const ground = new THREE.Mesh(
    groundGeometry,
    groundMaterial
);

ground.rotation.x = -Math.PI / 2;

scene.add(ground);

// CUADRICULA
const gridHelper =
    new THREE.GridHelper(
        50,
        50
    );

scene.add(gridHelper);

// AGENTES
const agents = [];

for (let i = 0; i < 5; i++) {

    const agent = new Agent();

    agent.mesh.position.set(
        Math.random() * 30 - 15,
        0,
        Math.random() * 30 - 15
    );

    scene.add(
        agent.mesh
    );

    agents.push(agent);
}

// ANIMACION
function animate() {

    requestAnimationFrame(
        animate
    );

    for (const agent of agents) {
        agent.update();
    }

    renderer.render(
        scene,
        camera
    );
}

animate();

// RESIZE
window.addEventListener(
    'resize',
    () => {

        camera.aspect =
            window.innerWidth /
            window.innerHeight;

        camera.updateProjectionMatrix();

        renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );
    }
);