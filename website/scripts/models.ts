import fs from "node:fs";
import path from "node:path";
import { Matrix4 } from "three";
import type { ElementSpec, GuiTransform, IconSpec } from "../shared/icon";
import { resolveAlias } from "./aliases";
import { COPPER_GOLEM_POSES } from "./copper-golem";
import { entityElement, entityElements, type EntityBox } from "./entity";
import { assetsDir } from "./paths";

const strip = (id: string) => id.replace(/^minecraft:/, "");

const DEFAULT_GUI: GuiTransform = {
  rotation: [0, 0, 0],
  translation: [0, 0, 0],
  scale: [1, 1, 1],
};

const TINT_COLORS: Record<string, number> = {
  "minecraft:grass": 0x7cbd6b,
  "minecraft:foliage": 0x59ae30,
  "minecraft:dry_foliage": 0x8a7a47,
  "minecraft:water": 0x3f76e4,
};

const readJson = (file: string): any | undefined =>
  fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : undefined;

export const textureFile = (texture: string) =>
  path.join(assetsDir, "textures", `${strip(texture)}.png`);

interface ItemModelRef {
  model: string;
  tints: number[];
}

function parseTints(raw: any[] | undefined): number[] {
  return (raw ?? []).map((tint) => {
    if (tint.type === "minecraft:constant") return tint.value & 0xffffff;
    if (TINT_COLORS[tint.type] !== undefined) return TINT_COLORS[tint.type];
    if (typeof tint.default === "number") return tint.default & 0xffffff;
    return 0xffffff;
  });
}

/** 从 items/*.json 的模型树中取出具有代表性的静态模型 */
function pickModel(node: any): ItemModelRef | undefined {
  if (!node) return undefined;
  switch (node.type) {
    case "minecraft:model":
      return { model: node.model, tints: parseTints(node.tints) };
    case "minecraft:special":
      return { model: node.base, tints: [] };
    case "minecraft:condition":
      return pickModel(node.on_false ?? node.on_true);
    case "minecraft:select":
      return pickModel(node.fallback ?? node.cases?.[0]?.model);
    case "minecraft:range_dispatch":
      return pickModel(node.fallback ?? node.entries?.[0]?.model);
    case "minecraft:composite":
      return pickModel(node.models?.[0]);
    default:
      return undefined;
  }
}

interface FlatModel {
  root?: string;
  elements?: any[];
  textures: Record<string, string>;
  gui?: any;
  guiLight?: string;
}

function flattenModel(modelId: string): FlatModel | undefined {
  const chain: any[] = [];
  let root: string | undefined;
  let current: string | undefined = strip(modelId);
  while (current) {
    if (current.startsWith("builtin/")) {
      root = current.slice("builtin/".length);
      break;
    }
    const json = readJson(path.join(assetsDir, "models", `${current}.json`));
    if (!json) return undefined;
    chain.push(json);
    current = json.parent ? strip(json.parent) : undefined;
  }

  const textures: Record<string, string> = {};
  for (const json of [...chain].reverse()) {
    Object.assign(textures, json.textures);
  }
  const firstDefined = <T>(pick: (json: any) => T | undefined) => {
    for (const json of chain) {
      const value = pick(json);
      if (value !== undefined) return value;
    }
    return undefined;
  };

  return {
    root,
    textures,
    elements: firstDefined((j) => j.elements),
    gui: firstDefined((j) => j.display?.gui),
    guiLight: firstDefined((j) => j.gui_light),
  };
}

function resolveTexture(
  ref: string | undefined,
  textures: Record<string, string>,
): string | undefined {
  let value = ref;
  for (let i = 0; i < 16 && value?.startsWith("#"); i++) {
    value = textures[value.slice(1)];
  }
  return value && !value.startsWith("#") ? strip(value) : undefined;
}

function bakeElements(
  elements: any[],
  textures: Record<string, string>,
): ElementSpec[] {
  const result: ElementSpec[] = [];
  for (const element of elements) {
    const faces: ElementSpec["faces"] = {};
    for (const [dir, face] of Object.entries<any>(element.faces ?? {})) {
      const texture = resolveTexture(face.texture, textures);
      if (!texture || !fs.existsSync(textureFile(texture))) continue;
      faces[dir as keyof ElementSpec["faces"]] = {
        texture,
        uv: face.uv,
        rotation: face.rotation,
        tintindex: face.tintindex,
      };
    }
    if (Object.keys(faces).length === 0) continue;
    result.push({
      from: element.from,
      to: element.to,
      rotation: element.rotation,
      faces,
    });
  }
  return result;
}

const cubeOf = (texture: string): ElementSpec => {
  const face = { texture };
  return {
    from: [0, 0, 0],
    to: [16, 16, 16],
    faces: {
      down: face,
      up: face,
      north: face,
      south: face,
      west: face,
      east: face,
    },
  };
};

const BLOCK_GUI: GuiTransform = {
  rotation: [30, 225, 0],
  translation: [0, 0, 0],
  scale: [0.625, 0.625, 0.625],
};

