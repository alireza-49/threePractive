import { Clock } from "three";

const clock = new Clock();
export const tick = (
  stats: any,
  controls: any,
  renderer: any,
  scene: any,
  camera: any,
  mixer: any
) => {
  stats.begin();
  const delta = clock.getDelta();
  controls.update(delta);
  renderer.render(scene, camera);
  mixer?.update(delta);
  requestAnimationFrame(() =>
    tick(stats, controls, renderer, scene, camera, mixer)
  );
  stats.end();
};
