import type { SkillGroup } from '../../data/portfolio'
import { Section } from '../ui/Section'
import { PixelFire } from '../ui/PixelFire'

export function SkillsSection({ groups }: { groups: readonly SkillGroup[] }) {
  return (
    <Section id="skills" title="Skills">
      <div className="skill-rows">
        {groups.map(({ id, label, skills }) => (
          <div key={id} className="skill-row">
            <h3 className="font-pixel text-xl leading-tight">{label}</h3>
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
