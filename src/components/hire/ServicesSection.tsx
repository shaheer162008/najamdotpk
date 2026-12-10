import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDiagramProject,
  faLayerGroup,
  faPhoneVolume,
  faShieldHalved,
  type IconDefinition,
} from "@fortawesome/free-solid-svg-icons";
import { SERVICES, type ServiceItem } from "@/data/siteData";
import { Reveal } from "@/components/motion/Reveal";

const SERVICE_ICON_MAP: Record<ServiceItem["icon"], IconDefinition> = {
  workflow: faDiagramProject,
  phone: faPhoneVolume,
  shield: faShieldHalved,
  layers: faLayerGroup,
};

export function ServicesSection() {
  return (
    <section aria-labelledby="services-heading">
      <Reveal>
        <h2
          id="services-heading"
          className="m-0 mb-5 text-[30px] font-extrabold tracking-[-0.03em] sm:text-[38px]"
        >
          Or bring me a project
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {SERVICES.map((service, index) => (
          <Reveal
            key={service.title}
            delay={index * 65}
            distance={18}
            className="h-full"
          >
            <div className="group h-full rounded-[20px] border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/40 hover:shadow-[0_18px_38px_rgba(10,16,51,0.08)]">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-mist text-cobalt transition-colors duration-200 group-hover:bg-cobalt group-hover:text-white">
                <FontAwesomeIcon
                  icon={SERVICE_ICON_MAP[service.icon]}
                  aria-hidden="true"
                  className="h-4 w-4"
                />
              </div>
              <h3 className="m-0 mb-2 text-[21px] font-bold leading-snug text-ink sm:text-[23px]">
                {service.title}
              </h3>
              <p className="m-0 text-[15px] leading-[1.6] text-ink-muted sm:text-[16px]">
                {service.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
