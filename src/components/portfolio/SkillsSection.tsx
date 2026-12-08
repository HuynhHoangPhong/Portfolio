import type { SkillGroup } from '../../data/portfolio'
import { Section } from '../ui/Section'
import { PixelFire } from '../ui/PixelFire'

export function SkillsSection({ groups }: { groups: readonly SkillGroup[] }) {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-x-6 gap-y-5 min-[520px]:grid-cols-2">
        {groups.map(({ id, label, skills }) => (
          <div key={id}>
            <h3 className="mb-2 text-xl leading-tight text-muted">{label}</h3>
            <ul className="flex flex-wrap gap-2.5">
              {skills.map((skill) => (
                <li key={skill} className="pixel-frame skill-chip fire-trigger px-3 py-1 text-xl">
                  {skill}
                  <PixelFire />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
