// Custom Cursor
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');
const interactiveElements = document.querySelectorAll('a, button, .category-card');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;
    
    cursorDot.style.top = `${posY}px`;
    cursorDot.style.left = `${posX}px`;
    
    // We can use GSAP for a smoother tail effect
    gsap.to(cursorOutline, {
        x: posX,
        y: posY,
        duration: 0.15,
        ease: "power2.out"
    });
});

interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        document.body.classList.add('cursor-hover');
    });
    el.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-hover');
    });
});

// GSAP Animations Setup
gsap.registerPlugin(ScrollTrigger);

// Hero Entrance Animation
const tl = gsap.timeline();

tl.to('.hero-title span', {
    y: 0,
    opacity: 1,
    duration: 1.2,
    stagger: 0.2,
    ease: "power4.out",
    delay: 0.5
})
.to('.hero-subtitle', {
    y: 0,
    opacity: 1,
    duration: 1,
    ease: "power3.out"
}, "-=0.8")
.fromTo('.cta-btn.primary', {
    y: 20, opacity: 0
}, {
    y: 0, opacity: 1,
    duration: 1,
    ease: "power3.out"
}, "-=0.6");

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(12, 12, 14, 0.85)';
        navbar.style.borderBottom = '1px solid rgba(212, 175, 55, 0.2)';
    } else {
        navbar.style.background = 'rgba(12, 12, 14, 0.5)';
        navbar.style.borderBottom = '1px solid rgba(255, 255, 255, 0.05)';
    }
    
    // Hide/Show on scroll
    if (window.scrollY > lastScrollY && window.scrollY > 200) {
        navbar.classList.add('hidden');
    } else {
        navbar.classList.remove('hidden');
    }
    lastScrollY = window.scrollY;
});

// Categories Parallax and Reveal
const categoryCards = document.querySelectorAll('.category-card');
categoryCards.forEach((card, index) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: '.categories',
            start: "top 70%",
        },
        y: index % 2 === 0 ? 100 : 150,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out",
        delay: index * 0.15
    });
    
    // Parallax effect on scroll
    const speed = parseFloat(card.dataset.speed || 1);
    gsap.to(card, {
        scrollTrigger: {
            trigger: '.categories',
            start: "top bottom",
            end: "bottom top",
            scrub: 1
        },
        y: -100 * speed,
        ease: "none"
    });
});

// Section Titles Reveal
gsap.utils.toArray('.section-title').forEach(title => {
    gsap.to(title, {
        scrollTrigger: {
            trigger: title,
            start: "top 80%"
        },
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out"
    });
});

gsap.utils.toArray('.section-line').forEach(line => {
    gsap.to(line, {
        scrollTrigger: {
            trigger: line,
            start: "top 80%"
        },
        height: 80,
        opacity: 1,
        duration: 1,
        ease: "power3.out"
    });
});

// Spotlight Reveal
gsap.from('.spotlight-img', {
    scrollTrigger: {
        trigger: '.spotlight',
        start: "top 70%"
    },
    scale: 1.1,
    opacity: 0,
    duration: 1.5,
    ease: "power2.out"
});

gsap.from('.spotlight-text > *', {
    scrollTrigger: {
        trigger: '.spotlight',
        start: "top 60%"
    },
    y: 30,
    opacity: 0,
    duration: 1,
    stagger: 0.15,
    ease: "power3.out"
});


