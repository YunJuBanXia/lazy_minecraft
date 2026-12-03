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
  sitting: {
    body: {
      offset: [0, -3, 2.325],
      boxes: [
        { origin: [-3, -4, -4.525], size: [6, 1, 6], uv: [3, 19] },
        { origin: [-4, -3, -3.525], size: [8, 6, 6], uv: [0, 15] },
      ],
      children: {
        bodyR1: {
          offset: [0, -1, -4.325],
          rotation: [0, 0, -3.1416],
          boxes: [{ origin: [-4, -3, -2.2], size: [8, 6, 3], uv: [3, 18] }],
        },
        head: {
          offset: [0, -6, -0.2],
          boxes: [
            {
              origin: [-1, -7, -3.3],
              size: [2, 4, 2],
              uv: [37, 8],
              inflate: -0.015,
            },
            {
              origin: [-2, -11, -4.3],
              size: [4, 4, 4],
              uv: [37, 0],
              inflate: -0.015,
            },
            { origin: [-4, -3, -7.325], size: [8, 5, 10], uv: [0, 0] },
            { origin: [-1, 0, -8.325], size: [2, 3, 2], uv: [56, 0] },
          ],
        },
        rightArm: {
          offset: [-4, -5.6, -1.8],
          rotation: [0.4363, 0, 0],
          children: {
            rightArmR1: {
              offset: [0, 0.0893, 0.1198],
              rotation: [-1.0472, 0, 0],
              boxes: [
                {
                  origin: [-3.075, -0.9733, -1.9966],
                  size: [3, 10, 4],
                  uv: [36, 16],
                },
              ],
            },
          },
        },
        leftArm: {
          offset: [4, -5.6, -1.7],
          rotation: [0.4363, 0, 0],
          children: {
            leftArmR1: {
              offset: [0, -0.0015, -0.0808],
              rotation: [-1.0472, 0, 0],
              boxes: [
                {
                  origin: [0.075, -1.0443, -1.8997],
                  size: [3, 10, 4],
                  uv: [50, 16],
                },
              ],
            },
          },
        },
      },
    },
    rightLeg: {
      offset: [-2.1, -2.1, -2.075],
      children: {
        rightLegR1: {
          offset: [0.05, -1.9, 1.075],
          rotation: [-1.5708, 0, 0],
          boxes: [{ origin: [-2, 0.975, 0], size: [4, 5, 4], uv: [0, 27] }],
        },
      },
    },
    leftLeg: {
      offset: [2, -2, -2.075],
      children: {
        leftLegR1: {
          offset: [0.05, -2, 1.075],
          rotation: [-1.5708, 0, 0],
          boxes: [{ origin: [-2, 0.975, 0], size: [4, 5, 4], uv: [16, 27] }],
        },
      },
    },
  },
  running: {
    body: {
      offset: [-1.064, -5, 0],
      children: {
        bodyR1: {
          offset: [1.1, 0.1, 0.7],
          rotation: [0.1204, -0.0064, -0.0779],
          boxes: [
            { origin: [-4.02, -6.116, -3.5], size: [8, 6, 6], uv: [0, 15] },
          ],
        },
        head: {
          offset: [0.7, -5.6, -1.8],
          boxes: [
            { origin: [-4, -5.1, -5], size: [8, 5, 10], uv: [0, 0] },
            { origin: [-1.02, -2.1, -6], size: [2, 3, 2], uv: [56, 0] },
            {
              origin: [-1.02, -9.1, -1],
              size: [2, 4, 2],
              uv: [37, 8],
              inflate: -0.015,
            },
            {
              origin: [-2, -13.1, -2],
              size: [4, 4, 4],
              uv: [37, 0],
              inflate: -0.015,
            },
          ],
        },
        rightArm: {
          offset: [-4, -6, 0],
          children: {
            rightArmR1: {
              offset: [0.7, -0.248, -1.62],
              rotation: [1.0036, 0, 0],
              boxes: [
                {
                  origin: [-3.052, -1.11, -2.036],
                  size: [3, 10, 4],
                  uv: [36, 16],
                },
              ],
            },
          },
        },
        leftArm: {
          offset: [4, -6, 0],
          children: {
            leftArmR1: {
              offset: [0.732, 0, 0],
              rotation: [-0.8715, -0.0535, -0.0449],
              boxes: [
                { origin: [0.032, -1.1, -2], size: [3, 10, 4], uv: [50, 16] },
              ],
            },
          },
        },
      },
    },
    rightLeg: {
      offset: [-3.064, -5, 0],
      children: {
        rightLegR1: {
          offset: [1.048, 0, -0.9],
          rotation: [-0.8727, 0, 0],
          boxes: [
            { origin: [-1.856, -0.1, -1.09], size: [4, 5, 4], uv: [0, 27] },
          ],
        },
      },
    },
    leftLeg: {
      offset: [0.936, -5, 0],
      children: {
        leftLegR1: {
          offset: [1, 0, 0],
          rotation: [0.7854, 0, 0],
          boxes: [
            { origin: [-2.088, -0.1, -2], size: [4, 5, 4], uv: [16, 27] },
          ],
        },
      },
    },
  },
  star: {
    body: {
      offset: [0, -5, 0],
      boxes: [{ origin: [-4, -6, -3], size: [8, 6, 6], uv: [0, 15] }],
      children: {
        head: {
          offset: [0, -6, 0],
          boxes: [
            { origin: [-4, -5, -5], size: [8, 5, 10], uv: [0, 0] },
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
          children: {
            rightArmR1: {
              offset: [1, 1, 0],
              rotation: [0, 0, 1.9199],
              boxes: [
                { origin: [-1.5, -5, -2], size: [3, 10, 4], uv: [36, 16] },
              ],
            },
          },
        },
        leftArm: {
          offset: [4, -6, 0],
          children: {
            leftArmR1: {
              offset: [-1, 1, 0],
              rotation: [0, 0, -1.9199],
              boxes: [
                { origin: [-1.5, -5, -2], size: [3, 10, 4], uv: [50, 16] },
              ],
            },
          },
        },
      },
    },
    rightLeg: {
      offset: [-3, -5, 0],
      children: {
        rightLegR1: {
          offset: [0.35, 2, 0.01],
          rotation: [0, 0, 0.2618],
          boxes: [{ origin: [-2, -2.5, -2], size: [4, 5, 4], uv: [0, 27] }],
        },
      },
    },
    leftLeg: {
      offset: [1, -5, 0],
      children: {
        leftLegR1: {
          offset: [1.65, 2, 0],
          rotation: [0, 0, -0.2618],
          boxes: [{ origin: [-2, -2.5, -2], size: [4, 5, 4], uv: [16, 27] }],
        },
      },
    },
  },
};
