import { Clock } from "three";

const clock = new Clock();
export const tick = (
  stats: any,
  controls: any,
  renderer: any,
  scene: any,
  camera: any
) => {
  stats.begin();
  const delta = clock.getDelta();
  controls.update(delta);
  renderer.render(scene, camera);
  requestAnimationFrame(() => tick(stats, controls, renderer, scene, camera));
  stats.end();
};
