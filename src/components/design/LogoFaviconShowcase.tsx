import { BrandLogo } from "@/components/layout/BrandLogo";

export function LogoFaviconShowcase() {
  return (
    <section
      aria-labelledby="logo-favicon-heading"
      className="flex flex-col gap-10 border-t border-line pt-16"
    >
      <div>
        <h2
          id="logo-favicon-heading"
          className="m-0 mb-3 text-[40px] font-extrabold tracking-[-0.04em] sm:text-[56px]"
        >
          Logo and favicon
        </h2>
        <p className="m-0 text-[18px] text-ink sm:text-[20px]">
          An N drawn as a voice wave. The yellow bar is the voice answering.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="flex h-52 items-center justify-center gap-5 rounded-[28px] border border-line bg-white text-[48px] font-extrabold tracking-[-0.03em] text-ink sm:h-60 sm:text-[64px]">
          <BrandLogo size={84} className="sm:h-24 sm:w-24" />
          <span>Najam</span>
        </div>

        <div className="flex h-52 items-center justify-center gap-5 rounded-[28px] bg-ink text-[48px] font-extrabold tracking-[-0.03em] text-white sm:h-60 sm:text-[64px]">
          <BrandLogo size={84} className="sm:h-24 sm:w-24" />
          <span>Najam</span>
        </div>
      </div>

      <div>
        <h3 className="m-0 mb-6 text-[28px] font-extrabold tracking-[-0.02em] sm:text-[32px]">
          Favicon sizes
        </h3>
        <div className="flex items-end gap-10">
          <BrandLogo
            size={128}
            decorative={false}
            ariaLabel="Favicon at 128 pixels"
          />
          <BrandLogo
            size={32}
            decorative={false}
            ariaLabel="Favicon at 32 pixels"
          />
          <BrandLogo
            size={16}
            decorative={false}
            ariaLabel="Favicon at 16 pixels"
          />
        </div>
      </div>
    </section>
  );
}
