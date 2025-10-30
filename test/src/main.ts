import "./style.css";
import {
  AxesHelper,
  Clock,
  Mesh,
  MeshBasicMaterial,
  MeshMatcapMaterial,
  PerspectiveCamera,
  Scene,
  TextureLoader,
  TorusGeometry,
  WebGLRenderer,
} from "three";
import {
  FlyControls,
  FontLoader,
  TextGeometry,
} from "three/examples/jsm/Addons.js";
import { addResizeEvent } from "./addResizeEvent";
const CONSTS = {
  FOV: 45,
  width: window.innerWidth,
  height: window.innerHeight,
};

import matcap from "./textures/matcaps/8.png";

const textureLoader = new TextureLoader();
const matcapTexture = textureLoader.load(matcap);

const canvas = document.getElementById("canvas") as HTMLElement;

const scene = new Scene();
const renderer = new WebGLRenderer({ canvas });
const camera = new PerspectiveCamera(CONSTS.FOV, CONSTS.width / CONSTS.height);
const axis = new AxesHelper();
const flyControls = new FlyControls(camera, renderer.domElement);
flyControls.rollSpeed = 1;
flyControls.movementSpeed = 10;
flyControls.autoForward = false;
flyControls.dragToLook = true;

camera.position.z = 10;
renderer.setSize(CONSTS.width, CONSTS.height);
scene.add(camera, axis);

const fontLoader = new FontLoader();
fontLoader.load("/helvetiker_regular.typeface.json", (font) => {
  const geometry = new TextGeometry("hello brother", {
    font,
    size: 0.5,
    depth: 0.2,
    curveSegments: 12,
    bevelEnabled: false,
    bevelThickness: 0.03,
    bevelSize: 0.0,
    bevelOffset: 0,
    bevelSegments: 5,
  });
  const textMaterial = new MeshMatcapMaterial({
    matcap: matcapTexture,
  });
  const text = new Mesh(geometry, textMaterial);
  text.geometry.center();
  scene.add(text);
});

addResizeEvent(CONSTS, renderer, camera);
console.time("donut");
const donut = new TorusGeometry(0.3, 0.2, 20, 45);
const donutMaterial = new MeshMatcapMaterial({ matcap: matcapTexture });
for (let i = 0; i < 1000; i++) {
  const mesh = new Mesh(donut, donutMaterial);
  mesh.position.x = (Math.random() - 0.5) * 10;
  mesh.position.y = (Math.random() - 0.5) * 8;
  mesh.position.z = (Math.random() - 0.5) * 15;
  mesh.rotation.set(
    Math.random() * Math.PI,
    Math.random() * Math.PI,
    Math.random() * Math.PI
  );
  const rand = Math.random();
  mesh.scale.set(rand, rand, rand);
  scene.add(mesh);
}
console.timeEnd("donut");
const clock = new Clock();
const tick = () => {
  const delta = clock.getDelta();
  flyControls.update(delta);
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
};

tick();
