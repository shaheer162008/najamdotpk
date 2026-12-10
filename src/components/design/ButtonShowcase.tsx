import { Reveal } from "@/components/motion/Reveal";

export function ButtonShowcase() {
  return (
    <Reveal>
      <section aria-labelledby="buttons-heading">
        <h2
          id="buttons-heading"
          className="m-0 mb-6 text-[32px] font-extrabold tracking-[-0.03em] sm:text-[40px]"
        >
          Buttons
        </h2>

        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            className="cursor-pointer rounded-full border-0 bg-signal-yellow px-[30px] py-[17px] text-[16px] font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(255,210,63,0.4)] active:translate-y-0 active:scale-[0.98]"
          >
            Primary on dark
          </button>
          <button
            type="button"
            className="cursor-pointer rounded-full border-0 bg-cobalt px-[30px] py-[17px] text-[16px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(27,44,193,0.3)] active:translate-y-0 active:scale-[0.98]"
          >
            Primary on light
          </button>
          <button
            type="button"
            className="cursor-pointer rounded-full border border-input-border bg-transparent px-[30px] py-4 text-[16px] text-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-mist active:translate-y-0 active:scale-[0.98]"
          >
            Secondary
          </button>
        </div>
      </section>
    </Reveal>
  );
}
