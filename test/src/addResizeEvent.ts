export const addResizeEvent = (
  CONSTS: {
    FOV: number;
    width: number;
    height: number;
  },
  renderer: any,
  camera: any
) => {
  window.addEventListener("resize", () => {
    CONSTS.width = window.innerWidth;
    CONSTS.height = window.innerHeight;
    renderer.setSize(CONSTS.width, CONSTS.height);
    camera.aspect = CONSTS.width / CONSTS.height;
    camera.updateProjectionMatrix();
  });
};