function planFromModel(modelId: string, tints: number[]): IconSpec | undefined {
  const model = flattenModel(modelId);
  if (!model) return undefined;
  const gui: GuiTransform = model.gui
    ? {
        rotation: model.gui.rotation ?? DEFAULT_GUI.rotation,
        translation: model.gui.translation ?? DEFAULT_GUI.translation,
        scale: model.gui.scale ?? DEFAULT_GUI.scale,
      }
    : DEFAULT_GUI;

  if (model.elements) {
    const elements = bakeElements(model.elements, model.textures);
    if (elements.length === 0) return undefined;
    return {
      kind: "model",
      elements,
      gui,
      flatLight: model.guiLight === "front",
      tints,
    };
  }

  if (model.root === "generated") {
    const layers: { texture: string; tint?: number }[] = [];
    for (let i = 0; model.textures[`layer${i}`]; i++) {
      const texture = resolveTexture(
        model.textures[`layer${i}`],
        model.textures,
      );
      if (texture && fs.existsSync(textureFile(texture))) {
        layers.push({ texture, tint: tints[i] });
      }
    }
    return layers.length > 0 ? { kind: "flat", layers } : undefined;
  }

  // 箱子, 床等依赖实体渲染器的物品, 以粒子贴图渲染的方块代替
  const particle = resolveTexture("#particle", model.textures);
  if (particle && fs.existsSync(textureFile(particle))) {
    return {
      kind: "model",
      elements: [cubeOf(particle)],
      gui: BLOCK_GUI,
      flatLight: false,
      tints: [],
    };
  }
  return undefined;
}

/** 找到物品定义中箱子专用模型使用的实体贴图名 */
function findChestTexture(node: any): string | undefined {
  if (!node) return undefined;
  if (
    node.type === "minecraft:special" &&
    node.model?.type === "minecraft:chest"
  ) {
    return strip(node.model.texture);
  }
  return findChestTexture(
    node.model ?? node.fallback ?? node.on_false ?? node.cases?.[0]?.model,
  );
}

function templateGui(modelId: string): GuiTransform {
  const gui = flattenModel(modelId)?.gui;
  return gui
    ? {
        rotation: gui.rotation,
        translation: gui.translation,
        scale: gui.scale,
      }
    : DEFAULT_GUI;
}

const CHEST_BOXES: EntityBox[] = [
  { origin: [1, 0, 1], size: [14, 10, 14], uv: [0, 19] },
  { origin: [1, 9, 1], size: [14, 5, 14], uv: [0, 0] },
  { origin: [7, 7, 15], size: [2, 4, 1], uv: [0, 0] },
];

function planChest(name: string): IconSpec | undefined {
  const definition = readJson(path.join(assetsDir, "items", `${name}.json`));
  const texture = findChestTexture(definition?.model);
  if (!texture || !fs.existsSync(textureFile(`entity/chest/${texture}`))) {
    return undefined;
  }
  const entity = `entity/chest/${texture}`;
  return {
    kind: "model",
    elements: CHEST_BOXES.map((box) => entityElement(box, entity)),
    gui: templateGui("item/template_chest"),
    flatLight: false,
    tints: [],
  };
}

// 原版绘制铜傀儡像物品时的变换, 模型保持倒置, 由 template_copper_golem_statue 的 display 变换翻正
const COPPER_GOLEM_ROOT = new Matrix4()
  .makeTranslation(8, 24, 8)
  .multiply(new Matrix4().makeRotationY(Math.PI));

/** 按物品定义中的顺序返回各姿势的图标, 第一项为未指定姿势时的外观 */
function planCopperGolemStatue(
  name: string,
): { pose: string; spec: IconSpec }[] {
  const root = readJson(path.join(assetsDir, "items", `${name}.json`))?.model;
  const nodes = [
    root?.fallback,
    ...(root?.cases ?? []).map((c: any) => c.model),
  ];
  return nodes.flatMap((node) => {
    if (node?.model?.type !== "minecraft:copper_golem_statue") return [];
    const { pose, texture: file } = node.model;
    const parts = COPPER_GOLEM_POSES[pose];
    const texture = strip(file).replace(/^textures\/|\.png$/g, "");
    if (!parts || !fs.existsSync(textureFile(texture))) return [];
    return {
      pose,
      spec: {
        kind: "model",
        elements: entityElements(parts, texture, COPPER_GOLEM_ROOT),
        gui: templateGui("item/template_copper_golem_statue"),
        flatLight: false,
        tints: [],
      },
    };
  });
}

function planIcon(itemId: string): IconSpec | undefined {
  const name = strip(resolveAlias(itemId));
  const chest = planChest(name);
  if (chest) return chest;
  const definition = readJson(path.join(assetsDir, "items", `${name}.json`));
  const ref = pickModel(definition?.model);
  const candidates: ItemModelRef[] = [
    ...(ref ? [ref] : []),
    { model: `item/${name}`, tints: [] },
    { model: `block/${name}`, tints: [] },
  ];
  for (const candidate of candidates) {
    const plan = planFromModel(candidate.model, candidate.tints);
    if (plan) return plan;
  }
  if (fs.existsSync(textureFile(`item/${name}`))) {
    return { kind: "flat", layers: [{ texture: `item/${name}` }] };
  }
  return undefined;
}

/** 同一物品可能有多种外观, 第一项为默认外观, 其图标名与物品 ID 一致 */
export function planIcons(itemId: string): { name: string; spec: IconSpec }[] {
  const name = strip(itemId);
  const poses = planCopperGolemStatue(name);
  if (poses.length > 0) {
    return poses.map(({ pose, spec }, i) => ({
      name: i === 0 ? name : `${name}.${pose}`,
      spec,
    }));
  }
  const spec = planIcon(itemId);
  return spec ? [{ name, spec }] : [];
}
