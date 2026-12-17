
import * as THREE from "three";

export function initThreeScene() {
  const container = document.querySelector(".home-page");

  if (!container) return;

  // Membuat scene
  const scene = new THREE.Scene();

  // Kamera
  const camera = new THREE.PerspectiveCamera(
    65,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );

  camera.position.z = 8;

  // Renderer transparan
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true
  });

  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
  );

  renderer.setSize(
    container.clientWidth,
    container.clientHeight
  );

  renderer.domElement.classList.add("three-background");
  container.prepend(renderer.domElement);

  // Objek 3D utama
  const geometry = new THREE.TorusKnotGeometry(
    1,
    0.25,
    120,
    16
  );

  const material = new THREE.MeshStandardMaterial({
    color: 0x12c6cf,
    metalness: 0.8,
    roughness: 0.25,
    wireframe: true
  });

  const torus = new THREE.Mesh(geometry, material);

  torus.position.set(3, 0, -2);
  torus.scale.setScalar(1.1);

  scene.add(torus);

  // Pencahayaan
  const light = new THREE.PointLight(0x12c6cf, 35);
  light.position.set(3, 4, 5);
  scene.add(light);

  const ambient = new THREE.AmbientLight(0xffffff, 1.2);
  scene.add(ambient);

  // Partikel
  const particleGeometry = new THREE.BufferGeometry();
  const particleCount = 500;

  const positions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 18;
  }

  particleGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
  );

  const particleMaterial = new THREE.PointsMaterial({
    color: 0x35b9e8,
    size: 0.025,
    transparent: true,
    opacity: 0.7
  });

  const particles = new THREE.Points(
    particleGeometry,
    particleMaterial
  );

  scene.add(particles);

  // Animasi
  function animate() {
    requestAnimationFrame(animate);

    torus.rotation.x += 0.002;
    torus.rotation.y += 0.004;

    particles.rotation.y += 0.0004;

    renderer.render(scene, camera);
  }

  animate();

  // Responsive
  window.addEventListener("resize", () => {
    const width = container.clientWidth;
    const height = container.clientHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
  });
}
