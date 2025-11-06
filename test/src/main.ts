import Stats from "three/examples/jsm/libs/stats.module.js";
import "./style.css";
import {
  AxesHelper,
  Clock,
  CubeTextureLoader,
  DirectionalLight,
  EquirectangularReflectionMapping,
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
  RGBELoader,
} from "three/examples/jsm/Addons.js";
import { createSphere } from "./createSphere";

export const CONSTS = {
  FOV: 45,
  width: window.innerWidth,
  height: window.innerHeight,
  rotation: Math.PI * 0.2,
};

// const cubeTxtuLoader = new CubeTextureLoader();

const rgbeLoader = new RGBELoader();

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

rgbeLoader.load("/environmentMaps/0/2k.hdr", (hdri) => {
  hdri.mapping = EquirectangularReflectionMapping;
  scene.environment = hdri;
  scene.background = hdri;
});

const gltfLoader = new GLTFLoader();

gltfLoader.load("/models/FlightHelmet/glTF/FlightHelmet.gltf", (file) => {
  file.scene.scale.set(5, 5, 5);
  scene.add(file.scene);
});

scene.add(new DirectionalLight("white", 5), axes);

addResizeEvent(CONSTS, renderer, camera);

const clock = new Clock();
const tick = () => {
  stats.begin();
  const delta = clock.getDelta();
  controls.update(delta);
  renderer.render(scene, camera);
  requestAnimationFrame(() => tick());
  stats.end();
};
tick();
