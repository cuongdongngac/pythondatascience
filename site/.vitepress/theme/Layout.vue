<template>
  <Layout>
    <template #nav-bar-content-after>
      <FigLangControl v-if="hasFigs" />
      <LanguageToggle />
    </template>

    <template #layout-bottom>
      <div class="chapter-dock">
        <div class="chapter-dock-inner">
          <ChapterNav placement="bottom" />
        </div>
      </div>
      <SidebarToggle />
      <PwaInstall />
    </template>
  </Layout>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue';
import DefaultTheme from 'vitepress/theme';
import ChapterNav from './components/ChapterNav.vue';
import FigLangControl from './components/FigLangControl.vue';
import LanguageToggle from './components/LanguageToggle.vue';
import PwaInstall from './components/PwaInstall.vue';
import SidebarToggle from './components/SidebarToggle.vue';
import { initBilingualMode } from './composables/useBilingualMode';
import figsData from '../data/figs.json';

const { Layout } = DefaultTheme;
const hasFigs = (figsData as { count?: number }).count ? (figsData as { count: number }).count > 0 : false;

function onMobileSidebarLinkClick(e: MouseEvent) {
  if (typeof window === 'undefined' || window.innerWidth >= 960) return;
  const target = e.target as HTMLElement | null;
  const link = target?.closest('.VPSidebar.open a[href]') as HTMLAnchorElement | null;
  if (!link) return;

  const href = link.getAttribute('href');
  if (!href) return;

  let targetUrl: URL | null = null;
  try {
    targetUrl = new URL(href, window.location.href);
  } catch {
    targetUrl = null;
  }

  const normPath = (p: string) => p.replace(/\/index\.html$/, '').replace(/\.html$/, '').replace(/\/$/, '') || '/';
  const isSamePage =
    !!targetUrl &&
    targetUrl.origin === window.location.origin &&
    normPath(targetUrl.pathname) === normPath(window.location.pathname);

  // Close the mobile sidebar drawer immediately after the link click dispatches.
  window.setTimeout(() => {
    const backdrop = document.querySelector<HTMLElement>('.VPBackdrop.backdrop');
    if (backdrop) {
      backdrop.click();
    }

    if (isSamePage && targetUrl) {
      // Wait for VPSidebar's scroll lock to release before scrolling to the target section.
      const hash = targetUrl.hash;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (hash) {
            const id = decodeURIComponent(hash.slice(1));
            const heading = document.getElementById(id);
            if (heading) {
              heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
      });
    }
  }, 0);
}

onMounted(() => {
  initBilingualMode();
  if (typeof document !== 'undefined') {
    document.addEventListener('click', onMobileSidebarLinkClick, true);
  }
});

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    document.removeEventListener('click', onMobileSidebarLinkClick, true);
  }
});
</script>

<style>
.chapter-dock {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 50;
  display: flex;
  justify-content: flex-start;
  text-align: left;
  padding: 8px 12px calc(8px + env(safe-area-inset-bottom, 0px));
  background: var(--vp-c-bg-soft);
  border-top: 1px solid var(--vp-c-divider);
}

.chapter-dock-inner {
  width: 100%;
}

.VPContent {
  padding-bottom: 72px;
}
</style>
