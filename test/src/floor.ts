import {
  DoubleSide,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  TextureLoader,
} from "three";
import imageColor from "./textures/grass/color.jpg";
import imageNormar from "./textures/grass/normal.jpg";
import imageRough from "./textures/grass/roughness.jpg";
import imageAmbient from "./textures/grass/ambientOcclusion.jpg";
import { CONSTS } from "./main";

const textureLoader = new TextureLoader();
const txtColor = textureLoader.load(imageColor);
const txtNormal = textureLoader.load(imageNormar);
const txtRough = textureLoader.load(imageRough);
const txtAmbient = textureLoader.load(imageAmbient);

export const createPlane = () => {
  const plane = new PlaneGeometry(30, 30);
  const material = new MeshBasicMaterial({ map: txtColor });
  const mesh = new Mesh(plane, material);
  mesh.rotation.x = -Math.PI * 0.5;
  mesh.rotation.z = -CONSTS.rotation;
  mesh.position.set(0, 0, 0);
  mesh.material.side = DoubleSide;
  return mesh;
};
