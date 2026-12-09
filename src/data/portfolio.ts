import data from './portfolio-content.json'

export interface Project {
  id: string
  title: string
  description: string
  image?: { src: string; alt: string }
  repositoryUrl?: string
  demoUrl?: string
}

export interface SkillGroup {
  id: string
  label: string
  skills: readonly string[]
}

export const profile = {
  name: 'Huỳnh Hoàng Phong',
  major: 'Information Technology',
  university: 'Saigon University',
  email: 'phong.huynhhoang.work@gmail.com',
}


export interface Research {
  id: string
  title: string
  description?: string
  url?: string
}

export interface PortfolioContent {
  projects: Project[]
  skillGroups: SkillGroup[]
  research: Research[]
}

export const content: PortfolioContent = data
