import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Points,
  PointsMaterial,
  SphereGeometry,
  TextureLoader,
} from "three";
import image from "./textures/particles/2.png";
const textureLoader = new TextureLoader();
const txtu = textureLoader.load(image);
export const particles = () => {
  const geo = new BufferGeometry();
  const ver = new Array(3000).fill(1).map(() => (Math.random() - 0.5) * 5);
  const colors = new Array(3000).fill(1).map(() => Math.random());

  geo.setAttribute("position", new BufferAttribute(new Float32Array(ver), 3));
  geo.setAttribute("color", new BufferAttribute(new Float32Array(colors), 3));

  const material = new PointsMaterial({
    size: 0.1,
    alphaMap: txtu,
    transparent: true,
    color: "purple",
    sizeAttenuation: true,
    // alphaTest: 0.01,

    // depthTest:false
    // depthWrite: false,

    // blending: AdditiveBlending,

    vertexColors: true,
  });

  const particle = new Points(geo, material);

  return particle;
};
