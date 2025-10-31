import "./style.css";
import {
  AmbientLight,
  AxesHelper,
  BasicShadowMap,
  CameraHelper,
  Clock,
  DoubleSide,
  Mesh,
  MeshLambertMaterial,
  MeshStandardMaterial,
  PCFShadowMap,
  PCFSoftShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Scene,
  SpotLight,
  SpotLightHelper,
  TorusGeometry,
  VSMShadowMap,
  WebGLRenderer,
} from "three";

import { FlyControls } from "three/examples/jsm/Addons.js";
import { addResizeEvent } from "./addResizeEvent";
import GUI from "lil-gui";
import Stats from "three/examples/jsm/libs/stats.module.js";

const stats = new Stats();
stats.showPanel(0);
document.body.appendChild(stats.dom);
const CONSTS = {
  FOV: 45,
  width: window.innerWidth,
  height: window.innerHeight,
};

const canvas = document.getElementById("canvas") as HTMLElement;

const gui = new GUI();
const scene = new Scene();
const renderer = new WebGLRenderer({ canvas });

renderer.shadowMap.enabled = true;
renderer.shadowMap.type = PCFShadowMap;
const camera = new PerspectiveCamera(CONSTS.FOV, CONSTS.width / CONSTS.height);
const axis = new AxesHelper();

const light = new SpotLight(0xffffff, 100, 10);
light.castShadow = true;
light.shadow.mapSize.width = 1024;
light.shadow.mapSize.height = 1024;
light.shadow.camera.near = 1;
light.shadow.camera.far = 2;
// light.shadow.radius = 100;

//each light uses its own camera
// Directional light is an rectangle so it uses orthographic camera
// You can change shadow alghorithm , read in docs
// BasicShadowMap
// PCFShadowMap
// PCFSoftShadowMap
// VSMShadowMap

const cameraHelper = new CameraHelper(light.shadow.camera);
scene.add(cameraHelper);

gui.add(light, "intensity").min(0).max(10).step(0.01);
gui.add(light.position, "x").min(0).max(10).step(0.1);
gui.add(light.position, "y").min(0).max(10).step(0.1);

const flyControls = new FlyControls(camera, renderer.domElement);
flyControls.rollSpeed = 1;
flyControls.movementSpeed = 10;
flyControls.autoForward = false;
flyControls.dragToLook = true;

camera.position.z = 10;
renderer.setSize(CONSTS.width, CONSTS.height);
scene.add(camera, axis, light);

addResizeEvent(CONSTS, renderer, camera);

const donut = new TorusGeometry(0.3, 0.2, 20, 45);
const plane = new PlaneGeometry(10, 10);

const donutMaterial = new MeshStandardMaterial({
  color: "white",
  side: DoubleSide,
});
const mesh = new Mesh(donut, donutMaterial);
const planeMesh = new Mesh(plane, donutMaterial);
planeMesh.rotation.x = Math.PI * 0.5;
planeMesh.position.y = -1;
mesh.castShadow = true;
planeMesh.receiveShadow = true;

scene.add(mesh, planeMesh);

const clock = new Clock();
const tick = () => {
  stats.begin();
  const delta = clock.getDelta();
  flyControls.update(delta);
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
  stats.end();
};

tick();
