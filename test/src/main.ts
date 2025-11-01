import Stats from "three/examples/jsm/libs/stats.module.js";
import "./style.css";
import {
  AmbientLight,
  AxesHelper,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from "three";
import { addResizeEvent } from "./addResizeEvent";
import { OrbitControls } from "three/examples/jsm/Addons.js";
import { tick } from "./tick";
import { createPlane } from "./floor";
import { cemetry } from "./cemetry";
import { house } from "./house";

export const CONSTS = {
  FOV: 45,
  width: window.innerWidth,
  height: window.innerHeight,
  rotation: Math.PI * 0.2,
};

const canvas = document.getElementById("canvas") as HTMLElement;

const stats = new Stats();
stats.showPanel(0);

const renderer = new WebGLRenderer({ canvas });
renderer.setSize(CONSTS.width, CONSTS.height);

const scene = new Scene();
const camera = new PerspectiveCamera(CONSTS.FOV, CONSTS.width / CONSTS.height);
camera.position.z = 40;
camera.position.y = 15;
const controls = new OrbitControls(camera, renderer.domElement);
const axes = new AxesHelper();

const floor = createPlane();
const cemetryMesh = cemetry();
const houseMesh = house();
scene.add(
  camera,
  axes,
  floor,
  houseMesh,
  cemetryMesh,
  new AmbientLight("white", 5)
);

addResizeEvent(CONSTS, renderer, camera);
tick(stats, controls, renderer, scene, camera);
