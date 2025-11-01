import { BoxGeometry, Group, Mesh, MeshBasicMaterial } from "three";

export const cemetry = () => {
  const group = new Group();
  const box = new BoxGeometry(1, 1.5, 0.2);
  const material = new MeshBasicMaterial({ color: "blue" });
  for (let i = 0; i < 30; i++) {
    const mesh = new Mesh(box, material);
    const angle = Math.random() * Math.PI * 2;
    const rotaion = Math.random() * Math.PI * 2;
    const radius = 5.5 + Math.random() * 8;
    const z = Math.sin(angle) * radius;
    const x = Math.cos(angle) * radius;
    mesh.position.set(x, 0.8, z);
    mesh.rotation.y = rotaion;
    group.add(mesh);
  }
  return group;
};
