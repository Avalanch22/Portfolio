import EducationHelixRibbon from "./EducationHelixRibbon";
import { EDUCATION } from "./education-data";

/** The Education section: the whole journey is told by the helix ribbon. */
export default function EducationTimeline() {
  const first = EDUCATION[0].period.split("-")[0].trim();
  const last = EDUCATION[EDUCATION.length - 1].period.split("-").pop()!.trim();
  const portrait = EDUCATION[EDUCATION.length - 1].images[0];

  return (
    <section id="education" className="relative w-full overflow-x-clip">
      <EducationHelixRibbon
        entries={EDUCATION}
        lineOne="My Education"
        lineTwo="Journey"
        portrait={portrait}
        count={`( ${first} — ${last} )`}
        bio="A chronicle of my academic foundation, schooling, and engineering milestones."
      />
    </section>
  );
}
