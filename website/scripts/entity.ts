import { Euler, Matrix4 } from "three";
import type { ElementSpec, Vec3 } from "../shared/icon";

/** 与原版实体模型的 addBox 对应 */
export interface EntityBox {
  origin: Vec3;
  size: Vec3;
  /** 在 64x64 实体贴图中的像素偏移 */
  uv: [number, number];
  /** 各面向外扩张的距离, 用于避免重叠面闪烁 */
  inflate?: number;
}

/** 偏移与旋转均相对父部件, 旋转为弧度 */
export interface EntityPart {
  offset: Vec3;
  rotation?: Vec3;
  boxes?: EntityBox[];
  children?: Record<string, EntityPart>;
}

// 模型面的 UV 以 16 为基准, 与贴图实际尺寸无关
const UV_SCALE = 16 / 64;

export function entityElement(
  { origin: [x, y, z], size: [w, h, d], uv: [u, v], inflate = 0 }: EntityBox,
  texture: string,
): ElementSpec {
  const face = (x1: number, y1: number, x2: number, y2: number) => ({
    texture,
    uv: [x1, y1, x2, y2].map((n) => n * UV_SCALE) as [
      number,
      number,
      number,
      number,
    ],
  });
  const side = v + d;
  // 实体贴图按 y 轴向下展开, 而此处坐标的 y 轴向上, 因此侧面的 UV 是颠倒的
  return {
    from: [x - inflate, y - inflate, z - inflate],
    to: [x + w + inflate, y + h + inflate, z + d + inflate],
    faces: {
      up: face(u + d + w, v + d, u + d + 2 * w, v),
      down: face(u + d, v, u + d + w, v + d),
      south: face(u + 2 * d + 2 * w, side + h, u + 2 * d + w, side),
      west: face(u + d, side + h, u, side),
      north: face(u + d + w, side + h, u + d, side),
      east: face(u + 2 * d + w, side + h, u + d + w, side),
    },
  };
}

export function entityElements(
  parts: Record<string, EntityPart>,
  texture: string,
  parent: Matrix4,
): ElementSpec[] {
  return Object.values(parts).flatMap((part) => {
    const matrix = parent
      .clone()
      .multiply(new Matrix4().makeTranslation(...part.offset));
    if (part.rotation) {
      matrix.multiply(
        new Matrix4().makeRotationFromEuler(new Euler(...part.rotation, "ZYX")),
      );
    }
    return [
      ...(part.boxes ?? []).map((box) => ({
        ...entityElement(box, texture),
        matrix: matrix.toArray(),
      })),
      ...entityElements(part.children ?? {}, texture, matrix),
    ];
  });
}
