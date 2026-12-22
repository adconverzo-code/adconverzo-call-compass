import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Expand } from "lucide-react";
import { Underline, Sparkle } from "@/components/landing/doodles";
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
  head: () => ({ meta: [
    { title: "Results & Case Studies — AdConverzo" },
    { name: "description", content: "Explore twelve AdConverzo campaign case studies, with business context, reported results and original Meta dashboard evidence." },
    { property: "og:title", content: "Real campaigns. Measurable impact. — AdConverzo" },
    { property: "og:description", content: "Twelve campaign stories. The numbers, the context and the dashboard evidence." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ResultsPage,
});

const campaigns = [
  { name: "Premier Medical Aesthetics", place: "Connecticut · Medical aesthetics", headline: "More inquiries. A clearer location split.", result: "35", label: "form leads", cost: "$25.91", costLabel: "cost per lead", revenue: "$6,500+", spend: "$907.19", story: "Lead forms connected two Connecticut clinics with new prospects. Ridgefield brought in 20 leads at $22.70 each; Berlin brought in 15 at $30.21 each.", image: proof1.url },
  { name: "Chiropractic clinic", place: "Annapolis, Maryland · Healthcare", headline: "Three ad sets. One growing inquiry pipeline.", result: "169", label: "form leads", cost: "$24.94", costLabel: "cost per lead", revenue: "$14,250+", spend: "$4,215.09", story: "Over 90 days, Facebook Instant Forms collected patient inquiries across three ad sets. Together they reached 37,196 people and generated 169 leads.", image: proof2.url },
  { name: "Orange Crew Junk Removal", place: "Chicago · Home services", headline: "Local residents reached out by form and phone.", result: "197", label: "form leads", cost: "$23.38", costLabel: "cost per lead", revenue: "$21,400+", spend: "$4,605.43", story: "From August 10 to December 7, 2023, the campaign tracked two ways to request service: lead forms and phone calls. The featured result is the form-lead total.", image: proof3.url },
  { name: "Certified Auto NY", place: "New York City & Long Island · Automotive", headline: "A steady stream of vehicle inquiries.", result: "362", label: "vehicle inquiries", cost: "$32.35", costLabel: "cost per lead", revenue: "$126,000+", spend: "$11,709.34", story: "Eight lead campaigns helped generate vehicle inquiries. Traffic campaigns were tracked separately, keeping landing-page visits distinct from leads.", image: proof4.url },
  { name: "ArmorShield Concrete Coatings", place: "Wisconsin · Home improvement", headline: "One campaign did most of the heavy lifting.", result: "60", label: "Meta leads", cost: "$20.80", costLabel: "cost per lead", revenue: "$5,500+", spend: "$1,248.12", story: "Three Meta campaigns recorded lead activity for the coatings business. Link clicks were reported separately rather than being counted as leads.", image: proof5.url },
  { name: "Vehicle-wrap studio", place: "Charlotte, North Carolina · Automotive", headline: "Two ways to start a conversation.", result: "2,966", label: "combined inquiry events", cost: "$3.40", costLabel: "cost per form lead", revenue: "$27,500+", spend: "$6,330", story: "Prospects could message the studio or submit a form. The combined total includes both event types, with 1,372 form leads; it is not a count of unique customers.", image: proof6.url },
  { name: "Medical spa", place: "Doral & Miramar, Florida · Medical aesthetics", headline: "Registrations that went beyond a click.", result: "205", label: "completed registrations", cost: "$23.02", costLabel: "cost per registration", revenue: "$16,800+", spend: "$4,718.12", story: "The Miami-area campaign tracked completed registrations, not just inquiries. The Meta reporting window runs from May 10 to October 21, 2026.", image: proof7.url },
  { name: "Home remodeler", place: "United States · Home improvement", headline: "Kitchen and bathroom projects drew real interest.", result: "505", label: "Meta leads", cost: "$43.99", costLabel: "cost per lead", revenue: "$234,000+", spend: "$22,214.19", story: "Three featured campaigns tracked inquiries by project type. Their combined lead count shows demand for kitchen and bathroom remodeling.", image: proof8.url },
  { name: "Junk removal operator", place: "Ocala, Florida · Home services", headline: "121 new opportunities for a local operator.", result: "121", label: "form leads", cost: "$14.12", costLabel: "cost per lead", revenue: "$5,600+", spend: "$1,708.00", story: "The case-study deck identifies this campaign as Eric’s. The mobile dashboard uses the account’s maximum reporting window and shows 31,796 people reached.", image: proof9.url },
  { name: "RTG Cabinets", place: "Houston, Texas · Home improvement", headline: "Cabinet inquiries at a consistent cost.", result: "739", label: "website leads", cost: "$27.54", costLabel: "cost per lead", revenue: "$71,500", spend: "$20,353.97", story: "Two cabinet ad sets drew website inquiries at similar costs, both averaging close to $27.50 per lead. The featured account result totals 739 website leads.", image: proof10.url },
  { name: "Home improvement business", place: "Location undisclosed · Home improvement", headline: "Two campaigns. 947 raised hands.", result: "947", label: "form leads", cost: "$16.17", costLabel: "cost per lead", revenue: "$51,429+", spend: "$15,315.12", story: "The larger campaign supplied 650 form submissions. The dashboard reports a blended cost per lead across the two campaigns.", image: proof11.url },
  { name: "Roofing contractor", place: "Location undisclosed · Roofing", headline: "More than 4,000 inquiries, measured in Meta.", result: "4,105", label: "on-Facebook leads", cost: "$9.31", costLabel: "cost per lead", revenue: "$130,000+", spend: "$38,203.06", story: "The highlighted campaign row links the volume of on-Facebook form submissions to the spend required to generate them.", image: proof12.url },
];

function ResultsPage() {
  const [selected, setSelected] = useState<(typeof campaigns)[number] | null>(null);
  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="pt-8 sm:pt-12"><Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-brand"><ArrowLeft className="h-4 w-4" />Back to AdConverzo</Link></div>
        <section className="relative pb-16 pt-16 text-center sm:pb-24 sm:pt-24">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">AdConverzo · Campaign case studies</p>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl">Real campaigns.<br /><span className="relative inline-block">Measurable impact.<Underline className="absolute -bottom-3 left-0 h-4 w-full text-brand sm:h-5" /></span></h1>
          <p className="mx-auto mt-10 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">The businesses. The numbers. The story behind every result.</p>
          <p className="mt-6 -rotate-2 font-hand text-2xl text-brand">less talk. more proof. ↓</p>
          <Sparkle className="absolute right-0 top-20 hidden h-12 w-12 rotate-12 text-brand lg:block" />
          <div className="mt-16 grid grid-cols-3 gap-4 border-y border-border py-8 sm:mt-20 sm:gap-10 sm:py-10">
            {[["$500K+", "ad spend managed"], ["1,200+", "creatives tested"], ["$4.7M+", "revenue generated"]].map(([value, label]) => <div key={label}><p className="text-xl font-extrabold sm:text-4xl lg:text-5xl">{value}</p><p className="mt-3 text-xs text-muted-foreground sm:text-base">{label}</p></div>)}
          </div>
        </section>
        <section aria-label="Campaign case studies" className="pb-24 sm:pb-32">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4"><h2 className="text-2xl font-bold sm:text-3xl">12 stories. Real business context.</h2><p className="font-hand text-xl text-brand">click a dashboard to look closer ↗</p></div>
          <div className="grid items-start gap-x-12 gap-y-20 lg:grid-cols-2 lg:gap-y-24">
            {campaigns.map((campaign, index) => <article key={campaign.name} className="min-w-0 border-t border-brand/40 pt-6">
              <div className="flex items-center gap-3"><span className="font-hand text-2xl text-brand">{String(index + 1).padStart(2, "0")}</span><p className="text-xs text-muted-foreground">{campaign.place}</p></div>
              <h3 className="mt-4 text-2xl font-extrabold sm:text-3xl">{campaign.name}</h3>
              <p className="mt-3 font-hand text-xl text-brand">{campaign.headline}</p>
              <div className="my-8 flex flex-wrap items-end gap-x-5 gap-y-2"><p className="text-6xl font-extrabold tracking-tight sm:text-7xl">{campaign.result}</p><p className="pb-2 text-lg text-muted-foreground">{campaign.label}</p></div>
              <button type="button" aria-label={`View ${campaign.name} dashboard`} onClick={() => setSelected(campaign)} className="group relative block w-full overflow-hidden rounded-xl border border-border bg-calendar p-3 text-calendar-ink transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
                <img src={campaign.image} alt={`${campaign.name} original Meta campaign dashboard`} loading="lazy" width={1600} height={900} className="aspect-video w-full object-contain" />
                <span className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-background px-3 py-2 text-xs text-foreground"><Expand className="h-3 w-3" />Look closer</span>
              </button>
              <div className="mt-7 grid grid-cols-3 gap-4 border-b border-border pb-7">
                {[[campaign.cost, campaign.costLabel], [campaign.spend, "ad spend"], [campaign.revenue, "reported revenue"]].map(([value, label]) => <div key={label} className="min-w-0"><p className="text-base font-bold sm:text-xl">{value}</p><p className="mt-2 text-xs leading-relaxed text-muted-foreground">{label}</p></div>)}
              </div>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground">{campaign.story}</p>
            </article>)}
          </div>
          <p className="mt-16 max-w-3xl text-sm leading-relaxed text-muted-foreground">Figures and screenshots are from the supplied AdConverzo case-study deck. Revenue is reported in the deck, not independently verified by the Meta screenshots. Reporting periods and result types vary; past performance does not guarantee future results.</p>
        </section>
        <section className="border-t border-border py-16 text-center sm:py-24"><p className="font-hand text-2xl text-brand">your business could be the next story</p><h2 className="mt-4 text-3xl font-extrabold sm:text-5xl">Let’s find your next opportunity.</h2><Link to="/" hash="booking" className="mt-8 inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 font-bold text-primary-foreground transition-colors hover:bg-primary/90">Get my free breakdown<ArrowUpRight className="h-5 w-5" /></Link></section>
        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-border py-8 text-sm text-muted-foreground"><Link to="/" className="font-hand text-xl text-foreground">adconverzo</Link><a href="mailto:info@adconverzo.com" className="hover:text-brand">info@adconverzo.com</a><p>© 2026 AdConverzo</p></footer>
      </div>
      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-h-[90vh] max-w-6xl overflow-auto border-border bg-background text-foreground">
          <DialogTitle>{selected?.name}</DialogTitle><DialogDescription className="text-muted-foreground">Original Meta dashboard evidence. Scroll to inspect the screenshot.</DialogDescription>
          {selected && <div className="overflow-auto rounded-lg bg-calendar p-3"><img src={selected.image} alt={`${selected.name} enlarged Meta dashboard`} className="h-auto w-full min-w-[800px]" /></div>}
        </DialogContent>
      </Dialog>
    </main>
  );
}