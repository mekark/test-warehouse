import ShowAt from "@/components/ShowAt";
import Image from "next/image";
import { manrope } from "@/lib/fonts";
import ScaledCanvas from "@/components/ScaledCanvas";

const DESIGN_WIDTH = 1920;

const VIEW_ALL_HREF = "https://www.mekark.com/projects/completed-projects";

type Tile = {
  src: string;
  alt: string;
  /** Rounded corner of the tile in the Figma grid (only outer-style corners are rounded) */
  radiusClass: string;
  /** Tailwind classes positioning the <img> inside the tile (Figma crop) */
  imageClass: string;
  /** Optional desktop-only caption overlay (Figma: name, area, location over a bottom gradient) */
  caption?: { name: string; area: string; location: string };
};

// 2 x 2 grid, left-to-right / top-to-bottom
const TILES: Tile[] = [
  {
    src: "/Images/gallery/c6-ns.webp",
    alt: "Aerial view of the NS Instruments warehouse with a rooftop solar installation",
    radiusClass: "rounded-tl-[32px]",
    imageClass: "absolute inset-0 size-full max-w-none object-cover",
    caption: { name: "NS Instruments", area: "1,75,000", location: "Sri City, Andhra Pradesh" },
  },
  {
    src: "/Images/gallery/c5-sunset.webp",
    alt: "Long warehouse with orange trim at sunset in a logistics park",
    radiusClass: "rounded-tr-[32px]",
    imageClass: "absolute inset-0 size-full max-w-none object-cover",
    caption: { name: "JK Tyres", area: "150,000", location: "Chennai, Tamil Nadu" },
  },
  {
    src: "/Images/gallery/shri-maruthi.webp",
    alt: "PEB warehouse building for Shri Maruthi",
    radiusClass: "rounded-bl-[32px]",
    imageClass: "absolute inset-0 size-full max-w-none object-cover",
    caption: { name: "Shri Maruthi", area: "150,000", location: "Chennai, Tamil Nadu" },
  },
  {
    src: "/Images/gallery/manav-pulp.webp",
    alt: "White PEB warehouse with green trim for Manav Pulp and Papers",
    radiusClass: "rounded-br-[32px]",
    imageClass: "absolute inset-0 size-full max-w-none object-cover",
    caption: { name: "Manav Pulp and Papers", area: "75,000", location: "Chennai, Tamil Nadu" },
  },
];

function Heading() {
  return (
    <div className="flex flex-col items-start gap-[14px]">
      <div className="flex w-full flex-col gap-[13px] font-bold">
        <h2 className="text-[40px] leading-[1.05] whitespace-nowrap text-[#0F172A] sm:text-[52px] min-[1024px]:text-[66px]! min-[1024px]:leading-[60px]!">
          Completed <span className="text-[#ED1D23]">Projects</span>
        </h2>
      </div>
    </div>
  );
}

/** Compact caption for the mobile / tablet tiles (the desktop caption is sized in Figma pixels) */
function CompactCaption({ caption }: { caption: NonNullable<Tile["caption"]> }) {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0px_-70px_40px_0px_#00000099] sm:shadow-[inset_0px_-60px_35px_0px_#00000099]" />
      <div className="absolute right-[12px] bottom-[10px] left-[12px] flex flex-col gap-[3px] text-white">
        <p className="text-[15px] leading-tight font-semibold sm:text-[13px]">{caption.name}</p>
        <div className="h-px w-full bg-white/70" />
        <div className="flex flex-wrap items-center gap-x-[8px] gap-y-0">
          <p className="text-[12px] font-medium whitespace-nowrap sm:text-[11px]">
            {/^\d/.test(caption.area) ? (
              <span className="text-[16px] font-extrabold sm:text-[14px]">{caption.area}</span>
            ) : (
              caption.area
            )}{" "}
            Sq.ft.
          </p>
          <div className="h-[14px] w-[1.5px] bg-[#ED1D23]" />
          <p className="text-[11px] font-medium whitespace-nowrap sm:text-[10px]">{caption.location}</p>
        </div>
      </div>
    </>
  );
}

