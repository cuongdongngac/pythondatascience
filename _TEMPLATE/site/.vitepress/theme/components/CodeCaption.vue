<template>
  <p class="code-caption" :class="`code-caption-${mode}`">
    <span class="cc-en">{{ en }}</span>
    <span class="cc-vi">{{ vi }}</span>
  </p>
</template>

<script setup lang="ts">
import { useBilingualMode } from '../composables/useBilingualMode';

defineProps<{
  en: string;
  vi: string;
}>();

const { mode } = useBilingualMode();
</script>

<style scoped>
.code-caption {
  margin: 16px 0 4px;
  line-height: 1.5;
}

.cc-en {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.cc-vi {
  display: block;
  font-size: 12px;
  color: var(--vp-c-text-2);
  margin-top: 2px;
}

.code-caption-vi .cc-en {
  display: none;
}

.code-caption-en .cc-vi {
  display: none;
}
</style>
