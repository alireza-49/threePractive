import "./style.css";
import {
  AmbientLight,
  Clock,
  EquirectangularReflectionMapping,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PointLight,
  Scene,
  TextureLoader,
  WebGLRenderer,
} from "three";
import {
  FlyControls,
  FontLoader,
  HDRLoader,
  TextGeometry,
} from "three/examples/jsm/Addons.js";
import { createMeshes } from "./addMaterial12";
import { addResizeEvent } from "./addResizeEvent";
const CONSTS = {
  FOV: 45,
  width: window.innerWidth,
  height: window.innerHeight,
};

const canvas = document.getElementById("canvas") as HTMLElement;

const scene = new Scene();
const renderer = new WebGLRenderer({ canvas });
const camera = new PerspectiveCamera(CONSTS.FOV, CONSTS.width / CONSTS.height);

const flyControls = new FlyControls(camera, renderer.domElement);
flyControls.rollSpeed = 1;
flyControls.movementSpeed = 10;
flyControls.autoForward = false;
flyControls.dragToLook = true;

camera.position.z = 40;
renderer.setSize(CONSTS.width, CONSTS.height);
scene.add(camera);
const fontLoader = new FontLoader();
fontLoader.load("/helvetiker_regular.typeface.json", (font) => {
  const geometry = new TextGeometry("hello brother", {
    font,
    size: 0.5,
    depth: 0.2,
    curveSegments: 12,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.02,
    bevelOffset: 0,
    bevelSegments: 5,
  });
  const textMaterial = new MeshBasicMaterial({
    wireframe: true,
  });
  const text = new Mesh(geometry, textMaterial);
  scene.add(text);
});

addResizeEvent(CONSTS, renderer, camera);

const clock = new Clock();
const tick = () => {
  const delta = clock.getDelta();
  flyControls.update(delta);
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
};

tick();
