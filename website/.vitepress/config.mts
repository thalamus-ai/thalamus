import markdownItFootnote from 'markdown-it-footnote'
import { generateSidebar } from 'vitepress-sidebar'
import type { VitePressSidebarOptions } from 'vitepress-sidebar'

const repoUrl =
  process.env.DOCUMENTATION_REPOSITORY_URL || 'https://github.com/thalamus-ai/thalamus'

const pagesBase = process.env.PAGES_BASE
const base = pagesBase ? `/${pagesBase}/` : '/'

// Auto-generated sidebars via vitepress-sidebar.
// Ordered by the `order` frontmatter field.
const sidebarOptions = (scanStartPath: string, resolvePath: string): VitePressSidebarOptions => ({
  documentRootPath: '.',
  scanStartPath,
  resolvePath,
  collapsed: true,
  useTitleFromFileHeading: true,
  useTitleFromFrontmatter: true,
  frontmatterTitleFieldName: 'sidebarTitle',
  useFolderLinkFromIndexFile: true,
  useFolderTitleFromIndexFile: true,
  sortMenusByFrontmatterOrder: true,
  frontmatterOrderDefaultValue: 1000,
})

const docsSidebar = generateSidebar([sidebarOptions('docs', '/docs/')])['/docs/']
const communitySidebar = generateSidebar([sidebarOptions('community', '/community/')])['/community/']

const sidebar = {
  ...docsSidebar,
  items: [
    ...docsSidebar.items,
    {
      text: 'Community',
      base: communitySidebar.base,
      link: 'index.md',
      collapsed: true,
      items: communitySidebar.items,
    },
  ],
}

const allSidebars = {
  '/docs/': sidebar,
  '/community/': sidebar,
}

export default {
  title: 'Thalamus',
  description: 'Vendor-neutral, Kubernetes-native LLM inference service.',

  cleanUrls: true,
  lastUpdated: true,

  base,

  themeConfig: {
    logo: {
      light: '/brand/logo.svg',
      dark: '/brand/logo-white.svg',
    },
    siteTitle: 'Thalamus',

    nav: [
      { text: 'Getting Started', link: '/docs/getting-started/' },
      { text: 'Documentation', link: '/docs/' },
      { text: 'Community', link: '/community/' },
    ],

    sidebar: allSidebars,

    socialLinks: [
      { icon: 'github', link: repoUrl },
    ],

    search: {
      provider: 'local',
    },

    editLink: {
      pattern: `${repoUrl}/edit/main/website/:path`,
      text: 'Edit this page on GitHub',
    },

    outline: [2, 3, 4, 5],
  },

  markdown: {
    config: (md) => {
      md.use(markdownItFootnote)
    },
  },
}
