import Image from "next/image";
import { manrope } from "@/lib/fonts";

type Img = { src: string; alt: string; ratio: string };

const PROJECTS: { name: string; scope: string; area: string; wide?: boolean; images: Img[] }[] = [
  {
    name: "Pou Chen Group",
    scope: "Footwear Production",
    area: "4,00,000",
    images: [{ src: "/Images/ongoing/pou-chen.webp", alt: "Pou Chen Group factory buildings and steel structure under construction, aerial view", ratio: "" }],
  },
  {
    name: "Rotary Master",
    scope: "Industrial Machinery Manufacturing",
    area: "85,000",
    images: [{ src: "/Images/ongoing/rotary-master.webp", alt: "Interior of the Rotary Master steel building with columns, crane and concrete foundations", ratio: "" }],
  },
  {
    name: "Tata Electronics Systems",
    scope: "SWT, ETP, WTP",
    area: "150,000",
    wide: true,
    images: [
      { src: "/Images/ongoing/tata-1.webp", alt: "Steel frame of the Tata Electronics Systems industrial building under construction", ratio: "sm:flex-[536] sm:aspect-[536/317]" },
      { src: "/Images/ongoing/tata-2.webp", alt: "Aerial view of reinforcement and formwork at the Tata Electronics Systems site", ratio: "sm:flex-[589] sm:aspect-[589/317]" },
    ],
  },
  {
    name: "Cavin Kare",
    scope: "Warehouse",
    area: "1,10,000",
    images: [{ src: "/Images/ongoing/cavin-kare.webp", alt: "Blue steel frame of the Cavin Kare warehouse under construction", ratio: "" }],
  },
  {
    name: "RMZ Infinity Park",
    scope: "IT Park",
    area: "25 lakhs",
    images: [{ src: "/Images/ongoing/rmz-site.webp", alt: "Excavation and foundation works at the RMZ Infinity Park site", ratio: "" }],
  },
];

export default function OngoingProjectsSection() {
  return (
    <section id="ongoing-projects" className={`${manrope.className} bg-[#fef3f3]`}>
      <div className="mx-auto max-w-[1920px] px-5 py-8 sm:py-12 md:px-10 xl:px-[min(4.1667vw,80px)] xl:py-[52px]">
        <div className="flex flex-col sm:gap-[14px]">
          <h2 className="text-[28px] font-bold leading-[43px] text-[#0f172a] sm:text-[52px] sm:leading-[1.05] xl:text-[66px] xl:leading-[60px]">Ongoing Projects</h2>
        </div>

        <ul className="mt-4 grid gap-4 sm:mt-6 sm:grid-cols-2 sm:gap-[23px] lg:grid-cols-3 lg:grid-flow-dense xl:mt-[52px]">
          {PROJECTS.map((p) => (
            <li
              key={p.name}
              className={`flex flex-col gap-5 rounded-xl bg-[#fffdfd] p-5 shadow-[-2px_2px_3px_rgba(30,30,30,0.15)] sm:rounded-2xl${p.wide ? " sm:col-span-2" : ""}`}
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:gap-[7px]">
                {p.images.map((img) => (
                  <div key={img.src} className={`relative aspect-[313/185] w-full overflow-hidden rounded-md bg-[#d9d9d9] sm:aspect-[536/317] sm:rounded-[10px] ${img.ratio}`}>
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes={p.wide ? "(min-width: 1920px) 560px, (min-width: 640px) 30vw, 90vw" : "(min-width: 1920px) 536px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"}
                      quality={75}
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-2.5">
                <h3 className="text-lg font-semibold leading-normal text-[#3c3938] xl:text-[24px]">{p.name}</h3>
                <p className="text-sm leading-normal text-[#474747] xl:text-base">{p.scope}</p>
                <div className="flex flex-col gap-1 sm:gap-2.5">
                  <hr className="border-t border-[#e2e2e2]" />
                  <p className="font-bold leading-normal text-[#ed1d23]">
                    <span className="text-lg sm:text-2xl xl:text-[32px]">{p.area}</span>
                    <span className="text-sm font-medium text-[#64748b] sm:text-lg xl:text-2xl">{" "}Sq.ft.</span>
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