/* --- THREE.JS 3D SCENE SETUP --- */
function init3D() {
    const container = document.getElementById('webgl-container');
    
    // Scene
    const scene = new THREE.Scene();
    
    // Camera
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.z = 10;
    
    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xfff5e6, 2);
    directionalLight.position.set(5, 5, 2);
    scene.add(directionalLight);
    
    const fillLight = new THREE.DirectionalLight(0x4a3642, 1);
    fillLight.position.set(-5, 0, 5);
    scene.add(fillLight);
    
    const pointLight = new THREE.PointLight(0xd4af37, 2, 20); // Gold light
    pointLight.position.set(0, 2, 4);
    scene.add(pointLight);

    // Objects - Abstract Perfume Bottle / Luxury Element
    const bottleGroup = new THREE.Group();
    
    // Material definitions
    // 1. Premium Glass Material
    const glassMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0.1,
        roughness: 0.05,
        transmission: 0.9, // glass-like transparency
        ior: 1.5,
        thickness: 0.5,
        envMapIntensity: 1.0,
        clearcoat: 1,
        clearcoatRoughness: 0.1
    });
    
    // 2. Gold Accent Material
    const goldMaterial = new THREE.MeshStandardMaterial({
        color: 0xd4af37,
        metalness: 1.0,
        roughness: 0.15
    });

    // 3. Liquid inside material
    const liquidMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xf3e5ab, // champagne color
        metalness: 0.2,
        roughness: 0.1,
        transmission: 0.8,
        ior: 1.33
    });

    // Bottle geometry (A faceted cylinder to look like a premium cut glass bottle)
    const bottleGeo = new THREE.CylinderGeometry(1.5, 1.2, 3, 8);
    const bottleBase = new THREE.Mesh(bottleGeo, glassMaterial);
    
    // Inner liquid
    const liquidGeo = new THREE.CylinderGeometry(1.4, 1.1, 2.5, 8);
    const liquid = new THREE.Mesh(liquidGeo, liquidMaterial);
    liquid.position.y = -0.2;
    
    // Gold Neck
    const neckGeo = new THREE.CylinderGeometry(0.5, 0.6, 0.5, 16);
    const neck = new THREE.Mesh(neckGeo, goldMaterial);
    neck.position.y = 1.75;
    
    // Gold/Glass Cap (A sphere/gem on top)
    const capGeo = new THREE.IcosahedronGeometry(0.7, 0);
    const cap = new THREE.Mesh(capGeo, glassMaterial);
    cap.position.y = 2.5;

    // Small gold band inside cap
    const capBandGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.8, 16);
    const capBand = new THREE.Mesh(capBandGeo, goldMaterial);
    capBand.position.y = 2.3;
    
    // Floating accent elements (gold spheres orbiting)
    const orbitsGroup = new THREE.Group();
    for(let i=0; i<3; i++) {
        const sphereGeo = new THREE.SphereGeometry(0.1 + Math.random()*0.1, 16, 16);
        const sphere = new THREE.Mesh(sphereGeo, goldMaterial);
        
        const angle = (i / 3) * Math.PI * 2;
        const radius = 2.5 + Math.random();
        sphere.position.x = Math.cos(angle) * radius;
        sphere.position.y = (Math.random() - 0.5) * 4;
        sphere.position.z = Math.sin(angle) * radius;
        
        // Add custom properties for animation
        sphere.userData = {
            angle: angle,
            radius: radius,
            speed: 0.01 + Math.random() * 0.01,
            yOffset: sphere.position.y
        };
        
        orbitsGroup.add(sphere);
    }
    
    // Assemble
    bottleGroup.add(bottleBase);
    bottleGroup.add(liquid);
    bottleGroup.add(neck);
    bottleGroup.add(capBand);
    bottleGroup.add(cap);
    bottleGroup.add(orbitsGroup);
    
    // Tilt slightly
    bottleGroup.rotation.z = 0.1;
    bottleGroup.rotation.x = 0.2;
    
    scene.add(bottleGroup);

    // Mouse Interaction
    let targetRotationX = 0;
    let targetRotationY = 0;
    let mouseX = 0;
    let mouseY = 0;
    
    window.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX - window.innerWidth / 2) / 2000;
        mouseY = (e.clientY - window.innerHeight / 2) / 2000;
    });

    // Animation Loop
    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);
        
        const time = clock.getElapsedTime();
        
        // Idle floating animation for the bottle
        bottleGroup.position.y = Math.sin(time) * 0.2;
        
        // Smooth rotation following mouse horizontally
        targetRotationY = mouseX * 2;
        targetRotationX = mouseY * 2;
        
        bottleGroup.rotation.y += (targetRotationY - bottleGroup.rotation.y) * 0.05 + 0.005; // Base rotation speed
        bottleGroup.rotation.x += (targetRotationX + 0.2 - bottleGroup.rotation.x) * 0.05;

        // Animate orbiting spheres
        orbitsGroup.children.forEach(sphere => {
            const data = sphere.userData;
            data.angle += data.speed;
            sphere.position.x = Math.cos(data.angle) * data.radius;
            sphere.position.z = Math.sin(data.angle) * data.radius;
            sphere.position.y = data.yOffset + Math.sin(time * 2 + data.angle) * 0.5;
        });
        
        renderer.render(scene, camera);
    }
    
    animate();
    
    // Handle Resize
    window.addEventListener('resize', () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });
}

// Add simple load event listener to ensure resources are ready
window.addEventListener('load', () => {
    init3D();
});
