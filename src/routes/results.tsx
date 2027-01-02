import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Expand } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import proof1 from "@/assets/results-study-1.png.asset.json";
import proof2 from "@/assets/results-study-2.png.asset.json";
import proof3 from "@/assets/results-study-3.png.asset.json";
import proof4 from "@/assets/results-study-4.png.asset.json";
import proof5 from "@/assets/results-study-5.png.asset.json";
import proof6 from "@/assets/results-study-6.png.asset.json";
import proof7 from "@/assets/results-study-7.png.asset.json";
import proof8 from "@/assets/results-study-8.png.asset.json";
import proof9 from "@/assets/results-study-9.png.asset.json";
import proof10 from "@/assets/results-study-10.png.asset.json";
import proof11 from "@/assets/results-study-11.png.asset.json";
import proof12 from "@/assets/results-study-12.png.asset.json";

export const Route = createFileRoute("/results")({
  head: () => ({
    meta: [
      { title: "Results & Case Studies — AdConverzo" },
      {
        name: "description",
        content:
          "Explore twelve AdConverzo campaign case studies, with business context, reported results and original Meta dashboard evidence.",
      },
      { property: "og:title", content: "Real campaigns. Measurable impact. — AdConverzo" },
      {
        property: "og:description",
        content: "Twelve campaign stories. The numbers, the context and the dashboard evidence.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResultsPage,
});

const campaigns = [
  {
    name: "Premier Medical Aesthetics",
    place: "Connecticut · Medical aesthetics",
    headline: "More inquiries. A clearer location split.",
    result: "35",
    label: "form leads",
    cost: "$25.91",
    costLabel: "cost per lead",
    revenue: "$6,500+",
    spend: "$907.19",
    story:
      "Lead forms connected two Connecticut clinics with new prospects. Ridgefield brought in 20 leads at $22.70 each; Berlin brought in 15 at $30.21 each.",
    image: proof1.url,
  },
  {
    name: "Chiropractic clinic",
    place: "Annapolis, Maryland · Healthcare",
    headline: "Three ad sets. One growing inquiry pipeline.",
    result: "169",
    label: "form leads",
    cost: "$24.94",
    costLabel: "cost per lead",
    revenue: "$14,250+",
    spend: "$4,215.09",
    story:
      "Over 90 days, Facebook Instant Forms collected patient inquiries across three ad sets. Together they reached 37,196 people and generated 169 leads.",
    image: proof2.url,
  },
  {
    name: "Orange Crew Junk Removal",
    place: "Chicago · Home services",
    headline: "Local residents reached out by form and phone.",
    result: "197",
    label: "form leads",
    cost: "$23.38",
    costLabel: "cost per lead",
    revenue: "$21,400+",
    spend: "$4,605.43",
    story:
      "From August 10 to December 7, 2023, the campaign tracked two ways to request service: lead forms and phone calls. The featured result is the form-lead total.",
    image: proof3.url,
  },
  {
    name: "Certified Auto NY",
    place: "New York City & Long Island · Automotive",
    headline: "A steady stream of vehicle inquiries.",
    result: "362",
    label: "vehicle inquiries",
    cost: "$32.35",
    costLabel: "cost per lead",
    revenue: "$126,000+",
    spend: "$11,709.34",
    story:
      "Eight lead campaigns helped generate vehicle inquiries. Traffic campaigns were tracked separately, keeping landing-page visits distinct from leads.",
    image: proof4.url,
  },
  {
    name: "ArmorShield Concrete Coatings",
    place: "Wisconsin · Home improvement",
    headline: "One campaign did most of the heavy lifting.",
    result: "60",
    label: "Meta leads",
    cost: "$20.80",
    costLabel: "cost per lead",
    revenue: "$5,500+",
    spend: "$1,248.12",
    story:
      "Three Meta campaigns recorded lead activity for the coatings business. Link clicks were reported separately rather than being counted as leads.",
    image: proof5.url,
  },
  {
    name: "Vehicle-wrap studio",
    place: "Charlotte, North Carolina · Automotive",
    headline: "Two ways to start a conversation.",
    result: "2,966",
    label: "combined inquiry events",
    cost: "$3.40",
    costLabel: "cost per form lead",
    revenue: "$27,500+",
    spend: "$6,330",
    story:
      "Prospects could message the studio or submit a form. The combined total includes both event types, with 1,372 form leads; it is not a count of unique customers.",
    image: proof6.url,
  },
  {
    name: "Medical spa",
    place: "Doral & Miramar, Florida · Medical aesthetics",
    headline: "Registrations that went beyond a click.",
    result: "205",
    label: "completed registrations",
    cost: "$23.02",
    costLabel: "cost per registration",
    revenue: "$16,800+",
    spend: "$4,718.12",
    story:
      "The Miami-area campaign tracked completed registrations, not just inquiries. The Meta reporting window runs from May 10 to October 21, 2026.",
    image: proof7.url,
  },
  {
    name: "Home remodeler",
    place: "United States · Home improvement",
    headline: "Kitchen and bathroom projects drew real interest.",
    result: "505",
    label: "Meta leads",
    cost: "$43.99",
    costLabel: "cost per lead",
    revenue: "$234,000+",
    spend: "$22,214.19",
    story:
      "Three featured campaigns tracked inquiries by project type. Their combined lead count shows demand for kitchen and bathroom remodeling.",
    image: proof8.url,
  },
  {
    name: "Junk removal operator",
    place: "Ocala, Florida · Home services",
    headline: "121 new opportunities for a local operator.",
    result: "121",
    label: "form leads",
    cost: "$14.12",
    costLabel: "cost per lead",
    revenue: "$5,600+",
    spend: "$1,708.00",
    story:
      "The case-study deck identifies this campaign as Eric’s. The mobile dashboard uses the account’s maximum reporting window and shows 31,796 people reached.",
    image: proof9.url,
  },
  {
    name: "RTG Cabinets",
    place: "Houston, Texas · Home improvement",
    headline: "Cabinet inquiries at a consistent cost.",
    result: "739",
    label: "website leads",
    cost: "$27.54",
    costLabel: "cost per lead",
    revenue: "$71,500",
    spend: "$20,353.97",
    story:
      "Two cabinet ad sets drew website inquiries at similar costs, both averaging close to $27.50 per lead. The featured account result totals 739 website leads.",
    image: proof10.url,
  },
  {
    name: "Home improvement business",
    place: "Location undisclosed · Home improvement",
    headline: "Two campaigns. 947 raised hands.",
    result: "947",
    label: "form leads",
    cost: "$16.17",
    costLabel: "cost per lead",
    revenue: "$51,429+",
    spend: "$15,315.12",
    story:
      "The larger campaign supplied 650 form submissions. The dashboard reports a blended cost per lead across the two campaigns.",
    image: proof11.url,
  },
  {
    name: "Roofing contractor",
    place: "Location undisclosed · Roofing",
    headline: "More than 4,000 inquiries, measured in Meta.",
    result: "4,105",
    label: "on-Facebook leads",
    cost: "$9.31",
    costLabel: "cost per lead",
    revenue: "$130,000+",
    spend: "$38,203.06",
    image: proof12.url,
  },
];

// Keep asset requests on Lovable's published host when this page is deployed elsewhere.
const RESULTS_ASSET_ORIGIN = "https://adconverzo-call-compass.lovable.app";

const dashboardSizes: Record<string, { width: number; height: number }> = {
  [proof1.url]: { width: 1176, height: 543 },
  [proof2.url]: { width: 792, height: 252 },
  [proof3.url]: { width: 2228, height: 2275 },
  [proof4.url]: { width: 1671, height: 647 },
  [proof5.url]: { width: 1320, height: 2465 },
  [proof6.url]: { width: 1837, height: 856 },
  [proof7.url]: { width: 1255, height: 440 },
  [proof8.url]: { width: 2770, height: 787 },
  [proof9.url]: { width: 1114, height: 1092 },
  [proof10.url]: { width: 1200, height: 540 },
  [proof11.url]: { width: 2450, height: 466 },
  [proof12.url]: { width: 1200, height: 303 },
};

function DashboardImage({
  campaign,
  enlarged = false,
}: {
  campaign: (typeof campaigns)[number];
  enlarged?: boolean;
}) {
  const imageUrl = `${RESULTS_ASSET_ORIGIN}${campaign.image}`;
  const size = dashboardSizes[campaign.image] ?? { width: 1200, height: 540 };
  const alt = `${campaign.name} ${enlarged ? "enlarged Meta dashboard" : "original Meta campaign dashboard"}`;
  if (campaign.image === proof10.url) {
    return (
      <div
        className="relative aspect-[1046/248] overflow-hidden"
        style={{ width: enlarged ? 1046 : "100%", maxWidth: 1046 }}
      >
        <img
          src={imageUrl}
          alt={alt}
          width={1200}
          height={540}
          loading="eager"
          className="absolute max-w-none"
          style={
            enlarged
              ? { width: 1200, height: 540, left: -77, top: -146 }
              : { width: "114.723%", height: "auto", left: "-7.361%", top: "-58.871%" }
          }
        />
      </div>
    );
  }
  return (
    <img
      src={imageUrl}
      alt={alt}
      width={size.width}
      height={size.height}
      loading={enlarged || campaign.image === proof1.url ? "eager" : "lazy"}
      fetchPriority={campaign.image === proof1.url ? "high" : "auto"}
      className={
        enlarged ? "block h-auto max-w-none" : "block h-auto w-full object-contain object-left"
      }
      style={
        enlarged
          ? { width: size.width }
          : { maxWidth: Math.min(size.width, (size.width * 900) / size.height) }
      }
    />
  );
}

function ResultsPage() {
  const [selected, setSelected] = useState<(typeof campaigns)[number] | null>(null);
  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-5 sm:px-10 lg:px-12">
        <section aria-label="Campaign case studies" className="pb-24 pt-8 sm:pb-32 sm:pt-12">
          <div className="grid items-start gap-y-20 sm:gap-y-28">
            {campaigns.map((campaign, index) => (
              <article
                key={campaign.name}
                id={campaign.image === proof10.url ? "rtg-cabinets" : undefined}
                className="min-w-0 border-t border-brand/40 pt-6"
              >
                <div className="flex items-center gap-3">
                  <span className="font-hand text-2xl text-brand-ink">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-xs text-muted-foreground">{campaign.place}</p>
                </div>
                <h3 className="mt-4 text-2xl font-extrabold sm:text-3xl">{campaign.name}</h3>
                <p className="mt-3 font-hand text-xl text-brand-ink">{campaign.headline}</p>
                <div className="my-8 flex flex-wrap items-end gap-x-5 gap-y-2">
                  <p className="text-6xl font-extrabold tracking-tight sm:text-7xl">
                    {campaign.result}
                  </p>
                  <p className="pb-2 text-lg text-muted-foreground">{campaign.label}</p>
                </div>
                <div
                  className={
                    index === 4
                      ? "grid items-center gap-7 sm:grid-cols-[20rem_minmax(0,1fr)] sm:gap-12"
                      : ""
                  }
                >
                  <button
                    type="button"
                    aria-label={`View ${campaign.name} dashboard`}
                    onClick={() => setSelected(campaign)}
                    className={`group relative block w-full overflow-hidden rounded-md ring-1 ring-border hover:ring-brand text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand ${index === 4 ? "max-w-xs" : index === 8 ? "max-w-xl" : ""}`}
                  >
                    <DashboardImage campaign={campaign} />
                    <span className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-primary px-3 py-2 text-xs text-primary-foreground shadow-sm">
                      <Expand className="h-3 w-3" />
                      View full resolution
                    </span>
                  </button>
                  <div
                    className={
                      index === 4
                        ? "grid grid-cols-1 gap-6 border-b border-border pb-7 min-[400px]:grid-cols-3 sm:grid-cols-1 sm:gap-10 sm:border-b-0 sm:border-l sm:py-6 sm:pl-10"
                        : "mt-7 grid grid-cols-1 gap-6 min-[400px]:grid-cols-3 sm:gap-8 border-b border-border pb-7"
                    }
                  >
                    {[
                      [campaign.cost, campaign.costLabel],
                      [campaign.spend, "ad spend"],
                      [campaign.revenue, "reported revenue"],
                    ].map(([value, label]) => (
                      <div key={label} className="min-w-0">
                        <p className="text-xl font-bold tracking-tight sm:text-3xl">{value}</p>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                          {label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                {campaign.story && (
                  <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                    {campaign.story}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>
      </div>
      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="paper-panel max-h-[90vh] max-w-6xl overflow-auto border-border bg-background text-foreground">
          <DialogTitle>{selected?.name}</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Full-resolution original. Scroll sideways or down to inspect the dashboard without
            stretching it.
          </DialogDescription>
          {selected && (
            <>
              <div className="min-w-0 overflow-auto">
                <DashboardImage campaign={selected} enlarged />
              </div>
              <a
                href={`${RESULTS_ASSET_ORIGIN}${selected.image}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit text-sm text-brand-ink underline underline-offset-4"
              >
                Open original image ↗
              </a>
            </>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
