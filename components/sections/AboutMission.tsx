import { Studio } from "@/components/sections/Studio";
import { Entrance } from "@/components/motion/Entrance";
import { GapCrossing } from "@/components/sections/GapCrossing";

/**
 * /about §01 — the mission statement, standing in the studio.
 *
 * A server component: it owns the copy and the layout; <Studio> is the only
 * client island for the room. No content crosses to the browser that the
 * server has not already rendered.
 *
 * ── The statement is drawn, not set ──────────────────────────────────────
 * The route's h1 is the statement itself, kept sr-only; what the eye gets is
 * <GapCrossing> — two cliffs and the dashed route across the gap between
 * them. The cliffs replace the studio's wedge, so the room is built without
 * `hill`: one piece of terrain per page.
 *
 * ── On load ──────────────────────────────────────────────────────────────
 * <Entrance> composes the section in reading order: the index, the drawing
 * rising in (its route then draws itself), then the right column.
 */
export function AboutMission() {
  return (
    <Studio id="mission" labelledBy="about-mission">
      <Entrance className="shell grid-12 items-start gap-y-14" delay={0.15}>
        {/* Left margin: the section's index, as editorial furniture. */}
        <div className="col-span-12 lg:col-span-2">
          <p data-load className="type-eyebrow flex items-center gap-4 text-ink-muted">
            <span className="text-green">01.</span>
            <span className="whitespace-nowrap">The gap we are <br /> built to close</span>
           </p>
        </div>

        {/* The statement, drawn: two cliffs and the route across the gap.
            The sentence stays as a heading for readers and search (the page's h1 is the PageHero above); the
            figure says it to everyone else. */}
        <div className="col-span-12 lg:col-span-7">
          <h2 id="about-mission" className="sr-only">
            Build businesses beyond limits.
          </h2>
          <div data-load>
            <GapCrossing />
          </div>
        </div>

        {/* Right column: tight, quiet, deliberately narrow. */}
        <div className="col-span-12 lg:col-span-3">
          {/* Deliberately does not state the §02 headline. The two sections
              share a subject; repeating the sentence would spend the payoff
              early and read as a page that forgot what it had said. */}
          <p data-load className="measure-tight mt-6 text-ink-muted">
            An ambition can be clear to the people who set it and still feel distant to the people expected to carry it out. Employees may know where the business is headed and still wonder what that means for their work. Customers may hear about a new direction and see little of it in the way they are served.
          </p>
          <p data-load className="measure-tight mt-6 text-ink-muted">
            Our Gravitational Mix reflects the belief that strategy, culture and brand are part of the same story. A business’s ambition takes on meaning when its people can see their part in it and its customers can feel the difference it makes.
          </p>
        </div>
      </Entrance>
    </Studio>
  );
}
