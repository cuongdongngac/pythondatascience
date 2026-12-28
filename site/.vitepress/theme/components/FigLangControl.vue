<template>
  <div class="fig-lang-nav" title="Chọn ngôn ngữ mặc định cho hình ảnh">
    <span class="fig-lang-label">Ảnh:</span>
    <div class="fig-lang-pill" role="group" aria-label="Ngôn ngữ hình mặc định">
      <button
        type="button"
        :class="{ active: figLang === 'en' }"
        @click="setFigLang('en')"
      >
        EN
      </button>
      <button
        type="button"
        :class="{ active: figLang === 'vi' }"
        @click="setFigLang('vi')"
      >
        VI
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, watch, nextTick } from 'vue';
import { useRoute, withBase } from 'vitepress';
import figsData from '../../data/figs.json';
import { useFigLang, type FigLang } from '../composables/useFigLang';

interface FigMeta {
  id: string;
  srcEn: string;
  srcVi: string;
  viStatus: string;
}

const { figLang, setFigLang } = useFigLang();
const route = useRoute();
const byId = (figsData as { byId: Record<string, FigMeta> }).byId || {};

function applyLangToFigure(figEl: HTMLElement, lang: FigLang) {
  const img = figEl.querySelector('img');
  if (!img) return;
  const origEn = figEl.dataset.srcEn || img.getAttribute('src') || '';
  if (!figEl.dataset.srcEn) {
    figEl.dataset.srcEn = origEn;
  }
  const origVi =
    figEl.dataset.srcVi ||
    origEn.replace(/\/figs\//, '/figs-vi/');
  if (!figEl.dataset.srcVi) {
    figEl.dataset.srcVi = origVi;
  }

  img.setAttribute('src', lang === 'vi' ? origVi : origEn);
  figEl.dataset.currentLang = lang;

  const btns = figEl.querySelectorAll<HTMLButtonElement>('.fig-inline-switch button');
  btns.forEach((b) => {
    b.classList.toggle('active', b.dataset.lang === lang);
  });

  const statusEl = figEl.querySelector<HTMLElement>('.fig-inline-status');
  if (statusEl) {
    const meta = figEl.id ? byId[figEl.id] : undefined;
    if (lang === 'en') {
      statusEl.textContent = 'EN';
      statusEl.dataset.state = 'en';
    } else if (meta?.viStatus === 'localized') {
      statusEl.textContent = 'VI · Đã Việt hóa';
      statusEl.dataset.state = 'localized';
    } else if (meta?.viStatus === 'no-label') {
      statusEl.textContent = 'Không cần dịch nhãn';
      statusEl.dataset.state = 'no-label';
    } else {
      statusEl.textContent = 'VI · Chờ Việt hóa (bản EN)';
      statusEl.dataset.state = 'pending';
    }
  }
}

function enhanceFigures() {
  if (typeof document === 'undefined') return;
  const figures = document.querySelectorAll<HTMLElement>('.vp-doc figure');
  figures.forEach((figEl) => {
    const img = figEl.querySelector('img');
    if (!img) return;

    const meta = figEl.id ? byId[figEl.id] : undefined;
    if (meta) {
      figEl.dataset.srcEn = withBase(meta.srcEn);
      figEl.dataset.srcVi = withBase(meta.srcVi);
    }

    if (!figEl.querySelector('.fig-inline-toolbar')) {
      const bar = document.createElement('div');
      bar.className = 'fig-inline-toolbar';

      const status = document.createElement('span');
      status.className = 'fig-inline-status';

      const sw = document.createElement('div');
      sw.className = 'fig-inline-switch';

      for (const code of ['en', 'vi'] as FigLang[]) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.dataset.lang = code;
        btn.textContent = code.toUpperCase();
        btn.addEventListener('click', () => {
          figEl.dataset.overrideLang = code;
          applyLangToFigure(figEl, code);
        });
        sw.appendChild(btn);
      }

      bar.appendChild(status);
      bar.appendChild(sw);
      figEl.insertBefore(bar, figEl.firstChild);
    }

    const effectiveLang = (figEl.dataset.overrideLang as FigLang | undefined) || figLang.value;
    applyLangToFigure(figEl, effectiveLang);
  });
}

function syncAllFiguresToGlobal() {
  if (typeof document === 'undefined') return;
  const figures = document.querySelectorAll<HTMLElement>('.vp-doc figure');
  figures.forEach((figEl) => {
    delete figEl.dataset.overrideLang;
    applyLangToFigure(figEl, figLang.value);
  });
}

onMounted(async () => {
  await nextTick();
  enhanceFigures();
});

watch(
  () => route.path,
  async () => {
    await nextTick();
    setTimeout(enhanceFigures, 40);
  }
);

watch(figLang, () => {
  syncAllFiguresToGlobal();
});
</script>

<style scoped>
.fig-lang-nav {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-left: 10px;
}

.fig-lang-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.fig-lang-pill {
  display: inline-flex;
  border-radius: 7px;
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.fig-lang-pill button {
  padding: 2px 8px;
  font-size: 11.5px;
  font-weight: 700;
  border: none;
  background: transparent;
  color: var(--vp-c-text-2);
  cursor: pointer;
  transition: all 0.15s ease;
}

.fig-lang-pill button.active {
  background: var(--vp-c-brand-1);
  color: #fff;
}

@media (max-width: 640px) {
  .fig-lang-label {
    display: none;
  }
}
</style>
