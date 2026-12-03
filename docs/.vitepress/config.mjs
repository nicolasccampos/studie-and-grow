import { defineConfig } from 'vitepress'
import fs from 'node:fs'
import path from 'node:path'

const notesDir = path.resolve(process.cwd(), 'docs/notas')

const normalize = (value) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()

const titleOverrides = {
  frontend: 'Front-end',
  backend: 'Back-end',
  'html css5': 'HTML/CSS5',
  'git github': 'Git/GitHub',
  'apis rest': 'APIs REST',
  'az dp 900 microsoft': 'AZ/DP 900 — Microsoft',
  'engenharia de requisitos ux gestao agil':
    'Engenharia de Requisitos, UX & Gestão Ágil',
  'projeto aplicado trocaticket': 'Projeto Aplicado — TrocaTicket',
  'project trocaticket': 'Projeto Aplicado — TrocaTicket'
}

const categoryByTitle = {
  java: 'Java e Back-end',
  backend: 'Java e Back-end',
  'spring boot': 'Java e Back-end',
  'apis rest': 'Java e Back-end',

  frontend: 'Front-end e linguagens',
  javascript: 'Front-end e linguagens',
  typescript: 'Front-end e linguagens',
  react: 'Front-end e linguagens',
  'html css5': 'Front-end e linguagens',

  mysql: 'Dados e Cloud',
  postgresql: 'Dados e Cloud',
  cloud: 'Dados e Cloud',
  'az dp 900 microsoft': 'Dados e Cloud',

  'engenharia de requisitos ux gestao agil': 'Engenharia de Software',
  'arquitetura de software': 'Engenharia de Software',
  'testes de software': 'Engenharia de Software',

  'git github': 'Ferramentas e versionamento'
}

const categoryOrder = [
  'Java e Back-end',
  'Front-end e linguagens',
  'Dados e Cloud',
  'Engenharia de Software',
  'Ferramentas e versionamento',
  'Projetos Aplicados',
  'Outros estudos'
]

const noteItems = fs.existsSync(notesDir)
  ? fs
      .readdirSync(notesDir, { withFileTypes: true })
      .filter(
        (file) =>
          file.isFile() &&
          file.name.toLowerCase().endsWith('.md') &&
          file.name.toLowerCase() !== 'index.md'
      )
      .map((file) => {
        const slug = file.name.replace(/\.md$/i, '')
        const normalizedTitle = normalize(slug.replace(/[-_]+/g, ' '))
        const category =
          categoryByTitle[normalizedTitle] ??
          (normalizedTitle.includes('trocaticket') ||
          normalizedTitle.startsWith('projeto ') ||
          normalizedTitle.startsWith('project ')
            ? 'Projetos Aplicados'
            : 'Outros estudos')

        return {
          text:
            titleOverrides[normalizedTitle] ??
            slug.replace(/[-_]+/g, ' '),
          link: `/notas/${slug}`,
          category
        }
      })
      .sort((a, b) => a.text.localeCompare(b.text, 'pt-BR'))
  : []

const sidebarGroups = categoryOrder.flatMap((category) => {
  const items = noteItems
    .filter((note) => note.category === category)
    .map(({ text, link }) => ({ text, link }))

  return items.length > 0 ? [{ text: category, items }] : []
})

export default defineConfig({
  base: '/studie-and-grow/',
  title: 'Estudos de Nicolas',
  description: 'Anotações dos meus estudos de desenvolvimento',
  themeConfig: {
    nav: [
      { text: 'Início', link: '/' },
      { text: 'Anotações', link: '/notas/' }
    ],
    sidebar: {
      '/notas/': [
        { text: 'Visão geral', link: '/notas/' },
        ...sidebarGroups
      ]
    },
    search: {
      provider: 'local'
    }
  }
})