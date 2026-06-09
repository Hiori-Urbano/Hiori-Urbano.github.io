/**
 * hero-scene.js
 * Three.js Particle and Wireframe Scene for Hero Section
 */
import * as THREE from 'three';

let scene, camera, renderer, particles;
let animationId;

function init() {
    const container = document.getElementById('hero-canvas-container');
    if (!container) return;

    // Setup
    scene = new THREE.Scene();
    
    // Camera
    camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.z = 50;

    // Renderer
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Particles (Nodes)
    const geometry = new THREE.BufferGeometry();
    const particlesCount = 300;
    const posArray = new Float32Array(particlesCount * 3);
    
    for(let i = 0; i < particlesCount * 3; i++) {
        // Spread particles across a wide area
        posArray[i] = (Math.random() - 0.5) * 150;
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    const material = new THREE.PointsMaterial({
        size: 0.5,
        color: 0x33A8FF, // Electric Blue
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });
    
    particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Add some subtle floating wireframe cubes to represent UI structure
    for(let i=0; i<5; i++) {
        const boxGeo = new THREE.BoxGeometry(5, 5, 5);
        const edges = new THREE.EdgesGeometry(boxGeo);
        const lineMat = new THREE.LineBasicMaterial({ 
            color: 0xffffff, 
            transparent: true, 
            opacity: 0.1 
        });
        const line = new THREE.LineSegments(edges, lineMat);
        
        line.position.x = (Math.random() - 0.5) * 60;
        line.position.y = (Math.random() - 0.5) * 40;
        line.position.z = (Math.random() - 0.5) * 30;
        
        line.rotation.x = Math.random() * Math.PI;
        line.rotation.y = Math.random() * Math.PI;
        
        // Add custom rotation speeds
        line.userData = {
            rx: (Math.random() - 0.5) * 0.01,
            ry: (Math.random() - 0.5) * 0.01
        };
        
        scene.add(line);
    }

    // Resize Handler
    window.addEventListener('resize', onWindowResize);
    
    // Mouse movement interaction
    document.addEventListener('mousemove', onMouseMove);

    // Start animation loop
    animate();
}

let mouseX = 0;
let mouseY = 0;
let targetX = 0;
let targetY = 0;

function onMouseMove(event) {
    mouseX = (event.clientX - window.innerWidth / 2) * 0.05;
    mouseY = (event.clientY - window.innerHeight / 2) * 0.05;
}

function onWindowResize() {
    const container = document.getElementById('hero-canvas-container');
    if (!container) return;
    
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
}

function animate() {
    animationId = requestAnimationFrame(animate);

    // Smooth mouse follow
    targetX = mouseX * 0.1;
    targetY = mouseY * 0.1;
    
    particles.rotation.y += 0.001;
    particles.rotation.x += 0.0005;
    
    // Parallax effect on whole scene based on mouse
    scene.rotation.y += (targetX - scene.rotation.y) * 0.05;
    scene.rotation.x += (targetY - scene.rotation.x) * 0.05;

    // Animate wireframes
    scene.children.forEach(child => {
        if (child.type === 'LineSegments') {
            child.rotation.x += child.userData.rx;
            child.rotation.y += child.userData.ry;
        }
    });

    renderer.render(scene, camera);
}

// Initial hero text animation via GSAP (triggered after module loads)
function animateHeroContent() {
    if (typeof gsap === 'undefined') return;

    const tl = gsap.timeline();
    
    tl.to('.hero-stages span', {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 0.5,
        ease: 'power2.out'
    }, 0.2)
    .fromTo('.reveal-text', 
        { y: '100%' }, 
        { y: '0%', duration: 1, stagger: 0.2, ease: 'power4.out' }, 
        0.5
    )
    .fromTo('.reveal-fade',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: 'power2.out' },
        1.5
    );
}

document.addEventListener('DOMContentLoaded', () => {
    // Hide initially for GSAP
    gsap.set('.hero-stages span', { opacity: 0, y: 10 });
    
    init();
    animateHeroContent();
});
