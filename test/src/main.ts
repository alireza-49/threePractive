import Stats from "three/examples/jsm/libs/stats.module.js";
import "./style.css";
import {
  AmbientLight,
  AnimationMixer,
  AxesHelper,
  Clock,
  DirectionalLight,
  PerspectiveCamera,
  Raycaster,
  Scene,
  Vector3,
  WebGLRenderer,
} from "three";
import { addResizeEvent } from "./addResizeEvent";
import {
  DRACOLoader,
  GLTFLoader,
  OrbitControls,
} from "three/examples/jsm/Addons.js";
import { createSphere } from "./createSphere";

export const CONSTS = {
  FOV: 45,
  width: window.innerWidth,
  height: window.innerHeight,
  rotation: Math.PI * 0.2,
};

const canvas = document.getElementById("canvas") as HTMLElement;

const stats = new Stats();
stats.showPanel(0);
document.body.appendChild(stats.dom);

const renderer = new WebGLRenderer({ canvas });
renderer.setSize(CONSTS.width, CONSTS.height);

const scene = new Scene();
const camera = new PerspectiveCamera(CONSTS.FOV, CONSTS.width / CONSTS.height);
camera.position.z = 10;
camera.position.y = 0;
const controls = new OrbitControls(camera, renderer.domElement);
const axes = new AxesHelper();

const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath("/draco/");

const gltfLoader = new GLTFLoader();
gltfLoader.setDRACOLoader(dracoLoader);
let mixer;
gltfLoader.load("/models/Fox/glTF/Fox.gltf", (file) => {
  mixer = new AnimationMixer(file.scene);
  const action = mixer.clipAction(file.animations[2]);
  action.play();
  file.scene.scale.set(0.01, 0.01, 0.01);
  scene.add(file.scene);
});

scene.add(new DirectionalLight("white", 5), axes, createSphere());

const rayCaster = new Raycaster();
const origin = new Vector3(5, 0, 0);
const direction = new Vector3(-10, 0, 0);
rayCaster.set(origin, direction);

console.log(rayCaster.intersectObject(scene.children[2]));

addResizeEvent(CONSTS, renderer, camera);

const clock = new Clock();
const tick = () => {
  stats.begin();
  const delta = clock.getDelta();
  controls.update(delta);
  renderer.render(scene, camera);
  mixer?.update(delta);
  requestAnimationFrame(() => tick());
  stats.end();
};
tick();
