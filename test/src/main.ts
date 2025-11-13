import Stats from "three/examples/jsm/libs/stats.module.js";
import "./style.css";
import {
  AmbientLight,
  AxesHelper,
  BufferGeometry,
  Clock,
  DoubleSide,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  RawShaderMaterial,
  Scene,
  WebGLRenderer,
} from "three";
import { addResizeEvent } from "./addResizeEvent";
import { OrbitControls } from "three/examples/jsm/Addons.js";
import { AmbientLightNode } from "three/webgpu";
import fragmentShader from "./shaders/fragment.glsl";
import vertexShader from "./shaders/vertexShader.glsl";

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

const renderer = new WebGLRenderer({
  canvas,
  antialias: window.devicePixelRatio > 1 ? false : true,
});
renderer.setSize(CONSTS.width, CONSTS.height);

const scene = new Scene();

const camera = new PerspectiveCamera(CONSTS.FOV, CONSTS.width / CONSTS.height);
camera.position.z = 10;
camera.position.y = 4;
const controls = new OrbitControls(camera, renderer.domElement);
const axes = new AxesHelper();

const shader = new RawShaderMaterial({
  fragmentShader,
  vertexShader,
  side: DoubleSide,
  uniforms: {
    time: { value: 0 },
  },
});

const geo = new BufferGeometry();

const points = Array(10000)
  .fill(1)
  .map(() => Math.random());

geo.setAttribute("position");
const mesh = new Mesh(planeGeo, shader);
mesh.rotation.x = Math.PI * 0.5;

scene.add(axes, mesh, new AmbientLight("white", 10));

addResizeEvent(CONSTS, renderer, camera);

const clock = new Clock();
const tick = () => {
  stats.begin();
  const delta = clock.getDelta();
  mesh.material.uniforms.time.value = clock.elapsedTime;
  controls.update(delta);
  renderer.render(scene, camera);
  requestAnimationFrame(() => tick());
  stats.end();
};
tick();
