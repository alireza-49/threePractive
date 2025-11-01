import {
  BoxGeometry,
  ConeGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  PlaneGeometry,
} from "three";
import { CONSTS } from "./main";

export const house = () => {
  const houseGroup = new Group();

  const bodyGeo = new BoxGeometry(7, 3, 7);
  const bodyMaterial = new MeshStandardMaterial({ color: "white" });
  const bodyMesh = new Mesh(bodyGeo, bodyMaterial);
  houseGroup.add(bodyMesh);

  const doorGeo = new PlaneGeometry(1.3, 2);
  const doorMaterial = new MeshStandardMaterial({ color: "red" });
  const doorMesh = new Mesh(doorGeo, doorMaterial);
  doorMesh.position.y = -0.6;
  doorMesh.position.z = 3.55;
  houseGroup.add(doorMesh);

  const roofGeo = new ConeGeometry(5.5, 2, 4);
  const roofMaterial = new MeshStandardMaterial({
    color: "red",
  });
  const roofMesh = new Mesh(roofGeo, roofMaterial);
  roofMesh.position.y = 2.5;
  roofMesh.rotation.y = CONSTS.rotation + 0.15;
  houseGroup.add(roofMesh);

  houseGroup.rotation.y = -CONSTS.rotation;
  houseGroup.position.y = 1.55;
  return houseGroup;
};
