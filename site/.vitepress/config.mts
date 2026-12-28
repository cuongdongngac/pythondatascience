import { defineConfig } from 'vitepress';

function bi(vi: string, en: string): string {
  return `<span class="nav-bi"><span class="nav-vi">${vi}</span><span class="nav-en">${en}</span></span>`;
}

export default defineConfig({
  lang: 'vi-VN',
  title: 'Python Data Science Handbook',
  description: 'Sách song ngữ Anh–Việt: công cụ Python thiết yếu làm việc với dữ liệu (Jake VanderPlas)',
  cleanUrls: true,
  lastUpdated: false,

  head: [
    ['link', { rel: 'manifest', href: '/manifest.webmanifest' }],
    ['meta', { name: 'theme-color', content: '#0d7a5f' }],
    ['meta', { name: 'mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'default' }],
    ['meta', { name: 'apple-mobile-web-app-title', content: 'DS Handbook' }],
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
    siteTitle: 'Python Data Science Handbook',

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

    sidebar: {
      '/ch00/': [
        {
          text: bi('Mở đầu · Lời nói đầu', 'Intro · Preface'),
          items: [
            { text: bi('Lời nói đầu', 'Preface'), link: '/ch00/preface' },
            { text: bi('Sách dành cho ai', 'Who Is This Book For'), link: '/ch00/preface#who-is-this-book-for' },
            { text: bi('Vì sao Python', 'Why Python'), link: '/ch00/preface#why-python' },
            { text: bi('Bố cục sách', 'Book Outline'), link: '/ch00/preface#outline-of-this-book' },
            { text: bi('Cài đặt', 'Installation'), link: '/ch00/preface#installation-considerations' },
            { text: bi('Tóm tắt', 'Summary'), link: '/ch00/preface#tom-tat-summary' },
          ],
        },
      ],
      '/ch01/': [
        {
          text: bi('Chương 1 · IPython', 'Chapter 1 · IPython'),
          items: [
            { text: bi('Vượt xa Python thường', 'Beyond Normal Python'), link: '/ch01/ipython' },
            { text: bi('Shell hay Notebook', 'Shell or Notebook'), link: '/ch01/ipython#shell-or-notebook' },
            { text: bi('Trợ giúp trong IPython', 'Help in IPython'), link: '/ch01/ipython#help-and-documentation-in-ipython' },
            { text: bi('Lệnh ma thuật', 'Magic Commands'), link: '/ch01/ipython#ipython-magic-commands' },
            { text: bi('Tóm tắt chương', 'Chapter Summary'), link: '/ch01/ipython#tom-tat-chuong-chapter-summary' },
          ],
        },
      ],
      '/ch02/': [
        {
          text: bi('Chương 2 · NumPy', 'Chapter 2 · NumPy'),
          items: [
            { text: bi('Giới thiệu NumPy', 'Introduction to NumPy'), link: '/ch02/numpy' },
            { text: bi('Kiểu dữ liệu trong Python', 'Data Types in Python'), link: '/ch02/numpy#understanding-data-types-in-python' },
            { text: bi('Tạo mảng', 'Creating Arrays'), link: '/ch02/numpy#creating-arrays' },
            { text: bi('Chỉ số, cắt lát, đổi hình dạng', 'Indexing, Slicing, Reshaping'), link: '/ch02/numpy#array-indexing-slicing-and-reshaping' },
            { text: bi('Ufunc và phép gộp', 'Ufuncs and Aggregation'), link: '/ch02/numpy#universal-functions-and-aggregation' },
            { text: bi('Broadcasting và sắp xếp', 'Broadcasting and Sorting'), link: '/ch02/numpy#broadcasting-sorting-and-structured-arrays' },
            { text: bi('Tóm tắt chương', 'Chapter Summary'), link: '/ch02/numpy#tom-tat-chuong-chapter-summary' },
          ],
        },
      ],
      '/ch03/': [
        {
          text: bi('Chương 3 · Pandas', 'Chapter 3 · Pandas'),
          items: [
            { text: bi('Thao tác dữ liệu', 'Data Manipulation'), link: '/ch03/pandas' },
            { text: bi('Đối tượng Pandas', 'Pandas Objects'), link: '/ch03/pandas#introducing-pandas-objects' },
            { text: bi('Chỉ số, dữ liệu khuyết, kết hợp', 'Indexing, Missing Data, Combining'), link: '/ch03/pandas#data-indexing-missing-data-and-combining' },
            { text: bi('Gộp, nhóm, chuỗi thời gian', 'Aggregation, Grouping, Time Series'), link: '/ch03/pandas#aggregation-grouping-and-time-series' },
            { text: bi('Tóm tắt chương', 'Chapter Summary'), link: '/ch03/pandas#tom-tat-chuong-chapter-summary' },
          ],
        },
      ],
      '/ch04/': [
        {
          text: bi('Chương 4 · Matplotlib', 'Chapter 4 · Matplotlib'),
          items: [
            { text: bi('Trực quan hóa', 'Visualization'), link: '/ch04/matplotlib' },
            { text: bi('Mẹo chung và giao diện', 'Tips and Interfaces'), link: '/ch04/matplotlib#general-tips-and-interfaces' },
            { text: bi('Tóm tắt chương', 'Chapter Summary'), link: '/ch04/matplotlib#tom-tat-chuong-chapter-summary' },
          ],
        },
      ],
      '/ch05/': [
        {
          text: bi('Chương 5 · Học máy', 'Chapter 5 · Machine Learning'),
          items: [
            { text: bi('Học máy với Scikit-Learn', 'Machine Learning'), link: '/ch05/machine-learning' },
            { text: bi('Estimator và kiểm định', 'Estimator and Validation'), link: '/ch05/machine-learning#the-estimator-api-and-model-validation' },
            { text: bi('Tóm tắt chương', 'Chapter Summary'), link: '/ch05/machine-learning#tom-tat-chuong-chapter-summary' },
          ],
        },
      ],
    },
  },
});
