import * as THREE from "three";
import { OrbitControls } from 'jsm/controls/OrbitControls.js';
import getStarfield from "./getStarfield.js";
import { getFresnelMat } from "./getFresnelMat.js";

// Setup basic scene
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
new OrbitControls(camera, renderer.domElement);

const detail = 16;
const loader = new THREE.TextureLoader();
const geometry = new THREE.IcosahedronGeometry(1, detail);
const material = new THREE.MeshPhongMaterial({
  map: loader.load("./images/textures/8081_earthmap4k.jpg"),
  specularMap: loader.load("./images/textures/8081_earthspec4k.jpg"),
  bumpMap: loader.load("./images/textures/8081_earthbump4k.jpg"),
  bumpScale: 0.04,
});



material.map.colorSpace = THREE.SRGBColorSpace;
const earthMesh = new THREE.Mesh(geometry, material);
scene.add(earthMesh)
earthGroup.add(earthMesh);




// lights mesh 
const lightsMat = new THREE.MeshBasicMaterial({
  map: loader.load("./images/textures/8081_earthlights4k.jpg"),
  blending: THREE.AdditiveBlending,
});
const lightsMesh = new THREE.Mesh(geometry, lightsMat);
earthGroup.add(lightsMesh);



//clouds mesh (optional)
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





const fresnelMat = getFresnelMat();
const glowMesh = new THREE.Mesh(geometry, fresnelMat);
glowMesh.scale.setScalar(1.01);
earthGroup.add(glowMesh);

//stars around globe
const stars = getStarfield({ numStars: 2000 });
scene.add(stars);








// Lighting
const sunLight = new THREE.DirectionalLight(0xffffff, 2);
sunLight.position.set(-2, 0.5, 1.5);
//scene.add(sunLight);

const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
scene.add(ambientLight);








// Handle pause/play button
const pauseButton = document.querySelector('.pauseplay');
let isRotating = true;
pauseButton.classList.toggle('playing', !isRotating);

function toggleRotation() {
  isRotating = !isRotating;
  pauseButton.classList.toggle('playing', !isRotating);
}

pauseButton.addEventListener('click', toggleRotation);



//handling key press
function handleKeyPress(event) {
  if (event.code === 'Space' || event.key === ' ') {
    event.preventDefault();
    toggleRotation();
  }
}


//handling keypress 
window.addEventListener('keydown', handleKeyPress);

const button = document.getElementById('myButton');

// The 3D point on the globe's surface


const raycaster = new THREE.Raycaster();





//updates globe buttn to move aorund the globe
function updateGlobeButton() {
  const globeCenter = new THREE.Vector3(0, 0, 0); // assuming globe is centered at origin
  const markerPos = marker.getWorldPosition(new THREE.Vector3());
  const cameraPos = camera.position.clone();

  const toMarker = markerPos.clone().sub(globeCenter).normalize();
  const toCamera = cameraPos.clone().sub(globeCenter).normalize();

  const dot = toMarker.dot(toCamera); // cos(angle) between them
  // If dot > 0, marker is on the camera-facing side of the globe
  if (dot > 0.6) {
    globeButton.style.visibility = 'visible';
  } else {
    globeButton.style.visibility = 'hidden';
  }

  // Optional: move the button
  const screenPos = markerPos.clone().project(camera);
  const x = (screenPos.x * 0.5 + 0.5) * window.innerWidth;
  const y = (-screenPos.y * 0.5 + 0.5) * window.innerHeight;
  globeButton.style.left = `${x}px`;
  globeButton.style.top = `${y}px`;
}

function updateGlobeButton2() {
  const globeCenter = new THREE.Vector3(0, 0, 0);
  const markerPos = marker2.getWorldPosition(new THREE.Vector3());
  const cameraPos = camera.position.clone();

  const toMarker = markerPos.clone().sub(globeCenter).normalize();
  const toCamera = cameraPos.clone().sub(globeCenter).normalize();

  const dot = toMarker.dot(toCamera);

  if (dot > 0.6) {
    globeButton2.style.visibility = 'visible';
  } else {
    globeButton2.style.visibility = 'hidden';
  }

  const screenPos = markerPos.clone().project(camera);
  const x = (screenPos.x * 0.5 + 0.5) * window.innerWidth;
  const y = (-screenPos.y * 0.5 + 0.5) * window.innerHeight;
  globeButton2.style.left = `${x}px`;
  globeButton2.style.top = `${y}px`;
}






//initialise globe button
const globeButton = document.getElementById('globeButton');
console.log()
globeButton.style.setProperty('visibility', 'hidden', 'important')

const globeButton2 = document.getElementById('globe-button-2');
globeButton2.style.setProperty('visibility', 'hidden', 'important');







// This is the position ON the globe — adjust to pick a location
//const globePoint = new THREE.Vector3(1, 0,  0);
const cameraDirection = new THREE.Vector3();
camera.getWorldDirection(cameraDirection);
const basePoint = cameraDirection.clone().normalize().multiplyScalar(-1);








// Rotate it slightly north (around X) and slightly east (around Y)
const rotationAxisX = new THREE.Vector3(1, 0, 0); // "latitude" (north-south)
const rotationAxisY = new THREE.Vector3(0, 1, 0); // "longitude" (east-west)

const tempMatrix = new THREE.Matrix4()
  .makeRotationAxis(rotationAxisX, THREE.MathUtils.degToRad(-15)) // 10° north
  .multiply(new THREE.Matrix4().makeRotationAxis(rotationAxisY, THREE.MathUtils.degToRad(15)));
  
