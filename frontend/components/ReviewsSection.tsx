import { Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const reviews = [
  { name: "Ayesha K.", role: "Parent", product: "Angel Talk", rating: 5, quote: "The picture tiles are easy to personalize, and we can practise everyday requests together at home.", tone: "#e6f7f0" },
  { name: "Sana M.", role: "Parent & book reader", product: "Grammar books", rating: 5, quote: "The short, illustrated pages make it easier for us to revisit a grammar topic a little at a time.", tone: "#fff3d1" },
  { name: "Hira R.", role: "Speech therapist", product: "Angel Artic", rating: 5, quote: "The speech practice steps are clear and easy to follow during a session, then revisit at home.", tone: "#e8f3ff" },
  { name: "Nadia A.", role: "Educator", product: "BloomLearn", rating: 4, quote: "The visual lessons give us a calm way to explore a school topic. I’m looking forward to more lessons.", tone: "#f2edff" },
  { name: "Mariam S.", role: "Clinic team", product: "Nexia Bridge", rating: 5, quote: "Having goals and home practice together gives our team a helpful way to stay organized.", tone: "#e6f7f0" },
  { name: "Omar F.", role: "Therapy center", product: "Bloom Focus", rating: 5, quote: "The short games make attention practice feel playful, with room for each child to work at their own pace.", tone: "#e8f3ff" },
];

function Stars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-1" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => <Star key={index} size={18} aria-hidden="true" className={index < rating ? "fill-[#0f9f6e] text-[#0f9f6e]" : "text-[#10201f]/15"} />)}
      <span className="ml-1 text-sm font-extrabold">{rating}.0</span>
    </span>
  );
}

export function ReviewsSection() {
  return (
    <div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {reviews.map((review, index) => (
          <Reveal key={review.name} delay={index % 3 * 90} className="h-full">
            <article className="group relative flex h-full min-h-[275px] flex-col overflow-hidden rounded-[24px] border-2 border-[#10201f] bg-white p-5 shadow-[4px_4px_0_#10201f] transition duration-300 hover:-translate-y-1 hover:shadow-[6px_6px_0_#10201f] sm:p-6">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5" style={{ background: review.tone }} />
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><span className="rounded-full px-3 py-1 text-xs font-extrabold" style={{ background: review.tone }}>{review.role}</span><div className="flex items-center gap-2"><span className="rounded-full bg-[#fff1e8] px-2 py-1 text-[9px] font-extrabold uppercase tracking-wide">Draft</span><span className="text-xs font-bold text-ink-soft">{review.product}</span></div></div>
              <Stars rating={review.rating} />
              <blockquote className="mt-4 flex-1 text-[0.95rem] font-semibold leading-relaxed text-ink-soft">“{review.quote}”</blockquote>
              <div className="mt-5 flex items-center gap-3 border-t border-[#10201f]/10 pt-4"><span className="grid size-10 shrink-0 place-items-center rounded-full border border-[#10201f]/10 text-sm font-extrabold" style={{ background: review.tone }}>{review.name.slice(0, 1)}</span><div><p className="text-sm font-extrabold">{review.name}</p><p className="text-xs font-semibold text-ink-soft">{review.role}</p></div></div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
