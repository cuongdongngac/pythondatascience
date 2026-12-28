<template>
  <component
    :is="tag"
    :id="anchor"
    :class="['bi-heading', `bi-heading-${mode}`]"
    tabindex="-1"
  >
    <a
      class="header-anchor"
      :href="`#${anchor}`"
      :aria-label="`Permalink to ${en}`"
    >​</a>
    <span class="bh-en">{{ en }}</span>
    <span class="bh-vi">{{ vi }}</span>
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useBilingualMode } from '../composables/useBilingualMode';

const props = withDefaults(
  defineProps<{
    en: string;
    vi: string;
    anchor: string;
    level?: 1 | 2;
  }>(),
  { level: 2 }
);

const { mode } = useBilingualMode();
const tag = computed(() => (props.level === 1 ? 'h1' : 'h2'));
</script>

<style scoped>
.bi-heading .bh-en {
  display: block;
}

.bi-heading .bh-vi {
  display: block;
  font-size: 0.95rem;
  font-weight: 400;
  font-style: italic;
  line-height: 1.5;
  color: var(--vp-c-text-2);
  margin-top: 6px;
}

.bi-heading-vi .bh-en {
  display: none;
}

.bi-heading-vi .bh-vi {
  font-size: 1em;
  font-weight: inherit;
  font-style: normal;
  color: inherit;
  margin-top: 0;
}

.bi-heading-en .bh-vi {
  display: none;
}
</style>