const tempMatrix2 = new THREE.Matrix4()
  .makeRotationAxis(rotationAxisX, THREE.MathUtils.degToRad(-30))  // e.g. 20° north
  .multiply(new THREE.Matrix4().makeRotationAxis(rotationAxisY, THREE.MathUtils.degToRad(10))); // 30° west// 15° east

const globePoint = basePoint.clone().applyMatrix4(tempMatrix);

const globePoint2 = basePoint.clone().applyMatrix4(tempMatrix2);









// Create an Object3D to track this position inside the rotating group
const marker = new THREE.Object3D();
marker.position.copy(globePoint);
earthGroup.add(marker);

const marker2 = new THREE.Object3D();
marker2.position.copy(globePoint2);
earthGroup.add(marker2);






//pop up window to appear when clicking on a button in the globe.

document.addEventListener('DOMContentLoaded', () => {
  const popupModal = document.getElementById('popUpModal');
  const popupModal2 = document.getElementById('popupModal2');
  const popupOverlay = document.getElementById('popUpOverlay');
  const closeWindowButton2 = document.getElementById('closeWindowButton2');
  const closeWindowButton = document.getElementById('closeWindowButton');
  const closeWindowButtonFlights = document.getElementById('closeWindowButtonFlights');
  const closeWindowButtonFlights2 = document.getElementById('closeWindowButtonFlights2');
  const closeWindowButtonBooked = document.getElementById('closeWindowButtonBooked');
  const closeWindowButtonBooked2 = document.getElementById('closeWindowButtonBooked2');
  const flightsButton = document.getElementById('flightsButton');
  const flightsButton2 = document.getElementById('flightsButton2');
  const flightsWindow = document.getElementById('popupModalFlights');
  const flightsWindow2 = document.getElementById('popupModalFlights2');
  const backButton = document.getElementById('backButton');
  const backButton2 = document.getElementById('backButton2');
  const bookButton = document.getElementById('bookButton');
  const bookButton2 = document.getElementById('bookButton2');
  const bookedWindow = document.getElementById('popupModalBooked');
  const bookedWindow2 = document.getElementById('popupModalBooked2');
  const faqTab = document.getElementById('faq');
  const aboutTab = document.getElementById('about');
  const contactTab = document.getElementById('contact');
  const earthTab = document.getElementById('earth');
  


  globeButton.addEventListener('click', () => {
    console.log('Globe button clicked!');
    popupModal.style.display = 'block';
    popupOverlay.style.display = 'block';
  });

  globeButton2.addEventListener('click', () => {
    console.log('Globe button clicked!');
    popupModal2.style.display = 'block';
    popupOverlay.style.display = 'block';
  });

  closeWindowButton.addEventListener('click', () => {
    console.log('Close button clicked');
    popupModal.style.display = 'none';
    popupOverlay.style.display = 'none';
    
  });

  closeWindowButton2.addEventListener('click', () => {
    console.log('Close button clicked');
    popupModal2.style.display = 'none';
    popupOverlay.style.display = 'none';
    
  });



  closeWindowButtonFlights.addEventListener('click', () => {
    console.log('Close button clicked');
    flightsWindow.style.display = 'none';
    popupOverlay.style.display = 'none';
    
  });

  closeWindowButtonFlights2.addEventListener('click', () => {
    console.log('Close button clicked');
    flightsWindow2.style.display = 'none';
    popupOverlay.style.display = 'none';
    
  });

  closeWindowButtonBooked.addEventListener('click', () => {
    bookedWindow.style.display = 'none';

  });

  closeWindowButtonBooked2.addEventListener('click', () => {
    bookedWindow2.style.display = 'none';

  });


  flightsButton.addEventListener('click', () => {
    console.log('Flights button clicked');
    popupModal.style.display = 'none';
    flightsWindow.style.display = 'block';
    

  })

  flightsButton2.addEventListener('click', () => {
    popupModal2.style.display = 'none';
    flightsWindow2.style.display = 'block';

  })



  backButton.addEventListener('click', () => {
    console.log('Flights button clicked');
    popupModal.style.display = 'block';
    popupOverlay.style.display = 'block';
    flightsWindow.style.display = 'none';
    

  })

  backButton2.addEventListener('click', () => {
    console.log('Flights button clicked');
    popupModal2.style.display = 'block';
    popupOverlay.style.display = 'block';
    flightsWindow2.style.display = 'none';
    

  })

  bookButton.addEventListener('click', () => {
    flightsWindow.style.display = 'none'
    bookedWindow.style.display = 'block';
    popupOverlay.style.display = 'none';
  })

  bookButton2.addEventListener('click', () => {
    flightsWindow2.style.display = 'none'
    bookedWindow2.style.display = 'block';
    popupOverlay.style.display = 'none';
  })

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








// Animation
function animate() {
  requestAnimationFrame(animate);

  if (isRotating) {
    earthGroup.rotation.y += 0.001; // Rotate the whole planet
    cloudsMesh.rotation.y += 0.0003; // Optional: make clouds move slightly faster

  }
  updateGlobeButton();
  updateGlobeButton2();
  renderer.render(scene, camera);
}
animate();






// Handle resize
function handleWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(window.devicePixelRatio);
}
window.addEventListener('resize', handleWindowResize);

function latLonToVector3(lat, lon, radius = 1) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);

  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);

  return new THREE.Vector3(x, y, z);
}

