import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/utils";

type SkillGroup = {
  category: string;
  items: readonly string[];
};

type Skills = readonly SkillGroup[];

interface SkillsListProps {
  skills: Skills;
  className?: string;
}

/**
 * Renders grouped skills as labelled badge rows
 */
function SkillsList({ skills, className }: SkillsListProps) {
  return (
    <div className={cn("space-y-2", className)}>
      {skills.map((group) => (
        <div
          key={group.category}
          className="flex flex-wrap items-baseline gap-2"
        >
          <span className="w-36 shrink-0 font-mono text-xs font-semibold print:text-[10px]">
            {group.category}
          </span>
          <ul
            className="flex list-none flex-wrap gap-1 p-0"
            aria-label={`${group.category} skills`}
          >
            {group.items.map((skill) => (
              <li key={skill}>
                <Badge
                  className="print:text-[10px]"
                  aria-label={`Skill: ${skill}`}
                >
                  {skill}
                </Badge>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

interface SkillsProps {
  skills: Skills;
  className?: string;
}

/**
 * Skills section component
 * Displays a list of professional skills as badges
 */
export function Skills({ skills, className }: SkillsProps) {
  return (
    <Section className={className}>
      <h2 className="text-xl font-bold" id="skills-section">
        Skills
      </h2>
      <SkillsList skills={skills} />
    </Section>
  );
}
