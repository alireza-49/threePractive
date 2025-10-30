import {
  Color,
  DoubleSide,
  Mesh,
  MeshBasicMaterial,
  MeshDepthMaterial,
  MeshLambertMaterial,
  MeshMatcapMaterial,
  MeshNormalMaterial,
  MeshPhongMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  MeshToonMaterial,
  NearestFilter,
  PlaneGeometry,
  SphereGeometry,
  SRGBColorSpace,
  TextureLoader,
  TorusGeometry,
} from "three";
import doorImage1 from "./textures/door/color.jpg";

const textureLoader = new TextureLoader();
const doorTexture = textureLoader.load(doorImage1);
doorTexture.colorSpace = SRGBColorSpace;

export const createMeshes = () => {
  //   const material = new MeshBasicMaterial({ map: doorTexture });
  //   material.transparent = true;
  //   material.opacity = 1;
  // material.side = DoubleSide

  //   const material = new MeshNormalMaterial();
  //   material.flatShading = true;

  // pick color according to face orientaion , its a shpere, its and illusion
  // performant
  //   const material = new MeshMatcapMaterial();
  //   material.matcap = doorTexture;

  //   const material = new MeshDepthMaterial();

  //use light , the most performant one that uses light
  //   const material = new MeshLambertMaterial();

  //   const material = new MeshPhongMaterial();
  //   material.shininess = 100;
  //   material.specular = new Color(0x1188ff);

  //   const material = new MeshToonMaterial();
  //   material.gradientMap = doorTexture;
  //   doorTexture.magFilter = NearestFilter;
  //   doorTexture.minFilter = NearestFilter;
  //   doorTexture.generateMipmaps = false;

  const material = new MeshPhysicalMaterial();

  //   material.clearcoatRoughness = 0;
  //   material.clearcoat = 1;

  //   material.sheen = 1;
  //   material.sheenRoughness = 0.25;
  //   material.sheenColor.set(1, 1, 1);

  // crevises and height and lows on the image
  // you can use all types of images to map displacement and height and gradient and .. maps
  // normal map is great , it can a lot of details with little image

  //   material.iridescence = 1;
  //   material.iridescenceThicknessRange = [100, 800];
  //   material.iridescenceIOR = 1;
  //   material.transparent = true;
  //   material.opacity = 0.2;

  material.ior = 1.5;
  material.transmission = 1;
  material.thickness = 0.5;
  material.roughness = 0;
  material.metalness = 0;

  const sphere = new Mesh(new SphereGeometry(2, 16, 16), material);
  const plane = new Mesh(new PlaneGeometry(3, 3), material);
  const torus = new Mesh(new TorusGeometry(2), material);
  sphere.position.x = 10;
  torus.position.x = -10;
  return [sphere, plane, torus];
};
