import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faQuoteLeft } from "@fortawesome/free-solid-svg-icons";
import { TESTIMONIALS } from "@/data/siteData";
import { Reveal } from "@/components/motion/Reveal";

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="pt-14 sm:pt-20"
    >
      <Reveal>
        <h2
          id="testimonials-heading"
          className="m-0 mb-6 text-[30px] font-extrabold tracking-[-0.03em] sm:text-[38px]"
        >
          What people say
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {TESTIMONIALS.map((item, index) => (
          <Reveal
            key={item.author}
            delay={index * 75}
            distance={18}
            className="h-full"
          >
            <blockquote className="m-0 flex h-full flex-col justify-between gap-5 rounded-[22px] border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/35 hover:shadow-[0_18px_38px_rgba(10,16,51,0.07)]">
              <div>
                <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-mist text-cobalt">
                  <FontAwesomeIcon
                    icon={faQuoteLeft}
                    aria-hidden="true"
                    className="h-3.5 w-3.5"
                  />
                </span>
                <p className="m-0 text-[15px] leading-[1.65] text-ink sm:text-[16px]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <footer className="border-t border-line pt-3.5 text-[14px] font-semibold text-cobalt">
                {item.author}
              </footer>
            </blockquote>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
