// 用法: node script/generate_waxed_copper_recipes.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE_DIR = join(
  import.meta.dirname,
  "../src/data/lazy_minecraft/recipe",
);

const OXIDATION_STAGES = ["exposed", "weathered", "oxidized"];

// 若新增铜质物品, 在对应的配方书分类下加入其未氧化状态的 ID 即可.
// 若氧化变种的 ID 不是 "{氧化程度}_{ID}", 则写为 { id, oxidizedId }, 变种 ID 为 "{氧化程度}_{oxidizedId}".
const COPPER_ITEMS = {
  building: [
    { id: "copper_block", oxidizedId: "copper" },
    "chiseled_copper",
    "copper_grate",
    "cut_copper",
    "cut_copper_stairs",
    "cut_copper_slab",
    "copper_golem_statue",
    "lightning_rod",
  ],
  redstone: ["copper_bulb", "copper_door", "copper_trapdoor"],
  misc: ["copper_bars", "copper_chain", "copper_lantern", "copper_chest"],
};

function expandVariants(item) {
  const { id, oxidizedId = id } =
    typeof item === "string" ? { id: item } : item;
  return [id, ...OXIDATION_STAGES.map((stage) => `${stage}_${oxidizedId}`)];
}

function createWaxingRecipe(id, category) {
  return {
    type: "minecraft:crafting_shapeless",
    category,
    ingredients: [
      ...Array(4).fill(`minecraft:${id}`),
      "minecraft:honeycomb_block",
    ],
    result: {
      id: `minecraft:waxed_${id}`,
      count: 4,
    },
  };
}

const recipes = Object.entries(COPPER_ITEMS).flatMap(([category, items]) =>
  items.flatMap(expandVariants).map((id) => createWaxingRecipe(id, category)),
);

mkdirSync(RECIPE_DIR, { recursive: true });
for (const recipe of recipes) {
  const fileName = recipe.result.id.replace("minecraft:", "");
  writeFileSync(
    join(RECIPE_DIR, `${fileName}.json`),
    `${JSON.stringify(recipe, null, 2)}\n`,
  );
}

console.log(`已生成 ${recipes.length} 个涂蜡配方`);
