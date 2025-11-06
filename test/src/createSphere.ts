import { Mesh, MeshStandardMaterial, SphereGeometry } from "three";

export const createSphere = () => {
  const geo = new SphereGeometry(1);
  const material = new MeshStandardMaterial();
  const mesh = new Mesh(geo, material);
  mesh.position.x = 5;
  return mesh;
};
