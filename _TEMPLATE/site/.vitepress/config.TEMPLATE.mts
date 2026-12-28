// ============================================================================
// KHUNG CONFIG CHUNG — copy thành config.mts rồi điền chỗ đánh dấu TODO.
// Quy ước placeholder: {{TEN_SACH}} {{TEN_SACH_NGAN}} {{MO_TA}} {{MAU_CHU_DAO}}
// Không sửa phần khung (head/PWA script, search, outline, docFooter, labels).
// ============================================================================
import { defineConfig } from 'vitepress';

function bi(vi: string, en: string): string {
  return `<span class="nav-bi"><span class="nav-vi">${vi}</span><span class="nav-en">${en}</span></span>`;
}

export default defineConfig({
  lang: 'vi-VN',
  // TODO: điền tên sách + tác giả
  title: '{{TEN_SACH}}',
  description: '{{MO_TA}}',
  cleanUrls: true,
  lastUpdated: false,
  // TODO: khi đã điền hết {{placeholders}} và viết xong các chương, xóa dòng này
  // để bật lại kiểm tra dead-link.
  ignoreDeadLinks: true,

  head: [
    ['link', { rel: 'manifest', href: '/manifest.webmanifest' }],
    ['meta', { name: 'theme-color', content: '#2563eb' }],
    ['meta', { name: 'mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'default' }],
    // TODO: tên ngắn hiển thị dưới icon App (≤ 12 ký tự)
    ['meta', { name: 'apple-mobile-web-app-title', content: '{{TEN_SACH_NGAN}}' }],
    ['link', { rel: 'apple-touch-icon', href: '/icons/apple-touch-icon.png' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/icons/icon.svg' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/icons/icon-32.png' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/icons/icon-192.png' }],
    [
      'script',
      {},
      `(function(){try{var m=localStorage.getItem('bilingual-book-mode');if(m!=='vi'&&m!=='en'&&m!=='both')m='vi';document.documentElement.dataset.bilingualMode=m;document.documentElement.classList.add('bilingual-mode-'+m);}catch(e){document.documentElement.dataset.bilingualMode='vi';document.documentElement.classList.add('bilingual-mode-vi');}window.__pwaDeferredPrompt=null;window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__pwaDeferredPrompt=e;window.dispatchEvent(new Event('pwa-prompt-ready'));});window.addEventListener('appinstalled',function(){window.__pwaDeferredPrompt=null;window.dispatchEvent(new Event('pwa-app-installed'));});})();`,
    ],
  ],

  markdown: {
    math: true,
  },

  transformHtml(code) {
    return code.replace(
      /<meta name="viewport" content="width=device-width,initial-scale=1">/,
      '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
    );
  },

  themeConfig: {
    // TODO: tên sách hiển thị trên thanh điều hướng
    siteTitle: '{{TEN_SACH}}',

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'Tìm kiếm',
            buttonAriaLabel: 'Tìm kiếm nội dung sách',
          },
          modal: {
            noResultsText: 'Không tìm thấy kết quả cho',
            resetButtonTitle: 'Xóa từ khóa',
            footer: {
              selectText: 'Chọn',
              navigateText: 'Di chuyển',
              closeText: 'Đóng',
            },
          },
        },
      },
    },

    outline: {
      level: [2, 3],
      label: 'Trong trang này',
    },

    docFooter: {
      prev: bi('Mục trước', 'Previous'),
      next: bi('Mục tiếp theo', 'Next'),
    },

    sidebarMenuLabel: 'Mục lục chương',
    returnToTopLabel: 'Lên đầu trang',
    darkModeSwitchLabel: 'Giao diện',
    lightModeSwitchTitle: 'Chuyển sang giao diện sáng',
    darkModeSwitchTitle: 'Chuyển sang giao diện tối',

    // TODO: nhân mẫu 2 chương dưới đây cho toàn bộ sách.
    // Mỗi chương = 1 key '/chXX/' chứa các tiểu mục của đúng chương đó.
    // link anchor (#...) phải khớp id heading VitePress tự sinh (chữ thường, gạch nối).
    sidebar: {
      '/ch00/': [
        {
          text: bi('Mở đầu · {{TEN_MO_DAU_VI}}', 'Intro · {{TEN_MO_DAU_EN}}'),
          items: [
            { text: bi('{{TIEU_MUC_1_VI}}', '{{TIEU_MUC_1_EN}}'), link: '/ch00/{{slug-mo-dau}}' },
            { text: bi('{{TIEU_MUC_2_VI}}', '{{TIEU_MUC_2_EN}}'), link: '/ch00/{{slug-mo-dau}}#{{anchor-2}}' },
            { text: bi('Tóm tắt', 'Summary'), link: '/ch00/{{slug-mo-dau}}#{{anchor-tom-tat}}' },
          ],
        },
      ],
      '/ch01/': [
        {
          text: bi('Chương 1 · {{TEN_CHUONG_1_VI}}', 'Chapter 1 · {{TEN_CHUONG_1_EN}}'),
          items: [
            { text: bi('{{TIEU_MUC_1_VI}}', '{{TIEU_MUC_1_EN}}'), link: '/ch01/{{slug-chuong-1}}' },
            { text: bi('{{TIEU_MUC_2_VI}}', '{{TIEU_MUC_2_EN}}'), link: '/ch01/{{slug-chuong-1}}#{{anchor-2}}' },
            { text: bi('Bài thực hành', 'Practice Lab'), link: '/ch01/{{slug-chuong-1}}#{{anchor-lab}}' },
            { text: bi('Tóm tắt chương', 'Chapter Summary'), link: '/ch01/{{slug-chuong-1}}#{{anchor-tom-tat}}' },
          ],
        },
      ],
    },
  },
});
