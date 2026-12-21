import markdownItFootnote from 'markdown-it-footnote'
import { generateSidebar } from 'vitepress-sidebar'
import type { VitePressSidebarOptions } from 'vitepress-sidebar'

const docsVersion = process.env.DOCS_VERSION || 'main'
const chartVersion = process.env.CHART_VERSION || '0.0.0-main'
const pagesBase = process.env.PAGES_BASE
const base = docsVersion && pagesBase
  ? `/${pagesBase}/${docsVersion}/`
  : docsVersion
    ? `/${docsVersion}/`
    : pagesBase
      ? `/${pagesBase}/`
      : '/'

// Root of all versioned builds, e.g. "/thalamus/" for base "/thalamus/v0.1.0/".
const baseRoot = base.endsWith(`${docsVersion}/`)
  ? base.slice(0, base.length - docsVersion.length - 1)
  : base
const docsBaseUrl = process.env.DOCS_BASE_URL || ''

const repoUrl =
  process.env.DOCUMENTATION_REPOSITORY_URL || 'https://github.com/thalamus-ai/thalamus'

// Auto-generated sidebars via vitepress-sidebar.
// Ordered by the `order` frontmatter field.
const sidebarOptions = (scanStartPath: string, resolvePath: string): VitePressSidebarOptions => ({
  documentRootPath: '.',
  scanStartPath,
  resolvePath,
  collapsed: true,
  useTitleFromFileHeading: true,
  useTitleFromFrontmatter: true,
  useFolderLinkFromIndexFile: true,
  useFolderTitleFromIndexFile: true,
  sortMenusByFrontmatterOrder: true,
  frontmatterOrderDefaultValue: 1000,
})

const allSidebars = {
  '/docs/': generateSidebar([sidebarOptions('docs', '/docs/')])['/docs/'],
  '/community/': generateSidebar([sidebarOptions('community', '/community/')])['/community/'],
}

export default {
  title: 'Thalamus',
  description: 'Vendor-neutral, Kubernetes-native LLM inference service.',

  base,
  cleanUrls: true,
  lastUpdated: true,

  head: [],

  themeConfig: {
    logo: {
      light: '/logo.svg',
      dark: '/logo-white.svg',
    },
    siteTitle: 'Thalamus',

    // Consumed by the VersionBanner and VersionNav theme components. Both
    // fetch <root>/versions.json at runtime, so frozen releases always know
    // the current versions without being rebuilt.
    versionBanner: {
      version: docsVersion,
      root: baseRoot,
      baseUrl: docsBaseUrl,
    },

    nav: [
      { text: 'Getting Started', link: '/docs/getting-started/' },
      { text: 'Documentation', link: '/docs/' },
      { text: 'Community', link: '/community/' },
      {
        component: 'VersionNav',
        props: { version: docsVersion, root: baseRoot, baseUrl: docsBaseUrl },
      },
    ],

    sidebar: allSidebars,

    socialLinks: [
      { icon: 'github', link: repoUrl },
    ],

    search: {
      provider: 'local',
    },

    ...(docsVersion === 'main'
      ? {
        editLink: {
          pattern: `${repoUrl}/edit/main/website/:path`,
          text: 'Edit this page on GitHub',
        },
      }
      : {}),

    outline: [2, 3, 4, 5],
  },

  markdown: {
    config: (md) => {
      md.core.ruler.before('normalize', 'replace-docs-version', (state) => {
        state.src = state.src
          .replace(/@@DOCS_VERSION@@/g, docsVersion)
          .replace(/@@CHART_VERSION@@/g, chartVersion)
      })
      md.use(markdownItFootnote)
    },
  },
}
