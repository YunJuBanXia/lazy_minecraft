import type { EntityPart } from "./entity";

/** 铜傀儡像各姿势的原版模型, 键与物品定义中的 pose 一致 */
export const COPPER_GOLEM_POSES: Record<string, Record<string, EntityPart>> = {
  standing: {
    body: {
      offset: [0, -5, 0],
      boxes: [{ origin: [-4, -6, -3], size: [8, 6, 6], uv: [0, 15] }],
      children: {
        head: {
          offset: [0, -6, 0],
          boxes: [
            {
              origin: [-4, -5, -5],
              size: [8, 5, 10],
              uv: [0, 0],
              inflate: 0.015,
            },
            { origin: [-1, -2, -6], size: [2, 3, 2], uv: [56, 0] },
            {
              origin: [-1, -9, -1],
              size: [2, 4, 2],
              uv: [37, 8],
              inflate: -0.015,
            },
            {
              origin: [-2, -13, -2],
              size: [4, 4, 4],
              uv: [37, 0],
              inflate: -0.015,
            },
          ],
        },
        rightArm: {
          offset: [-4, -6, 0],
          boxes: [{ origin: [-3, -1, -2], size: [3, 10, 4], uv: [36, 16] }],
        },
        leftArm: {
          offset: [4, -6, 0],
          boxes: [{ origin: [0, -1, -2], size: [3, 10, 4], uv: [50, 16] }],
        },
      },
    },
    rightLeg: {
      offset: [0, -5, 0],
      boxes: [{ origin: [-4, 0, -2], size: [4, 5, 4], uv: [0, 27] }],
    },
    leftLeg: {
      offset: [0, -5, 0],
      boxes: [{ origin: [0, 0, -2], size: [4, 5, 4], uv: [16, 27] }],
    },
  },
};
