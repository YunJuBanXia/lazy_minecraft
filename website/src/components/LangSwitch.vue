<script setup lang="ts">
import { ref } from "vue";
import type { Lang } from "../types";

const lang = defineModel<Lang>({ required: true });

const LANG_NAMES: Record<Lang, string> = { zh: "简体中文", en: "English" };

const open = ref(false);

const onFocusOut = (e: FocusEvent) => {
  if (!(e.currentTarget as HTMLElement).contains(e.relatedTarget as Node)) {
    open.value = false;
  }
};

const select = (l: Lang) => {
  lang.value = l;
  open.value = false;
};
</script>

<template>
  <div class="nav-flyout" @focusout="onFocusOut">
    <button
      type="button"
      class="nav-flyout-button"
      aria-haspopup="true"
      :aria-expanded="open"
      :aria-label="lang === 'zh' ? '切换语言' : 'Change language'"
      @click="open = !open"
    >
      <svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor">
        <path
          d="M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z"
        />
      </svg>
      <svg viewBox="0 0 24 24" class="ml-1 h-3.5 w-3.5" fill="currentColor">
        <path
          d="M12,16c-0.3,0-0.5-0.1-0.7-0.3l-6-6c-0.4-0.4-0.4-1,0-1.4s1-0.4,1.4,0l5.3,5.3l5.3-5.3c0.4-0.4,1-0.4,1.4,0s0.4,1,0,1.4l-6,6C12.5,15.9,12.3,16,12,16z"
        />
      </svg>
    </button>
    <div class="nav-flyout-menu">
      <div class="nav-menu">
        <p class="nav-menu-title">{{ LANG_NAMES[lang] }}</p>
        <template v-for="(name, l) in LANG_NAMES" :key="l">
          <button
            v-if="l !== lang"
            type="button"
            class="nav-menu-link"
            @click="select(l)"
          >
            {{ name }}
          </button>
        </template>
      </div>
    </div>
  </div>
</template>
