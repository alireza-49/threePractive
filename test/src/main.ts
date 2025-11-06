import Stats from "three/examples/jsm/libs/stats.module.js";
import "./style.css";
import {
  ACESFilmicToneMapping,
  AxesHelper,
  Clock,
  CubeTextureLoader,
  DirectionalLight,
  EquirectangularReflectionMapping,
  PCFShadowMap,
  PCFSoftShadowMap,
  PerspectiveCamera,
  Raycaster,
  ReinhardToneMapping,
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
import GUI from "lil-gui";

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

const renderer = new WebGLRenderer({
  canvas,
  antialias: window.devicePixelRatio > 1 ? false : true,
});
renderer.setSize(CONSTS.width, CONSTS.height);
renderer.toneMapping = ReinhardToneMapping;
renderer.toneMappingExposure = 1;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = PCFSoftShadowMap;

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

const light = new DirectionalLight("white", 10);
light.position.set(5, 5, 0);
scene.add(axes, light);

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