function ViewAllButton({ className }: { className: string }) {
  return (
    <a
      href={VIEW_ALL_HREF}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center justify-center bg-[#C4161C] text-center font-extrabold whitespace-nowrap text-[#F5F5F5] drop-shadow-[0px_8.809px_17.618px_rgba(196,22,28,0.3)] ${className}`}
    >
      View All →
    </a>
  );
}

export default function ProjectsGallerySection() {
  return (
    <section className={`${manrope.className} w-full bg-[#F9F6F7]`}>
      {/* DESKTOP: exact Figma frame, scaled to the viewport */}
      <ShowAt show="desktop" className="hidden min-[1024px]:block">
          <ScaledCanvas designWidth={DESIGN_WIDTH} minWidth={1024}>
            <div className="flex w-[1920px] flex-col items-start gap-[52px] bg-[#F9F6F7] px-[80px] py-[52px]">
              <Heading />

              <div className="grid h-[1002px] w-full grid-cols-2 grid-rows-2 gap-[25px]">
                {TILES.map((tile) => (
                  <div
                    key={tile.src}
                    className={`relative overflow-hidden bg-[#D9D9D9] ${tile.radiusClass}`}
                  >
                    <Image
                      src={tile.src}
                      alt={tile.alt}
                      width={1672}
                      height={941}
                      sizes="46vw"
                      className={tile.imageClass}
                    />
                    {tile.caption && (
                      <>
                        <div className="pointer-events-none absolute inset-0 shadow-[inset_0px_-150px_80.7px_0px_#00000099]" />
                        <div className="absolute top-[374px] left-[60px] flex flex-col items-start gap-[5px] text-white">
                          <p className="text-[24px] font-semibold">{tile.caption.name}</p>
                          <div className="h-px w-[481px] origin-left rotate-[0.77deg] bg-white" />
                          <div className="flex items-center justify-center gap-[10px]">
                            <p className="text-[24px] font-medium whitespace-nowrap">
                              {/* Figma: real figures are 32px extrabold; masked "*******" stays 24px medium */}
                              {/^\d/.test(tile.caption.area) ? (
                                <span className="text-[32px] font-extrabold">{tile.caption.area}</span>
                              ) : (
                                tile.caption.area
                              )}{" "}
                              Sq.ft.
                            </p>
                            <div className="h-[24px] w-[2px] bg-[#ED1D23]" />
                            <p className="text-[18px] font-medium whitespace-nowrap">
                              {tile.caption.location}
                            </p>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </ScaledCanvas>
      </ShowAt>

      {/* MOBILE (below 640px) */}
      <ShowAt show="phone" className="flex flex-col gap-[24px] px-[20px] py-[32px] sm:hidden">
          <div className="flex w-full flex-col gap-[12px]">
            <div className="flex w-full flex-col gap-[8px] font-bold">
              <h2 className="text-[24px] leading-[32px] whitespace-nowrap text-[#0F172A]">
                Completed <span className="text-[#ED1D23]">Projects</span>
              </h2>
            </div>
          </div>

          <div className="flex w-full flex-col gap-[16px]">
            {TILES.map((tile, index) => (
              <div
                key={tile.src}
                className={`relative aspect-[1672/941] w-full overflow-hidden bg-[#D9D9D9] ${
                  index === 0 ? "rounded-t-[16px]" : index === TILES.length - 1 ? "rounded-b-[16px]" : ""
                }`}
              >
                <Image
                  src={tile.src}
                  alt={tile.alt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
                {tile.caption && <CompactCaption caption={tile.caption} />}
              </div>
            ))}
          </div>
      </ShowAt>

      {/* TABLET (640px - 1023px) */}
      <ShowAt show="tablet" className="hidden px-10 py-16 sm:max-[1023px]:block">
          <Heading />

          <div className="mt-8 grid grid-cols-2 gap-4">
            {TILES.map((tile) => (
              <div
                key={tile.src}
                className="relative aspect-[1672/941] overflow-hidden rounded-[16px] bg-[#D9D9D9]"
              >
                <Image
                  src={tile.src}
                  alt={tile.alt}
                  fill
                  sizes="50vw"
                  className="object-cover"
                />
                {tile.caption && <CompactCaption caption={tile.caption} />}
              </div>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <ViewAllButton className="rounded-[8.809px] px-10 py-4 text-[20px]" />
          </div>
      </ShowAt>
    </section>
  );
}
