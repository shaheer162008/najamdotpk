import { COLOR_SWATCHES } from "@/data/siteData";
import { Reveal } from "@/components/motion/Reveal";

export function ColorPaletteGrid() {
  return (
    <section aria-labelledby="colours-heading">
      <Reveal>
        <h2
          id="colours-heading"
          className="m-0 mb-6 text-[32px] font-extrabold tracking-[-0.03em] sm:text-[40px]"
        >
          Colours
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {COLOR_SWATCHES.map((swatch, index) => (
          <Reveal key={swatch.name} delay={(index % 5) * 55} distance={18}>
            <div
              className={`min-h-[140px] rounded-[20px] p-5 text-[15px] leading-[1.45] transition-transform duration-300 hover:-translate-y-1 ${swatch.bgClass} ${swatch.textClass} ${
                swatch.bordered ? "border border-line" : ""
              }`}
            >
              <strong className="block font-semibold">{swatch.name}</strong>
              <span className="block">{swatch.hex}</span>
              <span className="block">{swatch.usage}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
