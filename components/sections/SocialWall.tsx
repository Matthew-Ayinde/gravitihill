import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { CountUp } from "@/components/motion/CountUp";
import { RevealGroup, RevealItem } from "@/components/motion/RevealGroup";
import { Marquee } from "@/components/motion/Marquee";
import { Tilt3D } from "@/components/motion/Tilt3D";
import { getSocialPosts } from "@/content/social";
import type { SocialPost } from "@/lib/schemas";
import { editorialDate, leadingInt } from "@/lib/utils";

/**
 * Static social wall — three post formats taken from the brand's own
 * templates: Quote Card, Stat Card, Article Cover.
 *
 * Rendered from content/social.ts as ordinary markup. No live embeds, no
 * third-party scripts, no iframes: a LinkedIn embed would put a tracking
 * script and a render-blocking origin on the home route in exchange for three
 * cards we can set better ourselves.
 *
 * Desktop: a three-across editorial grid. Mobile: a horizontal snap-scroll
 * rail, which is how these are read on a phone anyway.
 */
export async function SocialWall() {
  const posts = await getSocialPosts();
  const signals = posts.map((post) => socialLabel(post));
  return (
    <Section labelledBy="social-heading">
      <h2 id="social-heading" className="sr-only">
        Recent posts from Graviti Hill
      </h2>

      {/* The rail breaks the shell on mobile so cards can bleed to the edge. */}
      <div className="overflow-x-auto md:overflow-visible">
        <RevealGroup
          as="ul"
          className="perspective-scene shell flex snap-x snap-mandatory gap-px md:grid md:grid-cols-3"
        >
          {posts.map((post) => (
            <RevealItem
              as="li"
              key={post.id}
              className="w-[85vw] shrink-0 snap-start md:w-auto"
            >
              <SocialCard post={post} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>

      <div className="mt-14 border-t border-rule py-5">
        <Marquee items={signals} itemClassName="type-eyebrow text-ink-muted" speed={30} tilt />
      </div>
    </Section>
  );
}

/** A short, decorative label for the ambient ribbon below the wall — not the
 *  card content itself, so a long quote never has to be truncated for it. */
function socialLabel(post: SocialPost): string {
  if (post.format === "quote") return post.attribution;
  if (post.format === "stat") return post.source;
  return post.kicker;
}

function SocialCard({ post }: { post: SocialPost }) {
  // Only the article cover is a link (to the Insights index). The quote and
  // the figure are statements, not destinations, so they render as plain
  // panels with no hover state that would suggest otherwise.
  const isLink = post.format === "cover";
  const base =
    "flex h-full min-h-88 flex-col justify-between border border-rule bg-canvas p-8";

  const body = (
    <>
      <p className="type-eyebrow text-ink-muted">
        {post.format === "quote" && "Quote"}
        {post.format === "stat" && "Figure"}
        {post.format === "cover" && "Insights"}
      </p>

      <div className="py-10">
        {post.format === "quote" && (
          <blockquote>
            <p className="type-display text-h3">{post.quote}</p>
            <footer className="type-eyebrow mt-6 text-ink-muted">
              {post.attribution}
            </footer>
          </blockquote>
        )}

        {post.format === "stat" && (
          <>
            <p className="type-display text-hero leading-none text-green">
              <StatValue value={post.value} />
            </p>
            <p className="measure-tight mt-5 text-body-lg">{post.label}</p>
            <p className="type-eyebrow mt-4 text-ink-muted">{post.source}</p>
          </>
        )}

        {post.format === "cover" && (
          <p className="type-display text-h3">{post.title}</p>
        )}
      </div>

      <p className="type-eyebrow flex items-center justify-between text-ink-muted">
        {post.format === "cover" ? (
          <span>Quote</span>
        ) : (
          <time dateTime={post.postedAt}>{editorialDate(post.postedAt)}</time>
        )}
        {isLink && <span>Insights →</span>}
      </p>
    </>
  );

  if (isLink) {
    return (
      // Link sits inside the tilt wrapper: Tilt3D is a client component, and a
      // server component can't pass it a component (Link) as its `as` prop.
      <Tilt3D className="h-full">
        <Link
          href="/insights"
          className={`${base} transition-colors duration-200 ease-brand hover:bg-canvas-alt`}
        >
          {body}
        </Link>
      </Tilt3D>
    );
  }

  return <div className={base}>{body}</div>;
}

/** Counts the leading number up on view (`"76+"` → 0…76, then `+`). Values
 *  that don't open with a digit render as stored. */
function StatValue({ value }: { value: string }) {
  const n = leadingInt(value);
  if (n === null) return <>{value}</>;
  const suffix = value.trim().slice(String(n).length);
  return (
    <>
      <CountUp value={n} duration={1.6} />
      {suffix}
    </>
  );
}
