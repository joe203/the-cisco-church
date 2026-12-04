import { ShareForm } from "./ShareForm";

// Part 3 of /gift01: Handout 03, "We Want to Hear From You", as a form that
// emails church leadership (app/api/gift01/share). Joe's wording, except the
// paper's "return this form" line, which now says how sending works.

export function SharePart() {
  return (
    <article className="bg-sand">
      <div className="mx-auto max-w-6xl px-5 pt-12 pb-20 sm:px-8 lg:pt-16 lg:pb-28">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          <header className="lg:sticky lg:top-8 lg:self-start">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.95rem] font-semibold text-ink/80">
              <span className="rounded-full bg-teal px-3.5 py-1 text-white">Gifts Worth Giving</span>
              <span>The Gift of Perspective</span>
            </p>
            <h1 className="font-display text-display mt-6 font-extrabold tracking-[-0.03em] text-ink">
              We want to hear from you
            </h1>
            <p className="mt-3 text-[1.2rem] leading-snug font-semibold text-teal">
              An invitation to share your perspective
            </p>
            <div className="mt-6 max-w-[34rem] space-y-4 text-[1.1rem] leading-[1.7] text-ink/90">
              <p>
                We value you and your place in our church family. We may not always see things the same way, but we
                want to understand one another and grow together. Our leadership welcomes your questions, concerns
                and ideas. We also welcome the opportunity to sit down and talk with you.
              </p>
              <p>
                <strong className="font-bold text-ink">Your perspective matters to us.</strong> Please include your
                name so that we can better understand your concerns, respond to your questions and continue the
                conversation when appropriate. Our desire is to grow together through open, respectful and loving
                communication.
              </p>
              <p>If you prefer, you may simply ask to speak with us in person.</p>
            </div>
            <figure className="mt-8 border-l-4 border-coral pl-5">
              <blockquote className="font-serif text-[1.45rem] leading-[1.4] text-ink italic">
                “Be quick to listen, slow to speak and slow to become angry.”
              </blockquote>
              <figcaption className="mt-1.5 text-[1rem] font-semibold text-teal">James 1:19</figcaption>
            </figure>
          </header>

          <ShareForm />
        </div>
      </div>
    </article>
  );
}
