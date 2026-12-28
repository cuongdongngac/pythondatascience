<template>
  <div
    v-if="hasSidebar"
    class="sidebar-resize-grip"
    role="separator"
    aria-orientation="vertical"
    aria-label="Kéo để đổi rộng sidebar"
    title="Kéo để đổi rộng sidebar"
    @pointerdown="onPointerDown"
  >
    <span class="sidebar-resize-line" />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount } from 'vue';
import { useData } from 'vitepress';

const STORAGE_KEY = 'bilingual-book-sidebar-width';
const MIN_WIDTH = 200;
const MAX_WIDTH = 440;
const LAYOUT_MAX_WIDTH = 1560;

const { frontmatter, page } = useData();

const hasSidebar = computed(() => {
  if (frontmatter.value.sidebar === false) return false;
  return !page.value.isNotFound;
});

function sidebarLeftEdge(): number {
  if (typeof window === 'undefined') return 0;
  return Math.max(0, (window.innerWidth - LAYOUT_MAX_WIDTH) / 2);
}

function applyWidth(px: number): number {
  const w = Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, Math.round(px)));
  document.documentElement.style.setProperty('--vp-sidebar-width', `${w}px`);
  return w;
}

function onPointerDown(e: PointerEvent) {
  if (typeof window === 'undefined') return;
  e.preventDefault();
  let lastWidth = 0;
  document.documentElement.classList.add('sidebar-resizing');

  const onMove = (ev: PointerEvent) => {
    lastWidth = applyWidth(ev.clientX - sidebarLeftEdge());
  };
  const onUp = () => {
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onUp);
    document.documentElement.classList.remove('sidebar-resizing');
    try {
      if (lastWidth > 0) {
        window.localStorage.setItem(STORAGE_KEY, String(lastWidth));
      }
    } catch {
      /* ignore storage errors */
    }
  };

  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', onUp);
}

onMounted(() => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const px = parseFloat(saved || '');
    if (Number.isFinite(px)) {
      applyWidth(px);
    }
  } catch {
    /* ignore storage errors */
  }
});

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    document.documentElement.classList.remove('sidebar-resizing');
  }
});
</script>

<style scoped>
.sidebar-resize-grip {
  position: fixed;
  top: calc(var(--vp-nav-height) + env(safe-area-inset-top, 0px) + 8px);
  bottom: 64px;
  left: calc(max(0px, (100vw - var(--vp-layout-max-width)) / 2) + var(--vp-sidebar-width) - 6px);
  z-index: 40;
  width: 12px;
  display: flex;
  align-items: stretch;
  justify-content: center;
  cursor: ew-resize;
  touch-action: none;
}

.sidebar-resize-line {
  width: 3px;
  border-radius: 3px;
  background: transparent;
  transition: background-color 0.15s ease;
}

.sidebar-resize-grip:hover .sidebar-resize-line {
  background: var(--vp-c-brand-1);
  opacity: 0.55;
}

html.sidebar-resizing .sidebar-resize-line {
  background: var(--vp-c-brand-1);
  opacity: 1;
}

@media (max-width: 959px) {
  .sidebar-resize-grip {
    display: none;
  }
}
</style>
