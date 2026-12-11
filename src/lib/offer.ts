// Illustrative package values until the owner confirms actual assigned values.
export const offerItems = [
  { title: "Meta Ads Management", problem: "Stop spending on audiences that click but never buy.", deliverable: "Campaign strategy, audience testing, budget management and ongoing optimisation.", value: 1500, bonus: false },
  { title: "Landing Page & Booking Funnel", problem: "Stop losing interested buyers between your ad and your calendar.", deliverable: "A focused landing page, qualifying form and connected booking flow.", value: 1000, bonus: false },
  { title: "Weekly Ad Creative Testing", problem: "Stop relying on one tired ad and hoping it keeps working.", deliverable: "Fresh hooks and angles, creative briefs, weekly tests and winner-led iterations.", value: 750, bonus: false },
  { title: "Click-to-Call Tracking", problem: "Stop guessing which spend creates real sales conversations.", deliverable: "Conversion tracking, Meta CAPI and connected click-to-call reporting.", value: 750, bonus: false },
  { title: "Business Breakdown Doc", problem: "Know where your funnel leaks before committing to a plan.", deliverable: "A tailored review of your offer, numbers and highest-priority fixes.", value: 500, bonus: true },
  { title: "Weekly Performance Breakdown", problem: "Stop decoding reports full of metrics that don’t move your business.", deliverable: "A clear weekly report on qualified calls, winning tests and what happens next.", value: 250, bonus: true },
];

export const totalOfferValue = offerItems.reduce((total, item) => total + item.value, 0);
export const formatOfferValue = (value: number) => `$${value.toLocaleString("en-US")}`;
