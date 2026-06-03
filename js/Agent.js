import * as THREE from 'https://unpkg.com/three/build/three.module.js';

export class Agent {

    constructor() {

        this.mesh = new THREE.Group();

        const material = new THREE.MeshStandardMaterial({
            color: 0xff8c00
        });

        // Cuerpo
        const body = new THREE.Mesh(
            new THREE.SphereGeometry(0.8, 16, 16),
            material
        );

        body.scale.set(2, 1, 1);
        this.mesh.add(body);

        // Cola
        const tail = new THREE.Mesh(
            new THREE.ConeGeometry(0.7, 1.2, 3),
            material
        );

        tail.rotation.z = Math.PI / 2;
        tail.position.x = -2;

        this.mesh.add(tail);

        // Aleta dorsal
        const fin = new THREE.Mesh(
            new THREE.ConeGeometry(0.25, 0.8, 3),
            material
        );

        fin.position.set(0, 0.7, 0);
        fin.rotation.x = Math.PI;

        this.mesh.add(fin);

        // Dirección aleatoria
        this.direction = new THREE.Vector3(
            Math.random() - 0.5,
            0,
            Math.random() - 0.5
        ).normalize();

        this.speed = 0.05 + Math.random() * 0.1;

        // Orientación inicial
        this.orient();
    }

    orient() {

        const target = this.mesh.position.clone().add(
            this.direction
        );

        this.mesh.lookAt(target);

        // Ajuste para que el hocico del pez
        // quede apuntando al movimiento
        this.mesh.rotateY(-Math.PI / 2);
    }

    update() {

        this.mesh.position.add(
            this.direction.clone().multiplyScalar(
                this.speed
            )
        );

        const limit = 20;

        if (
            this.mesh.position.x > limit ||
            this.mesh.position.x < -limit
        ) {
            this.direction.x *= -1;
        }

        if (
            this.mesh.position.z > limit ||
            this.mesh.position.z < -limit
        ) {
            this.direction.z *= -1;
        }

        this.orient();
    }
}