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

export const projects: readonly Project[] = []

export const skillGroups: readonly SkillGroup[] = [
  { id: 'languages', label: 'Languages', skills: ['C#', 'Java', 'C++', 'JavaScript', 'TypeScript', 'Python', 'PHP'] },
  { id: 'backend', label: 'Backend', skills: ['ASP.NET Core'] },
  { id: 'frontend', label: 'Frontend', skills: ['HTML', 'CSS', 'React', 'Tailwind CSS'] },
  { id: 'databases', label: 'Databases', skills: ['SQL Server', 'PostgreSQL', 'MySQL'] },
  { id: 'tools', label: 'Tools & deployment', skills: ['Git', 'Docker', 'Vercel', 'CI/CD'] },
  { id: 'machine-learning', label: 'Machine Learning', skills: ['scikit-learn', 'pandas'] },
]

export const research = {
  title: 'Fake news detection using machine learning',
}
