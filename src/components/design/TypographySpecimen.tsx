export function TypographySpecimen() {
  return (
    <section aria-labelledby="type-heading">
      <h2
        id="type-heading"
        className="m-0 mb-2 text-[32px] font-extrabold tracking-[-0.03em] sm:text-[40px]"
      >
        Type
      </h2>

      <div className="my-4 mb-8 rounded-[28px] border border-line bg-white p-7 sm:p-9">
        <p className="m-0 mb-2 text-[18px] text-slate">
          Font name (headings and body)
        </p>
        <div className="text-[clamp(36px,6vw,72px)] font-extrabold leading-[1.1] tracking-[-0.03em]">
          Bricolage Grotesque
        </div>
        <p className="my-4 break-words text-[22px] leading-[1.5] sm:text-[28px]">
          ABCDEFGHIJKLMNOPQRSTUVWXYZ
          <br />
          abcdefghijklmnopqrstuvwxyz 0123456789
        </p>
        <p className="m-0 text-[16px] leading-[1.8] sm:text-[18px]">
          Source: Google Fonts, free
          <br />
          Weights: Regular 400, SemiBold 600, ExtraBold 800
          <br />
          CSS: font-family: &apos;Bricolage Grotesque&apos;, sans-serif;
        </p>
      </div>

      <div className="flex flex-col gap-6 border-t border-line pt-6">
        <div className="text-[clamp(44px,8vw,100px)] font-extrabold leading-none tracking-[-0.04em]">
          Hero 100 / 800
        </div>
        <div className="text-[36px] font-extrabold tracking-[-0.03em] sm:text-[44px]">
          Section heading 44 / 800
        </div>
        <div className="text-[24px] font-semibold">Card title 24 / 600</div>
        <div className="text-[18px] leading-[1.6]">
          Body 18 / 400, line height 1.6. Plain words, short sentences.
        </div>
        <div className="text-[14px] text-slate">Caption 14 / 400</div>
      </div>
    </section>
  );
}
