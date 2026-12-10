import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Reveal } from "@/components/motion/Reveal";

export function ConceptsCta() {
  return (
    <Reveal distance={16} className="flex flex-col items-start gap-8">
      <p className="m-0 text-[16px] leading-[1.6] text-ink-muted sm:text-[17px]">
        Concepts, not built yet: LaWisor (legal guidance) and Stylist AI
        (outfits from your own wardrobe).
      </p>

      <Link
        href="/hire"
        className="group inline-flex items-center gap-2 rounded-full bg-cobalt px-7 py-4 text-[15px] font-semibold text-white no-underline transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(27,44,193,0.3)] active:translate-y-0 active:scale-[0.98]"
      >
        <span>Discuss a role</span>
        <FontAwesomeIcon
          icon={faArrowRight}
          aria-hidden="true"
          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
        />
      </Link>
    </Reveal>
  );
}
