import * as THREE from "three";
import { getFresnelMat } from "./getFresnelMat.js";
import getStarfield from "./getStarfield.js";

// Setup scene
const w = window.innerWidth;
const h = window.innerHeight;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 1000);
camera.position.z = 2;
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(w, h);
renderer.setPixelRatio(window.devicePixelRatio);
document.body.appendChild(renderer.domElement);
THREE.ColorManagement.enabled = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;

// Earth
const earthGroup = new THREE.Group();
earthGroup.rotation.z = -23.4 * Math.PI / 180;
scene.add(earthGroup);

const loader = new THREE.TextureLoader();
const detail = 16;
const geometry = new THREE.IcosahedronGeometry(1, detail);
const material = new THREE.MeshPhongMaterial({
  map: loader.load("./images/textures/8081_earthmap4k.jpg"),
  specularMap: loader.load("./images/textures/8081_earthspec4k.jpg"),
  bumpMap: loader.load("./images/textures/8081_earthbump4k.jpg"),
  bumpScale: 0.04,
});
material.map.colorSpace = THREE.SRGBColorSpace;

const earthMesh = new THREE.Mesh(geometry, material);
earthGroup.add(earthMesh);

// Lights
const lightsMat = new THREE.MeshBasicMaterial({
  map: loader.load("./images/textures/8081_earthlights4k.jpg"),
  blending: THREE.AdditiveBlending,
});
const lightsMesh = new THREE.Mesh(geometry, lightsMat);
earthGroup.add(lightsMesh);

// Clouds
const cloudsMat = new THREE.MeshStandardMaterial({
  map: loader.load("./images/textures/04_earthcloudmap.jpg"),
  transparent: true,
  opacity: 0.2,
  blending: THREE.AdditiveBlending,
  alphaMap: loader.load('./images/textures/05_earthcloudmaptrans.jpg'),
  alphaTest: 0.3,
});
const cloudsMesh = new THREE.Mesh(geometry, cloudsMat);
cloudsMesh.scale.setScalar(1.003);
earthGroup.add(cloudsMesh);

// Glow
const fresnelMat = getFresnelMat();
const glowMesh = new THREE.Mesh(geometry, fresnelMat);
glowMesh.scale.setScalar(1.01);
earthGroup.add(glowMesh);

// Stars
const stars = getStarfield({ numStars: 2000 });
scene.add(stars);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
scene.add(ambientLight);

// Animation
function animate() {
  requestAnimationFrame(animate);
  earthGroup.rotation.y += 0.001;
  cloudsMesh.rotation.y += 0.0003;
  renderer.render(scene, camera);
}
animate();

// Resize
function handleWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(window.devicePixelRatio);
}
window.addEventListener('resize', handleWindowResize);

document.querySelectorAll(".faqQuestion").forEach(button => {

  button.addEventListener("click", () => {
    const answer = button.nextElementSibling;
    const isOpen = answer.style.display === "block";

      // Optional: close all other answers
    document.querySelectorAll(".faqAnswer").forEach(el => el.style.display = "none");

    answer.style.display = isOpen ? "none" : "block";
  });
});

const searchInput = document.getElementById('faqSearch');
  const faqItems = document.querySelectorAll('.faqItem');
  const noMatchMessage = document.getElementById('noMatchMessage');

  // Reset on empty input (real-time)
  searchInput.addEventListener('input', function () {
    const searchTerm = this.value.toLowerCase().trim();
    if (searchTerm === "") {
      faqItems.forEach(item => item.style.display = 'block');
      noMatchMessage.style.display = 'none';
    }
  });
  // Filter only when Enter is pressed
  searchInput.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
      const searchTerm = this.value.toLowerCase().trim();
      let hasMatch = false;

      faqItems.forEach(item => {
        const question = item.querySelector('.faqQuestion').textContent.toLowerCase();
        const answer = item.querySelector('.faqAnswer').textContent.toLowerCase();

        if (question.includes(searchTerm) || answer.includes(searchTerm)) {
          item.style.display = 'block';
          hasMatch = true;
        } else {
          item.style.display = 'none';
        }
      });

      noMatchMessage.style.display = (searchTerm !== "" && !hasMatch) ? 'block' : 'none';
    }
});

const noMatch = document.getElementById('noMatchMessage');
const arrow = document.querySelector('.arrow-pointing-to-contact');

document.addEventListener('DOMContentLoaded', () => {
  const faqTab = document.getElementById('faq');
  const aboutTab = document.getElementById('about');
  const contactTab = document.getElementById('contact');
  const earthTab = document.getElementById('earth');


  faqTab.addEventListener('click', () => {
    window.location.href = 'faq.html';
  })

  contactTab.addEventListener('click', () => {
    window.location.href = 'contact.html';
  })

  aboutTab.addEventListener('click', () => {
    window.location.href = 'about.html';
  })

  earthTab.addEventListener('click', () => {
    window.location.href = 'index.html';
  })




});

document.querySelectorAll('.faqQuestion').forEach(button => {
  button.addEventListener('click', () => {
    const faqItem = button.closest('.faqItem');
    const isOpen = faqItem.classList.contains('open');

    // Optional: Close all other items before opening one
    document.querySelectorAll('.faqItem').forEach(item => item.classList.remove('open'));

    if (!isOpen) {
      faqItem.classList.add('open');
    }
  });
});