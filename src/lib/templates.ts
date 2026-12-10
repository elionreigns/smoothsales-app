/**
 * Pre-made email templates for SmoothSales campaigns.
 * E Lion follow-ups: elion-follow-up-templates.ts. All other follow-ups: all-follow-up-templates.ts.
 */
import {
  isElionFollowUpTemplateId,
  getElionFollowUpTemplate,
  type ElionFollowUpTemplateId,
} from "./elion-follow-up-templates";
import {
  isOtherFollowUpTemplateId,
  getOtherFollowUpTemplate,
  type OtherFollowUpTemplateId,
} from "./all-follow-up-templates";
import {
  isNewServiceTemplateId,
  getNewServiceTemplate,
  type NewServiceTemplateId,
  type ApartmentsSub,
  type AutoBodySub,
  type CorgiCareSub,
  type LuxuryResourceSub,
  type RapCentralSub,
  NEW_SERVICE_TEMPLATE_OPTIONS,
} from "./new-service-templates";
import {
  isCoralTaskKillerTemplateId,
  getCoralTaskKillerTemplate,
  type CoralTaskKillerTemplateId,
  CORAL_TASK_KILLER_TEMPLATE_OPTIONS,
} from "./coral-task-killer-templates";
import {
  isHeadHuntTemplateId,
  getHeadHuntTemplate,
  headHuntTemplateOptions,
  type HeadHuntSub,
  type HeadHuntTemplateId,
} from "./head-hunt-templates";
import {
  isIvfGrantTemplateId,
  getIvfGrantTemplate,
  type IvfGrantTemplateId,
} from "./ivf-grant-template";
import {
  isElionSponsorTemplateId,
  getElionSponsorTemplate,
  type ElionSponsorTemplateId,
  ELION_SPONSOR_TEMPLATE_OPTIONS,
} from "./elion-sponsor-templates";

export type { HeadHuntSub } from "./head-hunt-templates";

export type {
  ApartmentsSub,
  AutoBodySub,
  CorgiCareSub,
  LuxuryResourceSub,
  RapCentralSub,
} from "./new-service-templates";

export type TemplateId =
  | "botox"
  | "botox-followup-1"
  | "botox-followup-2"
  | "botox-followup-3"
  | "tech"
  | "tech-followup-1"
  | "tech-followup-2"
  | "tech-followup-3"
  | "prayer-individual"
  | "prayer-individual-followup-1"
  | "prayer-individual-followup-2"
  | "prayer-individual-followup-3"
  | "prayer-church"
  | "prayer-church-followup-1"
  | "prayer-church-followup-2"
  | "prayer-church-followup-3"
  | "tourism-hawaii"
  | "tourism-hawaii-followup-1"
  | "tourism-hawaii-followup-2"
  | "tourism-hawaii-followup-3"
  | "tourism-hawaii-featured-tour"
  | "tourism-hawaii-concierge"
  | "tourism-hawaii-fareharbor-affiliate"
  | "tourism-hawaii-direct-contract"
  | "tourism-hawaii-directories"
  | "tourism-usa"
  | "tourism-usa-followup-1"
  | "tourism-usa-followup-2"
  | "tourism-usa-followup-3"
  | "elion-fans"
  | "elion-artists"
  | "elion-brands"
  | ElionSponsorTemplateId
  | "elion-fans-followup-1"
  | "elion-fans-followup-2"
  | "elion-fans-followup-3"
  | "elion-artists-followup-1"
  | "elion-artists-followup-2"
  | "elion-artists-followup-3"
  | "elion-brands-followup-1"
  | "elion-brands-followup-2"
  | "elion-brands-followup-3"
  | "elion-producers"
  | "elion-producers-followup-1"
  | "elion-producers-followup-2"
  | "elion-producers-followup-3"
  | "elion-venue-church"
  | "elion-venue-church-followup-1"
  | "elion-venue-church-followup-2"
  | "elion-venue-church-followup-3"
  | "elion-venue-show"
  | "elion-venue-show-followup-1"
  | "elion-venue-show-followup-2"
  | "elion-venue-show-followup-3"
  | "elion-venue-dj"
  | "elion-venue-dj-followup-1"
  | "elion-venue-dj-followup-2"
  | "elion-venue-dj-followup-3"
  | "elion-venue-major"
  | "elion-venue-major-followup-1"
  | "elion-venue-major-followup-2"
  | "elion-venue-major-followup-3"
  | "elion-leaders"
  | "elion-laymen"
  | "elion-levelup"
  | "elion-products-programs"
  | "elion-record-label-mainstream"
  | "elion-record-label-mainstream-followup-1"
  | "elion-record-label-mainstream-followup-2"
  | "elion-record-label-mainstream-followup-3"
  | "elion-record-label-christian"
  | "elion-record-label-christian-followup-1"
  | "elion-record-label-christian-followup-2"
  | "elion-record-label-christian-followup-3"
  | "elion-epk"
  | "ivf-grant-inquiry"
  | "wedding-couples"
  | "wedding-couples-followup-1"
  | "wedding-couples-followup-2"
  | "wedding-couples-followup-3"
  | "wedding-contractors"
  | "wedding-contractors-followup-1"
  | "wedding-contractors-followup-2"
  | "wedding-contractors-followup-3"
  | "p48x-personal"
  | "p48x-personal-followup-1"
  | "p48x-personal-followup-2"
  | "p48x-personal-followup-3"
  | "p48x-physical-distributors"
  | "p48x-physical-distributors-followup-1"
  | "p48x-physical-distributors-followup-2"
  | "p48x-physical-distributors-followup-3"
  | "p48x-affiliate-sellers"
  | "p48x-affiliate-sellers-followup-1"
  | "p48x-affiliate-sellers-followup-2"
  | "p48x-affiliate-sellers-followup-3"
  | "healing-herbals-smoke-shop"
  | "healing-herbals-smoke-shop-followup-1"
  | "healing-herbals-smoke-shop-followup-2"
  | "healing-herbals-smoke-shop-followup-3"
  | "healing-herbals-individual"
  | "healing-herbals-individual-followup-1"
  | "healing-herbals-individual-followup-2"
  | "healing-herbals-individual-followup-3"
  | "yachts-contracts"
  | "yachts-clients"
  | "stella-brands"
  | "stella-media"
  | "stella-talent"
  | "botox-v2"
  | "tech-v2"
  | "prayer-individual-v2"
  | "prayer-church-v2"
  | "tourism-hawaii-v2"
  | "tourism-usa-v2"
  | "elion-fans-v2"
  | "elion-artists-v2"
  | "elion-brands-v2"
  | "elion-producers-v2"
  | "elion-venue-church-v2"
  | "elion-venue-show-v2"
  | "elion-venue-dj-v2"
  | "elion-venue-major-v2"
  | "wedding-couples-v2"
  | "wedding-contractors-v2"
  | "p48x-personal-v2"
  | "p48x-physical-distributors-v2"
  | "p48x-affiliate-sellers-v2"
  | "healing-herbals-smoke-shop-v2"
  | "healing-herbals-individual-v2"
  | CoralTaskKillerTemplateId
  | NewServiceTemplateId
  | HeadHuntTemplateId;

/** Base templates only (no follow-up ids, no v2); follow-ups and v2 are resolved in getTemplate. */
type BaseTemplateId = Exclude<
  Exclude<
    TemplateId,
    ElionFollowUpTemplateId | OtherFollowUpTemplateId | NewServiceTemplateId | CoralTaskKillerTemplateId | IvfGrantTemplateId | ElionSponsorTemplateId
  >,
  `${string}-v2`
>;

export const TEMPLATE_OPTIONS: { value: TemplateId; label: string }[] = [
  { value: "botox", label: "Botox Oahu – Clear pricing, physician-led care & same-day availability" },
  { value: "tech", label: "Coral Crown Tech – Websites, online booking & SEO for Hawaii businesses" },
  { value: "prayer-individual", label: "Prayer Authority – Individual (free community + Dream Interpreter, Urim & Thummim, chatbots)" },
  { value: "prayer-church", label: "Prayer Authority – Church (tools & community for your congregation)" },
  { value: "tourism-hawaii", label: "Time for Fun Hawaii – Exclusive tour discounts & webinar (Oahu, Maui, Big Island)" },
  { value: "tourism-hawaii-featured-tour", label: "Time for Fun Hawaii – Featured tour (yacht/sailboat: we feature you, send referrals)" },
  { value: "tourism-hawaii-concierge", label: "Helicopter Tours Oahu – Hotel concierge desks (private 18/30/60-min flights)" },
  { value: "tourism-hawaii-fareharbor-affiliate", label: "Time for Fun + Helicopter Tours – FareHarbor affiliate (add us, we add your button)" },
  { value: "tourism-hawaii-direct-contract", label: "Time for Fun Hawaii – Direct contract (companies already on the site)" },
  { value: "tourism-hawaii-directories", label: "Helicopter Tours Oahu – Directory listing request" },
  { value: "tourism-usa", label: "Time for Fun USA – 1 of 4 complimentary vacations (H.I.E. Wholesale Travel)" },
  { value: "elion-fans", label: "E Lion Music – Fans & listeners (Holy Hip-Hop, Family Feud, 10M+ views)" },
  { value: "elion-artists", label: "E Lion Music – Peer artists & collaboration" },
  { value: "elion-brands", label: "E Lion Music – Sponsored brands (your brand in front of his audience)" },
  ...ELION_SPONSOR_TEMPLATE_OPTIONS,
  { value: "elion-producers", label: "E Lion Music – Producers (beats, your name on every release)" },
  { value: "elion-venue-church", label: "E Lion Music – Venue: Church (worship, youth night, DJ)" },
  { value: "elion-venue-show", label: "E Lion Music – Venue: Show / festival (door + merch, local draw)" },
  { value: "elion-venue-dj", label: "E Lion Music – Venue: DJ E Lion" },
  { value: "elion-venue-major", label: "E Lion Music – Venue: Major (opening for headliners)" },
  { value: "elion-leaders", label: "Eric Hans Schaefer – Leaders (pastors, ministries, org leaders)" },
  { value: "elion-laymen", label: "Eric Hans Schaefer – Laymen (friends, supporters, broader community)" },
  { value: "elion-levelup", label: "E Lion Music – A&R / Level Up (industry pitch: stats, links, festivals, label, collabs)" },
  { value: "elion-products-programs", label: "E Lion Music – Products & programs (gear, AI tools, cameras, drones – creator partnership pitch)" },
  { value: "elion-record-label-mainstream", label: "E Lion Music – Record label (mainstream: Bruno Mars, Bieber, Jelly Roll type – Behind the Scenes of Shine)" },
  { value: "elion-record-label-christian", label: "E Lion Music – Record label (Christian: NF type – world tour vision)" },
  { value: "elion-epk", label: "E Lion Music – Electronic Press Kit (standalone, share as a link)" },
  { value: "ivf-grant-inquiry", label: "IVF grant inquiry – eligibility question (draft-first; no medical attachments)" },
  { value: "wedding-couples", label: "Hawaii Wedding Plans – Couples (one place to plan your dream Hawaiian wedding)" },
  { value: "wedding-contractors", label: "Hawaii Wedding Plans – Contractors & vendors (get featured, couples build packages)" },
  { value: "p48x-personal", label: "P48X – Personal (book, app, 24+ hr audiobook & member chatbots)" },
  { value: "p48x-physical-distributors", label: "P48X – Physical distributors (wholesale for retail stores)" },
  { value: "p48x-affiliate-sellers", label: "P48X – Affiliate sellers (15% on sales, no inventory)" },
  { value: "healing-herbals-smoke-shop", label: "Healing Herbals – Smoke Shop (wholesale + 40% suggested retail: Kava, Blue Lotus, Kanna, Kratom)" },
  { value: "healing-herbals-individual", label: "Healing Herbals – Individual (Kava & Blue Lotus – vapes, shots, tinctures)" },
  { value: "yachts-contracts", label: "Yachts – Contracts (charter operators: referral & commission agreement, get featured)" },
  { value: "yachts-clients", label: "Yachts – Clients (Private Boat Charter Questionnaire)" },
  { value: "stella-brands", label: "Stella the Cutest Corgi – Brand sponsors (healthy treats, supplements, product placement)" },
  { value: "stella-media", label: "Stella the Cutest Corgi – Media features (magazines, commercials, TV, film)" },
  { value: "stella-talent", label: "Stella the Cutest Corgi – Talent agencies & casting (paid bookings + appearances)" },
  ...NEW_SERVICE_TEMPLATE_OPTIONS,
];

const CONTACT_LINE_HTML = `<p style="margin-top:28px;padding-top:22px;border-top:1px solid rgba(0,0,0,0.08);color:#64748b;font-size:12px;letter-spacing:0.04em;text-transform:uppercase;opacity:0.95;">We're here when you're ready</p><p style="margin:12px 0 0;"><a href="mailto:coralcrowntechnologies@gmail.com" style="display:inline-block;background:#0ea5e9;color:#fff;padding:12px 24px;text-decoration:none;border-radius:999px;font-weight:700;font-size:14px;">Reply to the Email</a></p><p style="margin:10px 0 0;font-size:14px;color:#334155;">Coral Crown Solutions · <a href="mailto:coralcrowntechnologies@gmail.com" style="color:#0ea5e9;text-decoration:none;font-weight:600;">coralcrowntechnologies@gmail.com</a> · (808) 393-0153</p><p style="margin:8px 0 0;font-size:12px;color:#64748b;">Click the button above to start a reply, or call – we're happy to help.</p>`;
const CONTACT_LINE_TEXT = `\n\nWe're here when you're ready.\nReply to the Email: coralcrowntechnologies@gmail.com\nCoral Crown Solutions · coralcrowntechnologies@gmail.com · (808) 393-0153\nClick to reply or call – we're happy to help.`;
const ELION_CONTACT_EMAIL = "elionreigns@gmail.com";
const LEGACY_CONTACT_EMAIL = "coralcrowntechnologies@gmail.com";

/** Prepended before CONTACT_LINE_* on all E Lion Music emails (initial, v2, follow-ups). Graphic: public/promo/elionmusic-press-kit.jpg */
const ELION_PRESS_KIT_URL = "https://www.elionmusic.com/presskit/";
const ELION_PRESS_KIT_HTML = `<div style="margin-top:24px;padding-top:20px;border-top:2px solid rgba(0,0,0,0.06);text-align:center;max-width:600px;margin-left:auto;margin-right:auto;">
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;"><a href="${ELION_PRESS_KIT_URL}" style="color:#64748b;text-decoration:underline;">E Lion Music – Press kit</a></p>
<p style="margin:0;"><a href="${ELION_PRESS_KIT_URL}" style="display:inline-block;text-decoration:none;line-height:0;border-radius:16px;"><img src="https://www.coralcrownsolutions.com/promo/elionmusic-press-kit.jpg" alt="E Lion Music press kit – tap to open full press kit online" width="320" style="display:block;max-width:100%;height:auto;margin:0 auto;border:0;border-radius:16px;box-shadow:0 12px 32px -8px rgba(0,0,0,0.15);" /></a></p>
<p style="margin:12px 0 0;font-size:12px;color:#64748b;line-height:1.5;"><a href="${ELION_PRESS_KIT_URL}" style="color:#475569;font-weight:600;">elionmusic.com</a> · <a href="https://www.youtube.com/@elionreigns" style="color:#475569;font-weight:600;">YouTube @elionreigns</a></p>
</div>`;
const ELION_PRESS_KIT_TEXT = `\n\n— E Lion Music full press kit: ${ELION_PRESS_KIT_URL}\n— elionmusic.com · https://www.youtube.com/@elionreigns\n`;
const IMAGE_BASE_URL = "https://www.coralcrownsolutions.com";

function isElionMusicTemplateId(id: string): boolean {
  return id.startsWith("elion-");
}

function emailFooterForTemplate(id: TemplateId): { html: string; text: string } {
  if (!isElionMusicTemplateId(id as string)) {
    return { html: CONTACT_LINE_HTML, text: CONTACT_LINE_TEXT };
  }
  return {
    html: ELION_PRESS_KIT_HTML + CONTACT_LINE_HTML,
    text: ELION_PRESS_KIT_TEXT + CONTACT_LINE_TEXT,
  };
}

function applyElionContactOverrides(
  id: TemplateId,
  content: { subject: string; html: string; text: string }
): { subject: string; html: string; text: string } {
  if (!isElionMusicTemplateId(id as string)) return content;
  return {
    subject: content.subject.replaceAll(LEGACY_CONTACT_EMAIL, ELION_CONTACT_EMAIL),
    html: content.html.replaceAll(LEGACY_CONTACT_EMAIL, ELION_CONTACT_EMAIL),
    text: content.text.replaceAll(LEGACY_CONTACT_EMAIL, ELION_CONTACT_EMAIL),
  };
}

/** Optional enhanced (v2) content; only keys that have custom copy. elion-venue-show-v2 = more persuasive show/festival pitch. */
const TEMPLATES_V2: Partial<Record<string, { subject: string; html: string; text: string }>> = {
  "elion-venue-show-v2": {
    subject: "E Lion – Book him for your stage (115M+ Family Feud reach, local draw, door + merch)",
    text: `Hi {{Name}},

You book the stage – we bring the crowd. E Lion has already packed Waikiki Shell, Blaisdell, and HebrewFest, and he wants to perform at your venue next. Here is why venues keep saying yes: he promotes every show to his local fanbase so people show up; he works with you on door tickets and merch (shirts, hats, USBs, CDs) so your night runs smooth; and he delivers a full set list – 1hr+ original Holy Hip-Hop, speaking, and audience interaction – custom to fit your night.

Why book E Lion: An estimated 115–145 million viewers saw his Family Feud grand prize run. 15+ years, 1,000+ performances, 10M+ YouTube views. He has played Waikiki Shell, Blaisdell, Republik-style rooms and venues across the US. You pick the songs; he brings the energy and the crowd. Music on every major platform.

What you get: He will invite his local fanbase and promote the event so people show up. We are happy to discuss tickets at the door and whether he can bring merch. Full set list available – original Holy Hip-Hop, 1hr+ set with speaking and audience interaction. Custom set list to fit your night.

Next step (one reply and we move): Reply with your venue, date(s), and slot – and your policy on door tickets and merch. We will send a set list and get down to rider and rate. Limited opening slots this season – let us know and we will make it happen.

Links: Full catalog https://www.elionmusic.com/rap/ | Family Feud Grand Prize https://www.elionmusic.com/articles/hawaii-family-wins-grand-prize | Family Feud Audition https://www.elionmusic.com/articles/hawaii-kai-family-feud-audition | Family Feud Appearance https://www.elionmusic.com/articles/hawaii-kai-family-feud-appearance | Family Feud Next Round https://www.elionmusic.com/articles/hawaii-family-moves-next-round | Bored City Interview https://www.elionmusic.com/articles/bored-city-interview-e-lion | Spotlight Interview https://www.elionmusic.com/articles/spotlight-interview-e-lion | TBK247 Island Roots https://www.elionmusic.com/articles/tbk247-island-roots-faith-healing-music | Zoho CRM https://www.elionmusic.com/articles/running-multiple-businesses-crm | Fatal House Fire https://www.elionmusic.com/articles/elion-fatal-house-fire | 93.9 The Beat https://www.elionmusic.com/articles/elion-radio-939 | 102.7 Radio https://www.elionmusic.com/articles/elion-radio-1027 | KHON2 Hurricane Iselle https://www.elionmusic.com/articles/hurricane-iselle-sale-day | PopCandies TV https://www.elionmusic.com/articles/popcandies-hollywood-club | E Lion Wiki https://www.elionmusic.com/wiki/ | Learn More About Lions https://www.elionmusic.com/lions | elionmusic.com https://www.elionmusic.com

We're here when you're ready.\nCoral Crown Solutions · coralcrowntechnologies@gmail.com · (808) 393-0153`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#fef2f2;border:2px solid #b91c1c;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(185,28,28,0.26),0 10px 28px -8px rgba(0,0,0,0.1);">
<div style="background:linear-gradient(145deg,#b91c1c 0%,#991b1b 50%,#7f1d1d 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #f87171;text-shadow:0 1px 2px rgba(0,0,0,0.2);text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.9;">E Lion Music – Venue booking</p>
<h1 style="margin:0;font-size:26px;font-weight:800;letter-spacing:-0.03em;line-height:1.2;">You book the stage. We bring the crowd.</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">115M+ Family Feud reach. Local fanbase promo. Door tickets &amp; merch. One reply and we send the set list and rider.</p>
</div>
<div style="padding:32px 28px;color:#7f1d1d;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#b91c1c;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 24px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #fecaca;padding-bottom:16px;">Hi {{Name}},</p>
<p style="margin:0 0 26px;font-size:15px;line-height:1.7;">E Lion has already packed <strong>Waikiki Shell, Blaisdell, and HebrewFest</strong> – and he wants to perform at your venue next. Venues keep saying yes because he <strong>promotes every show to his local fanbase</strong> so people show up, works with you on <strong>door tickets and merch</strong> (shirts, hats, USBs, CDs), and delivers a <strong>full set</strong> – 1hr+ original Holy Hip-Hop, speaking, audience interaction – custom to fit your night.</p>
<p style="margin:28px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#b91c1c;text-transform:uppercase;">Reach &amp; credentials</p>
<p style="margin:0 0 18px;font-size:14px;line-height:1.7;">An estimated <strong>115–145 million</strong> have seen his Family Feud grand prize run. <strong>15+ years</strong>, <strong>1,000+ performances</strong>, <strong>10M+ YouTube views</strong>. Waikiki Shell, Blaisdell, Republik-style rooms and venues nationwide. You pick the songs; he brings the energy and the crowd.</p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#b91c1c;text-transform:uppercase;">Family Feud articles</p>
<p style="margin:0 0 14px;font-size:14px;line-height:1.6;"><a href="https://www.elionmusic.com/articles/hawaii-family-wins-grand-prize" style="color:#b91c1c;">Family Feud: Grand Prize</a> · <a href="https://www.elionmusic.com/articles/hawaii-kai-family-feud-audition" style="color:#b91c1c;">Family Feud: Audition</a> · <a href="https://www.elionmusic.com/articles/hawaii-kai-family-feud-appearance" style="color:#b91c1c;">Family Feud: Appearance</a> · <a href="https://www.elionmusic.com/articles/hawaii-family-moves-next-round" style="color:#b91c1c;">Family Feud: Next Round</a></p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#b91c1c;text-transform:uppercase;">Interviews &amp; press</p>
<p style="margin:0 0 24px;font-size:14px;line-height:1.6;"><a href="https://www.elionmusic.com/articles/bored-city-interview-e-lion" style="color:#b91c1c;">Bored City Interview</a> · <a href="https://www.elionmusic.com/articles/spotlight-interview-e-lion" style="color:#b91c1c;">Spotlight Interview</a> · <a href="https://www.elionmusic.com/articles/tbk247-island-roots-faith-healing-music" style="color:#b91c1c;">TBK247 Island Roots &amp; Faith</a> · <a href="https://www.elionmusic.com/articles/running-multiple-businesses-crm" style="color:#b91c1c;">Zoho CRM</a> · <a href="https://www.elionmusic.com/articles/elion-fatal-house-fire" style="color:#b91c1c;">Fatal House Fire: A Turning Point</a> · <a href="https://www.elionmusic.com/articles/elion-radio-939" style="color:#b91c1c;">93.9 The Beat Freestyle</a> · <a href="https://www.elionmusic.com/articles/elion-radio-1027" style="color:#b91c1c;">102.7 Radio</a> · <a href="https://www.elionmusic.com/articles/hurricane-iselle-sale-day" style="color:#b91c1c;">KHON2 Hurricane Iselle</a> · <a href="https://www.elionmusic.com/articles/popcandies-hollywood-club" style="color:#b91c1c;">PopCandies TV</a> · <a href="https://www.elionmusic.com/wiki/" style="color:#b91c1c;">E Lion Wiki</a></p>
<div style="background:linear-gradient(145deg,#fee2e2 0%,#fecaca 100%);border:2px solid #b91c1c;border-radius:18px;padding:24px 26px;margin:28px 0;box-shadow:0 4px 16px rgba(185,28,28,0.2);">
<p style="margin:0 0 14px;font-size:15px;color:#7f1d1d;line-height:1.55;"><strong>Next step (one reply and we move):</strong> Reply with your venue, date(s), and slot – and your policy on door tickets and merch. We will send a set list and get down to rider and rate. Limited opening slots this season – let us know and we will make it happen.</p>
<p style="margin:0 0 12px;"><a href="https://www.elionmusic.com" style="display:inline-block;background:linear-gradient(145deg,#b91c1c 0%,#991b1b 100%);color:#fff;padding:16px 32px;text-decoration:none;border-radius:999px;font-weight:700;font-size:15px;box-shadow:0 8px 24px -4px rgba(185,28,28,0.4);">elionmusic.com</a></p>
<p style="margin:0 0 10px;"><a href="https://www.elionmusic.com/lions" style="display:inline-block;background:rgba(185,28,28,0.15);color:#b91c1c;border:2px solid #b91c1c;padding:14px 28px;text-decoration:none;border-radius:999px;font-weight:700;font-size:14px;">Learn More About Lions</a></p>
<p style="margin:0;font-size:13px;color:#b91c1c;font-style:italic;">P.S. Door tickets &amp; merch – just ask. We want your night to run smooth.</p>
</div>
</div>
</div>`,
  },
  "p48x-personal-v2": {
    subject: "P48X – Your mind on what's true & lovely (book, app, 24+ hr audiobook & member chatbots)",
    text: `Hi {{Name}},

P48X – Philippians 4:8 Expounded. In a world that constantly shifts, this book is an unshakable foundation. Each chapter explores one of the virtues Paul called us to meditate on: Purity, Truth, Praiseworthiness, Wholesomeness, Excellence, Admirable, Peace, Honor, and Lovely things – and how they show up in the lives of those who walked with God.

Why it helps: What you think shapes who you become. P48X gives you a daily path to center your mind on what is true, honorable, pure, and lovely – and the companion app makes it practical. Connect your Google Calendar; the app creates special links that take you to your reflection page. Log in with Google, get a randomized prompt for the day, journal and reflect. There is also a full audiobook (over 24 hours) in the author's voice – read it, listen to it, or do both.

Audiobook – listen free: Full playlist (all chapters): https://www.youtube.com/watch?v=UP6Wp5cNk_Y&list=PLI_jj49IER90aR1Dlj0TrcRy2iJwyRWwt
Chapter 1 Purity: https://www.youtube.com/watch?v=7mGLVqKRmUI | Chapter 2 Truth: https://www.youtube.com/watch?v=57lTUDxnpfM | Chapter 3 Praiseworthy: https://www.youtube.com/watch?v=NK2cSyaCKyk | Chapter 4 Wholesome: https://www.youtube.com/watch?v=RWZtR9ipPBc | Chapter 5 Excellence: https://www.youtube.com/watch?v=k17EeydQn70 | Chapter 6 Admirable: https://www.youtube.com/watch?v=nAbG3co-21k | Chapter 7 Peace: https://www.youtube.com/watch?v=G3o-WxdoHmo | Chapter 8 Honorable: https://www.youtube.com/watch?v=iDX6mccfSUU | Chapter 9 Lovely: https://www.youtube.com/watch?v=o8_whmIBf3I | P48X Afterthoughts: https://www.youtube.com/watch?v=xJa5qTNStIM
To listen to the whole book (over 24 hours) and get member-only access, join my channel and become a member. Members also get access to custom biblically trained chatbots on Prayer Authority: the Urim & Thummim Chatbot (know God's will in any situation), the Dream Interpreter (interpret dreams biblically), the Spousal Translator (turns raw emotional words into loving, marriage-counseling-style language your spouse will want to respond to – from a husband's or wife's perspective), and the Biblical Counsel Chatbot (talk to 12 biblical advisors at once or one at a time). Dream Interpreter: https://prayerauthority.com/prayers/dreams.php | Spousal Translator: https://www.prayerauthority.com/translator/ | Urim & Thummim: https://www.prayerauthority.com/prayers/urim2.php | Biblical Counsel (12 counselors): https://www.prayerauthority.com/counsel/

Where to get it: Barnes & Noble, Apple Books, Smashwords, Rakuten Kobo. Sign up for the free P48X app (daily reflections, journal) at Prayer Authority – use your Google account.

Direct link to P48X page (book info + app): https://www.prayerauthority.com/prayers/p48x.php

Demo: How to set up your daily P48X reflection schedule with Google Calendar: https://www.youtube.com/watch?v=tvY4niTN4jA

Book & app: https://www.prayerauthority.com/prayers/p48x.php | Barnes & Noble https://www.barnesandnoble.com/w/p48x-eric-schaefer/1147510577?ean=2940181543621 | Apple Books https://books.apple.com/us/book/p48x/id6746675717 | Smashwords https://www.smashwords.com/books/view/1780908 | Rakuten Kobo https://www.kobo.com/us/en/ebook/p48x

We're here when you're ready.\nCoral Crown Solutions · coralcrowntechnologies@gmail.com · (808) 393-0153`,
    html: `<div style="font-family:Georgia,'Times New Roman',serif;max-width:600px;margin:0 auto;background-color:#fefce8;background-image:linear-gradient(180deg,#fefce8 0%,#fef9c3 100%);border:2px solid #ca8a04;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(202,138,4,0.25),0 10px 28px -8px rgba(0,0,0,0.1);color-scheme:light;">
<div style="background:linear-gradient(145deg,#a16207 0%,#854d0e 45%,#713f12 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #eab308;text-shadow:0 1px 2px rgba(0,0,0,0.2);text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.95;">P48X · Philippians 4:8 Expounded</p>
<h1 style="margin:0;font-size:26px;font-weight:800;letter-spacing:-0.02em;line-height:1.2;">Your mind on what's true &amp; lovely</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">Book, app, 24+ hours of audiobook – plus member-only chatbots (Dream Interpreter, Spousal Translator, Urim &amp; Thummim, Biblical Counsel).</p>
</div>
<div style="padding:32px 28px;background-color:#fffbeb;color:#1c1917;-webkit-text-fill-color:#1c1917;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#78350f;-webkit-text-fill-color:#78350f;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 24px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #fde047;padding-bottom:16px;color:#1c1917;-webkit-text-fill-color:#1c1917;">Hi {{Name}},</p>
<p style="margin:0 0 26px;font-size:15px;line-height:1.7;color:#1c1917;-webkit-text-fill-color:#1c1917;">In a world that constantly shifts, <strong>P48X</strong> offers an unshakable foundation rooted in Philippians 4:8. Each chapter explores one of the virtues Paul exhorted us to meditate on – Purity, Truth, Praiseworthiness, Wholesomeness, Excellence, Admirable, Peace, Honor, and Lovely things – and how they manifest in the lives of those who walked with God.</p>
<p style="margin:28px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#78350f;-webkit-text-fill-color:#78350f;text-transform:uppercase;">Why this book will help you</p>
<p style="margin:0 0 18px;font-size:14px;line-height:1.7;color:#1c1917;-webkit-text-fill-color:#1c1917;">What you think shapes who you become. Focusing your mind on what is <strong>true, honorable, pure, and lovely</strong> brings peace and clarity. P48X is both a deep read and a daily practice – and the <strong>free P48X app</strong> makes it practical: connect your Google Calendar, get special links to your reflection page, log in with Google, and receive a randomized prompt each day to journal and reflect. Plus a <strong>full audiobook (over 24 hours)</strong> in the author's voice – and for members, access to biblically trained chatbots.</p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#78350f;-webkit-text-fill-color:#78350f;text-transform:uppercase;">Audiobook – over 24 hours in the author's voice</p>
<p style="margin:0 0 12px;font-size:14px;line-height:1.7;color:#1c1917;-webkit-text-fill-color:#1c1917;">Listen free: full playlist and every chapter linked below. To listen to the <strong>whole book</strong> (over 24 hours) and get <strong>member-only access</strong>, join my channel and become a member. Members also get custom codes for Prayer Authority's biblically trained chatbots: <strong>Urim &amp; Thummim</strong> (know God's will in any situation), <strong>Dream Interpreter</strong>, <strong>Spousal Translator</strong> (raw emotions → loving, marriage-counseling language your spouse will want to respond to), and <strong>Biblical Counsel</strong> (talk to 12 biblical advisors at once or one at a time).</p>
<p style="margin:0 0 8px;font-size:13px;color:#1c1917;-webkit-text-fill-color:#1c1917;"><strong>Full playlist:</strong> <a href="https://www.youtube.com/watch?v=UP6Wp5cNk_Y&list=PLI_jj49IER90aR1Dlj0TrcRy2iJwyRWwt" style="color:#92400e;">YouTube – P48X Audiobook (all chapters)</a></p>
<p style="margin:0 0 8px;font-size:12px;color:#1c1917;-webkit-text-fill-color:#1c1917;">Chapters: <a href="https://www.youtube.com/watch?v=7mGLVqKRmUI" style="color:#92400e;">1 Purity</a> · <a href="https://www.youtube.com/watch?v=57lTUDxnpfM" style="color:#92400e;">2 Truth</a> · <a href="https://www.youtube.com/watch?v=NK2cSyaCKyk" style="color:#92400e;">3 Praiseworthy</a> · <a href="https://www.youtube.com/watch?v=RWZtR9ipPBc" style="color:#92400e;">4 Wholesome</a> · <a href="https://www.youtube.com/watch?v=k17EeydQn70" style="color:#92400e;">5 Excellence</a> · <a href="https://www.youtube.com/watch?v=nAbG3co-21k" style="color:#92400e;">6 Admirable</a> · <a href="https://www.youtube.com/watch?v=G3o-WxdoHmo" style="color:#92400e;">7 Peace</a> · <a href="https://www.youtube.com/watch?v=iDX6mccfSUU" style="color:#92400e;">8 Honorable</a> · <a href="https://www.youtube.com/watch?v=o8_whmIBf3I" style="color:#92400e;">9 Lovely</a> · <a href="https://www.youtube.com/watch?v=xJa5qTNStIM" style="color:#92400e;">Afterthoughts</a></p>
<p style="margin:0 0 16px;font-size:12px;color:#1c1917;-webkit-text-fill-color:#1c1917;"><strong>Prayer Authority chatbots (members):</strong> <a href="https://prayerauthority.com/prayers/dreams.php" style="color:#92400e;">Dream Interpreter</a> · <a href="https://www.prayerauthority.com/translator/" style="color:#92400e;">Spousal Translator</a> · <a href="https://www.prayerauthority.com/prayers/urim2.php" style="color:#92400e;">Urim &amp; Thummim</a> · <a href="https://www.prayerauthority.com/counsel/" style="color:#92400e;">Biblical Counsel (12)</a></p>
<div style="background-color:#ffffff;color:#1c1917;-webkit-text-fill-color:#1c1917;border:2px solid #eab308;border-radius:18px;padding:24px 26px;margin:28px 0;box-shadow:0 4px 16px rgba(202,138,4,0.15);">
<p style="margin:0 0 10px;"><a href="https://www.prayerauthority.com/prayers/p48x.php" style="display:inline-block;background:linear-gradient(145deg,#a16207 0%,#854d0e 100%);color:#fff;padding:16px 32px;text-decoration:none;border-radius:999px;font-weight:700;font-size:15px;box-shadow:0 8px 24px -4px rgba(202,138,4,0.4);">P48X page – book &amp; app</a></p>
<p style="margin:0 0 12px;font-size:15px;color:#1c1917;-webkit-text-fill-color:#1c1917;line-height:1.55;"><strong>Get the book:</strong> <a href="https://www.barnesandnoble.com/w/p48x-eric-schaefer/1147510577?ean=2940181543621" style="color:#92400e;">Barnes &amp; Noble</a> · <a href="https://books.apple.com/us/book/p48x/id6746675717" style="color:#92400e;">Apple Books</a> · <a href="https://www.smashwords.com/books/view/1780908" style="color:#92400e;">Smashwords</a> · <a href="https://www.kobo.com/us/en/ebook/p48x" style="color:#92400e;">Rakuten Kobo</a></p>
<p style="margin:0 0 12px;font-size:15px;color:#1c1917;-webkit-text-fill-color:#1c1917;line-height:1.55;"><strong>Use the app:</strong> <a href="https://www.prayerauthority.com/prayers/p48x.php" style="color:#92400e;">P48X Reflections at Prayer Authority</a> – sign up with Google, set up daily prompts, journal and reflect.</p>
<p style="margin:0 0 10px;"><a href="https://www.youtube.com/watch?v=tvY4niTN4jA" style="display:inline-block;background:rgba(202,138,4,0.2);color:#78350f;border:2px solid #ca8a04;padding:14px 28px;text-decoration:none;border-radius:999px;font-weight:700;font-size:14px;">Watch: How to set up P48X with Google Calendar</a></p>
<p style="margin:0;font-size:13px;color:#451a03;-webkit-text-fill-color:#451a03;font-style:italic;">P.S. Join the channel as a member to hear the full 24+ hour audiobook and get access to the Urim &amp; Thummim, Dream Interpreter, Spousal Translator, and Biblical Counsel chatbots.</p>
</div>
</div>
</div>`,
  },
};

export function getTemplate(id: TemplateId): { subject: string; html: string; text: string } {
  const finalize = (payload: { subject: string; html: string; text: string }) => ({
    ...payload,
    // Safety net: ensure embedded promo images always resolve in inbox clients.
    html: payload.html.replace(/\{\{BASE_URL\}\}/g, IMAGE_BASE_URL),
  });
  const foot = emailFooterForTemplate(id);
  if (isIvfGrantTemplateId(id as string)) {
    const t = getIvfGrantTemplate(id as IvfGrantTemplateId);
    return finalize({ subject: t.subject, html: t.html, text: t.text });
  }
  if (isElionSponsorTemplateId(id as string)) {
    const t = getElionSponsorTemplate(id as ElionSponsorTemplateId);
    return finalize({ subject: t.subject, html: t.html, text: t.text });
  }
  if (isElionFollowUpTemplateId(id as string)) {
    const t = getElionFollowUpTemplate(id as ElionFollowUpTemplateId);
    return finalize(
      applyElionContactOverrides(id, {
      subject: t.subject,
      html: t.html + foot.html,
      text: t.text + foot.text,
      })
    );
  }
  if (isOtherFollowUpTemplateId(id as string)) {
    const t = getOtherFollowUpTemplate(id as OtherFollowUpTemplateId);
    return finalize({
      subject: t.subject,
      html: t.html + foot.html,
      text: t.text + foot.text,
    });
  }
  if (isNewServiceTemplateId(id as string)) {
    const t = getNewServiceTemplate(id as NewServiceTemplateId);
    return finalize({ subject: t.subject, html: t.html, text: t.text });
  }
  if (isHeadHuntTemplateId(id as string)) {
    const t = getHeadHuntTemplate(id as HeadHuntTemplateId);
    return finalize({ subject: t.subject, html: t.html, text: t.text });
  }
  if (isCoralTaskKillerTemplateId(id as string)) {
    const t = getCoralTaskKillerTemplate(id as CoralTaskKillerTemplateId);
    return finalize({ subject: t.subject, html: t.html, text: t.text });
  }
  // Initial – Enhanced (v2): use TEMPLATES_V2 if defined, else same as base
  if (typeof id === "string" && id.endsWith("-v2")) {
    const v2 = TEMPLATES_V2[id];
    if (v2)
      return finalize(
        applyElionContactOverrides(id, {
        subject: v2.subject,
        html: v2.html + foot.html,
        text: v2.text + foot.text,
        })
      );
    const baseKey = id.slice(0, -3) as BaseTemplateId;
    const t = TEMPLATES[baseKey];
    if (t)
      return finalize(
        applyElionContactOverrides(id, {
        subject: t.subject,
        html: t.html + foot.html,
        text: t.text + foot.text,
        })
      );
  }
  const t = TEMPLATES[id as BaseTemplateId];
  return finalize(
    applyElionContactOverrides(id, {
    subject: t.subject,
    html: t.html + foot.html,
    text: t.text + foot.text,
    })
  );
}

/** Placeholders: {{Name}}, {{Name of Person}}, {{Name of Organization}}. Pass a map of placeholder name -> value. */
export function substitutePlaceholders(
  html: string,
  text: string,
  vars: {
    Name?: string;
    "Name of Person"?: string;
    "Name of Organization"?: string;
    Body?: string;
  }
): { html: string; text: string } {
  let h = html;
  let t = text;
  const bodyPlain = vars.Body ?? "";
  const bodyHtml = bodyPlain
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/\n/g, "<br>");
  const map: Record<string, string> = {
    Name: vars.Name ?? "there",
    "Name of Person": vars["Name of Person"] ?? vars.Name ?? "there",
    "Name of Organization": vars["Name of Organization"] ?? vars.Name ?? "your team",
    Body: bodyHtml,
  };
  const textMap: Record<string, string> = {
    ...map,
    Body: bodyPlain,
  };
  for (const [key, value] of Object.entries(map)) {
    const re = new RegExp(`\\{\\{\\s*${key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\}\\}`, "g");
    h = h.replace(re, value);
  }
  for (const [key, value] of Object.entries(textMap)) {
    const re = new RegExp(`\\{\\{\\s*${key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\}\\}`, "g");
    t = t.replace(re, value);
  }
  return { html: h, text: t };
}

/** Service/sub types used by the UI. */
export type ServiceSelection =
  | ""
  | "botox"
  | "tech"
  | "prayer"
  | "tourism"
  | "elion"
  | "wedding"
  | "p48x"
  | "healing-herbals"
  | "yachts"
  | "stella"
  | "apartments"
  | "corgi-care"
  | "luxury-resource"
  | "rap-central"
  | "auto-body"
  | "head-hunt"
  | "custom";
export type CustomSub = "" | "business" | "music";
export type TourismSub = "" | "hawaii" | "usa" | "featured-tour" | "concierge" | "fareharbor-affiliate" | "direct-contract" | "directories";
export type PrayerSub = "" | "individual" | "church";
export type BotoxSub = "" | "individual" | "corporate";
export type TechSub = "" | "individual" | "corporate";
export type ElionSub =
  | ""
  | "fans"
  | "artists"
  | "brands"
  | "gear-sponsor"
  | "clothing-sponsor"
  | "producers"
  | "venue-church"
  | "venue-show"
  | "venue-dj"
  | "venue-major"
  | "leaders"
  | "laymen"
  | "levelup"
  | "products-programs"
  | "record-label-mainstream"
  | "record-label-christian";
export type WeddingSub = "" | "couples" | "contractors";
export type P48XSub = "" | "personal" | "physical-distributors" | "affiliate-sellers";
export type HealingHerbalsSub = "" | "smoke-shop" | "individual";
export type YachtSub = "" | "contracts" | "clients";
export type StellaSub = "" | "brands" | "media" | "talent";

const ELION_TEMPLATE_MAP: Record<Exclude<ElionSub, "">, TemplateId> = {
  fans: "elion-fans",
  artists: "elion-artists",
  brands: "elion-brands",
  "gear-sponsor": "elion-gear-sponsor",
  "clothing-sponsor": "elion-clothing-sponsor",
  producers: "elion-producers",
  "venue-church": "elion-venue-church",
  "venue-show": "elion-venue-show",
  "venue-dj": "elion-venue-dj",
  "venue-major": "elion-venue-major",
  leaders: "elion-leaders",
  laymen: "elion-laymen",
  levelup: "elion-levelup",
  "products-programs": "elion-products-programs",
  "record-label-mainstream": "elion-record-label-mainstream",
  "record-label-christian": "elion-record-label-christian",
};

const WEDDING_TEMPLATE_MAP: Record<Exclude<WeddingSub, "">, TemplateId> = {
  couples: "wedding-couples",
  contractors: "wedding-contractors",
};

const P48X_TEMPLATE_MAP: Record<Exclude<P48XSub, "">, TemplateId> = {
  personal: "p48x-personal",
  "physical-distributors": "p48x-physical-distributors",
  "affiliate-sellers": "p48x-affiliate-sellers",
};

const HEALING_HERBALS_TEMPLATE_MAP: Record<Exclude<HealingHerbalsSub, "">, TemplateId> = {
  "smoke-shop": "healing-herbals-smoke-shop",
  individual: "healing-herbals-individual",
};

const YACHTS_TEMPLATE_MAP: Record<Exclude<YachtSub, "">, TemplateId> = {
  contracts: "yachts-contracts",
  clients: "yachts-clients",
};

const STELLA_TEMPLATE_MAP: Record<Exclude<StellaSub, "">, TemplateId> = {
  brands: "stella-brands",
  media: "stella-media",
  talent: "stella-talent",
};

const APARTMENTS_TEMPLATE_MAP: Record<Exclude<ApartmentsSub, "">, TemplateId> = {
  individual: "apartments-individual",
  realtor: "apartments-realtor",
};

const CORGI_CARE_TEMPLATE_MAP: Record<Exclude<CorgiCareSub, "">, TemplateId> = {
  hair: "corgi-care-hair",
  teeth: "corgi-care-teeth",
  military: "corgi-care-military",
  sponsor: "corgi-care-sponsor",
};

const LUXURY_RESOURCE_TEMPLATE_MAP: Record<Exclude<LuxuryResourceSub, "">, TemplateId> = {
  fareharbor: "luxury-resource-fareharbor",
  direct: "luxury-resource-direct",
};

const RAP_CENTRAL_TEMPLATE_MAP: Record<Exclude<RapCentralSub, "">, TemplateId> = {
  rappers: "rap-central-rappers",
  managers: "rap-central-managers",
  promoters: "rap-central-promoters",
};

const AUTO_BODY_TEMPLATE_MAP: Record<Exclude<AutoBodySub, "">, TemplateId> = {
  shop: "auto-body-shop",
  independent: "auto-body-independent",
};

/** Build dropdown for a new-service base id: Initial + Follow Up 1..4 (4 follow-ups, not 3). */
function newServiceTemplateOptions(baseId: TemplateId): { value: TemplateId; label: string }[] {
  const initialLabel = TEMPLATE_OPTIONS.find((o) => o.value === baseId)?.label ?? "Initial";
  return [
    { value: baseId, label: "Initial: " + initialLabel },
    { value: (baseId + "-followup-1") as TemplateId, label: "Follow Up 1 (gentle nudge)" },
    { value: (baseId + "-followup-2") as TemplateId, label: "Follow Up 2 (no-oriented question)" },
    { value: (baseId + "-followup-3") as TemplateId, label: "Follow Up 3 (reciprocal offer / gratitude)" },
    { value: (baseId + "-followup-4") as TemplateId, label: "Follow Up 4 (last note – soft close)" },
  ];
}

/** Build template dropdown: Initial, Initial – Enhanced, Follow Up 1, 2, 3 for a given base template id. */
function templateOptionsWithFollowUps(baseId: TemplateId): { value: TemplateId; label: string }[] {
  const initialLabel = TEMPLATE_OPTIONS.find((o) => o.value === baseId)?.label ?? "Initial";
  const v2Id = (baseId + "-v2") as TemplateId;
  const followUp1 = (baseId + "-followup-1") as TemplateId;
  const followUp2 = (baseId + "-followup-2") as TemplateId;
  const followUp3 = (baseId + "-followup-3") as TemplateId;
  return [
    { value: baseId, label: "Initial: " + initialLabel },
    { value: v2Id, label: "Initial – Enhanced (sales-focused)" },
    { value: followUp1, label: "Follow Up 1" },
    { value: followUp2, label: "Follow Up 2" },
    { value: followUp3, label: "Follow Up 3" },
  ];
}

/**
 * Returns template options for the current service (and sub): Initial + Follow Up 1, 2, 3 so you can view and send any variant.
 */
export function getTemplatesForSelection(
  service: ServiceSelection,
  tourismSub: TourismSub,
  prayerSub: PrayerSub,
  botoxSub: BotoxSub,
  techSub: TechSub,
  elionSub: ElionSub,
  weddingSub: WeddingSub,
  p48xSub: P48XSub,
  healingHerbalsSub: HealingHerbalsSub,
  yachtSub: YachtSub,
  stellaSub: StellaSub,
  apartmentsSub: ApartmentsSub = "",
  corgiCareSub: CorgiCareSub = "",
  luxuryResourceSub: LuxuryResourceSub = "",
  rapCentralSub: RapCentralSub = "",
  autoBodySub: AutoBodySub = "",
  customSub: CustomSub = "",
  headHuntSub: HeadHuntSub = ""
): { value: TemplateId; label: string }[] {
  if (service === "botox") {
    if (botoxSub === "individual" || botoxSub === "corporate") return templateOptionsWithFollowUps("botox");
    return [];
  }
  if (service === "tech") {
    if (techSub === "individual" || techSub === "corporate") return templateOptionsWithFollowUps("tech");
    return [];
  }
  if (service === "prayer") {
    if (prayerSub === "individual") return templateOptionsWithFollowUps("prayer-individual");
    if (prayerSub === "church") return templateOptionsWithFollowUps("prayer-church");
    return [];
  }
  if (service === "tourism") {
    if (tourismSub === "hawaii") return templateOptionsWithFollowUps("tourism-hawaii");
    if (tourismSub === "usa") return templateOptionsWithFollowUps("tourism-usa");
    if (tourismSub === "featured-tour") {
      const id = "tourism-hawaii-featured-tour";
      const label = TEMPLATE_OPTIONS.find((o) => o.value === id)?.label ?? "Featured tour (yacht/sailboat)";
      return [{ value: id as TemplateId, label: "Initial: " + label }];
    }
    if (tourismSub === "concierge") {
      const id = "tourism-hawaii-concierge";
      const label = TEMPLATE_OPTIONS.find((o) => o.value === id)?.label ?? "Hotel concierge (private helicopter)";
      return [{ value: id as TemplateId, label: "Initial: " + label }];
    }
    if (tourismSub === "fareharbor-affiliate") {
      const id = "tourism-hawaii-fareharbor-affiliate";
      const label = TEMPLATE_OPTIONS.find((o) => o.value === id)?.label ?? "FareHarbor affiliate";
      return [{ value: id as TemplateId, label: "Initial: " + label }];
    }
    if (tourismSub === "direct-contract") {
      const id = "tourism-hawaii-direct-contract";
      const label = TEMPLATE_OPTIONS.find((o) => o.value === id)?.label ?? "Direct contract";
      return [{ value: id as TemplateId, label: "Initial: " + label }];
    }
    if (tourismSub === "directories") {
      const id = "tourism-hawaii-directories";
      const label = TEMPLATE_OPTIONS.find((o) => o.value === id)?.label ?? "Directory listing";
      return [{ value: id as TemplateId, label: "Initial: " + label }];
    }
    return [];
  }
  if (service === "elion" && elionSub !== "") {
    const id = ELION_TEMPLATE_MAP[elionSub];
    if (elionSub === "levelup" || elionSub === "products-programs" || elionSub === "gear-sponsor" || elionSub === "clothing-sponsor") {
      const label = TEMPLATE_OPTIONS.find((o) => o.value === id)?.label ?? "A&R / Level Up";
      return [{ value: id, label: "Initial: " + label }];
    }
    return templateOptionsWithFollowUps(id);
  }
  if (service === "wedding" && weddingSub !== "") {
    const id = WEDDING_TEMPLATE_MAP[weddingSub];
    return templateOptionsWithFollowUps(id);
  }
  if (service === "p48x" && p48xSub !== "") {
    const id = P48X_TEMPLATE_MAP[p48xSub];
    return templateOptionsWithFollowUps(id);
  }
  if (service === "healing-herbals" && healingHerbalsSub !== "") {
    const id = HEALING_HERBALS_TEMPLATE_MAP[healingHerbalsSub];
    return templateOptionsWithFollowUps(id);
  }
  if (service === "yachts" && yachtSub !== "") {
    const id = YACHTS_TEMPLATE_MAP[yachtSub];
    const label = TEMPLATE_OPTIONS.find((o) => o.value === id)?.label ?? (yachtSub === "contracts" ? "Contracts" : "Clients");
    return [{ value: id, label: "Initial: " + label }];
  }
  if (service === "stella" && stellaSub !== "") {
    const id = STELLA_TEMPLATE_MAP[stellaSub];
    const label = TEMPLATE_OPTIONS.find((o) => o.value === id)?.label ?? "Stella campaign";
    return [{ value: id, label: "Initial: " + label }];
  }
  if (service === "apartments" && apartmentsSub !== "") {
    return newServiceTemplateOptions(APARTMENTS_TEMPLATE_MAP[apartmentsSub]);
  }
  if (service === "corgi-care" && corgiCareSub !== "") {
    return newServiceTemplateOptions(CORGI_CARE_TEMPLATE_MAP[corgiCareSub]);
  }
  if (service === "luxury-resource" && luxuryResourceSub !== "") {
    return newServiceTemplateOptions(LUXURY_RESOURCE_TEMPLATE_MAP[luxuryResourceSub]);
  }
  if (service === "rap-central" && rapCentralSub !== "") {
    return newServiceTemplateOptions(RAP_CENTRAL_TEMPLATE_MAP[rapCentralSub]);
  }
  if (service === "auto-body" && autoBodySub !== "") {
    return newServiceTemplateOptions(AUTO_BODY_TEMPLATE_MAP[autoBodySub]);
  }
  if (service === "custom" && customSub !== "") {
    const id: CoralTaskKillerTemplateId = customSub === "music" ? "coral-music" : "coral-business";
    const label = CORAL_TASK_KILLER_TEMPLATE_OPTIONS.find((o) => o.value === id)?.label ?? id;
    return [{ value: id, label: "Composer: " + label }];
  }
  if (service === "head-hunt" && headHuntSub !== "") {
    return headHuntTemplateOptions(headHuntSub);
  }
  return [];
}

/** True when service + required sub-option are selected so we can show pitch/campaign. */
export function hasRequiredSelection(
  service: ServiceSelection,
  tourismSub: TourismSub,
  prayerSub: PrayerSub,
  botoxSub: BotoxSub,
  techSub: TechSub,
  elionSub: ElionSub,
  weddingSub: WeddingSub,
  p48xSub: P48XSub,
  healingHerbalsSub: HealingHerbalsSub,
  yachtSub: YachtSub,
  stellaSub: StellaSub,
  apartmentsSub: ApartmentsSub = "",
  corgiCareSub: CorgiCareSub = "",
  luxuryResourceSub: LuxuryResourceSub = "",
  rapCentralSub: RapCentralSub = "",
  autoBodySub: AutoBodySub = "",
  customSub: CustomSub = "",
  headHuntSub: HeadHuntSub = ""
): boolean {
  if (!service) return false;
  if (service === "custom") return customSub !== "";
  if (service === "prayer") return prayerSub !== "";
  if (service === "tourism") return tourismSub !== "";
  if (service === "botox") return botoxSub !== "";
  if (service === "tech") return techSub !== "";
  if (service === "elion") return elionSub !== "";
  if (service === "wedding") return weddingSub !== "";
  if (service === "p48x") return p48xSub !== "";
  if (service === "healing-herbals") return healingHerbalsSub !== "";
  if (service === "yachts") return yachtSub !== "";
  if (service === "stella") return stellaSub !== "";
  if (service === "apartments") return apartmentsSub !== "";
  if (service === "corgi-care") return corgiCareSub !== "";
  if (service === "luxury-resource") return luxuryResourceSub !== "";
  if (service === "rap-central") return rapCentralSub !== "";
  if (service === "auto-body") return autoBodySub !== "";
  if (service === "head-hunt") return headHuntSub !== "";
  return false;
}

const TEMPLATES: Record<BaseTemplateId, { subject: string; html: string; text: string }> = {
  botox: {
    subject: "Botox Oahu – Clear pricing, physician-led care & same-day availability",
    text: `Hi {{Name}},

We would love to have you in for a visit at Botox Oahu. You deserve care that feels personal, with transparent pricing and no surprises – so here is the main ask up front: book a consult or treatment with us. Most people need 25–40 units for forehead, frown lines, and crow's feet; at $11.11/unit that is about $278–$444, and we offer a 90-unit package for $1000. Choose Dr. Schaefer (MD) or our nurse injectors (save $1/unit). Same product, same quality – we draw fresh product in front of you and keep visits under 15 minutes.

Why patients choose us: Dr. Kathryn Schaefer, MD brings over 25 years of experience and a commitment to natural-looking results. We offer Daxxify (lasts 4–6 months, often 25% less cost than Botox over time); Juvéderm fillers from $450 (Volbella, Vollure, Voluma, Versa) – lips, cheeks, smile lines – with Buy 2 Get 1 Free on select fillers; Botox for chronic migraines (15+ headache days, insurance-friendly, PREEMPT protocol); physician-monitored GLP-1 weight loss from $100/week; EM Slim Neo muscle toning (4 sessions $1000 or $125/session with package); LipoHIFU for non-surgical waistline; NAD+ and B12 ($100/100mg, 4 for $300); RF microneedling, CO2 and Pico laser, tattoo removal (buy 3, 4th free); Wharton's Jelly stem cells from $850 for joints and Baby Face facial; Latisse, laser hair removal, mole removal; Nitronox comfort available. Complimentary 2-week touch-up on injectables. Free parking at Aina Haina.

Getting you scheduled: 850 W Hind Dr, Suite 109, Honolulu. Mon, Tue, Thu, Fri 8am–5pm. Visit BotoxOahu.com or call/text (808) 261-1121 – we will get you on the books.

We're here when you're ready.
Coral Crown Solutions · coralcrowntechnologies@gmail.com · (808) 393-0153`,
    html: `<div style="font-family:Georgia,'Times New Roman',serif;max-width:600px;margin:0 auto;background:linear-gradient(180deg,#f0fdfa 0%,#ecfeff 100%);border:1px solid rgba(13,148,136,0.15);border-radius:24px;overflow:hidden;box-shadow:0 24px 48px -12px rgba(13,148,136,0.12),0 12px 24px -8px rgba(0,0,0,0.06);">
<div style="background:linear-gradient(155deg,#0d9488 0%,#0f766e 35%,#115e59 100%);color:#fff;padding:40px 32px;border-bottom:4px solid rgba(255,255,255,0.25);text-align:center;box-shadow:inset 0 1px 0 rgba(255,255,255,0.15);text-shadow:0 1px 3px rgba(0,0,0,0.2);">
<p style="margin:0 0 10px;font-size:13px;font-weight:800;letter-spacing:0.28em;text-transform:uppercase;opacity:0.95;">Botox Oahu</p>
<h1 style="margin:0;font-size:30px;font-weight:800;letter-spacing:-0.02em;line-height:1.15;">You deserve clear pricing and physician-led care</h1>
<p style="margin:18px 0 0;font-size:15px;opacity:0.95;line-height:1.5;">Same-day availability, transparent prices, and a team that treats you like family.</p>
</div>
<div style="padding:36px 32px;color:#134e4a;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.18em;color:#0f766e;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 26px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid rgba(13,148,136,0.2);padding-bottom:18px;">Hi {{Name}},</p>
<p style="margin:0 0 28px;font-size:15px;line-height:1.75;">Come in for a visit. Whether it is Botox, fillers, weight loss, or any of our services, we have made it easy to look and feel your best – no guesswork on cost, no long waits. Most people need 25–40 units for forehead, frown lines, and crow's feet; at <strong style="color:#0d9488;">$11.11/unit</strong> that is about $278–$444. We also offer a <strong>90-unit package for $1000</strong>. You can choose Dr. Schaefer (MD) or our nurse injectors and save $1 per unit; same quality, fresh product drawn in front of you.</p>
<div style="background:#fff;border:1px solid rgba(13,148,136,0.2);border-radius:18px;padding:26px 26px;margin:30px 0;box-shadow:0 4px 24px rgba(13,148,136,0.08),inset 0 1px 0 rgba(255,255,255,0.9);">
<p style="margin:0 0 12px;font-size:11px;font-weight:700;letter-spacing:0.18em;color:#0f766e;text-transform:uppercase;">Price snapshot</p>
<p style="margin:0;font-size:13px;line-height:1.7;color:#134e4a;"><strong>Botox</strong> $11.11/unit · 90-unit pkg $1000 · <strong>Daxxify</strong> 4–6 months · <strong>Fillers</strong> from $450 · Buy 2 Get 1 Free · <strong>Weight loss</strong> GLP-1 from $100/week · <strong>EM Slim Neo</strong> 4 sessions $1000 · <strong>Stem cells</strong> from $850 · <strong>NAD+/B12</strong> $100 or 4 for $300 · Pico 3 for $900 · Tattoo removal buy 3, 4th free.</p>
</div>
<p style="margin:32px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.18em;color:#0f766e;text-transform:uppercase;">Why patients choose us</p>
<p style="margin:0 0 20px;font-size:14px;line-height:1.75;">Dr. Kathryn Schaefer, MD brings over <strong>25 years</strong> of experience and a commitment to <strong>natural-looking results</strong>. You get personal care: under-15-minute visits, free parking at Aina Haina, and a complimentary 2-week touch-up on injectables. We also offer a free online cost calculator so you can plan your visit with confidence. Same-day and next-day appointments are often available.</p>
<ul style="margin:0 auto 30px;padding-left:24px;font-size:14px;line-height:1.85;display:table;text-align:left;">
<li style="margin-bottom:12px;"><strong>Botox & Daxxify:</strong> $11.11/unit; 90-unit pkg $1000; nurse option saves $1/unit; Daxxify lasts 4–6 months</li>
<li style="margin-bottom:12px;"><strong>Dermal fillers:</strong> Juvéderm Volbella, Vollure, Voluma, Versa from $450; Buy 2 Get 1 Free; lips, cheeks, smile lines</li>
<li style="margin-bottom:12px;"><strong>Migraine:</strong> Botox for chronic migraines (15+ headache days); insurance-friendly; PREEMPT protocol</li>
<li style="margin-bottom:12px;"><strong>Weight loss:</strong> Physician-monitored GLP-1 from $100/week</li>
<li style="margin-bottom:12px;"><strong>Body & wellness:</strong> EM Slim Neo 4 sessions $1000; LipoHIFU; NAD+ and B12</li>
<li style="margin-bottom:12px;"><strong>Skin & laser:</strong> RF microneedling, CO2 laser, Pico 3 for $900, tattoo removal buy 3 get 4th free</li>
<li style="margin-bottom:0;"><strong>Regenerative:</strong> Wharton's Jelly stem cells from $850; Latisse, laser hair removal, mole removal; Nitronox available</li>
</ul>
<p style="margin:30px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.18em;color:#0f766e;text-transform:uppercase;">What patients say</p>
<div style="background:#fff;border:1px solid rgba(13,148,136,0.15);border-radius:18px;padding:24px 26px;margin:0 auto 30px;max-width:520px;box-shadow:0 4px 20px rgba(13,148,136,0.06),inset 0 1px 0 rgba(255,255,255,0.9);">
<p style="margin:0 0 14px;font-size:14px;line-height:1.7;color:#134e4a;font-style:italic;">"Dr. Schaefer drew the Botox from the bottle right in front of me. She marked every area and talked me through the whole process – the results were excellent." <strong style="font-style:normal;color:#0f766e;">– Michelle R.</strong></p>
<p style="margin:0 0 14px;font-size:14px;line-height:1.7;color:#134e4a;font-style:italic;">"Coming from Beverly Hills, she's equivalent to the doctors there but with much more reasonable prices. I'm 100% satisfied." <strong style="font-style:normal;color:#0f766e;">– Jennifer K.</strong></p>
<p style="margin:0 0 14px;font-size:14px;line-height:1.7;color:#134e4a;font-style:italic;">"You can tell the difference when Botox isn't over-diluted. My results lasted longer and looked more natural than other clinics I've tried." <strong style="font-style:normal;color:#0f766e;">– Lisa T.</strong></p>
<p style="margin:0 0 14px;font-size:14px;line-height:1.7;color:#134e4a;font-style:italic;">"Perfect injection placement and no prolonged bee-sting bumps like I've had elsewhere. I would go to her for Botox or fillers in a heartbeat." <strong style="font-style:normal;color:#0f766e;">– Amanda S.</strong></p>
<p style="margin:0;font-size:14px;line-height:1.7;color:#134e4a;font-style:italic;">"I love that she never oversells anything – she only recommends what you truly need, and the results speak for themselves." <strong style="font-style:normal;color:#0f766e;">– Sarah M.</strong></p>
</div>
<div style="background:linear-gradient(155deg,#ccfbf1 0%,#99f6e4 100%);border:1px solid rgba(13,148,136,0.25);border-radius:18px;padding:28px 28px;margin:30px 0;box-shadow:0 8px 28px -4px rgba(13,148,136,0.18),inset 0 1px 0 rgba(255,255,255,0.6);">
<p style="margin:0 0 16px;font-size:15px;color:#134e4a;line-height:1.6;"><strong>Getting you scheduled:</strong> We're at 850 W Hind Dr, Suite 109, Honolulu (Aina Haina) with free parking. Open Mon, Tue, Thu, Fri 8am–5pm. Same-day and next-day appointments are often available – book online anytime or call/text to lock in your slot. We'll confirm and send a reminder. First-time visitors get the same transparent pricing and quick check-in.</p>
<p style="margin:0 0 12px;"><a href="https://www.botoxoahu.com" style="display:inline-block;background:linear-gradient(155deg,#0d9488 0%,#0f766e 100%);color:#fff;padding:16px 32px;text-decoration:none;border-radius:999px;font-weight:700;font-size:15px;box-shadow:0 8px 24px -4px rgba(13,148,136,0.45);letter-spacing:0.02em;">BotoxOahu.com</a> <span style="color:#134e4a;font-weight:600;margin-left:14px;">or (808) 261-1121</span></p>
<p style="margin:0;font-size:13px;color:#0f766e;font-style:italic;">P.S. Complimentary 2-week touch-up on injectables – we want you loving your results.</p>
</div>
<div style="margin-top:32px;padding-top:28px;border-top:2px solid rgba(13,148,136,0.15);"><img src="{{BASE_URL}}/promo/botoxcard.png" alt="Botox Oahu" width="280" style="display:block;max-width:100%;height:auto;margin:0 auto;border:0;border-radius:20px;box-shadow:0 20px 52px -12px rgba(0,0,0,0.18);" /></div>
</div>
</div>`,
  },
  tech: {
    subject: "Upgrade your Hawaii business – custom websites & shopping carts (808) 393-0153",
    text: `Hi {{Name}},

Your business deserves a website that actually brings in customers – and a way to take orders or bookings 24/7. Coral Crown Technologies builds custom websites, online booking, and shopping carts for Hawaii businesses so you stop losing leads to competitors with better tech.

What we do for owners and organizations:
• Custom websites: Professional sites from $800 – your domain, clear info, contact forms so customers find you and request quotes
• Custom shopping carts & e-commerce: Sell products or services online; we build the cart and checkout so you get paid without the hassle
• Online booking: Let customers book appointments or request estimates 24/7 – no missed calls, no double-booking
• Google Business & SEO: Get your business showing up when people search in Hawaii
• Upgrades: Old site? We modernize it – faster, mobile-friendly, with booking or a store

We work with restaurants, retail, tour operators, contractors, salons, and organizations across Oahu, Maui, and the Big Island. One partner – no long-term lock-in. We quote based on what you need.

See what we do: https://www.coralcrownsolutions.com

Call (808) 393-0153 or email coralcrowntechnologies@gmail.com – tell us your business and goals and we'll put together a plan and quote. No obligation.

We're here when you're ready.
Coral Crown Solutions`,
    html: `<div style="font-family:'Segoe UI',system-ui,sans-serif;max-width:600px;margin:0 auto;background:#f8fafc;border:1px solid #1e293b;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(30,41,59,0.22),0 10px 28px -8px rgba(0,0,0,0.1);">
<div style="background:linear-gradient(145deg,#1e293b 0%,#334155 45%,#475569 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #3b82f6;text-shadow:0 1px 2px rgba(0,0,0,0.2);text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.9;">Coral Crown Solutions</p>
<h1 style="margin:0;font-size:26px;font-weight:800;letter-spacing:-0.03em;line-height:1.2;">Custom websites &amp; shopping carts for Hawaii businesses</h1>
<p style="margin:14px 0 0;font-size:14px;opacity:0.95;">Stop losing leads. Get a site that books and sells – we build it so you can focus on your business.</p>
</div>
<div style="padding:32px 28px;color:#334155;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#1e40af;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 24px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #cbd5e1;padding-bottom:16px;">Hi {{Name}},</p>
<p style="margin:0 0 26px;font-size:15px;line-height:1.7;">Your business deserves a website that actually brings in customers – and a way to take orders or bookings 24/7. We build custom websites, online booking, and <strong>custom shopping carts</strong> for Hawaii businesses so you stop losing leads to competitors with better tech.</p>
<p style="margin:28px 0 8px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#1e40af;text-transform:uppercase;">What we do for owners &amp; organizations</p>
<ul style="margin:0 auto 22px;padding-left:22px;font-size:14px;line-height:1.75;display:table;text-align:left;">
<li style="margin-bottom:8px;"><strong>Custom websites:</strong> Professional sites from $800 – your domain, clear info, contact forms so customers find you</li>
<li style="margin-bottom:8px;"><strong>Custom shopping carts &amp; e-commerce:</strong> Sell products or services online; we build the cart and checkout so you get paid without the hassle</li>
<li style="margin-bottom:8px;"><strong>Online booking:</strong> Let customers book appointments or request estimates 24/7 – no missed calls</li>
<li style="margin-bottom:8px;"><strong>Google Business &amp; SEO:</strong> Get your business showing up when people search in Hawaii</li>
<li style="margin-bottom:0;"><strong>Upgrades:</strong> Old site? We modernize it – faster, mobile-friendly, with booking or a store</li>
</ul>
<p style="margin:26px 0 8px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#1e40af;text-transform:uppercase;">Why choose us</p>
<p style="margin:0 0 18px;font-size:14px;line-height:1.7;">We work with restaurants, retail, tour operators, contractors, and organizations across Oahu, Maui, and the Big Island. One partner – no long-term lock-in. We handle domain setup, SSL, and ongoing support so you can focus on your business.</p>
<div style="background:#eff6ff;border:2px solid #3b82f6;border-radius:18px;padding:20px 22px;margin:22px 0;box-shadow:0 4px 14px rgba(59,130,246,0.12);">
<p style="margin:0 0 10px;font-size:13px;color:#1e3a8a;font-style:italic;">"They updated my website, helped with graphics, and made it easy for customers to book online."</p>
<p style="margin:0;font-size:13px;color:#1e3a8a;font-style:italic;">"Coral Crown took my business to the next level with the best SEO and site upgrades. I recommend!"</p>
</div>
<p style="margin:26px 0 8px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#1e40af;text-transform:uppercase;">Pricing</p>
<p style="margin:0 0 26px;font-size:14px;line-height:1.6;">Build from $800; hosting $20/mo with maintenance and free SSL. Shopping carts and booking by scope. We quote based on what you need – no obligation.</p>
<div style="background:linear-gradient(145deg,#dbeafe 0%,#e0f2fe 100%);border:2px solid #0ea5e9;border-radius:18px;padding:24px 26px;margin:28px 0;box-shadow:0 4px 16px rgba(14,165,233,0.2);">
<p style="margin:0 0 14px;font-size:15px;color:#0c4a6e;line-height:1.55;"><strong>Next step:</strong> Visit <strong>CoralCrownSolutions.com</strong> – then call <strong>(808) 393-0153</strong> or email <strong>coralcrowntechnologies@gmail.com</strong>. Tell us your business and goals and we'll put together a plan and quote.</p>
<p style="margin:0 0 10px;"><a href="https://www.coralcrownsolutions.com" style="display:inline-block;background:linear-gradient(145deg,#2563eb 0%,#1d4ed8 100%);color:#fff;padding:16px 32px;text-decoration:none;border-radius:999px;font-weight:700;font-size:15px;box-shadow:0 8px 24px -4px rgba(37,99,235,0.4);">CoralCrownSolutions.com</a></p>
<p style="margin:0;font-size:13px;color:#1e40af;font-style:italic;">P.S. Call (808) 393-0153 or email coralcrowntechnologies@gmail.com – we're here when you're ready.</p>
</div>
<div style="margin-top:28px;padding-top:24px;border-top:2px solid #cbd5e1;"><img src="{{BASE_URL}}/promo/coralcrownfront.jpg" alt="Coral Crown Solutions" width="280" style="display:block;max-width:100%;height:auto;margin:0 auto;border:0;border-radius:20px;box-shadow:0 20px 52px -12px rgba(0,0,0,0.18);" /><img src="{{BASE_URL}}/promo/coralcrownback.jpg" alt="Coral Crown Solutions" width="280" style="display:block;max-width:100%;height:auto;margin:12px auto 0;border:0;border-radius:20px;box-shadow:0 20px 52px -12px rgba(0,0,0,0.18);" /></div>
</div>
</div>`,
  },
  "prayer-individual": {
    subject: "Join Prayer Authority – Free Christian prayer community & spiritual tech",
    text: `Hi {{Name}},

We'd love to have you join Prayer Authority – a global Christian prayer community with powerful spiritual tech tools. It's free to join, takes 10 seconds with Google, and there's no commitment.

Why thousands are joining: You get a personal dashboard, prayer requests that connect you with believers worldwide, and tools designed to strengthen your walk – P48X Journal (Philippians 4:8), Battle Sword for Scripture memory, Scriptural Vitamins, Dreamstone for dream interpretation, Urim & Thummim for biblical wisdom, 12-Counselor panel, Spousal Translator, Complimentor, Bible Trivia, Pray Out Loud, and more. Ruby (free forever) includes core tools; Diamond (premium) adds Dreamstone, 12-Counselor, Spousal Translator, Urim & Thummim. Prayer Authority is where faith meets action – Scripture-rich resources, testimonies, and a community that builds each other up.

Biblically trained chatbots (try them): Dream Interpreter – interpret dreams with a custom-trained, Scripture-based AI: https://prayerauthority.com/prayers/dreams.php | Spousal Translator – turn raw emotional words into loving, marriage-counseling-style language your spouse will want to respond to: https://www.prayerauthority.com/translator/ | Urim & Thummim – seek God's will in any situation with a biblically grounded chatbot: https://www.prayerauthority.com/prayers/urim2.php | Biblical Counsel – talk to 12 biblical advisors (one or all) for wisdom and counsel: https://www.prayerauthority.com/counsel/

Getting you in: Sign up with Google at the link below for instant access. No forms, no pressure – just your dashboard and all member tools ready to go.

Join free: https://www.prayerauthority.com

We're here when you're ready.
Coral Crown Solutions · coralcrowntechnologies@gmail.com · (808) 393-0153`,
    html: `<div style="font-family:Georgia,'Times New Roman',serif;max-width:600px;margin:0 auto;background:#fffbeb;border:1px solid #b45309;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(180,83,9,0.2),0 10px 28px -8px rgba(0,0,0,0.1);">
<div style="background:linear-gradient(145deg,#b45309 0%,#92400e 45%,#78350f 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #f59e0b;text-shadow:0 1px 2px rgba(0,0,0,0.2);text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.9;">Free to join</p>
<h1 style="margin:0;font-size:26px;font-weight:800;letter-spacing:-0.03em;line-height:1.2;">Join Prayer Authority</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">A global Christian prayer community – instant access, spiritual tech that strengthens your walk.</p>
</div>
<div style="padding:32px 28px;color:#78350f;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#92400e;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 24px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #fde68a;padding-bottom:16px;">Hi {{Name}},</p>
<p style="margin:0 0 26px;font-size:15px;line-height:1.7;">We'd love to have you in our community. Sign up with Google in 10 seconds – no forms, no commitment – and get instant access to your dashboard and every tool built to help you pray, grow in Scripture, and connect with believers worldwide. Thousands have already joined.</p>
<p style="margin:28px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#92400e;text-transform:uppercase;">Why so many are joining</p>
<p style="margin:0 0 14px;font-size:14px;line-height:1.7;">Prayer Authority is where <strong>faith meets action</strong>. Submit prayer requests and receive support from believers around the globe. Use spiritual tech: <strong>P48X Journal</strong> (Philippians 4:8 reflection), <strong>Battle Sword</strong> for Scripture memory, <strong>Scriptural Vitamins</strong>, <strong>Dreamstone</strong> for dream interpretation, <strong>Urim & Thummim</strong> for biblical wisdom, <strong>12-Counselor panel</strong>, <strong>Spousal Translator</strong>, Complimentor, Bible Trivia, Pray Out Loud, and more.</p>
<p style="margin:0 0 18px;font-size:14px;line-height:1.7;">You get a personal dashboard, prayer requests that connect you with believers worldwide, and tools designed to strengthen your walk. Join thousands who are fixing their thoughts on what is true, honorable, and praiseworthy – with no cost and no pressure.</p>
<ul style="margin:0 auto 24px;padding-left:22px;font-size:14px;line-height:1.8;display:table;text-align:left;">
<li style="margin-bottom:8px;"><strong>Ruby</strong> (free forever) – core tools, dashboard, prayer requests, community</li>
<li style="margin-bottom:8px;"><strong>Diamond</strong> (premium) – adds Dreamstone, 12-Counselor, Spousal Translator, Urim & Thummim</li>
<li style="margin-bottom:0;">Every tool is built to help you grow in prayer and Scripture – no commitment required</li>
</ul>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#92400e;text-transform:uppercase;">Biblically trained chatbots – try them free</p>
<p style="margin:0 0 8px;font-size:13px;color:#78350f;"><strong>Dream Interpreter</strong> – interpret dreams with a custom-trained, Scripture-based AI: <a href="https://prayerauthority.com/prayers/dreams.php" style="color:#b45309;">prayerauthority.com/prayers/dreams.php</a></p>
<p style="margin:0 0 8px;font-size:13px;color:#78350f;"><strong>Spousal Translator</strong> – turn raw emotional words into loving, marriage-counseling-style language your spouse will want to respond to: <a href="https://www.prayerauthority.com/translator/" style="color:#b45309;">prayerauthority.com/translator/</a></p>
<p style="margin:0 0 8px;font-size:13px;color:#78350f;"><strong>Urim &amp; Thummim</strong> – seek God's will in any situation with a biblically grounded chatbot: <a href="https://www.prayerauthority.com/prayers/urim2.php" style="color:#b45309;">prayerauthority.com/prayers/urim2.php</a></p>
<p style="margin:0 0 18px;font-size:13px;color:#78350f;"><strong>Biblical Counsel</strong> – talk to 12 biblical advisors (one or all) for wisdom and counsel: <a href="https://www.prayerauthority.com/counsel/" style="color:#b45309;">prayerauthority.com/counsel/</a></p>
<div style="background:linear-gradient(145deg,#fef3c7 0%,#fde68a 100%);border:2px solid #b45309;border-radius:18px;padding:24px 26px;margin:28px 0;box-shadow:0 4px 16px rgba(180,83,9,0.2);">
<p style="margin:0 0 14px;font-size:15px;color:#78350f;line-height:1.55;"><strong>Getting you in:</strong> Click the button below to join with Google. You'll land on your dashboard immediately – no extra forms, no follow-up emails required. All member tools are ready the moment you sign in. If you have questions later, our support and community are there for you.</p>
<p style="margin:0 0 10px;font-size:14px;color:#78350f;">We're here to help you get started. No pressure – just a place where prayer and Scripture come together.</p>
<p style="margin:0 0 10px;"><a href="https://www.prayerauthority.com" style="display:inline-block;background:linear-gradient(145deg,#b45309 0%,#92400e 100%);color:#fff;padding:16px 32px;text-decoration:none;border-radius:999px;font-weight:700;font-size:15px;box-shadow:0 8px 24px -4px rgba(180,83,9,0.4);">Join free – Prayer Authority</a></p>
<p style="margin:0;font-size:13px;color:#92400e;font-style:italic;">P.S. Ruby tier is free forever – no credit card, no trial that expires.</p>
</div>
<div style="margin-top:28px;padding-top:24px;border-top:2px solid #fde68a;"><img src="{{BASE_URL}}/promo/prayerauthorityfront.jpg" alt="Prayer Authority" width="280" style="display:block;max-width:100%;height:auto;margin:0 auto;border:0;border-radius:20px;box-shadow:0 20px 52px -12px rgba(0,0,0,0.18);" /><img src="{{BASE_URL}}/promo/prayerauthorityback.jpg" alt="Prayer Authority" width="280" style="display:block;max-width:100%;height:auto;margin:12px auto 0;border:0;border-radius:20px;box-shadow:0 20px 52px -12px rgba(0,0,0,0.18);" /></div>
</div>
</div>`,
  },
  "prayer-church": {
    subject: "Prayer Authority for your church – Tools & community for your congregation",
    text: `Hi {{Name}},

We'd be honored to partner with your church – bring Prayer Authority's tools and community to your congregation so every member can grow in prayer and Scripture.

Why churches love it: Free (Ruby) and premium (Diamond) tiers so you can scale. Members get prayer requests, community sharing, Scripture memory tools (P48X Journal, Battle Sword, Scriptural Vitamins), dream interpretation (Dreamstone), biblical counsel (12-Counselor, Urim & Thummim), Spousal Translator, and more. Perfect for small groups, youth, and church-wide engagement – one platform that equips your people with spiritual tech designed for growth and connection.

Biblically trained chatbots (direct links): Dream Interpreter – https://prayerauthority.com/prayers/dreams.php | Spousal Translator – https://www.prayerauthority.com/translator/ | Urim & Thummim – https://www.prayerauthority.com/prayers/urim2.php | Biblical Counsel (12 advisors) – https://www.prayerauthority.com/counsel/

Next step: Get your leadership and key volunteers signed up first, then roll out to your congregation. Reply or visit PrayerAuthority.com – we'll send a short guide and can schedule a quick call. No obligation.

We're here when you're ready.
Coral Crown Solutions · coralcrowntechnologies@gmail.com · (808) 393-0153`,
    html: `<div style="font-family:Georgia,'Times New Roman',serif;max-width:600px;margin:0 auto;background:#fef9c3;border:1px solid #92400e;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(146,64,14,0.2),0 10px 28px -8px rgba(0,0,0,0.1);">
<div style="background:linear-gradient(145deg,#92400e 0%,#78350f 45%,#654321 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #f59e0b;text-shadow:0 1px 2px rgba(0,0,0,0.2);text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.9;">For your church</p>
<h1 style="margin:0;font-size:26px;font-weight:800;letter-spacing:-0.03em;line-height:1.2;">Prayer Authority for your church</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">Bring prayer tools and a global community to your congregation – we'd be honored to partner with you.</p>
</div>
<div style="padding:32px 28px;color:#78350f;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#92400e;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 24px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #fde68a;padding-bottom:16px;">Hi {{Name}},</p>
<p style="margin:0 0 26px;font-size:15px;line-height:1.7;">Let your church experience Prayer Authority – a platform that gives every member access to prayer requests, Scripture tools, dream interpretation, and biblical counsel. We've built it so congregations can grow together in faith and connection.</p>
<p style="margin:28px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#92400e;text-transform:uppercase;">Why churches love it</p>
<p style="margin:0 0 14px;font-size:14px;line-height:1.7;"><strong>Ruby</strong> (free forever) and <strong>Diamond</strong> (premium) tiers – get your entire church signed up and members get dashboards, prayer tools, and community. Prayer requests with worldwide support, <strong>P48X Journal</strong>, <strong>Battle Sword</strong>, <strong>Scriptural Vitamins</strong>, <strong>Dreamstone</strong> (dream interpretation), <strong>12-Counselor panel</strong>, <strong>Urim & Thummim</strong>, Spousal Translator, Complimentor, Bible Trivia, Pray Out Loud. Ideal for small groups, youth, and church-wide engagement.</p>
<p style="margin:0 0 24px;font-size:14px;line-height:1.7;">Prayer Authority is committed to a secure, respectful environment – every tool exists to help your people grow closer to God and fulfill the calling He's placed on their lives.</p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#92400e;text-transform:uppercase;">Biblically trained chatbots – try them free</p>
<p style="margin:0 0 8px;font-size:13px;color:#78350f;"><strong>Dream Interpreter</strong>: <a href="https://prayerauthority.com/prayers/dreams.php" style="color:#b45309;">prayerauthority.com/prayers/dreams.php</a> · <strong>Spousal Translator</strong>: <a href="https://www.prayerauthority.com/translator/" style="color:#b45309;">prayerauthority.com/translator/</a> · <strong>Urim &amp; Thummim</strong>: <a href="https://www.prayerauthority.com/prayers/urim2.php" style="color:#b45309;">prayerauthority.com/prayers/urim2.php</a> · <strong>Biblical Counsel (12)</strong>: <a href="https://www.prayerauthority.com/counsel/" style="color:#b45309;">prayerauthority.com/counsel/</a></p>
<p style="margin:0 0 18px;font-size:12px;color:#78350f;">Custom-trained, Scripture-based tools for dream interpretation, marriage communication, discerning God's will, and biblical wisdom.</p>
<ul style="margin:0 auto 28px;padding-left:22px;font-size:14px;line-height:1.8;display:table;text-align:left;">
<li style="margin-bottom:10px;"><strong>Leadership first:</strong> Get your pastors and key volunteers signed up, then roll out to the congregation</li>
<li style="margin-bottom:10px;"><strong>No IT needed:</strong> Members join with Google in seconds; we handle the platform</li>
<li style="margin-bottom:0;"><strong>Support:</strong> We're here to help you onboard – reply to this email or visit the site below</li>
</ul>
<div style="background:linear-gradient(145deg,#fef3c7 0%,#fde68a 100%);border:2px solid #b45309;border-radius:18px;padding:24px 26px;margin:28px 0;box-shadow:0 4px 16px rgba(180,83,9,0.2);">
<p style="margin:0 0 14px;font-size:15px;color:#78350f;line-height:1.55;"><strong>Getting you started:</strong> Reply to this email or click below. Tell us your church name and how many members you'd like to onboard – we'll send a short guide and can schedule a quick call to walk your team through sign-up. No obligation. We typically respond within 24 hours.</p>
<p style="margin:0 0 10px;"><a href="https://www.prayerauthority.com" style="display:inline-block;background:linear-gradient(145deg,#b45309 0%,#92400e 100%);color:#fff;padding:16px 32px;text-decoration:none;border-radius:999px;font-weight:700;font-size:15px;box-shadow:0 8px 24px -4px rgba(180,83,9,0.4);">PrayerAuthority.com</a></p>
<p style="margin:0;font-size:13px;color:#92400e;font-style:italic;">P.S. Ruby is free for your whole congregation – scale when you're ready.</p>
</div>
<div style="margin-top:28px;padding-top:24px;border-top:2px solid #fde68a;"><img src="{{BASE_URL}}/promo/prayerauthorityfront.jpg" alt="Prayer Authority" width="280" style="display:block;max-width:100%;height:auto;margin:0 auto;border:0;border-radius:20px;box-shadow:0 20px 52px -12px rgba(0,0,0,0.18);" /><img src="{{BASE_URL}}/promo/prayerauthorityback.jpg" alt="Prayer Authority" width="280" style="display:block;max-width:100%;height:auto;margin:12px auto 0;border:0;border-radius:20px;box-shadow:0 20px 52px -12px rgba(0,0,0,0.18);" /></div>
</div>
</div>`,
  },
  "tourism-hawaii": {
    subject: "Time for Fun Hawaii – Exclusive tour discounts & webinar",
    text: `Hi {{Name}},

Time for Fun Hawaii – Save on Oahu, Maui & Big Island tours

Two ways to save:
1) Watch our webinar (60–75 min on Zoom) – get exclusive wholesale discounts on Hawaii's top tours: luaus, helicopter tours, Pearl Harbor, snorkeling, Road to Hana, volcano tours, and more. Schedule: Mon–Tue 12:45AM & 2:45PM HST; Wed–Sun 8:45AM, 10:45AM, 12:45PM HST (check-in 15 min before). One attendee 25–71, US/Canadian, $40k+ income. Couples together; single females welcome. Computer or tablet (no phones).
2) No time? Still book with us – add tours to your cart, we’ll call and help you set up your vacation.

How-to video: https://www.youtube.com/watch?v=StNgZM1DuSg
Call (808) 393-0153 · https://www.timeforfunhawaii.com

We're here when you're ready.
Coral Crown Solutions · coralcrowntechnologies@gmail.com · (808) 393-0153`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#dcfce7;border:2px solid #15803d;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(21,128,61,0.22),0 10px 28px -8px rgba(0,0,0,0.1);">
<div style="background:linear-gradient(145deg,#15803d 0%,#166534 45%,#14532d 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #22c55e;text-shadow:0 1px 2px rgba(0,0,0,0.15);text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.9;">Time for Fun Hawaii</p>
<h1 style="margin:0;font-size:26px;font-weight:800;letter-spacing:-0.03em;line-height:1.2;">Discover the best Hawaii tours with exclusive discounts</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">Aloha! Oahu, Maui & Big Island – two ways to save.</p>
</div>
<div style="padding:32px 28px;color:#14532d;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#15803d;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 24px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #86efac;padding-bottom:16px;">Hi {{Name}},</p>
<p style="margin:0 0 26px;font-size:15px;line-height:1.7;">We'd love to help you unlock incredible savings on your dream Hawaiian vacation. Watch our short webinar for exclusive wholesale rates on Hawaii's top tours – or skip the webinar and still book with us; we'll call and help you plan.</p>
<p style="margin:28px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#15803d;text-transform:uppercase;">Why book with us</p>
<p style="margin:0 0 18px;font-size:14px;line-height:1.7;"><strong>Time for Fun Hawaii</strong> – Hawaii's premier tour booking platform. From breathtaking adventures to insider tips, we're here so you can experience more during your time on the islands.</p>
<ol style="margin:0 auto 22px;padding-left:22px;font-size:14px;line-height:1.75;display:table;text-align:left;">
<li style="margin-bottom:10px;"><strong>Watch our webinar</strong> (60–75 min on Zoom) – exclusive wholesale discounts on Pearl Harbor, luaus, helicopter tours, snorkeling, Road to Hana, volcano tours, and more.</li>
<li style="margin-bottom:0;"><strong>No time?</strong> Add tours to your tour bag, send it to us, and we'll call you to help set up your vacation – no webinar required.</li>
</ol>
<p style="margin:0 0 24px;font-size:14px;line-height:1.7;"><strong>Webinar schedule:</strong> Mon–Tue 12:45AM & 2:45PM HST; Wed–Sun 8:45AM, 10:45AM, 12:45PM HST (check-in 15 min before). One attendee 25–71, US/Canadian, $40k+ household income. Couples together; single females welcome. Computer or tablet (no phones).</p>
<div style="background:linear-gradient(145deg,#ccfbf1 0%,#99f6e4 100%);border:2px solid #15803d;border-radius:18px;padding:24px 26px;margin:28px 0;box-shadow:0 4px 16px rgba(21,128,61,0.2);">
<p style="margin:0 0 14px;font-size:15px;color:#14532d;line-height:1.55;"><strong>Getting you scheduled:</strong> Call <strong>(808) 393-0153</strong> or register at the link below. Webinar spots fill up – reserve yours and we'll confirm your time or set up a call to build your vacation. Check-in is 15 minutes before your slot; have a computer or tablet ready. First-time attendees get the same exclusive rates.</p>
<p style="margin:0 0 10px;"><a href="https://www.timeforfunhawaii.com" style="display:inline-block;background:linear-gradient(145deg,#15803d 0%,#166534 100%);color:#fff;padding:16px 32px;text-decoration:none;border-radius:999px;font-weight:700;font-size:15px;box-shadow:0 8px 24px -4px rgba(21,128,61,0.4);">TimeForFunHawaii.com</a></p>
<p style="margin:0;font-size:14px;"><a href="https://www.youtube.com/watch?v=StNgZM1DuSg" style="color:#166534;font-weight:600;">Watch our how-to video</a> – see how easy it is.</p>
<p style="margin:10px 0 0;font-size:13px;color:#15803d;font-style:italic;">P.S. No time for the webinar? Add tours to your cart and we'll call you – you can still save.</p>
</div>
<div style="margin-top:28px;padding-top:24px;border-top:2px solid #86efac;"><img src="{{BASE_URL}}/promo/timeforfunhawaii.jpg" alt="Time for Fun Hawaii" width="280" style="display:block;max-width:100%;height:auto;margin:0 auto;border:0;border-radius:20px;box-shadow:0 20px 52px -12px rgba(0,0,0,0.18);" /><img src="{{BASE_URL}}/promo/timeforfunhawaiiback.jpg" alt="Time for Fun Hawaii" width="280" style="display:block;max-width:100%;height:auto;margin:12px auto 0;border:0;border-radius:20px;box-shadow:0 20px 52px -12px rgba(0,0,0,0.18);" /></div>
</div>
</div>`,
  },
  "tourism-hawaii-featured-tour": {
    subject: "Feature your private yacht or sailboat tours on Time for Fun Hawaii – we send you referrals",
    text: `Hi {{Name}},

We'd like to feature your private yacht or sailboat adventures on Time for Fun Hawaii (timeforfunhawaii.com). We send travelers who want to book tours – and we'd love to list you and refer them to you.

What we need from you: Email us at coralcrowntechnologies@gmail.com with your company name, island (Oahu, Maui, or Big Island), type of tours (private yacht, sailboat, sunset, snorkel, etc.), contact info, website, and any details you want visitors to see. We'll add you as a featured tour and send referrals when guests are looking to book.

No cost to be featured – we're building the go-to resource for Hawaii tours and want to connect our audience with the best private charter and sail experiences.

Reply or email coralcrowntechnologies@gmail.com with your information. Call (808) 393-0153 if you prefer to talk.

Time for Fun Hawaii · coralcrowntechnologies@gmail.com · (808) 393-0153`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#ecfdf5;border:2px solid #059669;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(5,150,105,0.22),0 10px 28px -8px rgba(0,0,0,0.1);">
<div style="background:linear-gradient(145deg,#059669 0%,#047857 45%,#065f46 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #10b981;text-shadow:0 1px 2px rgba(0,0,0,0.15);text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.9;">Time for Fun Hawaii</p>
<h1 style="margin:0;font-size:24px;font-weight:800;letter-spacing:-0.03em;line-height:1.2;">Feature your yacht or sailboat tours – we send you referrals</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">Get listed. Get booked. No cost to be featured.</p>
</div>
<div style="padding:32px 28px;color:#065f46;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#059669;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 24px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #6ee7b7;padding-bottom:16px;">Hi {{Name}},</p>
<p style="margin:0 0 26px;font-size:15px;line-height:1.7;">We'd like to <strong>feature your private yacht or sailboat adventures</strong> on Time for Fun Hawaii. We send travelers who want to book tours – and we'd love to list you and refer them directly to you.</p>
<p style="margin:28px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#059669;text-transform:uppercase;">What we need from you</p>
<p style="margin:0 0 18px;font-size:14px;line-height:1.7;">Email us at <strong>coralcrowntechnologies@gmail.com</strong> with: your company name, island (Oahu, Maui, or Big Island), type of tours (private yacht, sailboat, sunset, snorkel, etc.), contact info, website, and any details you want visitors to see. We'll add you as a featured tour and send referrals when guests are looking to book.</p>
<p style="margin:0 0 24px;font-size:14px;line-height:1.7;"><strong>No cost to be featured</strong> – we're building the go-to resource for Hawaii tours and want to connect our audience with the best private charter and sail experiences.</p>
<div style="background:linear-gradient(145deg,#d1fae5 0%,#a7f3d0 100%);border:2px solid #059669;border-radius:18px;padding:24px 26px;margin:28px 0;box-shadow:0 4px 16px rgba(5,150,105,0.2);">
<p style="margin:0 0 14px;font-size:15px;color:#065f46;line-height:1.55;"><strong>Reply or email coralcrowntechnologies@gmail.com</strong> with your information. We'll list you and send referrals your way. Prefer to talk? Call <strong>(808) 393-0153</strong>.</p>
<p style="margin:0 0 10px;"><a href="mailto:coralcrowntechnologies@gmail.com?subject=Featured%20Tour%20-%20Private%20Yacht%20%2F%20Sailboat" style="display:inline-block;background:linear-gradient(145deg,#059669 0%,#047857 100%);color:#fff;padding:16px 32px;text-decoration:none;border-radius:999px;font-weight:700;font-size:15px;box-shadow:0 8px 24px -4px rgba(5,150,105,0.4);">Email us your tour info</a></p>
<p style="margin:10px 0 0;font-size:13px;color:#047857;font-style:italic;">Time for Fun Hawaii · (808) 393-0153</p>
</div>
</div>
</div>`,
  },
  "tourism-hawaii-concierge": {
    subject: "Private Oahu helicopter tours for your guests — 18, 30 & 60 min (live booking)",
    text: `Hi {{Name}},

I'm Eric with Helicopter Tours on Oahu (helicoptertoursonoahu.com). We book private helicopter flights for Waikiki and Honolulu hotel guests — your guest's party only, no strangers on the aircraft.

Please keep us at the concierge desk as a private-flight option. Guests can book live on FareHarbor, or you can call/email us and we will set it up.

CURRENT PRIVATE-FLIGHT RATES (Honolulu Helicopter Tours, live calendar may vary by date):
• 18-minute private: $619 for 1–2 guests · $749 for 3 guests
• 30-minute private: from $999 for 1–2 guests (aircraft seats up to 3)
• 60-minute private: from about $1,300 per private aircraft (live total on FareHarbor)

What guests get:
• Their party only, plus an extra vacant seat for room and photos
• Check-in at Daniel K. Inouye International Airport (HNL) — typically 45 minutes before departure
• 24-hour cancellation on the operator listing (full refund when they cancel in time)
• Live dates and the exact total before they pay: https://www.helicoptertoursonoahu.com/

How your desk books it:
1) Send the guest to https://www.helicoptertoursonoahu.com/  (18 / 30 / 60 min buttons)
2) Or email coralcrowntechnologies@gmail.com with date, party size, and flight length
3) Or call (808) 766-5246 and we will confirm the live price and lock the seat

We handle confirmation, guest questions, and FareHarbor checkout. You look like the hero who booked a private flight.

Reply to this email if you want a one-page desk card (rates + booking steps) for your team.

Eric Schaefer
Helicopter Tours on Oahu · Time for Fun Hawaii
https://www.helicoptertoursonoahu.com
coralcrowntechnologies@gmail.com · (808) 766-5246`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#ecfeff;border:2px solid #0e7490;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(14,116,144,0.22),0 10px 28px -8px rgba(0,0,0,0.1);">
<div style="background:linear-gradient(145deg,#0e7490 0%,#155e75 45%,#164e63 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #22d3ee;text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.95;">Hotel concierge · Private helicopter</p>
<h1 style="margin:0;font-size:24px;font-weight:800;letter-spacing:-0.03em;line-height:1.2;">Private Oahu helicopter tours for your guests</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">18, 30 &amp; 60 minutes · their party only · live FareHarbor booking</p>
</div>
<div style="padding:32px 28px;color:#164e63;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#0e7490;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 20px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #a5f3fc;padding-bottom:16px;">Hi {{Name}},</p>
<p style="margin:0 0 18px;font-size:15px;line-height:1.7;">I'm Eric with <strong>Helicopter Tours on Oahu</strong> (<a href="https://www.helicoptertoursonoahu.com/" style="color:#0e7490;">helicoptertoursonoahu.com</a>). We book <strong>private helicopter flights</strong> for Waikiki and Honolulu hotel guests — your guest's party only, no strangers on the aircraft.</p>
<p style="margin:0 0 18px;font-size:15px;line-height:1.7;">Please keep us at the concierge desk as a private-flight option. Guests can book live, or you can call/email us and we will set it up.</p>
<div style="background:#cffafe;border:2px solid #0e7490;border-radius:16px;padding:20px 22px;margin:20px 0;">
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#155e75;text-transform:uppercase;">Current private-flight rates</p>
<p style="margin:0 0 8px;font-size:14px;line-height:1.65;"><strong>18-minute private:</strong> $619 for 1–2 guests · $749 for 3 guests</p>
<p style="margin:0 0 8px;font-size:14px;line-height:1.65;"><strong>30-minute private:</strong> from $999 for 1–2 guests (aircraft seats up to 3)</p>
<p style="margin:0 0 8px;font-size:14px;line-height:1.65;"><strong>60-minute private:</strong> from about $1,300 per private aircraft</p>
<p style="margin:0;font-size:13px;line-height:1.6;color:#155e75;">Live total, date, and seats update on FareHarbor. Review the exact price before you send a guest to checkout.</p>
</div>
<p style="margin:18px 0 8px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#0e7490;text-transform:uppercase;">What guests get</p>
<ul style="margin:0 0 18px;padding-left:22px;font-size:14px;line-height:1.75;">
<li>Their party only, plus an extra vacant seat for room and photos</li>
<li>Check-in at Daniel K. Inouye International Airport (HNL) — typically 45 minutes before departure</li>
<li>24-hour cancellation on the operator listing (full refund when they cancel in time)</li>
</ul>
<p style="margin:18px 0 8px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#0e7490;text-transform:uppercase;">How your desk books it</p>
<ol style="margin:0 0 18px;padding-left:22px;font-size:14px;line-height:1.75;">
<li>Send the guest to <a href="https://www.helicoptertoursonoahu.com/" style="color:#0e7490;font-weight:700;">helicoptertoursonoahu.com</a> (18 / 30 / 60 min buttons)</li>
<li>Or email <strong>coralcrowntechnologies@gmail.com</strong> with date, party size, and flight length</li>
<li>Or call <strong>(808) 766-5246</strong> — we confirm the live price and lock the seat</li>
</ol>
<p style="margin:0 0 20px;font-size:14px;line-height:1.7;">We handle confirmation, guest questions, and FareHarbor checkout. You look like the hero who booked a private flight.</p>
<div style="background:linear-gradient(145deg,#cffafe 0%,#a5f3fc 100%);border:2px solid #0e7490;border-radius:18px;padding:24px 26px;margin:24px 0;text-align:center;">
<p style="margin:0 0 14px;font-size:15px;line-height:1.55;"><strong>Want a one-page desk card</strong> (rates + booking steps) for your team? Reply to this email.</p>
<p style="margin:0 0 10px;"><a href="mailto:coralcrowntechnologies@gmail.com?subject=Concierge%20desk%20%E2%80%93%20private%20helicopter%20tours" style="display:inline-block;background:linear-gradient(145deg,#0e7490 0%,#155e75 100%);color:#fff;padding:16px 32px;text-decoration:none;border-radius:999px;font-weight:700;font-size:15px;">Email coralcrowntechnologies@gmail.com</a></p>
<p style="margin:10px 0 0;font-size:14px;"><a href="tel:+18087665246" style="color:#155e75;font-weight:700;">Call (808) 766-5246</a> · <a href="https://www.helicoptertoursonoahu.com/" style="color:#155e75;font-weight:700;">helicoptertoursonoahu.com</a></p>
</div>
</div>
</div>`,
  },
  "tourism-hawaii-fareharbor-affiliate": {
    subject: "Add us as a FareHarbor affiliate — we'll put your booking button on Time for Fun Hawaii",
    text: `Hi {{Name}},

I'm Eric with Time for Fun Hawaii (timeforfunhawaii.com) and Helicopter Tours on Oahu (helicoptertoursonoahu.com). We already book through FareHarbor (our affiliate hub is https://fareharbor.com/elion/dashboard/affiliate-hub/) and we want to add {{Name of Organization}} as a live book-now button on our sites.

The ask: add us as a FareHarbor affiliate so we can talk to FareHarbor, get your lightbox/embed, and put your calendar on timeforfunhawaii.com (and helicoptertoursonoahu.com where it fits). Commission is tracked automatically — you never invoice us.

How to add us (~3 minutes in your FareHarbor dashboard):
1. Sign in to FareHarbor → Help → "Add an affiliate" / "Manage affiliates"
2. Add affiliate:
     Name: Time for Fun Hawaii / Helicopter Tours on Oahu (Eric Schaefer)
     Email: coralcrowntechnologies@gmail.com
     Type: Individual / Online Affiliate
     Commission: 10% (your default is fine)
3. FareHarbor emails us the affiliate code + lightboxes. We drop a Book button on the site and we are live.

What you get:
• A booking button on timeforfunhawaii.com (Hawaii tours & activities site)
• Helicopter / aerial partners also considered for helicoptertoursonoahu.com
• We talk to FareHarbor to get you set up as a button on our site
• Cost to you if we send zero bookings: zero

Yacht and private-charter companies: we are adding a handful of new charter partners this round. Same affiliate add.

Reply to this email or call (808) 766-5246 and we will walk your team through the affiliate add and the button on our site.

Eric Schaefer
Time for Fun Hawaii · Helicopter Tours on Oahu
https://www.timeforfunhawaii.com
https://www.helicoptertoursonoahu.com
coralcrowntechnologies@gmail.com · (808) 766-5246`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#ecfdf5;border:2px solid #047857;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(4,120,87,0.22);">
<div style="background:linear-gradient(145deg,#047857 0%,#065f46 50%,#064e3b 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #34d399;text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.95;">FareHarbor affiliate · Time for Fun Hawaii</p>
<h1 style="margin:0;font-size:24px;font-weight:800;letter-spacing:-0.03em;line-height:1.2;">Add us as an affiliate — we'll put your button on our site</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">timeforfunhawaii.com · helicoptertoursonoahu.com</p>
</div>
<div style="padding:32px 28px;color:#064e3b;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#047857;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 20px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #6ee7b7;padding-bottom:16px;">Hi {{Name}},</p>
<p style="margin:0 0 18px;font-size:15px;line-height:1.7;">I'm Eric with <strong>Time for Fun Hawaii</strong> (<a href="https://www.timeforfunhawaii.com" style="color:#047857;">timeforfunhawaii.com</a>) and <strong>Helicopter Tours on Oahu</strong> (<a href="https://www.helicoptertoursonoahu.com/" style="color:#047857;">helicoptertoursonoahu.com</a>). We already book through FareHarbor and we want to add <strong>{{Name of Organization}}</strong> as a live book-now button on our sites.</p>
<p style="margin:0 0 18px;font-size:15px;line-height:1.7;">The ask: <strong>add us as a FareHarbor affiliate</strong> so we can talk to FareHarbor, get your lightbox, and put your calendar on the site. Commission is tracked automatically — you never invoice us.</p>
<div style="background:#d1fae5;border:2px solid #047857;border-radius:16px;padding:20px 22px;margin:20px 0;">
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#065f46;text-transform:uppercase;">3-minute add in your FareHarbor dashboard</p>
<ol style="margin:0;padding-left:22px;font-size:14px;line-height:1.75;">
<li>Sign in to FareHarbor → Help → <em>Add an affiliate</em> / <em>Manage affiliates</em></li>
<li>Add affiliate:<br>
<span style="font-family:ui-monospace,Consolas,monospace;font-size:13px;background:#ecfdf5;padding:8px 10px;border-radius:8px;display:inline-block;margin-top:6px;">
Name: Time for Fun Hawaii / Helicopter Tours on Oahu (Eric Schaefer)<br>
Email: coralcrowntechnologies@gmail.com<br>
Type: Individual / Online Affiliate<br>
Commission: 10%
</span></li>
<li>FareHarbor emails us the code + lightboxes. We drop a Book button on the site and we are live.</li>
</ol>
</div>
<p style="margin:18px 0 8px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#047857;text-transform:uppercase;">What you get</p>
<ul style="margin:0 0 18px;padding-left:22px;font-size:14px;line-height:1.75;">
<li>A booking button on <strong>timeforfunhawaii.com</strong></li>
<li>Helicopter / aerial partners also considered for <strong>helicoptertoursonoahu.com</strong></li>
<li>We talk to FareHarbor to get you set up as a button on our site</li>
<li>Cost if we send zero bookings: <strong>zero</strong></li>
</ul>
<div style="background:linear-gradient(145deg,#d1fae5 0%,#a7f3d0 100%);border:2px solid #047857;border-radius:18px;padding:24px 26px;margin:24px 0;text-align:center;">
<p style="margin:0 0 14px;font-size:15px;line-height:1.55;">Reply and we'll walk your team through the affiliate add and the button.</p>
<p style="margin:0 0 10px;"><a href="mailto:coralcrowntechnologies@gmail.com?subject=FareHarbor%20affiliate%20%E2%80%93%20Time%20for%20Fun%20Hawaii" style="display:inline-block;background:linear-gradient(145deg,#047857 0%,#065f46 100%);color:#fff;padding:16px 32px;text-decoration:none;border-radius:999px;font-weight:700;font-size:15px;">Email coralcrowntechnologies@gmail.com</a></p>
<p style="margin:10px 0 0;font-size:14px;"><a href="tel:+18087665246" style="color:#065f46;font-weight:700;">Call (808) 766-5246</a></p>
</div>
</div>
</div>`,
  },
  "tourism-hawaii-direct-contract": {
    subject: "You're already on Time for Fun Hawaii — let's set up a direct contract",
    text: `Hi {{Name}},

You're already listed on Time for Fun Hawaii (timeforfunhawaii.com) — guests can see {{Name of Organization}} and open your live calendar from our site.

We want to set up a direct contract with you so we can promote you harder (featured placement, concierge referrals, and paid traffic) and get paid on the bookings we actually send.

Simple terms:
• Commission: 10% on confirmed AND completed bookings we send you (we eat refunds and no-shows)
• Tracking: FareHarbor affiliate code if you are on FareHarbor, or a UTM / "Time for Fun Hawaii" note on the reservation if you book direct
• Settlement: NET-15 after the guest's tour completes (ACH or check)
• Branding: your name, your photos, your checkout. We never present {{Name of Organization}} as our own product
• Cost up front: zero

If you already run FareHarbor, the fastest path is still adding us as an affiliate (same 10%). If you prefer a paper contract, reply "send the contract" and we will.

Helicopter partners also sit on helicoptertoursonoahu.com. Same deal.

Reply to coralcrowntechnologies@gmail.com or call (808) 766-5246 and we'll set it up this week.

Eric Schaefer
Time for Fun Hawaii · Helicopter Tours on Oahu
https://www.timeforfunhawaii.com
https://www.helicoptertoursonoahu.com
coralcrowntechnologies@gmail.com · (808) 766-5246`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#fff7ed;border:2px solid #c2410c;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(194,65,12,0.22);">
<div style="background:linear-gradient(145deg,#c2410c 0%,#9a3412 50%,#7c2d12 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #fb923c;text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.95;">Already on Time for Fun Hawaii</p>
<h1 style="margin:0;font-size:24px;font-weight:800;letter-spacing:-0.03em;line-height:1.2;">Let's set up a direct contract</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">You're listed. We want to promote you harder — with a clean 10% on completed bookings.</p>
</div>
<div style="padding:32px 28px;color:#7c2d12;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#c2410c;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 20px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #fdba74;padding-bottom:16px;">Hi {{Name}},</p>
<p style="margin:0 0 18px;font-size:15px;line-height:1.7;"><strong>{{Name of Organization}}</strong> is already on <a href="https://www.timeforfunhawaii.com" style="color:#c2410c;">timeforfunhawaii.com</a>. Guests can see you and open your live calendar from our site. We want a <strong>direct contract</strong> so we can feature you, send concierge referrals, and run traffic — and get paid only on bookings we actually send.</p>
<div style="background:#ffedd5;border:2px solid #c2410c;border-radius:16px;padding:20px 22px;margin:20px 0;">
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#9a3412;text-transform:uppercase;">Simple terms</p>
<ul style="margin:0;padding-left:20px;font-size:14px;line-height:1.75;">
<li><strong>Commission:</strong> 10% on confirmed AND completed bookings (we eat refunds and no-shows)</li>
<li><strong>Tracking:</strong> FareHarbor affiliate code, or a "Time for Fun Hawaii" note on the reservation</li>
<li><strong>Settlement:</strong> NET-15 after the tour completes · ACH or check</li>
<li><strong>Branding:</strong> your name, your photos, your checkout</li>
<li><strong>Up front:</strong> zero</li>
</ul>
</div>
<p style="margin:0 0 18px;font-size:14px;line-height:1.7;">If you already run FareHarbor, the fastest path is adding us as an affiliate (same 10%). If you prefer a paper contract, reply <strong>"send the contract"</strong>.</p>
<p style="margin:0 0 18px;font-size:14px;line-height:1.7;">Helicopter partners also sit on <a href="https://www.helicoptertoursonoahu.com/" style="color:#c2410c;">helicoptertoursonoahu.com</a>. Same deal.</p>
<div style="background:linear-gradient(145deg,#ffedd5 0%,#fed7aa 100%);border:2px solid #c2410c;border-radius:18px;padding:24px 26px;margin:24px 0;text-align:center;">
<p style="margin:0 0 14px;font-size:15px;line-height:1.55;">Reply and we'll set it up this week.</p>
<p style="margin:0 0 10px;"><a href="mailto:coralcrowntechnologies@gmail.com?subject=Direct%20contract%20%E2%80%93%20Time%20for%20Fun%20Hawaii" style="display:inline-block;background:linear-gradient(145deg,#c2410c 0%,#9a3412 100%);color:#fff;padding:16px 32px;text-decoration:none;border-radius:999px;font-weight:700;font-size:15px;">Email coralcrowntechnologies@gmail.com</a></p>
<p style="margin:10px 0 0;font-size:14px;"><a href="tel:+18087665246" style="color:#9a3412;font-weight:700;">Call (808) 766-5246</a></p>
</div>
</div>
</div>`,
  },
  "tourism-hawaii-directories": {
    subject: "Please list Helicopter Tours on Oahu — private 18, 30 & 60-min flights",
    text: `Hi {{Name}},

Please add Helicopter Tours on Oahu to your directory / partner listings.

Site: https://www.helicoptertoursonoahu.com/
We book private Oahu helicopter flights (guest's party only) in 18, 30, and 60 minutes through live FareHarbor checkout, operated with Honolulu Helicopter Tours.

Published private rates (live calendar may vary):
• 18 min: $619 (1–2 guests) / $749 (3 guests)
• 30 min: from $999 (1–2 guests)
• 60 min: from about $1,300 per private aircraft

Category: Helicopter tours · Oahu · Honolulu · Private charter
Meeting point: Daniel K. Inouye International Airport (HNL)
Phone for listings: (808) 766-5246
Email: coralcrowntechnologies@gmail.com
Also related: https://www.timeforfunhawaii.com

If you need a logo, photos, or a short blurb, reply to this email and we will send them the same day.

Eric Schaefer
Helicopter Tours on Oahu · Coral Crown Solutions
https://www.helicoptertoursonoahu.com
coralcrowntechnologies@gmail.com · (808) 766-5246`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#f8fafc;border:2px solid #334155;border-radius:24px;overflow:hidden;">
<div style="background:linear-gradient(145deg,#0f172a 0%,#1e293b 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #38bdf8;text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.95;">Directory listing request</p>
<h1 style="margin:0;font-size:24px;font-weight:800;letter-spacing:-0.03em;line-height:1.2;">Please list Helicopter Tours on Oahu</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">Private 18, 30 &amp; 60-minute Oahu flights · live FareHarbor booking</p>
</div>
<div style="padding:32px 28px;color:#0f172a;">
<p style="margin:0 0 18px;font-size:18px;font-weight:600;">Hi {{Name}},</p>
<p style="margin:0 0 18px;font-size:15px;line-height:1.7;">Please add <strong>Helicopter Tours on Oahu</strong> to your directory / partner listings.</p>
<p style="margin:0 0 10px;font-size:15px;line-height:1.7;"><strong>Site:</strong> <a href="https://www.helicoptertoursonoahu.com/" style="color:#0369a1;">https://www.helicoptertoursonoahu.com/</a></p>
<p style="margin:0 0 18px;font-size:15px;line-height:1.7;">We book <strong>private Oahu helicopter flights</strong> (guest's party only) in 18, 30, and 60 minutes through live FareHarbor checkout, operated with Honolulu Helicopter Tours.</p>
<ul style="margin:0 0 18px;padding-left:22px;font-size:14px;line-height:1.75;">
<li>18 min: $619 (1–2 guests) / $749 (3 guests)</li>
<li>30 min: from $999 (1–2 guests)</li>
<li>60 min: from about $1,300 per private aircraft</li>
<li>Category: Helicopter tours · Oahu · Honolulu · Private charter</li>
<li>Meeting point: Daniel K. Inouye International Airport (HNL)</li>
<li>Phone: (808) 766-5246</li>
<li>Email: coralcrowntechnologies@gmail.com</li>
<li>Related: <a href="https://www.timeforfunhawaii.com" style="color:#0369a1;">timeforfunhawaii.com</a></li>
</ul>
<p style="margin:0 0 18px;font-size:14px;line-height:1.7;">If you need a logo, photos, or a short blurb, reply and we will send them the same day.</p>
<p style="margin:0;"><a href="mailto:coralcrowntechnologies@gmail.com?subject=Directory%20listing%20%E2%80%93%20Helicopter%20Tours%20on%20Oahu" style="display:inline-block;background:#0f172a;color:#fff;padding:14px 28px;text-decoration:none;border-radius:999px;font-weight:700;">coralcrowntechnologies@gmail.com</a></p>
</div>
</div>`,
  },
  "yachts-contracts": {
    subject: "Private Yacht Charter – Referral & Commission Partnership (Hawaii)",
    text: `Hi {{Name}},

We'd like to promote your private yacht charter services and send you referrals from our existing clients and visitors planning trips to Hawaii.

REFERRAL & COMMISSION AGREEMENT (Hawaii)
Referring Agent: E Hans Schaefer (Coral Crown Solutions / Time for Fun Hawaii)
Charter Operator: [Your company]

We want to feature your private yacht, sailboat, and powered boat charters on our promotional website and pitch them to visitors. We're especially interested in private charters – but we're also happy to refer guests who want regular boat tours (whale watching, snorkeling, etc.) when they don't need a private charter.

Commission options (we can keep on our records – no signatures needed):
• Option A: Gross commission – you charge full retail; remit 10% to us after each completed charter.
• Option B: Net rate – you give us a wholesale rate; we retain the markup when we charge retail.

What we need from you: Reply to this email with your yachts/sailboats/powered boats that do private charters, plus any regular boat tours (whale watching, snorkel, sunset cruises). Include retail prices, net rates (if Option B), and total retail so we can see our commission structure.

No cost to partner – we promote you, send clients, and earn commission or markup. Featured on Time for Fun Hawaii and pitched to travelers.

Reply with your fleet, rates, and island(s). Email coralcrowntechnologies@gmail.com or call (808) 393-0153.

Coral Crown Solutions · coralcrowntechnologies@gmail.com · (808) 393-0153`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#f0f9ff;border:2px solid #0284c7;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(2,132,199,0.22);">
<div style="background:linear-gradient(145deg,#0284c7 0%,#0369a1 45%,#0c4a6e 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #38bdf8;text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.95;">Private Yacht Charter · Referral Partnership</p>
<h1 style="margin:0;font-size:24px;font-weight:800;letter-spacing:-0.03em;line-height:1.2;">Promote your charters & get referrals from Hawaii visitors</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">E Hans Schaefer · Coral Crown Solutions / Time for Fun Hawaii</p>
</div>
<div style="padding:32px 28px;color:#0c4a6e;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#0284c7;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 24px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #bae6fd;padding-bottom:16px;">Hi {{Name}},</p>
<p style="margin:0 0 20px;font-size:15px;line-height:1.7;">We'd like to <strong>promote your private yacht charter services</strong> and send you referrals from our existing clients and visitors planning trips to Hawaii.</p>
<p style="margin:0 0 16px;font-size:14px;line-height:1.7;"><strong>Referring Agent:</strong> E Hans Schaefer (Coral Crown Solutions / Time for Fun Hawaii)<br><strong>Charter Operator:</strong> Your company</p>
<p style="margin:24px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#0284c7;text-transform:uppercase;">What we want</p>
<p style="margin:0 0 18px;font-size:14px;line-height:1.7;">Feature your <strong>private yacht, sailboat, and powered boat charters</strong> on our promotional site and pitch them to visitors. We're especially interested in <strong>private charters</strong> – and we're also happy to refer guests for regular boat tours (whale watching, snorkeling, sunset cruises) when they don't need a private charter.</p>
<p style="margin:24px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#0284c7;text-transform:uppercase;">Commission options (kept on our records – no signatures)</p>
<p style="margin:0 0 10px;font-size:14px;line-height:1.65;"><strong>Option A – Gross Commission:</strong> You charge full retail; remit 10% to us after each completed charter.</p>
<p style="margin:0 0 20px;font-size:14px;line-height:1.65;"><strong>Option B – Net Rate:</strong> You give us a wholesale rate; we retain the markup when we charge retail.</p>
<p style="margin:24px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#0284c7;text-transform:uppercase;">Reply with</p>
<p style="margin:0 0 20px;font-size:14px;line-height:1.7;">Your yachts/sailboats/powered boats for private charters + any regular boat tours. Include <strong>retail prices</strong>, <strong>net rates</strong> (if Option B), and <strong>total retail</strong> so we can see our commission structure.</p>
<div style="background:linear-gradient(145deg,#e0f2fe 0%,#bae6fd 100%);border:2px solid #0284c7;border-radius:18px;padding:24px 26px;margin:28px 0;">
<p style="margin:0 0 14px;font-size:15px;color:#0c4a6e;line-height:1.55;"><strong>No cost to partner</strong> – we promote you, send clients, and earn commission or markup. Featured on Time for Fun Hawaii.</p>
<p style="margin:0 0 10px;"><a href="mailto:coralcrowntechnologies@gmail.com?subject=Private%20Yacht%20Charter%20Partnership%20-%20Rates%20%26%20Fleet" style="display:inline-block;background:linear-gradient(145deg,#0284c7 0%,#0369a1 100%);color:#fff;padding:16px 32px;text-decoration:none;border-radius:999px;font-weight:700;font-size:15px;">Reply with fleet & rates</a></p>
<p style="margin:10px 0 0;font-size:13px;color:#0369a1;">coralcrowntechnologies@gmail.com · (808) 393-0153</p>
</div>
</div>
</div>`,
  },
  "yachts-clients": {
    subject: "Private Boat Charter Questionnaire – Hawaii",
    text: `Hi {{Name}},

To help us match you with the right private boat charter in Hawaii, please answer these questions:

1. How many people are in your group? _______

2. Which island would you like to go out from? (Oahu / Maui / Big Island / Kauai / other)

3. What equipment or activities do you want? (e.g., snorkels, masks, fins, paddleboards, etc.)

4. Would you like whale watching? (Yes / No – seasonal, typically December–April)

5. Any other preferences? (duration, time of day, special occasions, etc.)

Reply to this email with your answers, and we'll connect you with the best charter options for your trip.

Coral Crown Solutions · coralcrowntechnologies@gmail.com · (808) 393-0153`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#f0fdf4;border:2px solid #059669;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(5,150,105,0.22);">
<div style="background:linear-gradient(145deg,#059669 0%,#047857 45%,#065f46 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #10b981;text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.95;">Private Boat Charter</p>
<h1 style="margin:0;font-size:24px;font-weight:800;letter-spacing:-0.03em;line-height:1.2;">Questionnaire – Hawaii</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">Answer a few questions so we can match you with the right charter</p>
</div>
<div style="padding:32px 28px;color:#065f46;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#059669;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 24px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #6ee7b7;padding-bottom:16px;">Hi {{Name}},</p>
<p style="margin:0 0 24px;font-size:15px;line-height:1.7;">To help us match you with the right <strong>private boat charter</strong> in Hawaii, please answer these questions:</p>
<ol style="margin:0 0 24px;padding-left:24px;font-size:14px;line-height:2;">
<li><strong>How many people are in your group?</strong></li>
<li><strong>Which island would you like to go out from?</strong> (Oahu / Maui / Big Island / Kauai / other)</li>
<li><strong>What equipment or activities do you want?</strong> (snorkels, masks, fins, paddleboards, etc.)</li>
<li><strong>Would you like whale watching?</strong> (Yes / No – seasonal, typically December–April)</li>
<li><strong>Any other preferences?</strong> (duration, time of day, special occasions, etc.)</li>
</ol>
<div style="background:#ecfdf5;border:2px solid #059669;border-radius:18px;padding:24px 26px;margin:28px 0;">
<p style="margin:0 0 10px;font-size:15px;color:#065f46;"><strong>Reply to this email</strong> with your answers – we'll connect you with the best charter options for your trip.</p>
<p style="margin:0;font-size:13px;color:#047857;">coralcrowntechnologies@gmail.com · (808) 393-0153</p>
</div>
</div>
</div>`,
  },
  "tourism-usa": {
    subject: "Choose 1 of 4 Complimentary Vacations – H.I.E. Wholesale Travel (Time for Fun USA)",
    text: `Hi {{Name}},

Time for Fun USA – Tour deals across the USA

As a thank you for attending our educational webinar (60–75 min), choose ONE of 4 complimentary vacation packages: Carnival Cruise (3–5 nights), 7 Night Condo Stay, 7 Day Caribbean Cruise for Two, Mexico Getaway (8d/7n). You pay only required fees/taxes. Requirements: 25+, US/Canadian, $40k+ income. Register at the link below. Hawaii residents: want to get off the rock? Watch one webinar and pick your complimentary trip: Carnival 3–5 nights, 7 Night Condo, 7 Day Caribbean for Two, or Mexico 8d/7n. Valid 18 months; if you never use it, there's no cost.

https://www.timeforfunusa.com

We're here when you're ready.\nCoral Crown Solutions · coralcrowntechnologies@gmail.com · (808) 393-0153`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#e0f2fe;border:2px solid #0369a1;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(3,105,161,0.22),0 10px 28px -8px rgba(0,0,0,0.1);">
<div style="background:linear-gradient(145deg,#0369a1 0%,#0c4a6e 45%,#0e7490 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #0ea5e9;text-shadow:0 1px 2px rgba(0,0,0,0.2);text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.9;">Time for Fun USA</p>
<h1 style="margin:0;font-size:26px;font-weight:800;letter-spacing:-0.03em;line-height:1.2;">Choose 1 of 4 complimentary vacations</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">Attend our webinar – then pick the vacation that's perfect for you.</p>
</div>
<div style="padding:32px 28px;color:#0c4a6e;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#0369a1;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 24px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #7dd3fc;padding-bottom:16px;">Hi {{Name}},</p>
<p style="margin:0 0 26px;font-size:15px;line-height:1.7;">We'd love to give you a complimentary vacation. Attend our 60–75 minute educational webinar on wholesale travel – then choose one of four packages: Carnival Cruise (3–5 nights), 7 Night Condo Stay, 7 Day Caribbean Cruise for Two, or Mexico Getaway (8d/7n). You pay only required fees and taxes when you're ready to go.</p>
<p style="margin:0 0 18px;font-size:14px;line-height:1.7;"><strong>Hawaii residents:</strong> Want to get off the rock? Watch one webinar and pick your complimentary trip – Caribbean, Mexico, cruise, or condo. No catch.</p>
<p style="margin:28px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#0369a1;text-transform:uppercase;">Why you'll love it</p>
<p style="margin:0 0 18px;font-size:14px;line-height:1.7;"><strong>H.I.E. Wholesale Travel</strong> – Hawaii-based, A+ BBB, 500,000+ active users. Attend one presentation, learn about wholesale travel, and walk away with your choice. Valid 18 months. If you never use it, there's no cost whatsoever.</p>
<ul style="margin:0 auto 22px;padding-left:22px;font-size:14px;line-height:1.75;display:table;text-align:left;">
<li style="margin-bottom:8px;"><strong>Carnival Cruise</strong> (3, 4, or 5 nights) – Bahamas, Caribbean, Mexico; meals and entertainment included</li>
<li style="margin-bottom:8px;"><strong>7 Night Condo Stay</strong> – US destinations; full kitchens, perfect for families</li>
<li style="margin-bottom:8px;"><strong>7 Day Caribbean Cruise for Two</strong> – major ports; unforgettable experience</li>
<li style="margin-bottom:0;"><strong>Mexico Getaway</strong> (8d/7n) – stunning beaches, tropical paradise</li>
</ul>
<p style="margin:0 0 24px;font-size:14px;line-height:1.7;"><strong>Requirements:</strong> 25+, US or Canadian, $40k+ household income. Couples attend together; single females may attend alone. Desktop, laptop, or tablet with camera and microphone (no phones). Not at work or on lunch break.</p>
<div style="background:linear-gradient(145deg,#fef3c7 0%,#fde68a 100%);border:2px solid #0369a1;border-radius:18px;padding:24px 26px;margin:28px 0;box-shadow:0 4px 16px rgba(3,105,161,0.2);">
<p style="margin:0 0 14px;font-size:15px;color:#0c4a6e;line-height:1.55;"><strong>Getting you scheduled:</strong> Register at the link below – webinar seats are limited. We'll confirm your time and send a reminder. Check-in is 15 minutes before your slot; have a computer or tablet with camera and mic ready. After the 60–75 min presentation you'll choose your complimentary vacation. No obligation.</p>
<p style="margin:0 0 10px;"><a href="https://www.timeforfunusa.com" style="display:inline-block;background:linear-gradient(145deg,#ea580c 0%,#c2410c 100%);color:#fff;padding:16px 32px;text-decoration:none;border-radius:999px;font-weight:700;font-size:15px;box-shadow:0 8px 24px -4px rgba(234,88,12,0.4);">TimeForFunUSA.com</a></p>
<p style="margin:0;font-size:13px;color:#0369a1;font-style:italic;">P.S. Valid 18 months – if you never use it, there's no cost. Our thank-you to you.</p>
</div>
<div style="margin-top:28px;padding-top:24px;border-top:2px solid #7dd3fc;"><img src="{{BASE_URL}}/promo/timeforfunusa.jpg" alt="Time for Fun USA" width="280" style="display:block;max-width:100%;height:auto;margin:0 auto;border:0;border-radius:20px;box-shadow:0 20px 52px -12px rgba(0,0,0,0.18);" /><img src="{{BASE_URL}}/promo/timeforfunusaback.jpg" alt="Time for Fun USA" width="280" style="display:block;max-width:100%;height:auto;margin:12px auto 0;border:0;border-radius:20px;box-shadow:0 20px 52px -12px rgba(0,0,0,0.18);" /></div>
</div>
</div>`,
  },
  "elion-fans": {
    subject: "E Lion Music – Holy Hip-Hop from Hawaii. Stream everywhere.",
    text: `Hi {{Name}},

We'd love for you to hit play on E Lion – Holy Hip-Hop from Hawaii that's been turning heads for over 15 years. Your taste in music says a lot, and we think you'll dig the blend of faith, flow, and island vibes.

Why E Lion: He's not just another Christian rapper – he's a prophetic voice with 1,000+ performances, 10M+ YouTube views, 30K+ CDs sold hand-to-hand, and Family Feud grand prize winner (2016 – first Hawaiian family to win 5 consecutive episodes). His sound is "Hip Hope" – hip-hop meets worship, Hawaiian and Hebrew themes, music that uplifts. Albums like Father Nature, Bible Battle Royale, Lightclub, and Just Us; author of P48X (Philippians 4:8). You can stream everywhere: Spotify, Apple Music, Amazon Music, TikTok, Pandora, SoundCloud, Deezer, iHeartRadio.

Where to start: Pick your platform and hit follow. Full catalog, bio, and more at elionmusic.com – and if you love it, share it with someone who needs the vibe.

Links: Full catalog https://www.elionmusic.com/rap/ | Family Feud: Grand Prize https://www.elionmusic.com/articles/hawaii-family-wins-grand-prize | Family Feud: Audition https://www.elionmusic.com/articles/hawaii-kai-family-feud-audition | Family Feud: Appearance https://www.elionmusic.com/articles/hawaii-kai-family-feud-appearance | Family Feud: Next Round https://www.elionmusic.com/articles/hawaii-family-moves-next-round | Bored City Interview https://www.elionmusic.com/articles/bored-city-interview-e-lion | Spotlight Interview https://www.elionmusic.com/articles/spotlight-interview-e-lion | TBK247 Island Roots https://www.elionmusic.com/articles/tbk247-island-roots-faith-healing-music | Zoho CRM https://www.elionmusic.com/articles/running-multiple-businesses-crm | Fatal House Fire https://www.elionmusic.com/articles/elion-fatal-house-fire | 93.9 The Beat https://www.elionmusic.com/articles/elion-radio-939 | 102.7 Radio https://www.elionmusic.com/articles/elion-radio-1027 | KHON2 Hurricane Iselle https://www.elionmusic.com/articles/hurricane-iselle-sale-day | PopCandies TV https://www.elionmusic.com/articles/popcandies-hollywood-club | E Lion Wiki https://www.elionmusic.com/wiki/ | Spotify https://open.spotify.com/artist/2S3rAhbq65ECikmOW1k2EA | Apple Music https://music.apple.com/us/artist/e-lion/1111804063 | Learn More About Lions https://www.elionmusic.com/lions | elionmusic.com https://www.elionmusic.com

We're here when you're ready.\nCoral Crown Solutions · coralcrowntechnologies@gmail.com · (808) 393-0153`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#1c1917;border:2px solid #f59e0b;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(245,158,11,0.3),0 10px 28px -8px rgba(0,0,0,0.15);">
<div style="background:linear-gradient(145deg,#f59e0b 0%,#d97706 45%,#b45309 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #fbbf24;text-shadow:0 1px 2px rgba(0,0,0,0.2);text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.9;">E Lion Music</p>
<h1 style="margin:0;font-size:26px;font-weight:800;letter-spacing:-0.03em;line-height:1.2;">Holy Hip-Hop from Hawaii</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">We'd love for you to hit play. Your taste in music says a lot.</p>
</div>
<div style="padding:32px 28px;color:#fef3c7;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#fbbf24;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 24px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #78716c;padding-bottom:16px;">Hi {{Name}},</p>
<p style="margin:0 0 26px;font-size:15px;line-height:1.7;">Hit follow and stream E Lion on your favorite platform. He's been making "Hip Hope" – hip-hop that uplifts – for over 15 years, and we'd be honored to have you in the mix.</p>
<p style="margin:28px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#fbbf24;text-transform:uppercase;">Why E Lion</p>
<p style="margin:0 0 18px;font-size:14px;line-height:1.7;">E Lion (Eric Hans Schaefer) isn't just another Christian rapper – he's a prophetic voice with <strong>1,000+ performances</strong>, <strong>10M+ YouTube views</strong>, <strong>30K+ CDs sold</strong> hand-to-hand, and <strong>Family Feud grand prize winner</strong> (2016 – first Hawaiian family to win 5 consecutive episodes). His sound blends hip-hop with worship, Hawaiian and Hebrew themes. Albums: Father Nature, Bible Battle Royale, Lightclub, Just Us; author of <strong>P48X</strong> (Philippians 4:8).</p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#fbbf24;text-transform:uppercase;">What people say</p>
<div style="background:#292524;border:2px solid #78716c;border-radius:18px;padding:20px 22px;margin:0 auto 24px;max-width:520px;box-shadow:0 2px 12px rgba(0,0,0,0.3);">
<p style="margin:0 0 12px;font-size:13px;line-height:1.6;color:#fef3c7;font-style:italic;">"You'll be reaching millions through stadiums… and you're going to touch lives that no one else can touch." <strong style="font-style:normal;color:#fbbf24;">– John Keough (Healing Rooms)</strong></p>
<p style="margin:0 0 12px;font-size:13px;line-height:1.6;color:#fef3c7;font-style:italic;">"God has given you a deep desire to win souls… Your name is going to be great, and you are going to become well known in other countries… Your path has been set in Heaven, and your destiny is great." <strong style="font-style:normal;color:#fbbf24;">– Prophetess Deborah Allen (Power Prayers)</strong></p>
<p style="margin:0;font-size:13px;line-height:1.6;color:#fef3c7;font-style:italic;">"I personally think your artistic, highly visionary, and hard working. I love your rhymes... they definitely are a gift from God." <strong style="font-style:normal;color:#fbbf24;">– Guinnevere Allen (One Love Church, Hawaii)</strong></p>
</div>
<p style="margin:0 0 12px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#fbbf24;text-transform:uppercase;">Stream everywhere</p>
<p style="margin:0 0 18px;font-size:14px;line-height:1.6;"><a href="https://open.spotify.com/artist/2S3rAhbq65ECikmOW1k2EA" style="color:#fbbf24;">Spotify</a> · <a href="https://music.apple.com/us/artist/e-lion/1111804063" style="color:#fbbf24;">Apple Music</a> · <a href="https://www.amazon.com/music/player/artists/B01GOGAW4W/e-lion" style="color:#fbbf24;">Amazon Music</a> · <a href="https://www.tiktok.com/@elionreigns" style="color:#fbbf24;">TikTok</a> · <a href="https://www.pandora.com/artist/e-lion/AR9vZJllkt3JmVq" style="color:#fbbf24;">Pandora</a> · <a href="https://soundcloud.com/elionrapmusic" style="color:#fbbf24;">SoundCloud</a> · <a href="https://www.deezer.com/us/artist/354652062" style="color:#fbbf24;">Deezer</a> · <a href="https://www.iheart.com/artist/e-lion-46608091/" style="color:#fbbf24;">iHeartRadio</a></p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#fbbf24;text-transform:uppercase;">Full catalog</p>
<p style="margin:0 0 14px;font-size:14px;line-height:1.6;"><a href="https://www.elionmusic.com/rap/" style="color:#fbbf24;">E Lion catalog & profile</a></p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#fbbf24;text-transform:uppercase;">Family Feud articles</p>
<p style="margin:0 0 14px;font-size:14px;line-height:1.6;"><a href="https://www.elionmusic.com/articles/hawaii-family-wins-grand-prize" style="color:#fbbf24;">Family Feud: Grand Prize</a> · <a href="https://www.elionmusic.com/articles/hawaii-kai-family-feud-audition" style="color:#fbbf24;">Family Feud: Audition</a> · <a href="https://www.elionmusic.com/articles/hawaii-kai-family-feud-appearance" style="color:#fbbf24;">Family Feud: Appearance</a> · <a href="https://www.elionmusic.com/articles/hawaii-family-moves-next-round" style="color:#fbbf24;">Family Feud: Next Round</a></p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#fbbf24;text-transform:uppercase;">Interviews & press</p>
<p style="margin:0 0 24px;font-size:14px;line-height:1.6;"><a href="https://www.elionmusic.com/articles/bored-city-interview-e-lion" style="color:#fbbf24;">Bored City Interview</a> · <a href="https://www.elionmusic.com/articles/spotlight-interview-e-lion" style="color:#fbbf24;">Spotlight Interview</a> · <a href="https://www.elionmusic.com/articles/tbk247-island-roots-faith-healing-music" style="color:#fbbf24;">TBK247 Island Roots & Faith</a> · <a href="https://www.elionmusic.com/articles/running-multiple-businesses-crm" style="color:#fbbf24;">Zoho CRM</a> · <a href="https://www.elionmusic.com/articles/elion-fatal-house-fire" style="color:#fbbf24;">Fatal House Fire: A Turning Point</a> · <a href="https://www.elionmusic.com/articles/elion-radio-939" style="color:#fbbf24;">93.9 The Beat Freestyle</a> · <a href="https://www.elionmusic.com/articles/elion-radio-1027" style="color:#fbbf24;">102.7 Radio</a> · <a href="https://www.elionmusic.com/articles/hurricane-iselle-sale-day" style="color:#fbbf24;">KHON2 Hurricane Iselle</a> · <a href="https://www.elionmusic.com/articles/popcandies-hollywood-club" style="color:#fbbf24;">PopCandies TV</a> · <a href="https://www.elionmusic.com/wiki/" style="color:#fbbf24;">E Lion Wiki</a></p>
<div style="background:#292524;border:2px solid #f59e0b;border-radius:18px;padding:24px 26px;margin:28px 0;box-shadow:0 4px 16px rgba(0,0,0,0.4);">
<p style="margin:0 0 14px;font-size:15px;color:#fef3c7;line-height:1.55;"><strong>Where to start:</strong> Visit elionmusic.com for the full catalog, bio, lyrics, and merch. Pick your platform and hit follow – if you love it, share it with someone who needs the vibe. New music and content drop regularly; follow on social for behind-the-scenes and tour dates.</p>
<p style="margin:0 0 12px;"><a href="https://www.elionmusic.com" style="display:inline-block;background:linear-gradient(145deg,#f59e0b 0%,#d97706 100%);color:#fff;padding:16px 32px;text-decoration:none;border-radius:999px;font-weight:700;font-size:15px;box-shadow:0 8px 24px -4px rgba(245,158,11,0.4);">elionmusic.com</a></p>
<p style="margin:0 0 10px;"><a href="https://www.elionmusic.com/lions" style="display:inline-block;background:rgba(251,191,36,0.2);color:#fbbf24;border:2px solid #f59e0b;padding:14px 28px;text-decoration:none;border-radius:999px;font-weight:700;font-size:14px;">Learn More About Lions</a></p>
<p style="margin:0;font-size:13px;color:#fbbf24;font-style:italic;">P.S. Family Feud grand prize winner – first Hawaiian family to win 5 in a row. Your vibe, your tribe.</p>
</div>
</div>
</div>`,
  },
  "elion-artists": {
    subject: "E Lion Music – Collaboration offer for artists",
    text: `Hi {{Name}},

E Lion would be honored to collaborate with you – free. We're reaching out because we respect what you're doing and believe our audiences would connect. One verse, one feature, or something bigger – your call.

Why it makes sense: E Lion brings 15+ years, 1,000+ performances, 10M+ YouTube views, Family Feud grand prize (2016), and a catalog on every major platform. Holy Hip-Hop from Hawaii – Hawaiian and Hebrew fusion, broadcast-friendly, no compromise on quality. Press: Bored City, Spotlight, TBK247, Wiki. We're not looking for a handout – we're looking for peers who want to grow together and cross-promote.

Next step: Reply to this email or hit elionmusic.com and say you're in. We'll send you links to the catalog, pick a direction, and get down to details (tempo, vibe, credits). We'd love to make something fire with you.

Links: Full catalog https://www.elionmusic.com/rap/ | Family Feud: Grand Prize https://www.elionmusic.com/articles/hawaii-family-wins-grand-prize | Family Feud: Audition https://www.elionmusic.com/articles/hawaii-kai-family-feud-audition | Family Feud: Appearance https://www.elionmusic.com/articles/hawaii-kai-family-feud-appearance | Family Feud: Next Round https://www.elionmusic.com/articles/hawaii-family-moves-next-round | Bored City Interview https://www.elionmusic.com/articles/bored-city-interview-e-lion | Spotlight Interview https://www.elionmusic.com/articles/spotlight-interview-e-lion | TBK247 Island Roots https://www.elionmusic.com/articles/tbk247-island-roots-faith-healing-music | Zoho CRM https://www.elionmusic.com/articles/running-multiple-businesses-crm | Fatal House Fire https://www.elionmusic.com/articles/elion-fatal-house-fire | 93.9 The Beat https://www.elionmusic.com/articles/elion-radio-939 | 102.7 Radio https://www.elionmusic.com/articles/elion-radio-1027 | KHON2 Hurricane Iselle https://www.elionmusic.com/articles/hurricane-iselle-sale-day | PopCandies TV https://www.elionmusic.com/articles/popcandies-hollywood-club | E Lion Wiki https://www.elionmusic.com/wiki/ | Learn More About Lions https://www.elionmusic.com/lions | elionmusic.com https://www.elionmusic.com

We're here when you're ready.\nCoral Crown Solutions · coralcrowntechnologies@gmail.com · (808) 393-0153`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#f5f3ff;border:2px solid #7c3aed;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(124,58,237,0.28),0 10px 28px -8px rgba(0,0,0,0.1);">
<div style="background:linear-gradient(145deg,#7c3aed 0%,#5b21b6 50%,#4c1d95 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #a78bfa;text-shadow:0 1px 2px rgba(0,0,0,0.2);text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.9;">E Lion Music</p>
<h1 style="margin:0;font-size:26px;font-weight:800;letter-spacing:-0.03em;line-height:1.2;">Let's collaborate</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">E Lion would be honored to work with you – free. We respect what you're doing and believe our audiences would connect.</p>
</div>
<div style="padding:32px 28px;color:#4c1d95;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#6d28d9;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 24px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #ddd6fe;padding-bottom:16px;">Hi {{Name}},</p>
<p style="margin:0 0 26px;font-size:15px;line-height:1.7;">E Lion is reaching out to peer artists for <strong>free collaboration</strong> – custom verses, features, cross-promotion. We're not looking for a handout; we're looking for creatives who want to grow together and make something that reaches both our audiences.</p>
<p style="margin:28px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#6d28d9;text-transform:uppercase;">Why it makes sense</p>
<p style="margin:0 0 18px;font-size:14px;line-height:1.7;">E Lion brings <strong>15+ years</strong>, <strong>1,000+ performances</strong>, <strong>10M+ YouTube views</strong>, and <strong>Family Feud grand prize</strong> (2016 – first Hawaiian family to win 5 consecutive episodes). Holy Hip-Hop from Hawaii – Hawaiian and Hebrew fusion, broadcast-friendly.</p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#6d28d9;text-transform:uppercase;">Stream & catalog</p>
<p style="margin:0 0 14px;font-size:14px;line-height:1.6;"><a href="https://open.spotify.com/artist/2S3rAhbq65ECikmOW1k2EA" style="color:#6d28d9;">Spotify</a> · <a href="https://music.apple.com/us/artist/e-lion/1111804063" style="color:#6d28d9;">Apple Music</a> · <a href="https://www.amazon.com/music/player/artists/B01GOGAW4W/e-lion" style="color:#6d28d9;">Amazon Music</a> · <a href="https://www.tiktok.com/@elionreigns" style="color:#6d28d9;">TikTok</a> · <a href="https://www.pandora.com/artist/e-lion/AR9vZJllkt3JmVq" style="color:#6d28d9;">Pandora</a> · <a href="https://soundcloud.com/elionrapmusic" style="color:#6d28d9;">SoundCloud</a> · <a href="https://www.deezer.com/us/artist/354652062" style="color:#6d28d9;">Deezer</a> · <a href="https://www.iheart.com/artist/e-lion-46608091/" style="color:#6d28d9;">iHeartRadio</a> · <a href="https://www.elionmusic.com/rap/" style="color:#6d28d9;">Full catalog</a></p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#6d28d9;text-transform:uppercase;">Family Feud articles</p>
<p style="margin:0 0 14px;font-size:14px;line-height:1.6;"><a href="https://www.elionmusic.com/articles/hawaii-family-wins-grand-prize" style="color:#6d28d9;">Family Feud: Grand Prize</a> · <a href="https://www.elionmusic.com/articles/hawaii-kai-family-feud-audition" style="color:#6d28d9;">Family Feud: Audition</a> · <a href="https://www.elionmusic.com/articles/hawaii-kai-family-feud-appearance" style="color:#6d28d9;">Family Feud: Appearance</a> · <a href="https://www.elionmusic.com/articles/hawaii-family-moves-next-round" style="color:#6d28d9;">Family Feud: Next Round</a></p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#6d28d9;text-transform:uppercase;">Interviews & press</p>
<p style="margin:0 0 24px;font-size:14px;line-height:1.6;"><a href="https://www.elionmusic.com/articles/bored-city-interview-e-lion" style="color:#6d28d9;">Bored City Interview</a> · <a href="https://www.elionmusic.com/articles/spotlight-interview-e-lion" style="color:#6d28d9;">Spotlight Interview</a> · <a href="https://www.elionmusic.com/articles/tbk247-island-roots-faith-healing-music" style="color:#6d28d9;">TBK247 Island Roots & Faith</a> · <a href="https://www.elionmusic.com/articles/running-multiple-businesses-crm" style="color:#6d28d9;">Zoho CRM</a> · <a href="https://www.elionmusic.com/articles/elion-fatal-house-fire" style="color:#6d28d9;">Fatal House Fire: A Turning Point</a> · <a href="https://www.elionmusic.com/articles/elion-radio-939" style="color:#6d28d9;">93.9 The Beat Freestyle</a> · <a href="https://www.elionmusic.com/articles/elion-radio-1027" style="color:#6d28d9;">102.7 Radio</a> · <a href="https://www.elionmusic.com/articles/hurricane-iselle-sale-day" style="color:#6d28d9;">KHON2 Hurricane Iselle</a> · <a href="https://www.elionmusic.com/articles/popcandies-hollywood-club" style="color:#6d28d9;">PopCandies TV</a> · <a href="https://www.elionmusic.com/wiki/" style="color:#6d28d9;">E Lion Wiki</a></p>
<div style="background:linear-gradient(145deg,#ede9fe 0%,#ddd6fe 100%);border:2px solid #7c3aed;border-radius:18px;padding:24px 26px;margin:28px 0;box-shadow:0 4px 16px rgba(124,58,237,0.2);">
<p style="margin:0 0 14px;font-size:15px;color:#4c1d95;line-height:1.55;"><strong>Next step:</strong> Reply to this email or click below and say you're in. We'll send you links to the catalog, pick a direction (one verse, one feature, or something bigger), and get down to details – tempo, vibe, credits, and how we'll cross-promote. We typically respond within 24–48 hours and would love to make something fire with you.</p>
<p style="margin:0 0 12px;"><a href="https://www.elionmusic.com" style="display:inline-block;background:linear-gradient(145deg,#7c3aed 0%,#5b21b6 100%);color:#fff;padding:16px 32px;text-decoration:none;border-radius:999px;font-weight:700;font-size:15px;box-shadow:0 8px 24px -4px rgba(124,58,237,0.4);">elionmusic.com</a></p>
<p style="margin:0 0 10px;"><a href="https://www.elionmusic.com/lions" style="display:inline-block;background:rgba(124,58,237,0.2);color:#6d28d9;border:2px solid #7c3aed;padding:14px 28px;text-decoration:none;border-radius:999px;font-weight:700;font-size:14px;">Learn More About Lions</a></p>
<p style="margin:0;font-size:13px;color:#6d28d9;font-style:italic;">P.S. Free collaboration – no fee, no catch. We're looking for peers to grow with.</p>
</div>
</div>
</div>`,
  },
  "elion-brands": {
    subject: "E Lion Music – Sponsor partnership: we add you + link, you help with gear or apparel",
    text: `Hi {{Name}},

E Lion is looking for sponsor partners in recording gear, music software, and apparel. In exchange for store credit or specific items, we add you as an official sponsor on elionmusic.com with a link to your website – real visibility in front of an artist with serious reach.

What we're looking for:
• Recording: studio mics (Neumann U87-level), preamps (Avalon-style), music video cameras & lighting.
• Software: DAWs and artist tools (Logic, Ableton, ACE Studio level), voice-cloning and song-creation (E Lion uses Suno and has 100+ songs on all major platforms – we want tools that help artists level up).
• Apparel: Hawaii brands, full-face animal / graphic tees (The Mountain–style), premium looks (Skingraft, Robin's Jeans–type), and bold statement pieces (Ed Hardy–style bedazzled, leather blazers, etc.).

Why E Lion: 100+ songs on Spotify, Apple Music, Amazon, TikTok, Pandora, and more. Family Feud grand prize (2016, 5 wins) – an estimated 115–145M unique viewers saw the run. 10M+ YouTube views, 1,000+ live performances, 30K+ CDs sold. First Hawaiian family to win Family Feud. High traffic to elionmusic.com and proven fan base. We're not asking for a free ride – we're offering sponsor placement and a link to your site in exchange for product or store credit.

Next step: Reply with what you have in mind (gear, software, apparel). We'll confirm how we'll add you as a sponsor and link to your website, and what E Lion would wear or use.

Links: Full catalog https://www.elionmusic.com/rap/ | Family Feud: Grand Prize https://www.elionmusic.com/articles/hawaii-family-wins-grand-prize | Family Feud: Audition https://www.elionmusic.com/articles/hawaii-kai-family-feud-audition | Family Feud: Appearance https://www.elionmusic.com/articles/hawaii-kai-family-feud-appearance | Family Feud: Next Round https://www.elionmusic.com/articles/hawaii-family-moves-next-round | Bored City Interview https://www.elionmusic.com/articles/bored-city-interview-e-lion | Spotlight Interview https://www.elionmusic.com/articles/spotlight-interview-e-lion | TBK247 Island Roots https://www.elionmusic.com/articles/tbk247-island-roots-faith-healing-music | Zoho CRM https://www.elionmusic.com/articles/running-multiple-businesses-crm | Fatal House Fire https://www.elionmusic.com/articles/elion-fatal-house-fire | 93.9 The Beat https://www.elionmusic.com/articles/elion-radio-939 | 102.7 Radio https://www.elionmusic.com/articles/elion-radio-1027 | KHON2 Hurricane Iselle https://www.elionmusic.com/articles/hurricane-iselle-sale-day | PopCandies TV https://www.elionmusic.com/articles/popcandies-hollywood-club | E Lion Wiki https://www.elionmusic.com/wiki/ | Learn More About Lions https://www.elionmusic.com/lions | elionmusic.com https://www.elionmusic.com

We're here when you're ready.\nCoral Crown Solutions · coralcrowntechnologies@gmail.com · (808) 393-0153`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#eff6ff;border:2px solid #1e40af;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(30,64,175,0.24),0 10px 28px -8px rgba(0,0,0,0.1);">
<div style="background:linear-gradient(145deg,#1e40af 0%,#1e3a8a 50%,#1d4ed8 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #3b82f6;text-shadow:0 1px 2px rgba(0,0,0,0.2);text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.9;">E Lion Music</p>
<h1 style="margin:0;font-size:26px;font-weight:800;letter-spacing:-0.03em;line-height:1.2;">Partner with E Lion</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">Your product deserves visibility with an audience that trusts the artist.</p>
</div>
<div style="padding:32px 28px;color:#1e3a8a;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#1d4ed8;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 24px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #bfdbfe;padding-bottom:16px;">Hi {{Name}},</p>
<p style="margin:0 0 20px;font-size:15px;line-height:1.7;">E Lion is looking for <strong>sponsor partners</strong> in recording gear, music software, and apparel. In exchange for store credit or specific items, we add you as an <strong>official sponsor on elionmusic.com with a link to your website</strong> – real visibility in front of an artist with serious reach.</p>
<p style="margin:28px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#1d4ed8;text-transform:uppercase;">What we're looking for</p>
<p style="margin:0 0 10px;font-size:14px;line-height:1.65;"><strong>Recording:</strong> Studio mics (Neumann U87-level), preamps (Avalon-style), music video cameras & lighting.</p>
<p style="margin:0 0 10px;font-size:14px;line-height:1.65;"><strong>Software:</strong> DAWs and artist tools (Logic, Ableton, ACE Studio level), voice-cloning and song-creation (E Lion uses Suno and has 100+ songs on all major platforms – we want tools that help artists level up).</p>
<p style="margin:0 0 18px;font-size:14px;line-height:1.65;"><strong>Apparel:</strong> Hawaii brands, full-face animal / graphic tees (The Mountain–style), premium looks (Skingraft, Robin's Jeans–type), bold statement pieces (Ed Hardy–style bedazzled, leather blazers, etc.).</p>
<p style="margin:28px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#1d4ed8;text-transform:uppercase;">Why E Lion</p>
<p style="margin:0 0 18px;font-size:14px;line-height:1.7;"><strong>100+ songs</strong> on Spotify, Apple Music, Amazon, TikTok, Pandora, and more. <strong>Family Feud grand prize</strong> (2016, 5 wins) – an estimated <strong>115–145M unique viewers</strong> saw the run. <strong>10M+ YouTube views</strong>, <strong>1,000+ live performances</strong>, <strong>30K+ CDs sold</strong>. First Hawaiian family to win Family Feud. High traffic to elionmusic.com. We're offering sponsor placement and a link to your site in exchange for product or store credit.</p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#1d4ed8;text-transform:uppercase;">Family Feud articles</p>
<p style="margin:0 0 14px;font-size:14px;line-height:1.6;"><a href="https://www.elionmusic.com/articles/hawaii-family-wins-grand-prize" style="color:#1d4ed8;">Family Feud: Grand Prize</a> · <a href="https://www.elionmusic.com/articles/hawaii-kai-family-feud-audition" style="color:#1d4ed8;">Family Feud: Audition</a> · <a href="https://www.elionmusic.com/articles/hawaii-kai-family-feud-appearance" style="color:#1d4ed8;">Family Feud: Appearance</a> · <a href="https://www.elionmusic.com/articles/hawaii-family-moves-next-round" style="color:#1d4ed8;">Family Feud: Next Round</a></p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#1d4ed8;text-transform:uppercase;">Interviews & press</p>
<p style="margin:0 0 14px;font-size:14px;line-height:1.6;"><a href="https://www.elionmusic.com/articles/bored-city-interview-e-lion" style="color:#1d4ed8;">Bored City Interview</a> · <a href="https://www.elionmusic.com/articles/spotlight-interview-e-lion" style="color:#1d4ed8;">Spotlight Interview</a> · <a href="https://www.elionmusic.com/articles/tbk247-island-roots-faith-healing-music" style="color:#1d4ed8;">TBK247 Island Roots & Faith</a> · <a href="https://www.elionmusic.com/articles/running-multiple-businesses-crm" style="color:#1d4ed8;">Zoho CRM</a> · <a href="https://www.elionmusic.com/articles/elion-fatal-house-fire" style="color:#1d4ed8;">Fatal House Fire: A Turning Point</a> · <a href="https://www.elionmusic.com/articles/elion-radio-939" style="color:#1d4ed8;">93.9 The Beat Freestyle</a> · <a href="https://www.elionmusic.com/articles/elion-radio-1027" style="color:#1d4ed8;">102.7 Radio</a> · <a href="https://www.elionmusic.com/articles/hurricane-iselle-sale-day" style="color:#1d4ed8;">KHON2 Hurricane Iselle</a> · <a href="https://www.elionmusic.com/articles/popcandies-hollywood-club" style="color:#1d4ed8;">PopCandies TV</a> · <a href="https://www.elionmusic.com/wiki/" style="color:#1d4ed8;">E Lion Wiki</a></p>
<div style="background:linear-gradient(145deg,#dbeafe 0%,#bfdbfe 100%);border:2px solid #1e40af;border-radius:18px;padding:24px 26px;margin:28px 0;box-shadow:0 4px 16px rgba(30,64,175,0.2);">
<p style="margin:0 0 14px;font-size:15px;color:#1e3a8a;line-height:1.55;"><strong>Next step:</strong> Reply with what you have in mind (gear, software, apparel). We'll confirm how we add you as a sponsor and link to your website, and what E Lion would wear or use. We typically respond within 24–48 hours. No obligation – let's explore if we're a fit.</p>
<p style="margin:0 0 12px;"><a href="https://www.elionmusic.com" style="display:inline-block;background:linear-gradient(145deg,#2563eb 0%,#1d4ed8 100%);color:#fff;padding:16px 32px;text-decoration:none;border-radius:999px;font-weight:700;font-size:15px;box-shadow:0 8px 24px -4px rgba(37,99,235,0.4);">elionmusic.com</a></p>
<p style="margin:0 0 10px;"><a href="https://www.elionmusic.com/lions" style="display:inline-block;background:rgba(37,99,235,0.15);color:#1d4ed8;border:2px solid #2563eb;padding:14px 28px;text-decoration:none;border-radius:999px;font-weight:700;font-size:14px;">Learn More About Lions</a></p>
<p style="margin:0;font-size:13px;color:#1d4ed8;font-style:italic;">P.S. 100+ songs live + Family Feud reach – we add you as a sponsor with a link. Your brand in front of people who pay attention.</p>
</div>
</div>
</div>`,
  },
  "elion-producers": {
    subject: "E Lion Music – Beat request for your beats",
    text: `Hi {{Name}},

E Lion would love to get exclusive access to your beats – and in return you get full credit on every release and across every platform (Spotify, Apple Music, Amazon, TikTok, Pandora, SoundCloud, Deezer, iHeart). Your name stays on the record; your sound gets in front of millions.

Why work with E Lion: 15+ years in music, 1,000+ performances, 10M+ YouTube views, Family Feud grand prize. His style is Holy Hip-Hop – Hawaiian and Hebrew fusion, high-energy, clean, broadcast-friendly. He's serious about quality and serious about giving producers their due. No ghost credits – your name on the liner and in the metadata, period.

Next step: If you're down to send beats for exclusive use, reply and we'll get into format, BPM range, and how you want to be credited. We're ready when you are.

Links: Full catalog https://www.elionmusic.com/rap/ | Family Feud: Grand Prize https://www.elionmusic.com/articles/hawaii-family-wins-grand-prize | Family Feud: Audition https://www.elionmusic.com/articles/hawaii-kai-family-feud-audition | Family Feud: Appearance https://www.elionmusic.com/articles/hawaii-kai-family-feud-appearance | Family Feud: Next Round https://www.elionmusic.com/articles/hawaii-family-moves-next-round | Bored City Interview https://www.elionmusic.com/articles/bored-city-interview-e-lion | Spotlight Interview https://www.elionmusic.com/articles/spotlight-interview-e-lion | TBK247 Island Roots https://www.elionmusic.com/articles/tbk247-island-roots-faith-healing-music | Zoho CRM https://www.elionmusic.com/articles/running-multiple-businesses-crm | Fatal House Fire https://www.elionmusic.com/articles/elion-fatal-house-fire | 93.9 The Beat https://www.elionmusic.com/articles/elion-radio-939 | 102.7 Radio https://www.elionmusic.com/articles/elion-radio-1027 | KHON2 Hurricane Iselle https://www.elionmusic.com/articles/hurricane-iselle-sale-day | PopCandies TV https://www.elionmusic.com/articles/popcandies-hollywood-club | E Lion Wiki https://www.elionmusic.com/wiki/ | Learn More About Lions https://www.elionmusic.com/lions | elionmusic.com https://www.elionmusic.com

We're here when you're ready.\nCoral Crown Solutions · coralcrowntechnologies@gmail.com · (808) 393-0153`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#fff7ed;border:2px solid #ea580c;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(234,88,12,0.24),0 10px 28px -8px rgba(0,0,0,0.1);">
<div style="background:linear-gradient(145deg,#ea580c 0%,#c2410c 50%,#9a3412 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #fb923c;text-shadow:0 1px 2px rgba(0,0,0,0.2);text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.9;">E Lion Music</p>
<h1 style="margin:0;font-size:26px;font-weight:800;letter-spacing:-0.03em;line-height:1.2;">Your beats. Full credit.</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">E Lion wants exclusive access to your beats – you get full credit on every release and every platform.</p>
</div>
<div style="padding:32px 28px;color:#9a3412;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#c2410c;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 24px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #fed7aa;padding-bottom:16px;">Hi {{Name}},</p>
<p style="margin:0 0 26px;font-size:15px;line-height:1.7;">E Lion would like <strong>exclusive access to your beats</strong> for his recordings. In exchange, <strong>your name is credited on all releases</strong> and across his networks – Spotify, Apple Music, Amazon Music, TikTok, Pandora, SoundCloud, Deezer, iHeartRadio. Your sound gets in front of millions; your name stays on the record.</p>
<p style="margin:28px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#c2410c;text-transform:uppercase;">Why work with E Lion</p>
<p style="margin:0 0 18px;font-size:14px;line-height:1.7;"><strong>15+ years</strong> in music, <strong>1,000+ performances</strong>, <strong>10M+ YouTube views</strong>, Family Feud grand prize winner. Style: Holy Hip-Hop – Hawaiian and Hebrew fusion, high-energy, clean, broadcast-friendly. He's serious about quality and serious about giving producers their due – no ghost credits.</p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#c2410c;text-transform:uppercase;">Family Feud articles</p>
<p style="margin:0 0 14px;font-size:14px;line-height:1.6;"><a href="https://www.elionmusic.com/articles/hawaii-family-wins-grand-prize" style="color:#c2410c;">Family Feud: Grand Prize</a> · <a href="https://www.elionmusic.com/articles/hawaii-kai-family-feud-audition" style="color:#c2410c;">Family Feud: Audition</a> · <a href="https://www.elionmusic.com/articles/hawaii-kai-family-feud-appearance" style="color:#c2410c;">Family Feud: Appearance</a> · <a href="https://www.elionmusic.com/articles/hawaii-family-moves-next-round" style="color:#c2410c;">Family Feud: Next Round</a></p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#c2410c;text-transform:uppercase;">Interviews & press</p>
<p style="margin:0 0 24px;font-size:14px;line-height:1.6;"><a href="https://www.elionmusic.com/articles/bored-city-interview-e-lion" style="color:#c2410c;">Bored City Interview</a> · <a href="https://www.elionmusic.com/articles/spotlight-interview-e-lion" style="color:#c2410c;">Spotlight Interview</a> · <a href="https://www.elionmusic.com/articles/tbk247-island-roots-faith-healing-music" style="color:#c2410c;">TBK247 Island Roots & Faith</a> · <a href="https://www.elionmusic.com/articles/running-multiple-businesses-crm" style="color:#c2410c;">Zoho CRM</a> · <a href="https://www.elionmusic.com/articles/elion-fatal-house-fire" style="color:#c2410c;">Fatal House Fire: A Turning Point</a> · <a href="https://www.elionmusic.com/articles/elion-radio-939" style="color:#c2410c;">93.9 The Beat Freestyle</a> · <a href="https://www.elionmusic.com/articles/elion-radio-1027" style="color:#c2410c;">102.7 Radio</a> · <a href="https://www.elionmusic.com/articles/hurricane-iselle-sale-day" style="color:#c2410c;">KHON2 Hurricane Iselle</a> · <a href="https://www.elionmusic.com/articles/popcandies-hollywood-club" style="color:#c2410c;">PopCandies TV</a> · <a href="https://www.elionmusic.com/wiki/" style="color:#c2410c;">E Lion Wiki</a></p>
<div style="background:linear-gradient(145deg,#ffedd5 0%,#fed7aa 100%);border:2px solid #ea580c;border-radius:18px;padding:24px 26px;margin:28px 0;box-shadow:0 4px 16px rgba(234,88,12,0.2);">
<p style="margin:0 0 14px;font-size:15px;color:#9a3412;line-height:1.55;"><strong>Next step:</strong> Reply if you're down to send beats for exclusive use. We'll get into format (WAV/MP3), BPM range, and how you want to be credited (liner notes, metadata, social tags). We're ready when you are – typically we respond within 24–48 hours and can send a short brief so you know the vibe we're going for.</p>
<p style="margin:0 0 12px;"><a href="https://www.elionmusic.com" style="display:inline-block;background:linear-gradient(145deg,#ea580c 0%,#c2410c 100%);color:#fff;padding:16px 32px;text-decoration:none;border-radius:999px;font-weight:700;font-size:15px;box-shadow:0 8px 24px -4px rgba(234,88,12,0.4);">elionmusic.com</a></p>
<p style="margin:0 0 10px;"><a href="https://www.elionmusic.com/lions" style="display:inline-block;background:rgba(234,88,12,0.15);color:#c2410c;border:2px solid #ea580c;padding:14px 28px;text-decoration:none;border-radius:999px;font-weight:700;font-size:14px;">Learn More About Lions</a></p>
<p style="margin:0;font-size:13px;color:#c2410c;font-style:italic;">P.S. Your name on every release – no ghost credits. We take producer credit seriously.</p>
</div>
</div>
</div>`,
  },
  "elion-venue-church": {
    subject: "E Lion – Worship, DJ & youth rap for your church",
    text: `Hi {{Name}},

We'd be honored to bring E Lion to your church – worshiping God through music that meets people where they are. He has worship songs and Holy Hip-Hop, and he can also DJ at one of your events or do a rap set for your youth – flexible to fit your service or conference.

Options: full concert (1hr+ of worship and Holy Hip-Hop plus speaking), keynote (15–45 min with music and meet & greet), youth night rap, or DJ set for a church event. P48X book and Prayer Authority app demos available. 1,000+ performances, Family Feud grand prize, Waikiki Shell and Blaisdell; performed at churches nationwide. Custom set list – you choose which songs fit.

Next step: Reply with your ideal date(s) and what you have in mind (worship set, youth rap, DJ, or concert). We'll send a set list and get down to details.

Links: Full catalog https://www.elionmusic.com/rap/ | Family Feud: Grand Prize https://www.elionmusic.com/articles/hawaii-family-wins-grand-prize | Family Feud: Audition https://www.elionmusic.com/articles/hawaii-kai-family-feud-audition | Family Feud: Appearance https://www.elionmusic.com/articles/hawaii-kai-family-feud-appearance | Family Feud: Next Round https://www.elionmusic.com/articles/hawaii-family-moves-next-round | Bored City Interview https://www.elionmusic.com/articles/bored-city-interview-e-lion | Spotlight Interview https://www.elionmusic.com/articles/spotlight-interview-e-lion | TBK247 Island Roots https://www.elionmusic.com/articles/tbk247-island-roots-faith-healing-music | Zoho CRM https://www.elionmusic.com/articles/running-multiple-businesses-crm | Fatal House Fire https://www.elionmusic.com/articles/elion-fatal-house-fire | 93.9 The Beat https://www.elionmusic.com/articles/elion-radio-939 | 102.7 Radio https://www.elionmusic.com/articles/elion-radio-1027 | KHON2 Hurricane Iselle https://www.elionmusic.com/articles/hurricane-iselle-sale-day | PopCandies TV https://www.elionmusic.com/articles/popcandies-hollywood-club | E Lion Wiki https://www.elionmusic.com/wiki/ | Learn More About Lions https://www.elionmusic.com/lions | elionmusic.com https://www.elionmusic.com

We're here when you're ready.\nCoral Crown Solutions · coralcrowntechnologies@gmail.com · (808) 393-0153`,
    html: `<div style="font-family:Georgia,serif;max-width:600px;margin:0 auto;background:#fffbeb;border:2px solid #b45309;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(180,83,9,0.22),0 10px 28px -8px rgba(0,0,0,0.1);">
<div style="background:linear-gradient(145deg,#b45309 0%,#92400e 50%,#78350f 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #f59e0b;text-shadow:0 1px 2px rgba(0,0,0,0.2);text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.9;">E Lion Music</p>
<h1 style="margin:0;font-size:26px;font-weight:800;letter-spacing:-0.03em;line-height:1.2;">Worship, DJ & youth rap for your church</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">Worship songs, Holy Hip-Hop, DJ at your event, or a rap set for your youth – flexible to fit your service.</p>
</div>
<div style="padding:32px 28px;color:#78350f;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#92400e;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 24px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #fde68a;padding-bottom:16px;">Hi {{Name}},</p>
<p style="margin:0 0 26px;font-size:15px;line-height:1.7;">E Lion would be honored to serve your church – <strong>worshiping God</strong> through music that meets people where they are. He has <strong>worship songs</strong> and Holy Hip-Hop, and can <strong>DJ at one of your events</strong> or do a <strong>rap set for your youth</strong>. Full concert, keynote (15–45 min), youth night, or DJ – you choose. P48X and Prayer Authority demos available.</p>
<p style="margin:28px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#92400e;text-transform:uppercase;">Why E Lion</p>
<p style="margin:0 0 18px;font-size:14px;line-height:1.7;"><strong>15+ years</strong> in ministry and music, <strong>1,000+ performances</strong>, <strong>10M+ YouTube views</strong>, Family Feud grand prize winner. Performed at Waikiki Shell, Blaisdell, HebrewFest, and churches nationwide. Custom set list – you choose which songs fit your service.</p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#92400e;text-transform:uppercase;">Family Feud articles</p>
<p style="margin:0 0 14px;font-size:14px;line-height:1.6;"><a href="https://www.elionmusic.com/articles/hawaii-family-wins-grand-prize" style="color:#92400e;">Family Feud: Grand Prize</a> · <a href="https://www.elionmusic.com/articles/hawaii-kai-family-feud-audition" style="color:#92400e;">Family Feud: Audition</a> · <a href="https://www.elionmusic.com/articles/hawaii-kai-family-feud-appearance" style="color:#92400e;">Family Feud: Appearance</a> · <a href="https://www.elionmusic.com/articles/hawaii-family-moves-next-round" style="color:#92400e;">Family Feud: Next Round</a></p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#92400e;text-transform:uppercase;">Interviews & press</p>
<p style="margin:0 0 18px;font-size:14px;line-height:1.6;"><a href="https://www.elionmusic.com/articles/bored-city-interview-e-lion" style="color:#92400e;">Bored City Interview</a> · <a href="https://www.elionmusic.com/articles/spotlight-interview-e-lion" style="color:#92400e;">Spotlight Interview</a> · <a href="https://www.elionmusic.com/articles/tbk247-island-roots-faith-healing-music" style="color:#92400e;">TBK247 Island Roots & Faith</a> · <a href="https://www.elionmusic.com/articles/running-multiple-businesses-crm" style="color:#92400e;">Zoho CRM</a> · <a href="https://www.elionmusic.com/articles/elion-fatal-house-fire" style="color:#92400e;">Fatal House Fire: A Turning Point</a> · <a href="https://www.elionmusic.com/articles/elion-radio-939" style="color:#92400e;">93.9 The Beat Freestyle</a> · <a href="https://www.elionmusic.com/articles/elion-radio-1027" style="color:#92400e;">102.7 Radio</a> · <a href="https://www.elionmusic.com/articles/hurricane-iselle-sale-day" style="color:#92400e;">KHON2 Hurricane Iselle</a> · <a href="https://www.elionmusic.com/articles/popcandies-hollywood-club" style="color:#92400e;">PopCandies TV</a> · <a href="https://www.elionmusic.com/wiki/" style="color:#92400e;">E Lion Wiki</a></p>
<div style="background:#fffbeb;border:2px solid #fde68a;border-radius:18px;padding:18px 20px;margin:0 auto 24px;max-width:520px;">
<p style="margin:0 0 10px;font-size:13px;line-height:1.6;color:#78350f;font-style:italic;">"Thank you for performing at the Movie Night event for New Hope. You're a blessing and I'm always here for you!" <strong style="font-style:normal;color:#92400e;">– Keola Richards (Leader, New Hope Christian Church)</strong></p>
<p style="margin:0;font-size:13px;line-height:1.6;color:#78350f;font-style:italic;">"I never really liked rap until I heard you rap, you're really good. I really believe in you, and I know that I'm not the only one. God's got your back!" <strong style="font-style:normal;color:#92400e;">– Thomas Amarino (President, Gideons Association of Hawaii)</strong></p>
</div>
<div style="background:linear-gradient(145deg,#fef3c7 0%,#fde68a 100%);border:2px solid #b45309;border-radius:18px;padding:24px 26px;margin:28px 0;box-shadow:0 4px 16px rgba(180,83,9,0.2);">
<p style="margin:0 0 14px;font-size:15px;color:#78350f;line-height:1.55;"><strong>Next step:</strong> Reply with your ideal date(s) and type of event (concert vs keynote). We'll send a set list, credentials, and get down to details – rate, rider, tech needs, and how we can serve your people. We typically respond within 24–48 hours. No obligation – let's see if we're a fit for your calendar.</p>
<p style="margin:0 0 12px;"><a href="https://www.elionmusic.com" style="display:inline-block;background:linear-gradient(145deg,#b45309 0%,#92400e 100%);color:#fff;padding:16px 32px;text-decoration:none;border-radius:999px;font-weight:700;font-size:15px;box-shadow:0 8px 24px -4px rgba(180,83,9,0.4);">elionmusic.com</a></p>
<p style="margin:0 0 10px;"><a href="https://www.elionmusic.com/lions" style="display:inline-block;background:rgba(180,83,9,0.2);color:#92400e;border:2px solid #b45309;padding:14px 28px;text-decoration:none;border-radius:999px;font-weight:700;font-size:14px;">Learn More About Lions</a></p>
<p style="margin:0;font-size:13px;color:#92400e;font-style:italic;">P.S. P48X book + Prayer Authority app demos – ministry and music in one package.</p>
</div>
</div>
</div>`,
  },
  "elion-venue-show": {
    subject: "E Lion – Perform at your venue (set list, fanbase, merch)",
    text: `Hi {{Name}},

E Lion is interested in performing at your venue. What you can expect: he'll invite his local fanbase and promote the event so people show up; we're happy to discuss tickets at the door and whether he can bring merch (shirts, sunglasses, hats, USBs, CDs). Full set list available – original Holy Hip-Hop, 1hr+ set with speaking and audience interaction. Custom set list to fit your night.

Why book E Lion: 15+ years, 1,000+ performances, 10M+ YouTube views, Family Feud grand prize. Performed at Waikiki Shell, Blaisdell, HebrewFest and venues across the US. You pick the songs; he brings the energy and the crowd.

Next step: Reply with your venue, date(s), and slot – and let us know your policy on door tickets and merch. We'll send a set list and get down to rider and rate.

Links: Full catalog https://www.elionmusic.com/rap/ | Family Feud: Grand Prize https://www.elionmusic.com/articles/hawaii-family-wins-grand-prize | Family Feud: Audition https://www.elionmusic.com/articles/hawaii-kai-family-feud-audition | Family Feud: Appearance https://www.elionmusic.com/articles/hawaii-kai-family-feud-appearance | Family Feud: Next Round https://www.elionmusic.com/articles/hawaii-family-moves-next-round | Bored City Interview https://www.elionmusic.com/articles/bored-city-interview-e-lion | Spotlight Interview https://www.elionmusic.com/articles/spotlight-interview-e-lion | TBK247 Island Roots https://www.elionmusic.com/articles/tbk247-island-roots-faith-healing-music | Zoho CRM https://www.elionmusic.com/articles/running-multiple-businesses-crm | Fatal House Fire https://www.elionmusic.com/articles/elion-fatal-house-fire | 93.9 The Beat https://www.elionmusic.com/articles/elion-radio-939 | 102.7 Radio https://www.elionmusic.com/articles/elion-radio-1027 | KHON2 Hurricane Iselle https://www.elionmusic.com/articles/hurricane-iselle-sale-day | PopCandies TV https://www.elionmusic.com/articles/popcandies-hollywood-club | E Lion Wiki https://www.elionmusic.com/wiki/ | Learn More About Lions https://www.elionmusic.com/lions | elionmusic.com https://www.elionmusic.com

We're here when you're ready.\nCoral Crown Solutions · coralcrowntechnologies@gmail.com · (808) 393-0153`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#fef2f2;border:2px solid #b91c1c;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(185,28,28,0.26),0 10px 28px -8px rgba(0,0,0,0.1);">
<div style="background:linear-gradient(145deg,#b91c1c 0%,#991b1b 50%,#7f1d1d 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #f87171;text-shadow:0 1px 2px rgba(0,0,0,0.2);text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.9;">E Lion Music</p>
<h1 style="margin:0;font-size:26px;font-weight:800;letter-spacing:-0.03em;line-height:1.2;">E Lion – Perform at your venue</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">Set list, local fanbase promo, door tickets &amp; merch – let's make it happen.</p>
</div>
<div style="padding:32px 28px;color:#7f1d1d;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#b91c1c;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 24px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #fecaca;padding-bottom:16px;">Hi {{Name}},</p>
<p style="margin:0 0 26px;font-size:15px;line-height:1.7;">E Lion is interested in <strong>performing at your venue</strong>. What you can expect: he'll <strong>invite his local fanbase</strong> and promote the event so people show up. We're happy to discuss <strong>tickets at the door</strong> and whether he can <strong>bring merch</strong> – shirts, sunglasses, hats, USBs, CDs. Full set list available; custom to fit your night (1hr+ original Holy Hip-Hop, speaking, audience interaction).</p>
<p style="margin:28px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#b91c1c;text-transform:uppercase;">Reach &amp; credentials</p>
<p style="margin:0 0 18px;font-size:14px;line-height:1.7;">An estimated <strong>115–145 million</strong> have seen his Family Feud grand prize run. <strong>15+ years</strong>, <strong>1,000+ performances</strong>, <strong>10M+ YouTube views</strong>. Waikiki Shell, Blaisdell, HebrewFest and venues nationwide. You pick the songs; he brings the energy and the crowd.</p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#b91c1c;text-transform:uppercase;">Family Feud articles</p>
<p style="margin:0 0 14px;font-size:14px;line-height:1.6;"><a href="https://www.elionmusic.com/articles/hawaii-family-wins-grand-prize" style="color:#b91c1c;">Family Feud: Grand Prize</a> · <a href="https://www.elionmusic.com/articles/hawaii-kai-family-feud-audition" style="color:#b91c1c;">Family Feud: Audition</a> · <a href="https://www.elionmusic.com/articles/hawaii-kai-family-feud-appearance" style="color:#b91c1c;">Family Feud: Appearance</a> · <a href="https://www.elionmusic.com/articles/hawaii-family-moves-next-round" style="color:#b91c1c;">Family Feud: Next Round</a></p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#b91c1c;text-transform:uppercase;">Interviews & press</p>
<p style="margin:0 0 24px;font-size:14px;line-height:1.6;"><a href="https://www.elionmusic.com/articles/bored-city-interview-e-lion" style="color:#b91c1c;">Bored City Interview</a> · <a href="https://www.elionmusic.com/articles/spotlight-interview-e-lion" style="color:#b91c1c;">Spotlight Interview</a> · <a href="https://www.elionmusic.com/articles/tbk247-island-roots-faith-healing-music" style="color:#b91c1c;">TBK247 Island Roots & Faith</a> · <a href="https://www.elionmusic.com/articles/running-multiple-businesses-crm" style="color:#b91c1c;">Zoho CRM</a> · <a href="https://www.elionmusic.com/articles/elion-fatal-house-fire" style="color:#b91c1c;">Fatal House Fire: A Turning Point</a> · <a href="https://www.elionmusic.com/articles/elion-radio-939" style="color:#b91c1c;">93.9 The Beat Freestyle</a> · <a href="https://www.elionmusic.com/articles/elion-radio-1027" style="color:#b91c1c;">102.7 Radio</a> · <a href="https://www.elionmusic.com/articles/hurricane-iselle-sale-day" style="color:#b91c1c;">KHON2 Hurricane Iselle</a> · <a href="https://www.elionmusic.com/articles/popcandies-hollywood-club" style="color:#b91c1c;">PopCandies TV</a> · <a href="https://www.elionmusic.com/wiki/" style="color:#b91c1c;">E Lion Wiki</a></p>
<div style="background:linear-gradient(145deg,#fee2e2 0%,#fecaca 100%);border:2px solid #b91c1c;border-radius:18px;padding:24px 26px;margin:28px 0;box-shadow:0 4px 16px rgba(185,28,28,0.2);">
<p style="margin:0 0 14px;font-size:15px;color:#7f1d1d;line-height:1.55;"><strong>Next step:</strong> Reply with your venue, date(s), and slot – and your policy on door tickets and merch. We'll send a set list and get down to rider and rate. Let's make it happen.</p>
<p style="margin:0 0 12px;"><a href="https://www.elionmusic.com" style="display:inline-block;background:linear-gradient(145deg,#b91c1c 0%,#991b1b 100%);color:#fff;padding:16px 32px;text-decoration:none;border-radius:999px;font-weight:700;font-size:15px;box-shadow:0 8px 24px -4px rgba(185,28,28,0.4);">elionmusic.com</a></p>
<p style="margin:0 0 10px;"><a href="https://www.elionmusic.com/lions" style="display:inline-block;background:rgba(185,28,28,0.15);color:#b91c1c;border:2px solid #b91c1c;padding:14px 28px;text-decoration:none;border-radius:999px;font-weight:700;font-size:14px;">Learn More About Lions</a></p>
<p style="margin:0;font-size:13px;color:#b91c1c;font-style:italic;">P.S. Door tickets &amp; merch (shirts, hats, USBs, CDs) – just ask.</p>
</div>
</div>
</div>`,
  },
  "elion-venue-major": {
    subject: "E Lion – Interested in opening for major artists at your venue",
    text: `Hi {{Name}},

E Lion is interested in opening for major artists at your venue. If you book Blaisdell, Waikiki Shell, Republik, or other stages that host national headliners – he'd love to be considered for opening slots. Full set, local draw, professional on rider and load-in.

Credentials: 15+ years, 1,000+ performances, 10M+ YouTube views, Family Feud grand prize. Already performed at Waikiki Shell and Blaisdell. Music on every major platform.

Next step: If you have (or expect) opening slots for local/regional artists, reply and we'll send credentials and a set list. We'll stay in touch for the right fit.

We're here when you're ready.\nCoral Crown Solutions · coralcrowntechnologies@gmail.com · (808) 393-0153`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#f0fdf4;border:2px solid #15803d;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(21,128,61,0.22),0 10px 28px -8px rgba(0,0,0,0.1);">
<div style="background:linear-gradient(145deg,#15803d 0%,#166534 50%,#14532d 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #86efac;text-shadow:0 1px 2px rgba(0,0,0,0.2);text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.9;">E Lion Music</p>
<h1 style="margin:0;font-size:26px;font-weight:800;letter-spacing:-0.03em;line-height:1.2;">Opening for major artists</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">Interested in opening slots at Blaisdell, Waikiki Shell, Republik &amp; stages that host national headliners.</p>
</div>
<div style="padding:32px 28px;color:#14532d;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#15803d;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 24px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #bbf7d0;padding-bottom:16px;">Hi {{Name}},</p>
<p style="margin:0 0 26px;font-size:15px;line-height:1.7;">E Lion is <strong>interested in opening for major artists</strong> at your venue. If you book Blaisdell, Waikiki Shell, Republik, or other stages that host national headliners – he'd love to be considered for opening slots. Full set, local draw, professional on rider and load-in.</p>
<p style="margin:28px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#15803d;text-transform:uppercase;">Credentials</p>
<p style="margin:0 0 18px;font-size:14px;line-height:1.7;"><strong>15+ years</strong>, <strong>1,000+ performances</strong>, <strong>10M+ YouTube views</strong>, Family Feud grand prize. Already performed at Waikiki Shell and Blaisdell. Music on every major platform.</p>
<div style="background:#dcfce7;border:2px solid #15803d;border-radius:18px;padding:24px 26px;margin:28px 0;box-shadow:0 4px 16px rgba(21,128,61,0.15);">
<p style="margin:0 0 14px;font-size:15px;color:#14532d;line-height:1.55;"><strong>Next step:</strong> If you have (or expect) opening slots for local/regional artists, reply and we'll send credentials and a set list. We'll stay in touch for the right fit.</p>
<p style="margin:0 0 12px;"><a href="https://www.elionmusic.com" style="display:inline-block;background:linear-gradient(145deg,#15803d 0%,#166534 100%);color:#fff;padding:16px 32px;text-decoration:none;border-radius:999px;font-weight:700;font-size:15px;box-shadow:0 8px 24px -4px rgba(21,128,61,0.4);">elionmusic.com</a></p>
<p style="margin:0;font-size:13px;color:#15803d;font-style:italic;">P.S. Your stage, his energy – ready when you have a slot.</p>
</div>
</div>
</div>`,
  },
  "elion-levelup": {
    subject: "E Lion – A&R / Industry pitch: 100+ songs, Family Feud winner, Hawaii → global (festivals, label, collabs)",
    text: `Hi {{Name}},

I'm E Lion – a Messianic rapper from Hawaii with 100+ songs out, Family Feud grand prize (2016), and a family I'm supporting with music (married, kid on the way). I'm reaching out because I want to do more: get funding to record in the studio, promote what I've got, get signed, work with major artists, get paid to perform at festivals, and break into a legit circuit. Hawaii's talent pool for management and promotion is slim; I want to expand globally and I'm looking for a hand.

Stats & links: An estimated 115–145 million viewers saw my Family Feud grand prize run (2016 – first Hawaiian family to win 5 in a row). 10M+ YouTube views, 1,000+ performances, 30K+ CDs sold hand-to-hand – see the zoomable mosaic and promo model testimonials at https://www.elionmusic.com/mosaic. Music on every major platform. I've been told I look like Justin Bieber more times than I can count; I'm super skilled at rapping and want to branch into other genres. I have a video guy in Hawaii and make new music all the time, including AI music (lyrics I write). Music videos: Judah's Tribe https://www.youtube.com/watch?v=8MfXAAdALAA | Eye of the Storm (AI) https://www.youtube.com/watch?v=2kDvBNKly5s.

Streaming: Spotify https://open.spotify.com/artist/2S3rAhbq65ECikmOW1k2EA | Apple Music https://music.apple.com/us/artist/e-lion/1111804063 | Pandora (E Lion) https://www.pandora.com/artist/e-lion/AR9vZJllkt3JmVq | Amazon Music https://www.amazon.com/music/player/artists/B01GOGAW4W/e-lion | TikTok https://www.tiktok.com/@elionreigns | SoundCloud https://soundcloud.com/elionrapmusic | Deezer https://www.deezer.com/us/artist/354652062 | iHeartRadio https://www.iheart.com/artist/e-lion-46608091/ | Full catalog https://www.elionmusic.com/rap/

Family Feud articles: Grand Prize https://www.elionmusic.com/articles/hawaii-family-wins-grand-prize | Audition https://www.elionmusic.com/articles/hawaii-kai-family-feud-audition | Appearance https://www.elionmusic.com/articles/hawaii-kai-family-feud-appearance | Next Round https://www.elionmusic.com/articles/hawaii-family-moves-next-round

Interviews & press: Bored City Interview https://www.elionmusic.com/articles/bored-city-interview-e-lion | Spotlight Interview https://www.elionmusic.com/articles/spotlight-interview-e-lion | TBK247 Island Roots https://www.elionmusic.com/articles/tbk247-island-roots-faith-healing-music | Zoho CRM https://www.elionmusic.com/articles/running-multiple-businesses-crm | Fatal House Fire https://www.elionmusic.com/articles/elion-fatal-house-fire | 93.9 The Beat https://www.elionmusic.com/articles/elion-radio-939 | 102.7 Radio https://www.elionmusic.com/articles/elion-radio-1027 | KHON2 Hurricane Iselle https://www.elionmusic.com/articles/hurricane-iselle-sale-day | PopCandies TV https://www.elionmusic.com/articles/popcandies-hollywood-club | E Lion Wiki https://www.elionmusic.com/wiki/ | Learn More About Lions https://www.elionmusic.com/lions | elionmusic.com https://www.elionmusic.com

I'm looking for: funding to record, promotion for existing releases, a record deal or distribution, collaborations with major artists, paid festival and concert slots, and management or mentorship to move forward. Whatever you can do – a reply, a call, or a next step – I'm ready.

elionmusic.com | coralcrowntechnologies@gmail.com | (808) 393-0153`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#f5f3ff;border:2px solid #7c3aed;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(124,58,237,0.28),0 10px 28px -8px rgba(0,0,0,0.1);">
<div style="background:linear-gradient(145deg,#7c3aed 0%,#5b21b6 50%,#4c1d95 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #a78bfa;text-shadow:0 1px 2px rgba(0,0,0,0.2);text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.9;">E Lion Music – A&R / Level Up</p>
<h1 style="margin:0;font-size:24px;font-weight:800;letter-spacing:-0.03em;line-height:1.2;">100+ songs. Family Feud winner. Hawaii → global.</h1>
<p style="margin:14px 0 0;font-size:14px;opacity:0.95;">Festivals, label, collabs, paid performances – I'm reaching out for a hand.</p>
</div>
<div style="padding:28px 26px;color:#4c1d95;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#6d28d9;text-transform:uppercase;">Hi {{Name}},</p>
<p style="margin:0 0 16px;font-size:15px;line-height:1.7;">I'm <strong>E Lion</strong> – a Messianic rapper from Hawaii. I won <strong>Family Feud's grand prize in 2016</strong> (first Hawaiian family to win 5 in a row – an estimated 115–145M viewers saw the run). I'm married with a family (and a kid on the way) I'm trying to support with music, and I've got <strong>100+ songs</strong> out. I'm living in Hawaii but I want to get out – I'm working on millions of streams, making AI music (lyrics I write), and I need help: <strong>funding to record in the studio</strong>, <strong>promotion</strong> for what I've got, <strong>getting signed</strong>, <strong>working with major artists</strong>, <strong>paid festival and concert slots</strong>, and getting into a legit circuit. Hawaii's talent pool for management and promotion is very low – I want to expand globally and I'm reaching out to see what you can do.</p>
<p style="margin:18px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#6d28d9;text-transform:uppercase;">Stats &amp; proof</p>
<p style="margin:0 0 12px;font-size:14px;line-height:1.65;"><strong>10M+ YouTube views</strong> · <strong>1,000+ performances</strong> · <strong>30K+ CDs sold</strong> hand-to-hand (zoomable mosaic + promo model testimonials at <a href="https://www.elionmusic.com/mosaic" style="color:#6d28d9;">elionmusic.com/mosaic</a>). I've been told I look like Justin Bieber more times than I can count; I'm super skilled at rapping and want to branch into other genres. I have a video guy in Hawaii and make new music all the time.</p>
<p style="margin:18px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#6d28d9;text-transform:uppercase;">Stream &amp; catalog</p>
<p style="margin:0 0 12px;font-size:14px;line-height:1.6;"><a href="https://open.spotify.com/artist/2S3rAhbq65ECikmOW1k2EA" style="color:#6d28d9;">Spotify</a> · <a href="https://music.apple.com/us/artist/e-lion/1111804063" style="color:#6d28d9;">Apple Music</a> · <a href="https://www.pandora.com/artist/e-lion/AR9vZJllkt3JmVq" style="color:#6d28d9;">Pandora (E Lion)</a> · <a href="https://www.amazon.com/music/player/artists/B01GOGAW4W/e-lion" style="color:#6d28d9;">Amazon Music</a> · <a href="https://www.tiktok.com/@elionreigns" style="color:#6d28d9;">TikTok</a> · <a href="https://soundcloud.com/elionrapmusic" style="color:#6d28d9;">SoundCloud</a> · <a href="https://www.deezer.com/us/artist/354652062" style="color:#6d28d9;">Deezer</a> · <a href="https://www.iheart.com/artist/e-lion-46608091/" style="color:#6d28d9;">iHeartRadio</a> · <a href="https://www.elionmusic.com/rap/" style="color:#6d28d9;">Full catalog</a></p>
<p style="margin:18px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#6d28d9;text-transform:uppercase;">Music videos</p>
<p style="margin:0 0 12px;font-size:14px;line-height:1.6;"><a href="https://www.youtube.com/watch?v=8MfXAAdALAA" style="color:#6d28d9;">Judah's Tribe</a> · <a href="https://www.youtube.com/watch?v=2kDvBNKly5s" style="color:#6d28d9;">Eye of the Storm (AI – lyrics by me)</a></p>
<p style="margin:18px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#6d28d9;text-transform:uppercase;">Family Feud articles</p>
<p style="margin:0 0 14px;font-size:14px;line-height:1.6;"><a href="https://www.elionmusic.com/articles/hawaii-family-wins-grand-prize" style="color:#6d28d9;">Family Feud: Grand Prize</a> · <a href="https://www.elionmusic.com/articles/hawaii-kai-family-feud-audition" style="color:#6d28d9;">Family Feud: Audition</a> · <a href="https://www.elionmusic.com/articles/hawaii-kai-family-feud-appearance" style="color:#6d28d9;">Family Feud: Appearance</a> · <a href="https://www.elionmusic.com/articles/hawaii-family-moves-next-round" style="color:#6d28d9;">Family Feud: Next Round</a></p>
<p style="margin:18px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#6d28d9;text-transform:uppercase;">Interviews &amp; press</p>
<p style="margin:0 0 16px;font-size:14px;line-height:1.6;"><a href="https://www.elionmusic.com/articles/bored-city-interview-e-lion" style="color:#6d28d9;">Bored City Interview</a> · <a href="https://www.elionmusic.com/articles/spotlight-interview-e-lion" style="color:#6d28d9;">Spotlight Interview</a> · <a href="https://www.elionmusic.com/articles/tbk247-island-roots-faith-healing-music" style="color:#6d28d9;">TBK247 Island Roots &amp; Faith</a> · <a href="https://www.elionmusic.com/articles/running-multiple-businesses-crm" style="color:#6d28d9;">Zoho CRM</a> · <a href="https://www.elionmusic.com/articles/elion-fatal-house-fire" style="color:#6d28d9;">Fatal House Fire: A Turning Point</a> · <a href="https://www.elionmusic.com/articles/elion-radio-939" style="color:#6d28d9;">93.9 The Beat Freestyle</a> · <a href="https://www.elionmusic.com/articles/elion-radio-1027" style="color:#6d28d9;">102.7 Radio</a> · <a href="https://www.elionmusic.com/articles/hurricane-iselle-sale-day" style="color:#6d28d9;">KHON2 Hurricane Iselle</a> · <a href="https://www.elionmusic.com/articles/popcandies-hollywood-club" style="color:#6d28d9;">PopCandies TV</a> · <a href="https://www.elionmusic.com/wiki/" style="color:#6d28d9;">E Lion Wiki</a></p>
<div style="background:linear-gradient(145deg,#ede9fe 0%,#ddd6fe 100%);border:2px solid #7c3aed;border-radius:16px;padding:22px 24px;margin:20px 0;box-shadow:0 4px 16px rgba(124,58,237,0.2);">
<p style="margin:0 0 10px;font-size:15px;color:#4c1d95;line-height:1.55;"><strong>What I'm looking for:</strong> Funding to record · Promotion for existing releases · Record deal or distribution · Collaborations with major artists · Paid festival &amp; concert slots · Management or mentorship. I have a video guy in Hawaii and make new music all the time – I just need a hand moving forward to all I can be.</p>
<p style="margin:16px 0 10px;"><a href="https://www.elionmusic.com" style="display:inline-block;background:linear-gradient(145deg,#7c3aed 0%,#5b21b6 100%);color:#fff;padding:14px 28px;text-decoration:none;border-radius:999px;font-weight:700;font-size:14px;">elionmusic.com</a></p>
<p style="margin:0 0 10px;"><a href="https://www.elionmusic.com/lions" style="display:inline-block;background:rgba(124,58,237,0.2);color:#6d28d9;border:2px solid #7c3aed;padding:12px 24px;text-decoration:none;border-radius:999px;font-weight:700;font-size:14px;">Learn More About Lions</a></p>
<p style="margin:0;font-size:13px;color:#6d28d9;">Reply to this email or call (808) 393-0153 – coralcrowntechnologies@gmail.com. Whatever you can do, I'm ready.</p>
</div>
</div>
</div>`,
  },
  "elion-leaders": {
    subject: "Pastors/leaders: HOPE Weekends and P48X and 100+ songs (I’ll tailor a setlist for your dates)",
    text: `Hi {{Name}},

I hope you're doing well. I’m reaching out with a ministry update as Eric Hans Schaefer / E Lion.

Quick update: Today I’m releasing and serving as E Lion with 100+ songs out on major platforms on my own. My P48X book is live (audiobook too), and I released my memoir preview “Christ, My Best Friend” on YouTube while I prepare the official rollout. Years ago I performed with The Highway Band; what you’d book now is E Lion solo with this full catalog.

Book links:
- Apple Books: https://books.apple.com/us/book/p48x/id6746675717
- Barnes & Noble: https://www.barnesandnoble.com/w/p48x-eric-schaefer/1147510577?ean=2940181543621
- Smashwords: https://www.smashwords.com/books/view/1780908
- Kobo eBook: https://www.kobo.com/us/en/ebook/p48x

Audiobook links:
- Kobo audiobook: https://www.kobo.com/us/en/audiobook/p48x-extreme-spiritual-fitness?sId=cc5e8a83-bdfa-48d0-ab84-3060a079e42b&ssId=jkhyG7sQSLoPfjDtXgmYj&cPos=1
- Storytel: https://www.storytel.com/tv/books/p48x-extreme-spiritual-fitness-your-guide-to-complete-spiritual-health-13769448
- Apple Books audiobook: https://books.apple.com/us/audiobook/p48x-extreme-spiritual-fitness-your-guide-to-complete/id1885081198?uo=4

P48X app and Google Calendar demo:
- How to set up your daily P48X reflection schedule with Google Calendar: https://www.youtube.com/watch?v=tvY4niTN4jA

Music and media:
- Main site: https://www.elionmusic.com
- Press kit: https://www.elionmusic.com/presskit/
- Player: https://www.elionmusic.com/player/
- Song promos: https://www.elionmusic.com/promo/
- Spotify: https://open.spotify.com/artist/2S3rAhbq65ECikmOW1k2EA
- Apple Music: https://music.apple.com/us/artist/e-lion/1111804063
- Pandora: https://www.pandora.com/station/play/193699866101160467
- Family Feud compilation: https://www.youtube.com/watch?v=_zEtolAmKmI
- Throwback (Highway Band era): HebrewFest https://www.youtube.com/watch?v=zz0oX6FIcPU&t=22s
- Throwback: Campfire after HebrewFest https://www.youtube.com/watch?v=GbOQlyGjh04
- Christ, My Best Friend (memoir preview): https://www.youtube.com/watch?v=bi8JI4A4lcY

Israel appearances (highlights):
- LIVE in Jerusalem (Old City): https://www.youtube.com/watch?v=7vYZRiulzHo
- Leonardo Club in Tiberias: https://www.youtube.com/watch?v=4lKsLd9D11k&t=16s
- LIVE in Tel Aviv (Mike’s Place): https://www.youtube.com/watch?v=sN67fJEhhOI&t=7s
- Snow Ball Dream (Jerusalem): https://www.youtube.com/watch?v=H1ue2MCDGmg
- Peace in the Middle East: https://www.youtube.com/watch?v=g6GB_KzQZII
- Abraham: https://www.youtube.com/watch?v=I6QTXH1-ffc
- LIVE at Elli’s (Haifa): https://www.youtube.com/watch?v=ci_NsMejsYM
- Windows Freestyle (Jerusalem): https://www.youtube.com/watch?v=0RwB6cXkJ-A
- Shaloha from Jerusalem: https://www.youtube.com/watch?v=urBRI8N9z-Q
- Adios en el Ciqar: https://www.youtube.com/watch?v=JB6fgkBmt_8
- Pure Pressure Band: https://www.youtube.com/watch?v=9H_yrYzDlqU&t=30s

Family moments:
- My sister Amber recently had a baby (my niece Blair). Here’s me rapping at Amber and Brett’s wedding: https://www.youtube.com/watch?v=32Ky2qZkmnw

Prayer Authority and ministry tools:
- PrayerAuthority: https://www.prayerauthority.com
- Register: https://www.prayerauthority.com/prayers/register.php
- Prophetic timeline: https://www.prayerauthority.com/prophecy/
- SOAP Journal: https://www.prayerauthority.com/journal/
- Urim & Thummim: https://www.prayerauthority.com/prayers/urim2.php
- Belief Window: https://www.prayerauthority.com/belief/
- Spiritual Vitamins: https://www.prayerauthority.com/vitamins/
- Battle Sword: https://www.prayerauthority.com/battlesword/
- David vs Goliath game: https://www.prayerauthority.com/prayers/games/davidvsgoliath/
- David vs Giants sequel: https://prayerauthority.com/prayers/games/davidvsgoliath/level2/index.html

I'm also encouraging believers to join HOPE Weekends:
H.O.P.E. = Hospitals · Orphanages · Prisons · Elderly homes — a simple rhythm of showing up for the overlooked, one weekend at a time.
https://www.prayerauthority.com/hope/
Hospital freestyle video: https://www.youtube.com/watch?v=lRd5l_xwPnM

Encouragement I’m passing along: Joshua 8:1 — "Do not be afraid; do not be discouraged." I’d be grateful if you’d pray, connect, and share these tools with anyone who needs them.

If this resonates with your church or organization, I'd love to serve your people. I can bring:
- A full concert experience (1 hour+ of original Holy Hip-Hop) with short speaking moments between songs
- A keynote/testimony night (15–45 minutes) with music woven throughout
- A P48X table and meet & greet / book signing
- A PrayerAuthority QR sign-up station and a short demo so people leave with tools, not just inspiration

If you want the fastest next step, reply with your venue and date(s). I’ll send 3 setlist options plus a simple “how this lands” plan (P48X, PrayerAuthority, and HOPE Weekends) that fits your people.

I am sending this because I would love to speak at your event about my book P48X, perform new music, share my testimony, and walk your people through the spiritual tech tools and community I built at PrayerAuthority.com. Hawaii is a small place and this would mean a lot to me. If you are not the right contact, would you please refer me to someone on the mainland who brings in paid speakers for faith-based events?

All of my songs are ready for you to choose from. What kind of gathering are you planning, and what do you want people to walk out feeling—comforted, challenged, hopeful, fired up? If you want a different vibe, I can also DJ my catalog on a Bumpboxx. Or, if you want something more teaching-focused, I can speak from P48X and connect it to PrayerAuthority tools and HOPE Weekends in a way that gives people actionable next steps.

Setlist planning:
- Player: https://www.elionmusic.com/player/
- Promos: https://www.elionmusic.com/promo/
- Press kit: https://www.elionmusic.com/presskit/

Quick-share links for your following:
- Quick social post (X): https://twitter.com/intent/tweet?text=Check%20out%20Eric%20Hans%20Schaefer%27s%20new%20book%20P48X%2C%20the%20audiobook%2C%20and%20Prayer%20Authority%20tools%20for%20believers.%20Book%3A%20https%3A%2F%2Fbooks.apple.com%2Fus%2Fbook%2Fp48x%2Fid6746675717%20Audiobook%3A%20https%3A%2F%2Fbooks.apple.com%2Fus%2Faudiobook%2Fp48x-extreme-spiritual-fitness-your-guide-to-complete%2Fid1885081198%3Fuo%3D4%20Join%3A%20https%3A%2F%2Fwww.prayerauthority.com%2Fprayers%2Fregister.php
- Quick social post (Facebook): https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fwww.prayerauthority.com%2Fprayers%2Fregister.php

Below the share buttons (HTML email shows screenshots):
- Prayer Authority Home Page: https://www.prayerauthority.com/
- SOAP Community Journal: https://www.prayerauthority.com/journal/
- Pandora (nearly 10k monthly listeners): https://www.pandora.com/station/play/193699866101160467
- YouTube — all releases (playlist): https://www.youtube.com/playlist?list=OLAK5uy_m0vsiscmOx4zis5TVf72yCTOD7hTJA010
- Music video (Judah’s Tribe): https://www.youtube.com/watch?v=8MfXAAdALAA

With gratitude,
Eric Hans Schaefer (E Lion)
elionmusic.com | elionreigns@gmail.com | (808) 393-0153`,
    html: `<div style="font-family:sans-serif;max-width:620px;margin:0 auto;background:#f8fafc;border:2px solid #1d4ed8;border-radius:24px;overflow:hidden;box-shadow:0 18px 44px -18px rgba(30,58,138,0.28),0 8px 22px -8px rgba(0,0,0,0.08);">
<div style="background:linear-gradient(145deg,#1e3a8a 0%,#1d4ed8 50%,#3b82f6 100%);color:#fff;padding:30px 26px;border-bottom:4px solid #93c5fd;text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;opacity:0.95;">Eric Hans Schaefer update</p>
<h1 style="margin:0;font-size:24px;font-weight:900;letter-spacing:-0.02em;line-height:1.25;">Leadership Brief: P48X, PrayerAuthority, HOPE Weekends, and event partnership options</h1>
<p style="margin:12px 0 0;font-size:14px;opacity:0.95;">A professional overview for pastors and organizational leaders.</p>
</div>
<div style="padding:26px 24px;color:#0f172a;line-height:1.65;font-size:14px;">
<p style="margin:0 0 14px;">Hi {{Name}},</p>
<p style="margin:0 0 14px;">I’m reaching out with a ministry update as <strong>Eric Hans Schaefer (E Lion)</strong>. Today I’m releasing and serving under the <strong>E Lion</strong> name with <strong>100+ songs</strong> out on major platforms on my own—the <strong>P48X</strong> book (and audiobook), plus a growing suite of Prayer Authority tools that help believers build a real devotional life. (Years ago I performed with <strong>The Highway Band</strong>; what you’ll book now is <strong>E Lion</strong> as a solo artist with this full catalog.)</p>

<div style="margin:18px 0 18px;border-radius:18px;border:2px solid #93c5fd;background:linear-gradient(145deg,rgba(29,78,216,0.10) 0%,rgba(59,130,246,0.10) 100%);padding:16px 16px;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;color:#1d4ed8;">Quick reply</p>
<p style="margin:0 0 12px;font-size:14px;line-height:1.55;color:#0f172a;">What venue are you planning, and what date(s) are you considering? Reply with those details, and I will send 3 setlist options plus a simple plan to connect P48X and PrayerAuthority for your group.</p>
<p style="margin:0 0 8px;text-align:center;">
<a href="mailto:elionreigns@gmail.com?subject=E%20Lion%20%E2%80%93%20Setlist%20and%20event%20dates" style="display:inline-block;background:#0f172a;color:#fff;padding:10px 16px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;">Reply with venue and date(s)</a>
</p>
</div>
<p style="margin:0 0 12px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#1d4ed8;text-transform:uppercase;">P48X (Philippians 4:8 Expounded)</p>
<p style="margin:0 0 12px;font-size:14px;line-height:1.65;">In a world that constantly shifts and sways, are you searching for an unshakable foundation? <strong>P48X</strong> is a life-changing journey through the virtues of Philippians 4:8: <strong>Purity, Truth, Praiseworthy, Wholesome, Excellence, Admirable, Peace, Honorable,</strong> and <strong>Lovely</strong>. It is more than a book—it is a challenge to reflect God’s character in every facet of life, with practical tools to help you live it out.</p>
<p style="margin:0 0 14px;line-height:1.65;text-align:center;"><a href="https://www.prayerauthority.com/prayers/p48x.php" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;">Official P48X page</a> <span style="font-size:13px;color:#475569;">(overview and reflections)</span></p>
<p style="margin:0 0 12px;"><img src="https://www.coralcrownsolutions.com/promo/p48x-cover.png" alt="P48X by Eric Hans Schaefer book cover" width="560" style="display:block;max-width:100%;height:auto;border-radius:14px;border:1px solid #bfdbfe;margin:0 auto;" /></p>
<p style="margin:0 0 12px;"><a href="https://www.elionmusic.com/presskit/" style="display:inline-block;text-decoration:none;line-height:0;border-radius:14px;"><img src="https://www.coralcrownsolutions.com/promo/elionmusic-press-kit.jpg" alt="E Lion Music press kit image" width="560" style="display:block;max-width:100%;height:auto;border-radius:14px;border:1px solid #bfdbfe;margin:0 auto;" /></a></p>
<p style="margin:0 0 12px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#1d4ed8;text-transform:uppercase;">Book links</p>
<p style="margin:0 0 12px;text-align:center;line-height:1.9;">
<a href="https://books.apple.com/us/book/p48x/id6746675717" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Apple Books</a>
<a href="https://www.barnesandnoble.com/w/p48x-eric-schaefer/1147510577?ean=2940181543621" style="display:inline-block;background:#2563eb;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Barnes &amp; Noble</a>
<a href="https://www.smashwords.com/books/view/1780908" style="display:inline-block;background:#1e40af;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Smashwords</a>
<a href="https://www.kobo.com/us/en/ebook/p48x" style="display:inline-block;background:#0f172a;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Kobo eBook</a>
</p>
<p style="margin:0 0 12px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#1d4ed8;text-transform:uppercase;">Audiobook links</p>
<p style="margin:0 0 12px;text-align:center;line-height:1.9;">
<a href="https://www.kobo.com/us/en/audiobook/p48x-extreme-spiritual-fitness?sId=cc5e8a83-bdfa-48d0-ab84-3060a079e42b&ssId=jkhyG7sQSLoPfjDtXgmYj&cPos=1" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Kobo audiobook</a>
<a href="https://www.storytel.com/tv/books/p48x-extreme-spiritual-fitness-your-guide-to-complete-spiritual-health-13769448" style="display:inline-block;background:#1e40af;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Storytel</a>
<a href="https://books.apple.com/us/audiobook/p48x-extreme-spiritual-fitness-your-guide-to-complete/id1885081198?uo=4" style="display:inline-block;background:#0f172a;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Apple audiobook</a>
</p>
<p style="margin:0 0 12px;text-align:center;"><a href="https://www.youtube.com/watch?v=tvY4niTN4jA" style="display:inline-block;background:rgba(29,78,216,0.12);color:#1e40af;border:2px solid #1d4ed8;padding:10px 18px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;">Watch: How to set up P48X with Google Calendar</a></p>
<p style="margin:0 0 12px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#1d4ed8;text-transform:uppercase;">Music and media</p>
<p style="margin:0 0 12px;text-align:center;line-height:1.9;"><a href="https://www.elionmusic.com" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">elionmusic.com</a> <a href="https://www.elionmusic.com/presskit/" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Press kit</a> <a href="https://www.elionmusic.com/player/" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Player</a> <a href="https://www.elionmusic.com/promo/" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Song promos</a> <a href="https://open.spotify.com/artist/2S3rAhbq65ECikmOW1k2EA" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Spotify</a> <a href="https://music.apple.com/us/artist/e-lion/1111804063" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Apple Music</a> <a href="https://www.pandora.com/station/play/193699866101160467" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Pandora</a> <a href="https://www.youtube.com/watch?v=_zEtolAmKmI" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Family Feud</a></p>
<p style="margin:0 0 12px;font-size:14px;line-height:1.7;">With 100+ songs across major platforms, I can tailor what your people hear: a high-energy DJ-style set, a worship-leaning moment, or a prophetic rap flow with short speaking in between. Tell me your theme and I’ll guide you to the best-fit tracks.</p>
<div style="margin:16px 0 16px;border-radius:18px;border:1px solid rgba(29,78,216,0.25);background:#eff6ff;padding:14px 14px;">
<p style="margin:0 0 6px;font-size:11px;font-weight:900;letter-spacing:0.18em;text-transform:uppercase;color:#1e40af;">Why E Lion?</p>
<p style="margin:0 0 10px;font-size:14px;line-height:1.7;">E Lion is not just another Christian rapper—he’s a <strong>prophetic voice</strong> with a proven track record of drawing crowds and building bridges across cultures (Hawaiian, Hebrew, and Hip-Hop). Over the years I’ve carried this message from churches and conferences to street corners and international travel—always aiming for the same outcome: people leaving with <strong>hope, courage, and next steps</strong>.</p>
<p style="margin:0 0 10px;font-size:14px;line-height:1.7;"><strong>Track record snapshot:</strong> 15+ years · 1,000+ performances · 10M+ YouTube views · 30K+ CDs sold · 34 countries traveled.</p>
<p style="margin:0 0 10px;font-size:14px;line-height:1.7;"><strong>National exposure:</strong> In 2016 my family became the <strong>first Hawaiian family</strong> to compete on Family Feud and we <strong>won 5 consecutive episodes</strong>, including Fast Money twice and the grand-prize vehicle—with a comeback win from a <strong>216–0 deficit</strong> in sudden death. Those grand-prize episodes rerun heavily; the estimated reach is <strong>115–145M unique viewers</strong> over time.</p>
<p style="margin:0;font-size:14px;line-height:1.7;">If you’re planning an event, would you rather book someone who can hold a room for an hour and leave people changed—or someone who only “fills a slot”? If you reply with your venue and dates, I’ll tailor 3 setlist options and a simple plan for your people.</p>
</div>
<p style="margin:0 0 12px;line-height:1.65;">Throwback clips (The Highway Band era—several years ago):</p>
<p style="margin:0 0 12px;text-align:center;line-height:1.9;"><a href="https://www.youtube.com/watch?v=zz0oX6FIcPU&t=22s" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">HebrewFest</a> <a href="https://www.youtube.com/watch?v=GbOQlyGjh04" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Campfire after show</a></p>
<p style="margin:0 0 12px;text-align:center;"><a href="https://www.youtube.com/watch?v=bi8JI4A4lcY" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;">Christ, My Best Friend</a> <span style="font-size:13px;color:#475569;">(memoir preview)</span></p>
<p style="margin:0 0 12px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#1d4ed8;text-transform:uppercase;">Israel appearances (highlights)</p>
<p style="margin:0 0 10px;font-size:14px;line-height:1.7;">
<a href="https://www.youtube.com/watch?v=7vYZRiulzHo" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:800;font-size:12px;margin:0 6px 8px 0;">LIVE in Jerusalem (Old City)</a><br/>
<a href="https://www.youtube.com/watch?v=4lKsLd9D11k&t=16s" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:800;font-size:12px;margin:0 6px 8px 0;">Leonardo Club in Tiberias</a><br/>
<a href="https://www.youtube.com/watch?v=sN67fJEhhOI&t=7s" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:800;font-size:12px;margin:0 6px 8px 0;">LIVE in Tel Aviv (Mike’s Place)</a>
</p>
<p style="margin:0 0 10px;font-size:14px;line-height:1.7;">
<a href="https://www.youtube.com/watch?v=H1ue2MCDGmg" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:800;font-size:12px;margin:0 6px 8px 0;">Snow Ball Dream (Jerusalem)</a><br/>
<a href="https://www.youtube.com/watch?v=g6GB_KzQZII" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:800;font-size:12px;margin:0 6px 8px 0;">Peace in the Middle East</a><br/>
<a href="https://www.youtube.com/watch?v=I6QTXH1-ffc" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:800;font-size:12px;margin:0 6px 8px 0;">Abraham</a>
</p>
<p style="margin:0 0 12px;font-size:14px;line-height:1.7;">
<a href="https://www.youtube.com/watch?v=ci_NsMejsYM" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:800;font-size:12px;margin:0 6px 8px 0;">LIVE at Elli’s (Haifa)</a><br/>
<a href="https://www.youtube.com/watch?v=0RwB6cXkJ-A" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:800;font-size:12px;margin:0 6px 8px 0;">Windows Freestyle (Jerusalem)</a><br/>
<a href="https://www.youtube.com/watch?v=urBRI8N9z-Q" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:800;font-size:12px;margin:0 6px 8px 0;">Shaloha from Jerusalem</a> · <a href="https://www.youtube.com/watch?v=JB6fgkBmt_8" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:800;font-size:12px;margin:0 6px 8px 0;">Adios en el Ciqar</a> · <a href="https://www.youtube.com/watch?v=9H_yrYzDlqU&t=30s" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:800;font-size:12px;margin:0 6px 8px 0;">Pure Pressure Band</a>
</p>
<p style="margin:0 0 12px;">Family moment: my sister Amber recently had a baby (my niece Blair). Here’s me rapping at Amber and Brett’s wedding:</p>
<p style="margin:0 0 12px;text-align:center;"><a href="https://www.youtube.com/watch?v=32Ky2qZkmnw" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;">Amber wedding rap</a></p>
<p style="margin:0 0 12px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#1d4ed8;text-transform:uppercase;">Prayer Authority</p>
<p style="margin:0 0 12px;text-align:center;line-height:1.9;"><a href="https://www.prayerauthority.com" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Main site</a> <a href="https://www.prayerauthority.com/prophecy/" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Prophecy</a> <a href="https://www.prayerauthority.com/journal/" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">SOAP Journal</a> <a href="https://www.prayerauthority.com/prayers/urim2.php" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Urim &amp; Thummim</a> <a href="https://www.prayerauthority.com/belief/" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Belief Window</a> <a href="https://www.prayerauthority.com/vitamins/" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Vitamins</a> <a href="https://www.prayerauthority.com/battlesword/" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Battle Sword</a></p>
<p style="margin:0 0 12px;text-align:center;line-height:1.9;">Games: <a href="https://www.prayerauthority.com/prayers/games/davidvsgoliath/" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">David vs Goliath</a> <a href="https://prayerauthority.com/prayers/games/davidvsgoliath/level2/index.html" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Sequel</a></p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#1d4ed8;text-transform:uppercase;">SOAP Journal (for groups &amp; gatherings)</p>
<p style="margin:0 0 12px;font-size:14px;line-height:1.7;">The <strong>SOAP Journal</strong> on Prayer Authority walks people through <strong>Scripture, Observation, Application, and Prayer</strong>—a repeatable rhythm anyone can use at home. As a leader, you can point your small groups, Sunday classes, or men’s/women’s gatherings to one shared passage for the week, ask everyone to complete a SOAP entry before you meet, and use those reflections as natural discussion starters—no extra curriculum required.</p>
<p style="margin:0 0 12px;text-align:center;"><a href="https://www.prayerauthority.com/journal/" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;">SOAP Journal</a></p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#1d4ed8;text-transform:uppercase;">HOPE Weekends (love with your shoes on)</p>
<p style="margin:0 0 12px;font-size:14px;line-height:1.7;">I’ve been encouraging believers to adopt a simple rhythm called <strong>H.O.P.E.</strong>: <strong>Hospitals · Orphanages · Prisons · Elderly homes</strong>. It isn’t “a program with a clipboard”—it’s a sustainable commitment to show up, face-to-face, for people who feel forgotten.</p>
<p style="margin:0 0 12px;font-size:14px;line-height:1.7;"><strong>How your church can participate:</strong> mention HOPE from the platform and in your bulletin or app; pick one pillar per month (or quarter) and coordinate a small team; connect existing mercy ministries to the same language so stories compound; partner with another congregation to cover more ground; and start with one visit everyone can picture—then build a monthly rhythm your people can sustain.</p>
<p style="margin:0 0 12px;line-height:1.8;text-align:center;"><a href="https://www.prayerauthority.com/hope/" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">HOPE Weekends</a> <a href="https://www.youtube.com/watch?v=lRd5l_xwPnM" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Hospital freestyle</a></p>
<p style="margin:0 0 14px;line-height:1.7;">If you’re leading a church, school, or organization: what would it look like to invite your people into one measurable act of mercy per week—something sustainable that builds faith, courage, and community?</p>
<p style="margin:0 0 16px;line-height:1.7;">Thank you for reading. A verse I’m leaning on (Joshua 8:1): <strong>“Do not be afraid; do not be discouraged.”</strong></p>
<p style="margin:0 0 12px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#1d4ed8;text-transform:uppercase;">Available for your venue / church</p>
<p style="margin:0 0 12px;">From the press kit, I can bring a <strong>full concert experience</strong> (1 hour+ of original music with short speaking moments), a <strong>conference keynote/testimony</strong> (15–45 minutes with music woven throughout), or <strong>collaboration/features</strong>. I can also bring a <strong>P48X table</strong>, run a <strong>PrayerAuthority QR sign-up</strong>, and do a short <strong>live demo</strong> so people leave with tools—prayer rhythms, journals, and next steps.</p>
<p style="margin:0 0 12px;">All of my songs are available for you to pick from. What kind of gathering are you planning, and what energy do you want people to leave with? If you want a DJ-style vibe, I can also run E Lion’s music on a Bumpboxx. If you’d rather do teaching, I can speak about my P48X book and audiobook and connect it directly to PrayerAuthority tools for your group.</p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#1d4ed8;text-transform:uppercase;">Setlist planning links</p>
<p style="margin:0 0 12px;text-align:center;line-height:1.9;"><a href="https://www.elionmusic.com/player/" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Player</a> <a href="https://www.elionmusic.com/promo/" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Promos</a> <a href="https://www.elionmusic.com/presskit/" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Press kit</a></p>
<p style="margin:0 0 14px;font-size:14px;line-height:1.7;">Preview the vibe in the player and promo links, then reply with your venue and dates—I'll tailor 3 setlist options that fit your people.</p>
<p style="margin:0 0 14px;font-size:14px;line-height:1.7;">I am sending this because I would love to speak at your event about my book P48X, perform new music, share my testimony, and walk your people through the spiritual tech tools and community I built at PrayerAuthority.com. Hawaii is a small place and this would mean a lot to me. If you are not the right contact, would you please refer me to someone on the mainland who brings in paid speakers for faith-based events?</p>
<p style="margin:0 0 16px;">If you'd like to share these resources with your church or community, I'd be grateful.</p>
<p style="margin:0 0 14px;text-align:center;line-height:1.9;"><a href="https://twitter.com/intent/tweet?text=Check%20out%20Eric%20Hans%20Schaefer%27s%20new%20book%20P48X%2C%20audiobook%2C%20and%20Prayer%20Authority%20tools.%20Book%3A%20https%3A%2F%2Fbooks.apple.com%2Fus%2Fbook%2Fp48x%2Fid6746675717%20Audiobook%3A%20https%3A%2F%2Fbooks.apple.com%2Fus%2Faudiobook%2Fp48x-extreme-spiritual-fitness-your-guide-to-complete%2Fid1885081198%3Fuo%3D4%20Join%3A%20https%3A%2F%2Fwww.prayerauthority.com%2Fprayers%2Fregister.php" style="display:inline-block;background:#0f172a;color:#fff;padding:10px 16px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 4px 8px 0;">Quick social post (X)</a> <a href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fwww.prayerauthority.com%2Fprayers%2Fregister.php" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 16px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 4px 8px 0;">Quick social post (Facebook)</a></p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#1d4ed8;text-transform:uppercase;">Prayer Authority Home Page</p>
<p style="margin:0 0 14px;"><a href="https://www.prayerauthority.com/" style="display:block;text-decoration:none;line-height:0;border-radius:14px;"><img src="https://www.coralcrownsolutions.com/promo/elion-story-5.png" alt="Prayer Authority home page" width="560" style="display:block;max-width:100%;height:auto;border-radius:14px;border:1px solid #bfdbfe;margin:0 auto;" /></a></p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#1d4ed8;text-transform:uppercase;">SOAP Community Journal</p>
<p style="margin:0 0 14px;"><a href="https://www.prayerauthority.com/journal/" style="display:block;text-decoration:none;line-height:0;border-radius:14px;"><img src="https://www.coralcrownsolutions.com/promo/elion-story-8.png" alt="SOAP Community Journal on Prayer Authority" width="560" style="display:block;max-width:100%;height:auto;border-radius:14px;border:1px solid #bfdbfe;margin:0 auto;" /></a></p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#1d4ed8;text-transform:uppercase;">Nearly 10k Monthly Listeners on Pandora</p>
<p style="margin:0 0 14px;"><a href="https://www.pandora.com/station/play/193699866101160467" style="display:block;text-decoration:none;line-height:0;border-radius:14px;"><img src="https://www.coralcrownsolutions.com/promo/elion-story-11.png" alt="E Lion on Pandora" width="560" style="display:block;max-width:100%;height:auto;border-radius:14px;border:1px solid #bfdbfe;margin:0 auto;" /></a></p>
<p style="margin:0 0 10px;font-size:14px;line-height:1.65;">Here’s my music on YouTube—full releases playlist and a recent video:</p>
<p style="margin:0 0 14px;text-align:center;line-height:1.9;"><a href="https://www.youtube.com/playlist?list=OLAK5uy_m0vsiscmOx4zis5TVf72yCTOD7hTJA010" style="display:inline-block;background:#dc2626;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 4px 8px 0;">YouTube: all releases</a> <a href="https://www.youtube.com/watch?v=8MfXAAdALAA" style="display:inline-block;background:#b91c1c;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 4px 8px 0;">Music video: Judah’s Tribe</a></p>
<p style="margin:0 0 14px;text-align:center;"><a href="https://www.prayerauthority.com/prayers/register.php" style="display:inline-block;background:linear-gradient(145deg,#1d4ed8 0%,#1e40af 100%);color:#fff;padding:10px 18px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;">Prayer Authority</a></p>
<p style="margin:0;text-align:center;font-size:13px;color:#334155;line-height:1.7;">Eric Hans Schaefer (E Lion)<br/><a href="https://www.elionmusic.com" style="display:inline-block;background:#1d4ed8;color:#fff;padding:8px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:8px 4px 0 0;">elionmusic.com</a> <a href="mailto:elionreigns@gmail.com" style="display:inline-block;background:#1d4ed8;color:#fff;padding:8px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:8px 4px 0 0;">Email</a><br/><span style="font-size:13px;">(808) 393-0153</span></p>
</div>
</div>`,
  },
  "elion-laymen": {
    subject: "A Personal Update: Look what I made for you (New Songs, P48X, and Prayer Authority)",
    text: `Hi {{Name}},

Hope you're doing well. I wanted to share a full personal newsletter update and invite you to see what I’ve been building lately.

I've now got 100+ songs out on major platforms as E Lion on my own, my P48X book is published, and the audiobook is out too. I also uploaded "Christ, My Best Friend" (my memoir) on YouTube for now while I finish the wider release. Years ago I played HebrewFest and a campfire set with The Highway Band (throwback clips in the HTML); today I’m releasing and performing as E Lion with this catalog, and I’ve been sharing older Israel-era footage too.

If you want the easiest next step, would you take this three-part path in order? First, buy P48X on Apple Books. Second, get the audiobook. Third, create your PrayerAuthority account so the tools are ready for you right away.

Main links:
- Website: https://www.elionmusic.com
- Press kit: https://www.elionmusic.com/presskit/
- Player: https://www.elionmusic.com/player/
- Song promos: https://www.elionmusic.com/promo/
- Spotify: https://open.spotify.com/artist/2S3rAhbq65ECikmOW1k2EA
- Apple Music artist page: https://music.apple.com/us/artist/e-lion/1111804063
- Pandora: https://www.pandora.com/station/play/193699866101160467
- Family Feud compilation: https://www.youtube.com/watch?v=_zEtolAmKmI
- Christ, My Best Friend (memoir preview): https://www.youtube.com/watch?v=bi8JI4A4lcY
- Throwback (Highway Band era): HebrewFest https://www.youtube.com/watch?v=zz0oX6FIcPU&t=22s
- Throwback: Campfire after HebrewFest https://www.youtube.com/watch?v=GbOQlyGjh04

Israel appearances (highlights):
- LIVE in Jerusalem (Old City): https://www.youtube.com/watch?v=7vYZRiulzHo
- Leonardo Club in Tiberias: https://www.youtube.com/watch?v=4lKsLd9D11k&t=16s
- LIVE in Tel Aviv (Mike’s Place): https://www.youtube.com/watch?v=sN67fJEhhOI&t=7s
- Snow Ball Dream (Jerusalem): https://www.youtube.com/watch?v=H1ue2MCDGmg
- Peace in the Middle East: https://www.youtube.com/watch?v=g6GB_KzQZII
- Abraham: https://www.youtube.com/watch?v=I6QTXH1-ffc
- LIVE at Elli’s (Haifa): https://www.youtube.com/watch?v=ci_NsMejsYM
- Windows Freestyle (Jerusalem): https://www.youtube.com/watch?v=0RwB6cXkJ-A
- Shaloha from Jerusalem: https://www.youtube.com/watch?v=urBRI8N9z-Q
- Adios en el Ciqar: https://www.youtube.com/watch?v=JB6fgkBmt_8
- Pure Pressure Band: https://www.youtube.com/watch?v=9H_yrYzDlqU&t=30s

Family moment video:
- Amber wedding rap (my sister Amber’s wedding): https://www.youtube.com/watch?v=32Ky2qZkmnw

P48X (Philippians 4:8 Expounded):
In a world that constantly shifts and sways, are you searching for an unshakable foundation? P48X is rooted in Philippians 4:8 and walks through nine anchor-virtues: Purity, Truth, Praiseworthy, Wholesome, Excellence, Admirable, Peace, Honorable, and Lovely.

Official P48X page (overview and reflections):
https://www.prayerauthority.com/prayers/p48x.php

P48X book links:
- Apple Books: https://books.apple.com/us/book/p48x/id6746675717
- Barnes & Noble: https://www.barnesandnoble.com/w/p48x-eric-schaefer/1147510577?ean=2940181543621
- Smashwords: https://www.smashwords.com/books/view/1780908
- Kobo eBook: https://www.kobo.com/us/en/ebook/p48x

P48X audiobook:
- Kobo: https://www.kobo.com/us/en/audiobook/p48x-extreme-spiritual-fitness?sId=cc5e8a83-bdfa-48d0-ab84-3060a079e42b&ssId=jkhyG7sQSLoPfjDtXgmYj&cPos=1
- Storytel: https://www.storytel.com/tv/books/p48x-extreme-spiritual-fitness-your-guide-to-complete-spiritual-health-13769448
- Apple Books audiobook: https://books.apple.com/us/audiobook/p48x-extreme-spiritual-fitness-your-guide-to-complete/id1885081198?uo=4

P48X app and Google Calendar demo:
- How to set up your daily P48X reflection schedule with Google Calendar: https://www.youtube.com/watch?v=tvY4niTN4jA

Prayer Authority tools I’m actively building and refining:
- Main site: https://www.prayerauthority.com
- Register: https://www.prayerauthority.com/prayers/register.php
- Prophecy timeline: https://www.prayerauthority.com/prophecy/
- SOAP Journal: https://www.prayerauthority.com/journal/
- Urim & Thummim: https://www.prayerauthority.com/prayers/urim2.php
- Belief Window: https://www.prayerauthority.com/belief/
- Spiritual Vitamins: https://www.prayerauthority.com/vitamins/
- Battle Sword: https://www.prayerauthority.com/battlesword/
- David vs Goliath game: https://www.prayerauthority.com/prayers/games/davidvsgoliath/

I’m encouraging believers to join HOPE Weekends (H.O.P.E.)—a simple rhythm of showing up where people are sick, alone, locked away, and forgotten.

H.O.P.E. pillars: Hospitals · Orphanages · Prisons · Elderly homes

Jesus ties mercy to Himself (Matthew 25:31–40), true religion shows up for the overlooked (James 1:27), and hope grows roots when we trust God (Jeremiah 17:7–8).

Start here: https://www.prayerauthority.com/hope/

Personal update: Ashley and I are preparing to try IVF soon. Family is close, we’re still meeting on Sundays, Stella the corgi is still the star, and by God’s grace I’m doing better than ever. My stepdaughter Olivia came out to visit, Bryson is doing well with school/training, and I’m continuing to build practical tools including Temple Transformation and PrayerAuthority apps.

Today's verse that encouraged me: Joshua 8:1 – "Do not be afraid; do not be discouraged."

Look what I made for you—New Songs, P48X, and Prayer Authority. Here’s the simplest path:
1) Buy P48X on Apple Books
2) Get the audiobook
3) Listen to “E Lion Radio” on Pandora (my station)
4) Follow my Spotify and Apple Music
5) Create your PrayerAuthority account (so the tools are ready for daily faith)
6) Share this with one friend who needs encouragement

Much love,
E Lion (Eric Hans Schaefer)
elionmusic.com | elionreigns@gmail.com | (808) 393-0153`,
    html: `<div style="font-family:sans-serif;max-width:620px;margin:0 auto;background:#fff7ed;border:2px solid #ea580c;border-radius:24px;overflow:hidden;box-shadow:0 18px 44px -18px rgba(194,65,12,0.28),0 8px 22px -8px rgba(0,0,0,0.08);">
<div style="background:linear-gradient(145deg,#0b1220 0%,#1d4ed8 55%,#0f3a8a 100%);color:#ffffff;padding:30px 26px;border-bottom:4px solid #93c5fd;text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:800;letter-spacing:0.16em;text-transform:uppercase;opacity:0.95;">Eric Hans Schaefer (E Lion) Newsletter</p>
<h1 style="margin:0;font-size:24px;font-weight:900;letter-spacing:-0.02em;line-height:1.25;text-transform:none;">A Personal Update<br/>Look what I made for you</h1>
<p style="margin:12px 0 0;font-size:14px;opacity:0.95;">New songs, P48X, and Prayer Authority (plus HOPE Weekends and practical next steps).</p>
</div>
<div style="padding:26px 24px;color:#431407;line-height:1.65;font-size:14px;">
<p style="margin:0 0 14px;">Hi {{Name}},</p>
<p style="margin:0 0 14px;">Quick life update: I now have <strong>100+ songs</strong> out as <strong>E Lion</strong> on my own, the <strong>P48X book</strong> is published, the <strong>P48X audiobook</strong> is out, and I posted my memoir preview <strong>Christ, My Best Friend</strong> on YouTube. I’ve also been building tools on PrayerAuthority for believers who want to grow stronger in Scripture, prayer, and practical daily faith. (The HebrewFest clips below are a <strong>throwback</strong> to when I played with <strong>The Highway Band</strong>—that was years ago; today it’s me as E Lion with this catalog.)</p>

<div style="margin:18px 0 18px;border-radius:18px;border:2px solid rgba(194,65,12,0.25);background:linear-gradient(145deg,rgba(234,88,12,0.10) 0%,rgba(251,191,36,0.10) 100%);padding:16px 16px;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;color:#b45309;">Start here (60 seconds)</p>
<p style="margin:0 0 12px;font-size:14px;line-height:1.55;color:#431407;">If you want the easiest next step, would you take this three-part path? Buy P48X, then get the audiobook, then create your PrayerAuthority account so the tools are ready for you.</p>
<p style="margin:0 0 8px;text-align:center;line-height:1.9;">
<a href="https://books.apple.com/us/book/p48x/id6746675717" style="display:inline-block;background:#c2410c;color:#fff;padding:10px 16px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Buy P48X</a>
<a href="https://books.apple.com/us/audiobook/p48x-extreme-spiritual-fitness-your-guide-to-complete/id1885081198?uo=4" style="display:inline-block;background:#7c2d12;color:#fff;padding:10px 16px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Get audiobook</a>
</p>
<p style="margin:0;text-align:center;">
<a href="https://www.prayerauthority.com/prayers/register.php" style="display:inline-block;background:linear-gradient(145deg,#ea580c 0%,#c2410c 100%);color:#fff;padding:10px 18px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;">Prayer Authority</a>
</p>
</div>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#c2410c;text-transform:uppercase;">Music and media</p>
<p style="margin:0 0 12px;">
<a href="https://www.elionmusic.com" style="display:inline-block;background:#9a3412;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Main site</a>
<a href="https://www.elionmusic.com/presskit/" style="display:inline-block;background:#7c2d12;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Press kit</a>
<a href="https://www.elionmusic.com/player/" style="display:inline-block;background:#c2410c;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Player</a>
<a href="https://www.elionmusic.com/promo/" style="display:inline-block;background:#ea580c;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Song promos</a>
</p>
<p style="margin:0 0 12px;">
<a href="https://open.spotify.com/artist/2S3rAhbq65ECikmOW1k2EA" style="display:inline-block;background:#166534;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Spotify</a>
<a href="https://music.apple.com/us/artist/e-lion/1111804063" style="display:inline-block;background:#be185d;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Apple Music</a>
<a href="https://www.pandora.com/station/play/193699866101160467" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Pandora Radio</a>
</p>
<p style="margin:0 0 12px;">
<a href="https://www.youtube.com/watch?v=bi8JI4A4lcY" style="display:inline-block;background:#b45309;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Memoir preview</a>
<a href="https://www.youtube.com/watch?v=_zEtolAmKmI" style="display:inline-block;background:#9f1239;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Family Feud compilation</a>
</p>
<p style="margin:0 0 6px;font-size:13px;color:#7c2d12;">Throwback (Highway Band era):</p>
<p style="margin:0 0 12px;text-align:center;line-height:1.9;">
<a href="https://www.youtube.com/watch?v=zz0oX6FIcPU&t=22s" style="display:inline-block;background:#c2410c;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">HebrewFest</a>
<a href="https://www.youtube.com/watch?v=GbOQlyGjh04" style="display:inline-block;background:#7c2d12;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Campfire after show</a>
</p>
<p style="margin:0 0 12px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#c2410c;text-transform:uppercase;">Israel appearances (highlights)</p>
<p style="margin:0 0 10px;line-height:1.7;">
<a href="https://www.youtube.com/watch?v=7vYZRiulzHo" style="display:inline-block;background:#c2410c;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:800;font-size:12px;margin:0 6px 8px 0;">LIVE in Jerusalem (Old City)</a><br/>
<a href="https://www.youtube.com/watch?v=sN67fJEhhOI&t=7s" style="display:inline-block;background:#7c2d12;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:800;font-size:12px;margin:0 6px 8px 0;">LIVE in Tel Aviv (Mike’s Place)</a><br/>
<a href="https://www.youtube.com/watch?v=4lKsLd9D11k&t=16s" style="display:inline-block;background:#b45309;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:800;font-size:12px;margin:0 6px 8px 0;">Leonardo Club in Tiberias</a><br/>
</p>
<p style="margin:0 0 10px;line-height:1.7;">
<a href="https://www.youtube.com/watch?v=H1ue2MCDGmg" style="display:inline-block;background:#c2410c;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:800;font-size:12px;margin:0 6px 8px 0;">Snow Ball Dream (Jerusalem)</a><br/>
<a href="https://www.youtube.com/watch?v=g6GB_KzQZII" style="display:inline-block;background:#7c2d12;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:800;font-size:12px;margin:0 6px 8px 0;">Peace in the Middle East</a><br/>
<a href="https://www.youtube.com/watch?v=I6QTXH1-ffc" style="display:inline-block;background:#b45309;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:800;font-size:12px;margin:0 6px 8px 0;">Abraham</a><br/>
</p>
<p style="margin:0 0 12px;line-height:1.7;">
<a href="https://www.youtube.com/watch?v=ci_NsMejsYM" style="display:inline-block;background:#c2410c;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:800;font-size:12px;margin:0 6px 8px 0;">LIVE at Elli’s (Haifa)</a><br/>
<a href="https://www.youtube.com/watch?v=0RwB6cXkJ-A" style="display:inline-block;background:#7c2d12;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:800;font-size:12px;margin:0 6px 8px 0;">Windows Freestyle (Jerusalem)</a><br/>
<a href="https://www.youtube.com/watch?v=urBRI8N9z-Q" style="display:inline-block;background:#b45309;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:800;font-size:12px;margin:0 6px 8px 0;">Shaloha from Jerusalem</a><br/>
<a href="https://www.youtube.com/watch?v=JB6fgkBmt_8" style="display:inline-block;background:#c2410c;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:800;font-size:12px;margin:0 6px 8px 0;">Adios en el Ciqar</a><br/>
<a href="https://www.youtube.com/watch?v=9H_yrYzDlqU&t=30s" style="display:inline-block;background:#7c2d12;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:800;font-size:12px;margin:0 6px 8px 0;">Pure Pressure Band</a><br/>
</p>
<p style="margin:0 0 12px;">Family moment: my sister Amber recently had baby Blair (my niece). Here’s me rapping at Amber and Brett’s wedding:</p>
<p style="margin:0 0 12px;">
<a href="https://www.youtube.com/watch?v=32Ky2qZkmnw" style="display:inline-block;background:#c2410c;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:900;font-size:12px;margin:0 6px 8px 0;">Amber wedding rap</a>
</p>
<p style="margin:0 0 12px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#c2410c;text-transform:uppercase;">P48X (Philippians 4:8 Expounded)</p>
<p style="margin:0 0 12px;line-height:1.7;">P48X is rooted in Philippians 4:8 and walks through nine anchor-virtues (Purity, Truth, Praiseworthy, Wholesome, Excellence, Admirable, Peace, Honorable, Lovely). It’s a challenge to build an unshakable mind and spirit in a shifting world—practical, Scripture-grounded, and meant to be lived.</p>
<p style="margin:0 0 12px;"><a href="https://www.prayerauthority.com/prayers/p48x.php" style="display:inline-block;background:#c2410c;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:900;font-size:12px;">Official P48X page (overview and reflections)</a></p>
<p style="margin:0 0 12px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#c2410c;text-transform:uppercase;">P48X book and audiobook</p>
<p style="margin:0 0 12px;">
<a href="https://books.apple.com/us/book/p48x/id6746675717" style="display:inline-block;background:#c2410c;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:900;font-size:12px;margin:0 6px 8px 0;">Apple Books</a>
<a href="https://www.barnesandnoble.com/w/p48x-eric-schaefer/1147510577?ean=2940181543621" style="display:inline-block;background:#2563eb;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:900;font-size:12px;margin:0 6px 8px 0;">Barnes &amp; Noble</a>
<a href="https://www.smashwords.com/books/view/1780908" style="display:inline-block;background:#1e40af;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:900;font-size:12px;margin:0 6px 8px 0;">Smashwords</a>
<a href="https://www.kobo.com/us/en/ebook/p48x" style="display:inline-block;background:#0f172a;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:900;font-size:12px;margin:0 6px 8px 0;">Kobo eBook</a>
</p>
<p style="margin:0 0 12px;">
<a href="https://www.kobo.com/us/en/audiobook/p48x-extreme-spiritual-fitness?sId=cc5e8a83-bdfa-48d0-ab84-3060a079e42b&ssId=jkhyG7sQSLoPfjDtXgmYj&cPos=1" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:900;font-size:12px;margin:0 6px 8px 0;">Kobo audiobook</a>
<a href="https://www.storytel.com/tv/books/p48x-extreme-spiritual-fitness-your-guide-to-complete-spiritual-health-13769448" style="display:inline-block;background:#1e40af;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:900;font-size:12px;margin:0 6px 8px 0;">Storytel</a>
<a href="https://books.apple.com/us/audiobook/p48x-extreme-spiritual-fitness-your-guide-to-complete/id1885081198?uo=4" style="display:inline-block;background:#0f172a;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:900;font-size:12px;margin:0 6px 8px 0;">Apple Books audiobook</a>
</p>
<p style="margin:0 0 12px;text-align:center;"><a href="https://www.youtube.com/watch?v=tvY4niTN4jA" style="display:inline-block;background:rgba(234,88,12,0.15);color:#9a3412;border:2px solid #ea580c;padding:10px 18px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;">Watch: How to set up P48X with Google Calendar</a></p>
<p style="margin:0 0 12px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#c2410c;text-transform:uppercase;">Prayer Authority tools</p>
<p style="margin:0 0 12px;">
<a href="https://www.prayerauthority.com" style="display:inline-block;background:#9a3412;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Main site</a>
<a href="https://www.prayerauthority.com/prophecy/" style="display:inline-block;background:#7c2d12;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Prophetic timeline</a>
<a href="https://www.prayerauthority.com/journal/" style="display:inline-block;background:#c2410c;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">SOAP Journal</a>
<a href="https://www.prayerauthority.com/prayers/urim2.php" style="display:inline-block;background:#ea580c;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Urim &amp; Thummim</a>
<a href="https://www.prayerauthority.com/belief/" style="display:inline-block;background:#b45309;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Belief Window</a>
<a href="https://www.prayerauthority.com/vitamins/" style="display:inline-block;background:#92400e;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Spiritual Vitamins</a>
<a href="https://www.prayerauthority.com/battlesword/" style="display:inline-block;background:#78350f;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Battle Sword</a>
<a href="https://www.prayerauthority.com/prayers/games/davidvsgoliath/" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">David vs Goliath game</a>
</p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#c2410c;text-transform:uppercase;">HOPE Weekends (simple mercy rhythm)</p>
<p style="margin:0 0 12px;line-height:1.7;">I’m encouraging believers to adopt a simple rhythm called <strong>H.O.P.E.</strong>: <strong>Hospitals · Orphanages · Prisons · Elderly homes</strong>. It’s not a program—it’s humble, consistent, face-to-face mercy. Jesus ties love to Himself (Matthew 25:31–40), true religion shows up (James 1:27), and hope grows roots (Jeremiah 17:7–8).</p>
<p style="margin:0 0 14px;line-height:1.7;">
<a href="https://www.prayerauthority.com/hope/" style="display:inline-block;background:#c2410c;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:900;font-size:12px;margin:0 6px 8px 0;">Learn HOPE Weekends</a>
<a href="https://www.youtube.com/watch?v=lRd5l_xwPnM" style="display:inline-block;background:#7c2d12;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:900;font-size:12px;margin:0 6px 8px 0;">Hospital freestyle video</a>
</p>
<p style="margin:0 0 14px;">Personal note: Ashley and I are preparing to try IVF soon. Family is close, Stella is still the star, and God has kept us moving forward. Today's verse for me was Joshua 8:1 — <strong>"Do not be afraid; do not be discouraged."</strong></p>
<p style="margin:0 0 14px;">Look what I made for you—<strong>new songs</strong>, <strong>P48X</strong>, and <strong>Prayer Authority</strong>. If you want the simplest next step, grab P48X and the audiobook, then create your PrayerAuthority account so the tools are ready for you. If it encourages you, share this with one friend and follow me on Spotify and Apple Music.</p>
<p style="margin:0 0 14px;text-align:center;">
<a href="https://www.pandora.com/station/play/193699866101160467" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 16px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;">Listen on Pandora</a>
</p>
<p style="margin:0 0 10px;font-size:11px;font-weight:900;letter-spacing:0.14em;text-transform:uppercase;color:#c2410c;">All-new snapshots (photos and screenshots)</p>
<p style="margin:0 0 6px;font-size:11px;font-weight:900;letter-spacing:0.12em;text-transform:uppercase;color:#c2410c;">P48X Book (Apple Books)</p>
<p style="margin:0 0 12px;"><a href="https://books.apple.com/us/book/p48x/id6746675717" style="display:block;text-decoration:none;line-height:0;border-radius:14px;"><img src="https://www.coralcrownsolutions.com/promo/p48x-cover.png" alt="P48X by Eric Hans Schaefer book cover" width="560" style="display:block;max-width:100%;height:auto;border-radius:14px;border:1px solid #fed7aa;margin:0 auto;" /></a></p>
<p style="margin:0 0 6px;font-size:11px;font-weight:900;letter-spacing:0.12em;text-transform:uppercase;color:#c2410c;">E Lion Music (Press Kit)</p>
<p style="margin:0 0 12px;"><a href="https://www.elionmusic.com/presskit/" style="display:block;text-decoration:none;line-height:0;border-radius:14px;"><img src="https://www.coralcrownsolutions.com/promo/elionmusic-press-kit.jpg" alt="E Lion Music press kit image" width="560" style="display:block;max-width:100%;height:auto;border-radius:14px;border:1px solid #fed7aa;margin:0 auto;" /></a></p>
<p style="margin:0 0 6px;font-size:11px;font-weight:900;letter-spacing:0.12em;text-transform:uppercase;color:#c2410c;">My sister Amber and baby Blair</p>
<p style="margin:0 0 12px;"><a href="https://www.youtube.com/watch?v=32Ky2qZkmnw" style="display:block;text-decoration:none;line-height:0;border-radius:14px;"><img src="https://www.coralcrownsolutions.com/promo/elion-story-2.png" alt="Amber and baby Blair" width="560" style="display:block;max-width:100%;height:auto;border-radius:14px;border:1px solid #fed7aa;margin:0 auto;" /></a></p>
<p style="margin:0 0 6px;font-size:11px;font-weight:900;letter-spacing:0.12em;text-transform:uppercase;color:#c2410c;">Ashley and I and my Corgi Stella</p>
<p style="margin:0 0 12px;"><a href="https://www.elionmusic.com/" style="display:block;text-decoration:none;line-height:0;border-radius:14px;"><img src="https://www.coralcrownsolutions.com/promo/elion-story-3.png" alt="Ashley, Eric, and Stella the corgi" width="560" style="display:block;max-width:100%;height:auto;border-radius:14px;border:1px solid #fed7aa;margin:0 auto;" /></a></p>
<p style="margin:0 0 6px;font-size:11px;font-weight:900;letter-spacing:0.12em;text-transform:uppercase;color:#c2410c;">Marriage at Magic Island with Ashley and my immediate family</p>
<p style="margin:0 0 12px;"><a href="https://www.elionmusic.com/presskit/" style="display:block;text-decoration:none;line-height:0;border-radius:14px;"><img src="https://www.coralcrownsolutions.com/promo/elion-story-4.png" alt="Wedding photo at Magic Island with family" width="560" style="display:block;max-width:100%;height:auto;border-radius:14px;border:1px solid #fed7aa;margin:0 auto;" /></a></p>
<p style="margin:0 0 6px;font-size:11px;font-weight:900;letter-spacing:0.12em;text-transform:uppercase;color:#c2410c;">Prayer Authority (website)</p>
<p style="margin:0 0 12px;"><a href="https://www.prayerauthority.com/" style="display:block;text-decoration:none;line-height:0;border-radius:14px;"><img src="https://www.coralcrownsolutions.com/promo/elion-story-5.png" alt="Prayer Authority website screenshot" width="560" style="display:block;max-width:100%;height:auto;border-radius:14px;border:1px solid #fed7aa;margin:0 auto;" /></a></p>
<p style="margin:0 0 6px;font-size:11px;font-weight:900;letter-spacing:0.12em;text-transform:uppercase;color:#c2410c;">Local news before we flew out for Family Feud</p>
<p style="margin:0 0 12px;"><a href="https://www.youtube.com/watch?v=_zEtolAmKmI" style="display:block;text-decoration:none;line-height:0;border-radius:14px;"><img src="https://www.coralcrownsolutions.com/promo/elion-story-6.png" alt="Local news feature before Family Feud" width="560" style="display:block;max-width:100%;height:auto;border-radius:14px;border:1px solid #fed7aa;margin:0 auto;" /></a></p>
<p style="margin:0 0 6px;font-size:11px;font-weight:900;letter-spacing:0.12em;text-transform:uppercase;color:#c2410c;">Family winning Family Feud’s grand prize</p>
<p style="margin:0 0 12px;"><a href="https://www.youtube.com/watch?v=_zEtolAmKmI" style="display:block;text-decoration:none;line-height:0;border-radius:14px;"><img src="https://www.coralcrownsolutions.com/promo/elion-story-7.png" alt="Family Feud grand prize win" width="560" style="display:block;max-width:100%;height:auto;border-radius:14px;border:1px solid #fed7aa;margin:0 auto;" /></a></p>
<p style="margin:0 0 6px;font-size:11px;font-weight:900;letter-spacing:0.12em;text-transform:uppercase;color:#c2410c;">SOAP Journal (try it)</p>
<p style="margin:0 0 12px;"><a href="https://www.prayerauthority.com/journal/" style="display:block;text-decoration:none;line-height:0;border-radius:14px;"><img src="https://www.coralcrownsolutions.com/promo/elion-story-8.png" alt="SOAP Journal on Prayer Authority" width="560" style="display:block;max-width:100%;height:auto;border-radius:14px;border:1px solid #fed7aa;margin:0 auto;" /></a></p>
<p style="margin:0 0 6px;font-size:11px;font-weight:900;letter-spacing:0.12em;text-transform:uppercase;color:#c2410c;">David vs Goliath (game I built)</p>
<p style="margin:0 0 12px;"><a href="https://www.prayerauthority.com/prayers/games/davidvsgoliath/" style="display:block;text-decoration:none;line-height:0;border-radius:14px;"><img src="https://www.coralcrownsolutions.com/promo/elion-story-9.png" alt="David vs Goliath game" width="560" style="display:block;max-width:100%;height:auto;border-radius:14px;border:1px solid #fed7aa;margin:0 auto;" /></a></p>
<p style="margin:0 0 6px;font-size:11px;font-weight:900;letter-spacing:0.12em;text-transform:uppercase;color:#c2410c;">Spotify (E Lion)</p>
<p style="margin:0 0 12px;"><a href="https://open.spotify.com/artist/2S3rAhbq65ECikmOW1k2EA" style="display:block;text-decoration:none;line-height:0;border-radius:14px;"><img src="https://www.coralcrownsolutions.com/promo/elion-story-10.png" alt="E Lion on Spotify" width="560" style="display:block;max-width:100%;height:auto;border-radius:14px;border:1px solid #fed7aa;margin:0 auto;" /></a></p>
<p style="margin:0 0 6px;font-size:11px;font-weight:900;letter-spacing:0.12em;text-transform:uppercase;color:#c2410c;">Nearly 10k Monthly Listeners on Pandora</p>
<p style="margin:0 0 12px;"><a href="https://www.pandora.com/station/play/193699866101160467" style="display:block;text-decoration:none;line-height:0;border-radius:14px;"><img src="https://www.coralcrownsolutions.com/promo/elion-story-11.png" alt="E Lion Pandora channel screenshot" width="560" style="display:block;max-width:100%;height:auto;border-radius:14px;border:1px solid #fed7aa;margin:0 auto;" /></a></p>
<p style="margin:0 0 12px;text-align:center;line-height:1.9;"><a href="https://books.apple.com/us/book/p48x/id6746675717" style="display:inline-block;background:#c2410c;color:#fff;padding:10px 16px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 4px 8px 0;">Buy P48X</a> <a href="https://books.apple.com/us/audiobook/p48x-extreme-spiritual-fitness-your-guide-to-complete/id1885081198?uo=4" style="display:inline-block;background:#7c2d12;color:#fff;padding:10px 16px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 4px 8px 0;">Audiobook</a></p>
<p style="margin:0 0 12px;text-align:center;line-height:1.9;"><a href="https://open.spotify.com/artist/2S3rAhbq65ECikmOW1k2EA" style="display:inline-block;background:#166534;color:#fff;padding:10px 16px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 4px 8px 0;">Spotify</a> <a href="https://music.apple.com/us/artist/e-lion/1111804063" style="display:inline-block;background:#be185d;color:#fff;padding:10px 16px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 4px 8px 0;">Apple Music</a></p>
<p style="margin:0 0 14px;text-align:center;"><a href="https://www.prayerauthority.com/prayers/register.php" style="display:inline-block;background:linear-gradient(145deg,#ea580c 0%,#c2410c 100%);color:#fff;padding:10px 18px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;">Prayer Authority</a></p>
<p style="margin:0;text-align:center;font-size:13px;color:#7c2d12;line-height:1.7;">E Lion (Eric Hans Schaefer)<br/><a href="https://www.elionmusic.com" style="display:inline-block;background:#1d4ed8;color:#fff;padding:8px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:8px 4px 0 0;">elionmusic.com</a> <a href="mailto:elionreigns@gmail.com" style="display:inline-block;background:#7c2d12;color:#fff;padding:8px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:8px 4px 0 0;">elionreigns@gmail.com</a><br/><span style="font-size:13px;">(808) 393-0153</span></p>
</div>
</div>`,
  },
  "elion-products-programs": {
    subject: "E Lion – Creator partnership: I promote your mic / AI / camera / drone brand on my channel (100+ songs, Family Feud)",
    text: `Hi {{Name}},

I'm E Lion – Holy Hip-Hop from Hawaii. I'm reaching out because your company fits exactly what I use (or want to use) to level up as a solo artist: AI-assisted recording tools, pro mics & preamps, studio hardware, cinema cameras, and follow-me drones – gear that lets one person emulate a full studio + music video crew.

My YouTube channel is https://www.youtube.com/@elionreigns – I have 100+ songs and videos up there and I want to bring more attention to the channel by honestly featuring brands and products I believe in. In exchange, I'm looking for product sends, program/membership access, or store credit – and clarity on how much time or credit you can offer.

Credibility snapshot: Family Feud grand prize (2016 – first Hawaiian family to win 5 in a row; an estimated 115–145M viewers saw the run). 10M+ YouTube views, 1,000+ live performances, 100+ songs on Spotify/Apple/Amazon/TikTok and more. Full catalog https://www.elionmusic.com/rap/

Family Feud articles: Grand Prize https://www.elionmusic.com/articles/hawaii-family-wins-grand-prize | Audition https://www.elionmusic.com/articles/hawaii-kai-family-feud-audition | Appearance https://www.elionmusic.com/articles/hawaii-kai-family-feud-appearance | Next Round https://www.elionmusic.com/articles/hawaii-family-moves-next-round

Music videos: Judah's Tribe https://www.youtube.com/watch?v=8MfXAAdALAA | Eye of the Storm (AI) https://www.youtube.com/watch?v=2kDvBNKly5s | Behind the Scenes of Shine https://www.youtube.com/watch?v=4Qqs7JSOHmA

Stream: Spotify https://open.spotify.com/artist/2S3rAhbq65ECikmOW1k2EA | Apple Music https://music.apple.com/us/artist/e-lion/1111804063 | TikTok https://www.tiktok.com/@elionreigns | Full catalog https://www.elionmusic.com/rap/

Please reply to coralcrowntechnologies@gmail.com with what you can offer (specific products, store credit amount, trial/membership length, or a call). I'll confirm how I'll feature you on YouTube, in descriptions, and across my socials.

Coral Crown Solutions · coralcrowntechnologies@gmail.com · (808) 393-0153`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#ecfeff;border:2px solid #0891b2;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(8,145,178,0.25),0 10px 28px -8px rgba(0,0,0,0.1);">
<div style="background:linear-gradient(145deg,#0e7490 0%,#155e75 50%,#164e63 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #22d3ee;text-shadow:0 1px 2px rgba(0,0,0,0.2);text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.95;">E Lion Music · Products &amp; programs</p>
<h1 style="margin:0;font-size:24px;font-weight:800;letter-spacing:-0.02em;line-height:1.2;">Let's partner: I promote your brand – you help with gear or credit</h1>
<p style="margin:14px 0 0;font-size:14px;opacity:0.95;">AI recording · mics &amp; preamps · studio gear · cinema cameras · follow drones – built for artists who film themselves.</p>
</div>
<div style="padding:28px 26px;color:#164e63;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#0891b2;text-transform:uppercase;">Hi {{Name}},</p>
<p style="margin:0 0 18px;font-size:15px;line-height:1.7;">I'm <strong>E Lion</strong> – a recording artist and rapper from Hawaii. I'm looking for partners whose <strong>AI software, microphones, preamps, studio equipment, cinema cameras, or follow-me drones</strong> help a solo creator look and sound like a full crew. I want to <strong>grow my YouTube channel</strong> (<a href="https://www.youtube.com/@elionreigns" style="color:#0e7490;">youtube.com/@elionreigns</a>) where I already have <strong>100+ songs and videos</strong> – and I'll <strong>feature your product honestly</strong> in exchange for <strong>gear, program access, membership, or store credit</strong>.</p>
<p style="margin:0 0 16px;font-size:14px;line-height:1.65;"><strong>What I'm hoping you'll reply with:</strong> what's available (SKU or bundle), how much <strong>store credit</strong> you can extend, or <strong>how long</strong> I can use your software/service – plus any creator-program terms you need me to follow.</p>
<div style="background:linear-gradient(145deg,#cffafe 0%,#a5f3fc 100%);border:2px solid #0891b2;border-radius:16px;padding:20px 22px;margin:20px 0;">
<p style="margin:0 0 12px;font-size:14px;color:#164e63;line-height:1.55;"><strong>Why this is real reach:</strong> I won <strong>Family Feud's grand prize</strong> (2016 – first Hawaiian family to win 5 in a row). An estimated <strong>115–145 million viewers</strong> saw that run. I have <strong>10M+ YouTube views</strong>, <strong>1,000+ live performances</strong>, and <strong>100+ songs</strong> across Spotify, Apple Music, Amazon, TikTok, and more. I also create with <strong>AI-assisted workflows</strong> (I write every lyric) and shoot content constantly – your gear or software would show up where fans actually watch.</p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.1em;color:#155e75;text-transform:uppercase;">YouTube &amp; releases</p>
<p style="margin:0 0 8px;font-size:14px;line-height:1.6;"><a href="https://www.youtube.com/@elionreigns" style="color:#0e7490;">youtube.com/@elionreigns</a> · <a href="https://www.youtube.com/@elionreigns/releases" style="color:#0e7490;">All releases</a></p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.1em;color:#155e75;text-transform:uppercase;">Sample music videos</p>
<p style="margin:0 0 12px;font-size:13px;line-height:1.6;"><a href="https://www.youtube.com/watch?v=8MfXAAdALAA" style="color:#0e7490;">Judah's Tribe</a> · <a href="https://www.youtube.com/watch?v=2kDvBNKly5s" style="color:#0e7490;">Eye of the Storm (AI)</a> · <a href="https://www.youtube.com/watch?v=4Qqs7JSOHmA" style="color:#0e7490;">Behind the Scenes of Shine</a></p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.1em;color:#155e75;text-transform:uppercase;">Family Feud (credibility)</p>
<p style="margin:0 0 12px;font-size:13px;line-height:1.6;"><a href="https://www.elionmusic.com/articles/hawaii-family-wins-grand-prize" style="color:#0e7490;">Grand Prize</a> · <a href="https://www.elionmusic.com/articles/hawaii-kai-family-feud-audition" style="color:#0e7490;">Audition</a> · <a href="https://www.elionmusic.com/articles/hawaii-kai-family-feud-appearance" style="color:#0e7490;">Appearance</a> · <a href="https://www.elionmusic.com/articles/hawaii-family-moves-next-round" style="color:#0e7490;">Next Round</a></p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.1em;color:#155e75;text-transform:uppercase;">Stream &amp; catalog</p>
<p style="margin:0;font-size:13px;line-height:1.6;"><a href="https://open.spotify.com/artist/2S3rAhbq65ECikmOW1k2EA" style="color:#0e7490;">Spotify</a> · <a href="https://music.apple.com/us/artist/e-lion/1111804063" style="color:#0e7490;">Apple Music</a> · <a href="https://www.tiktok.com/@elionreigns" style="color:#0e7490;">TikTok</a> · <a href="https://www.elionmusic.com/rap/" style="color:#0e7490;">elionmusic.com/rap</a> · <a href="https://www.elionmusic.com/mosaic" style="color:#0e7490;">Mosaic + testimonials</a></p>
</div>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#0891b2;text-transform:uppercase;">Interviews &amp; press (same as other E Lion pitches)</p>
<p style="margin:0 0 20px;font-size:12px;line-height:1.55;"><a href="https://www.elionmusic.com/articles/bored-city-interview-e-lion" style="color:#0e7490;">Bored City</a> · <a href="https://www.elionmusic.com/articles/spotlight-interview-e-lion" style="color:#0e7490;">Spotlight</a> · <a href="https://www.elionmusic.com/articles/tbk247-island-roots-faith-healing-music" style="color:#0e7490;">TBK247</a> · <a href="https://www.elionmusic.com/articles/elion-radio-939" style="color:#0e7490;">93.9 The Beat</a> · <a href="https://www.elionmusic.com/articles/elion-radio-1027" style="color:#0e7490;">102.7 Radio</a> · <a href="https://www.elionmusic.com/wiki/" style="color:#0e7490;">Wiki</a> · <a href="https://www.elionmusic.com/lions" style="color:#0e7490;">Lions</a></p>
<p style="margin:0 0 14px;"><a href="mailto:coralcrowntechnologies@gmail.com?subject=E%20Lion%20%E2%80%93%20creator%20partnership%20%2F%20gear%20or%20credit" style="display:inline-block;background:linear-gradient(145deg,#0891b2 0%,#0e7490 100%);color:#fff;padding:16px 32px;text-decoration:none;border-radius:999px;font-weight:800;font-size:15px;box-shadow:0 8px 24px -4px rgba(8,145,178,0.45);">Email me: coralcrowntechnologies@gmail.com</a></p>
<p style="margin:0 0 8px;font-size:13px;color:#164e63;">Or call/text <strong>(808) 393-0153</strong> – tell me what product, credit, or membership you can offer and I'll outline the promo.</p>
<p style="margin:0 0 20px;"><a href="https://www.elionmusic.com" style="display:inline-block;background:rgba(8,145,178,0.12);color:#0e7490;border:2px solid #0891b2;padding:12px 24px;text-decoration:none;border-radius:999px;font-weight:700;font-size:14px;">elionmusic.com</a></p>
</div>
</div>`,
  },
  "elion-epk": {
    subject: "E Lion — Electronic Press Kit",
    text: `E Lion (Eric Schaefer) — Recording Artist & Author, Honolulu HI

Christian Hip-Hop / Holy Hip-Hop. Grand-prize winner on Family Feud (2016), combined broadcast + press reach estimated at 115M+. 100+ original songs on every major platform, 10M+ combined YouTube views — built independently, without a label.

Bio: E Lion is an independent Christian hip-hop artist from Honolulu writing at the intersection of rap and melody. Over the past decade he has independently written, recorded, and released 100+ original songs, distributed via DistroKid and Landr. His story reached a national audience in 2016 when he won the grand prize on Family Feud. He has performed live at HebrewFest alongside the reggae band The Highway (10 songs), authored three books, and founded Prayer Authority. Now looking for a label partner.

Streaming: Spotify, Apple Music, Amazon Music, Pandora, TikTok, SoundCloud, Deezer, iHeartRadio.

Video & media: Family Feud grand-prize win — https://www.elionmusic.com/familyfeud | Press & articles — https://www.elionmusic.com/articles | HebrewFest live w/ The Highway — https://www.youtube.com/watch?v=zz0oX6FIcPU

Books: Christ Is My Best Friend (faith memoir/devotional, audiobook available) · P48X (Philippians 4:8, Expounded) · Stella the Cutest Corgi (children's book, audiobook available).

Beyond the music: Founder, Prayer Authority — a faith and prayer community platform.

Open to label partnership, sync, and management inquiries. Eric Schaefer (E Lion) — (808) 393-0153 — elionreigns@gmail.com — elionmusic.com`,
    html: `<div class="epk-wrap" style="max-width:720px;margin:0 auto;background:#ffffff;border-radius:20px;overflow:hidden;font-family:Georgia,'Times New Roman',serif;color:#17181c;box-shadow:0 20px 50px -15px rgba(20,20,20,0.15);">
<div class="epk-pad" style="padding:14px 26px;border-bottom:1px solid #e2e0da;display:flex;align-items:center;justify-content:space-between;font-family:'Helvetica Neue',Arial,sans-serif;">
<span style="font-weight:700;letter-spacing:0.08em;font-size:13px;text-transform:uppercase;">E <span style="color:#8a1f2b;">LION</span></span>
<span style="font-size:10.5px;letter-spacing:0.06em;text-transform:uppercase;color:#4a4b52;">Electronic Press Kit</span>
</div>
<div class="epk-pad" style="padding:34px 26px 20px;">
<p style="margin:0 0 12px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:12px;letter-spacing:0.14em;text-transform:uppercase;color:#8a1f2b;font-weight:700;">Christian Hip-Hop / Holy Hip-Hop</p>
<h1 style="margin:0 0 6px;font-size:38px;line-height:1.05;letter-spacing:-0.01em;">E Lion</h1>
<p style="margin:0 0 20px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:15px;color:#4a4b52;">Eric Schaefer &nbsp;•&nbsp; Recording Artist &amp; Author &nbsp;•&nbsp; Honolulu, HI</p>
<p style="margin:0;font-size:18px;line-height:1.45;max-width:60ch;">Grand-prize winner on <strong>Family Feud</strong> (2016), combined broadcast + press reach estimated at <strong style="color:#a9822f;">115M+</strong>. 100+ original songs across every major streaming platform, <strong style="color:#a9822f;">10M+</strong> combined YouTube views — built independently, without a label.</p>
</div>
<table class="epk-stat-cell" role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:6px 26px 8px;width:calc(100% - 52px);">
<tr>
<td class="epk-stat-cell" style="width:25%;text-align:center;padding:16px 6px;border:1px solid #e2e0da;font-family:'Helvetica Neue',Arial,sans-serif;"><div style="font-weight:800;font-size:20px;">115M+</div><div style="font-size:10px;letter-spacing:0.04em;text-transform:uppercase;color:#4a4b52;margin-top:4px;">Feud Reach</div></td>
<td class="epk-stat-cell" style="width:25%;text-align:center;padding:16px 6px;border:1px solid #e2e0da;font-family:'Helvetica Neue',Arial,sans-serif;"><div style="font-weight:800;font-size:20px;">100+</div><div style="font-size:10px;letter-spacing:0.04em;text-transform:uppercase;color:#4a4b52;margin-top:4px;">Original Songs</div></td>
<td class="epk-stat-cell" style="width:25%;text-align:center;padding:16px 6px;border:1px solid #e2e0da;font-family:'Helvetica Neue',Arial,sans-serif;"><div style="font-weight:800;font-size:20px;">10M+</div><div style="font-size:10px;letter-spacing:0.04em;text-transform:uppercase;color:#4a4b52;margin-top:4px;">YouTube Views</div></td>
<td class="epk-stat-cell" style="width:25%;text-align:center;padding:16px 6px;border:1px solid #e2e0da;font-family:'Helvetica Neue',Arial,sans-serif;"><div style="font-weight:800;font-size:20px;">3</div><div style="font-size:10px;letter-spacing:0.04em;text-transform:uppercase;color:#4a4b52;margin-top:4px;">Published Books</div></td>
</tr>
</table>
<div class="epk-pad" style="padding:22px 26px 8px;">
<h2 style="margin:0 0 14px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#4a4b52;font-weight:700;">Bio</h2>
<p style="margin:0 0 14px;font-size:16px;line-height:1.6;max-width:64ch;">E Lion (Eric Schaefer) is an independent Christian hip-hop artist from Honolulu, Hawaii, writing at the intersection of rap and melody — genre-blurring, built on an explicitly faith-centered foundation. Over the past decade he has independently written, recorded, and released 100+ original songs, distributed to every major platform through DistroKid and Landr.</p>
<p style="margin:0;font-size:16px;line-height:1.6;max-width:64ch;">His story reached a national audience in 2016 when he won the grand prize on Family Feud, a moment that put his music and testimony in front of a combined broadcast and press audience estimated at 115 million-plus. He has performed live at HebrewFest alongside the reggae band The Highway, contributing verses to ten of their songs, and has authored three books exploring faith, identity, and everyday joy. He also founded Prayer Authority, a faith and prayer community platform. E Lion is now looking for a label partner to help take the next step.</p>
</div>
<div class="epk-pad" style="padding:22px 26px 8px;">
<h2 style="margin:0 0 14px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#4a4b52;font-weight:700;">Streaming &amp; Distribution</h2>
<p style="margin:0;font-family:'Helvetica Neue',Arial,sans-serif;font-size:13px;color:#4a4b52;">Spotify &nbsp;·&nbsp; Apple Music &nbsp;·&nbsp; Amazon Music &nbsp;·&nbsp; Pandora &nbsp;·&nbsp; TikTok &nbsp;·&nbsp; SoundCloud &nbsp;·&nbsp; Deezer &nbsp;·&nbsp; iHeartRadio</p>
</div>
<div class="epk-pad" style="padding:22px 26px 8px;">
<h2 style="margin:0 0 14px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#4a4b52;font-weight:700;">Video &amp; Media</h2>
<p style="margin:0 0 10px;font-size:14.5px;line-height:1.7;"><a href="https://www.elionmusic.com/familyfeud" style="color:#8a1f2b;">Family Feud — Grand Prize Win (2016)</a> — broadcast segment &amp; national coverage</p>
<p style="margin:0 0 10px;font-size:14.5px;line-height:1.7;"><a href="https://www.elionmusic.com/articles" style="color:#8a1f2b;">Press Coverage &amp; Articles</a> — feature write-ups following the Family Feud win</p>
<p style="margin:0 0 10px;font-size:14.5px;line-height:1.7;"><a href="https://www.youtube.com/watch?v=zz0oX6FIcPU" style="color:#8a1f2b;">HebrewFest Live Performances w/ The Highway</a> — reggae-band collaboration, verses on 10 songs</p>
</div>
<div class="epk-pad" style="padding:22px 26px 8px;">
<h2 style="margin:0 0 14px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#4a4b52;font-weight:700;">Published Books</h2>
<p style="margin:0 0 8px;font-size:14.5px;line-height:1.6;"><strong>Christ Is My Best Friend</strong> — Faith memoir &amp; devotional. Available as an audiobook.</p>
<p style="margin:0 0 8px;font-size:14.5px;line-height:1.6;"><strong>P48X</strong> — Philippians 4:8, Expounded — a study on right thinking.</p>
<p style="margin:0;font-size:14.5px;line-height:1.6;"><strong>Stella the Cutest Corgi</strong> — Children's book, also available as an audiobook.</p>
</div>
<div class="epk-pad" style="padding:22px 26px;">
<div style="background:#f0e4e0;border-radius:10px;padding:18px;">
<p style="margin:0 0 4px;font-size:15px;font-weight:700;">Founder, Prayer Authority</p>
<p style="margin:0;font-size:14px;color:#4a4b52;">A faith and prayer community platform — reflecting the same conviction behind the music.</p>
</div>
</div>
<div class="epk-pad" style="padding:30px 26px 44px;text-align:center;">
<h2 style="margin:0 0 8px;font-size:26px;">Let's talk.</h2>
<p style="margin:0 0 20px;font-family:'Helvetica Neue',Arial,sans-serif;font-size:14px;color:#4a4b52;">Open to label partnership, sync, and management inquiries.</p>
<p style="margin:0 0 18px;"><a class="epk-btn" href="mailto:elionreigns@gmail.com?subject=E%20Lion%20-%20Label%20Inquiry" style="display:inline-block;font-family:'Helvetica Neue',Arial,sans-serif;font-weight:700;font-size:15px;color:#fff;background:#8a1f2b;padding:15px 34px;border-radius:999px;text-decoration:none;">Get In Touch</a></p>
<p style="margin:0;font-family:'Helvetica Neue',Arial,sans-serif;font-size:13px;color:#4a4b52;">Eric Schaefer (E Lion) &nbsp;·&nbsp; <a href="tel:+18083930153" style="color:#4a4b52;">(808) 393-0153</a> &nbsp;·&nbsp; <a href="mailto:elionreigns@gmail.com" style="color:#4a4b52;">elionreigns@gmail.com</a><br><a href="https://elionmusic.com" style="color:#4a4b52;">elionmusic.com</a></p>
</div>
<div class="epk-pad" style="padding:16px 26px;border-top:1px solid #e2e0da;text-align:center;font-family:'Helvetica Neue',Arial,sans-serif;font-size:10.5px;color:#4a4b52;letter-spacing:0.03em;">E LION MUSIC — ELECTRONIC PRESS KIT — 2026</div>
</div>`,
  },
  "elion-record-label-mainstream": {
    subject: "E Lion – 100+ songs live, Family Feud 115M+ saw, full catalog on YouTube – ready to talk (808) 393-0153",
    text: `Hi {{Name}},

I'm E Lion – an artist from Hawaii with 100+ songs on every major network (Spotify, Apple Music, Amazon, TikTok, Pandora, SoundCloud, Deezer, iHeart). Some tracks use AI production (Suno) but I write every lyric. I won Family Feud's grand prize in 2016 – first Hawaiian family to win 5 in a row – and an estimated 115–145 million people saw that run. I'm looking for a record label or partner to help me move forward in my music career: funding to record in proper studios, travel and perform at festivals and conferences, and get out of Hawaii into a real performing circuit.

Stats: 10M+ YouTube views, 1,000+ performances, 30K+ CDs sold hand-to-hand. I've been told I look like Justin Bieber; I can rap and want to branch into other genres. I have a video guy and make new music constantly. Watch Behind the Scenes of Shine (my music video): https://www.youtube.com/watch?v=4Qqs7JSOHmA

Streaming: Spotify https://open.spotify.com/artist/2S3rAhbq65ECikmOW1k2EA | Apple Music https://music.apple.com/us/artist/e-lion/1111804063 | Pandora https://www.pandora.com/artist/e-lion/AR9vZJllkt3JmVq | Amazon Music https://www.amazon.com/music/player/artists/B01GOGAW4W/e-lion | TikTok https://www.tiktok.com/@elionreigns | SoundCloud https://soundcloud.com/elionrapmusic | Deezer https://www.deezer.com/us/artist/354652062 | iHeartRadio https://www.iheart.com/artist/e-lion-46608091/ | Full catalog https://www.elionmusic.com/rap/

Family Feud: Grand Prize https://www.elionmusic.com/articles/hawaii-family-wins-grand-prize | Audition https://www.elionmusic.com/articles/hawaii-kai-family-feud-audition | Appearance https://www.elionmusic.com/articles/hawaii-kai-family-feud-appearance | Next Round https://www.elionmusic.com/articles/hawaii-family-moves-next-round

Interviews & press: Bored City https://www.elionmusic.com/articles/bored-city-interview-e-lion | Spotlight https://www.elionmusic.com/articles/spotlight-interview-e-lion | TBK247 https://www.elionmusic.com/articles/tbk247-island-roots-faith-healing-music | Zoho CRM https://www.elionmusic.com/articles/running-multiple-businesses-crm | Fatal House Fire https://www.elionmusic.com/articles/elion-fatal-house-fire | 93.9 The Beat https://www.elionmusic.com/articles/elion-radio-939 | 102.7 Radio https://www.elionmusic.com/articles/elion-radio-1027 | KHON2 Hurricane Iselle https://www.elionmusic.com/articles/hurricane-iselle-sale-day | PopCandies TV https://www.elionmusic.com/articles/popcandies-hollywood-club | E Lion Wiki https://www.elionmusic.com/wiki/ | Mosaic + testimonials https://www.elionmusic.com/mosaic | Learn More About Lions https://www.elionmusic.com/lions | elionmusic.com https://www.elionmusic.com

YouTube – my full released catalog (DistroKid & Landr): Playlist of all released songs https://www.youtube.com/playlist?list=OLAK5uy_m0vsiscmOx4zis5TVf72yCTOD7hTJA010 | All releases https://www.youtube.com/@elionreigns/releases

Music videos: Judah's Tribe (latest) https://www.youtube.com/watch?v=8MfXAAdALAA | Instead of 8 Mile this is the 808 Mile https://www.youtube.com/watch?v=KJmQ6O87Szw | Eye of the Storm (AI) https://www.youtube.com/watch?v=2kDvBNKly5s | Behind the Scenes of Shine https://www.youtube.com/watch?v=4Qqs7JSOHmA

My ask: I'm looking for funding to record, a record deal or distribution, collaborations, paid festival and conference slots, and management – so I can move forward in my career and get out of Hawaii into a performing circuit. If you're interested in talking about music and what's possible, call me: (808) 393-0153. I'm ready to talk.

elionmusic.com | coralcrowntechnologies@gmail.com | (808) 393-0153`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#fef3c7;border:2px solid #d97706;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(217,119,6,0.25),0 10px 28px -8px rgba(0,0,0,0.1);">
<div style="background:linear-gradient(145deg,#d97706 0%,#b45309 50%,#92400e 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #f59e0b;text-shadow:0 1px 2px rgba(0,0,0,0.2);text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.9;">E Lion Music – Record label (mainstream)</p>
<h1 style="margin:0;font-size:22px;font-weight:800;letter-spacing:-0.03em;line-height:1.2;">100+ songs on every network. Family Feud – 115M+ saw. I need a label.</h1>
<p style="margin:14px 0 0;font-size:14px;opacity:0.95;">Funding to record, travel, festivals & conferences – get me out of Hawaii.</p>
</div>
<div style="padding:28px 26px;color:#78350f;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#b45309;text-transform:uppercase;">Hi {{Name}},</p>
<p style="margin:0 0 16px;font-size:15px;line-height:1.7;">I'm <strong>E Lion</strong> – an artist from Hawaii with <strong>100+ songs on every major platform</strong> and a <strong>full YouTube catalog</strong> (DistroKid &amp; Landr). I write every lyric; some production uses Suno. I won <strong>Family Feud's grand prize</strong> (2016 – first Hawaiian family to win 5 in a row); <strong>115–145 million people</strong> saw that run. I'm ready to move forward: <strong>funding to record in proper studios</strong>, <strong>travel and festivals</strong>, and <strong>get out of Hawaii into a real performing circuit</strong>. If you're open to a conversation, <strong>call me: (808) 393-0153</strong> – I answer.</p>
<p style="margin:18px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#b45309;text-transform:uppercase;">Stats &amp; proof</p>
<p style="margin:0 0 12px;font-size:14px;line-height:1.65;"><strong>10M+ YouTube views</strong> · <strong>1,000+ performances</strong> · <strong>30K+ CDs sold</strong> hand-to-hand. Zoomable mosaic + testimonials: <a href="https://www.elionmusic.com/mosaic" style="color:#b45309;">elionmusic.com/mosaic</a>. I've been told I look like Justin Bieber; I can rap and want to branch into other genres. I have a video guy and make new music constantly.</p>
<p style="margin:18px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#b45309;text-transform:uppercase;">YouTube – full catalog &amp; videos</p>
<p style="margin:0 0 10px;font-size:14px;line-height:1.6;"><strong>All my released songs</strong> (DistroKid &amp; Landr): <a href="https://www.youtube.com/playlist?list=OLAK5uy_m0vsiscmOx4zis5TVf72yCTOD7hTJA010" style="color:#b45309;">Playlist – every release</a> · <a href="https://www.youtube.com/@elionreigns/releases" style="color:#b45309;">YouTube Releases</a></p>
<p style="margin:0 0 14px;font-size:14px;line-height:1.6;"><strong>Music videos:</strong> <a href="https://www.youtube.com/watch?v=8MfXAAdALAA" style="color:#b45309;">Judah's Tribe</a> (latest) · <a href="https://www.youtube.com/watch?v=KJmQ6O87Szw" style="color:#b45309;">Instead of 8 Mile this is the 808 Mile</a> · <a href="https://www.youtube.com/watch?v=4Qqs7JSOHmA" style="color:#b45309;">Behind the Scenes of Shine</a></p>
<p style="margin:18px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#b45309;text-transform:uppercase;">Watch first: Behind the Scenes of Shine</p>
<p style="margin:0 0 14px;font-size:14px;line-height:1.6;">Behind the scenes of my music video <strong>Shine</strong>: <a href="https://www.youtube.com/watch?v=4Qqs7JSOHmA" style="color:#b45309;">YouTube – Behind the Scenes of Shine</a></p>
<p style="margin:18px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#b45309;text-transform:uppercase;">Stream &amp; catalog</p>
<p style="margin:0 0 12px;font-size:14px;line-height:1.6;"><a href="https://open.spotify.com/artist/2S3rAhbq65ECikmOW1k2EA" style="color:#b45309;">Spotify</a> · <a href="https://music.apple.com/us/artist/e-lion/1111804063" style="color:#b45309;">Apple Music</a> · <a href="https://www.pandora.com/artist/e-lion/AR9vZJllkt3JmVq" style="color:#b45309;">Pandora</a> · <a href="https://www.amazon.com/music/player/artists/B01GOGAW4W/e-lion" style="color:#b45309;">Amazon Music</a> · <a href="https://www.tiktok.com/@elionreigns" style="color:#b45309;">TikTok</a> · <a href="https://soundcloud.com/elionrapmusic" style="color:#b45309;">SoundCloud</a> · <a href="https://www.deezer.com/us/artist/354652062" style="color:#b45309;">Deezer</a> · <a href="https://www.iheart.com/artist/e-lion-46608091/" style="color:#b45309;">iHeartRadio</a> · <a href="https://www.elionmusic.com/rap/" style="color:#b45309;">Full catalog</a></p>
<p style="margin:18px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#b45309;text-transform:uppercase;">Family Feud articles</p>
<p style="margin:0 0 14px;font-size:14px;line-height:1.6;"><a href="https://www.elionmusic.com/articles/hawaii-family-wins-grand-prize" style="color:#b45309;">Grand Prize</a> · <a href="https://www.elionmusic.com/articles/hawaii-kai-family-feud-audition" style="color:#b45309;">Audition</a> · <a href="https://www.elionmusic.com/articles/hawaii-kai-family-feud-appearance" style="color:#b45309;">Appearance</a> · <a href="https://www.elionmusic.com/articles/hawaii-family-moves-next-round" style="color:#b45309;">Next Round</a></p>
<p style="margin:18px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#b45309;text-transform:uppercase;">Interviews &amp; press</p>
<p style="margin:0 0 16px;font-size:14px;line-height:1.6;"><a href="https://www.elionmusic.com/articles/bored-city-interview-e-lion" style="color:#b45309;">Bored City</a> · <a href="https://www.elionmusic.com/articles/spotlight-interview-e-lion" style="color:#b45309;">Spotlight</a> · <a href="https://www.elionmusic.com/articles/tbk247-island-roots-faith-healing-music" style="color:#b45309;">TBK247</a> · <a href="https://www.elionmusic.com/articles/running-multiple-businesses-crm" style="color:#b45309;">Zoho CRM</a> · <a href="https://www.elionmusic.com/articles/elion-fatal-house-fire" style="color:#b45309;">Fatal House Fire</a> · <a href="https://www.elionmusic.com/articles/elion-radio-939" style="color:#b45309;">93.9 The Beat</a> · <a href="https://www.elionmusic.com/articles/elion-radio-1027" style="color:#b45309;">102.7 Radio</a> · <a href="https://www.elionmusic.com/articles/hurricane-iselle-sale-day" style="color:#b45309;">KHON2</a> · <a href="https://www.elionmusic.com/articles/popcandies-hollywood-club" style="color:#b45309;">PopCandies TV</a> · <a href="https://www.elionmusic.com/wiki/" style="color:#b45309;">E Lion Wiki</a></p>
<div style="background:linear-gradient(145deg,#fef3c7 0%,#fde68a 100%);border:2px solid #d97706;border-radius:16px;padding:22px 24px;margin:20px 0;box-shadow:0 4px 16px rgba(217,119,6,0.2);">
<p style="margin:0 0 12px;font-size:15px;color:#78350f;line-height:1.55;"><strong>My ask:</strong> Funding to record in proper studios · Travel &amp; perform at festivals and conferences · Record deal or distribution · Collaborations with major artists · Management – so I can move forward in my music career and get out of Hawaii into a real performing circuit.</p>
<p style="margin:16px 0 14px;font-size:16px;color:#78350f;line-height:1.5;"><strong>If you're interested in talking about music and how I can move forward – call me:</strong></p>
<p style="margin:0 0 16px;"><a href="tel:+18083930153" style="display:inline-block;background:linear-gradient(145deg,#d97706 0%,#b45309 100%);color:#fff;padding:16px 32px;text-decoration:none;border-radius:999px;font-weight:700;font-size:18px;">(808) 393-0153</a></p>
<p style="margin:0 0 8px;"><a href="https://www.youtube.com/playlist?list=OLAK5uy_m0vsiscmOx4zis5TVf72yCTOD7hTJA010" style="display:inline-block;background:rgba(217,119,6,0.2);color:#b45309;border:2px solid #d97706;padding:10px 20px;text-decoration:none;border-radius:999px;font-weight:700;font-size:13px;">YouTube: Full playlist (DistroKid &amp; Landr)</a></p>
<p style="margin:8px 0 8px;"><a href="https://www.youtube.com/watch?v=8MfXAAdALAA" style="display:inline-block;background:rgba(217,119,6,0.2);color:#b45309;border:2px solid #d97706;padding:10px 20px;text-decoration:none;border-radius:999px;font-weight:700;font-size:13px;">Judah's Tribe (latest video)</a> <a href="https://www.youtube.com/watch?v=KJmQ6O87Szw" style="display:inline-block;background:rgba(217,119,6,0.2);color:#b45309;border:2px solid #d97706;padding:10px 20px;text-decoration:none;border-radius:999px;font-weight:700;font-size:13px;">808 Mile</a></p>
<p style="margin:0 0 10px;"><a href="https://www.youtube.com/watch?v=4Qqs7JSOHmA" style="display:inline-block;background:rgba(217,119,6,0.2);color:#b45309;border:2px solid #d97706;padding:12px 24px;text-decoration:none;border-radius:999px;font-weight:700;font-size:14px;">Watch: Behind the Scenes of Shine</a></p>
<p style="margin:12px 0 10px;"><a href="https://www.elionmusic.com" style="display:inline-block;background:linear-gradient(145deg,#d97706 0%,#b45309 100%);color:#fff;padding:14px 28px;text-decoration:none;border-radius:999px;font-weight:700;font-size:14px;">elionmusic.com</a></p>
<p style="margin:0;font-size:13px;color:#b45309;">coralcrowntechnologies@gmail.com · (808) 393-0153</p>
</div>
</div>
</div>`,
  },
  "elion-record-label-christian": {
    subject: "E Lion – Holy Hip-Hop from Hawaii: 100+ songs, Family Feud 115M+ saw, world tour vision – call me (808) 393-0153",
    text: `Hi {{Name}},

I'm E Lion – Holy Hip-Hop from Hawaii with 100+ songs on every major network (Spotify, Apple Music, Amazon, TikTok, Pandora, SoundCloud, Deezer, iHeart). Some tracks use AI production (Suno) but I write every lyric. I won Family Feud's grand prize in 2016 – first Hawaiian family to win 5 in a row – and an estimated 115–145 million people saw that run. I'm looking for a Christian record label or partner to help with funding to record in proper studios, travel and perform at festivals and conferences, and get out of Hawaii. I put together a 2012 world tour video – I'd like to see it come to pass. Watch it here: https://www.youtube.com/watch?v=2ZqlEh2ye4g

Stats: 10M+ YouTube views, 1,000+ performances, 30K+ CDs sold hand-to-hand. Messianic rapper – Hawaiian and Hebrew fusion, broadcast-friendly. Mosaic + testimonials: https://www.elionmusic.com/mosaic

Streaming: Spotify https://open.spotify.com/artist/2S3rAhbq65ECikmOW1k2EA | Apple Music https://music.apple.com/us/artist/e-lion/1111804063 | Pandora https://www.pandora.com/artist/e-lion/AR9vZJllkt3JmVq | Amazon Music https://www.amazon.com/music/player/artists/B01GOGAW4W/e-lion | TikTok https://www.tiktok.com/@elionreigns | SoundCloud https://soundcloud.com/elionrapmusic | Deezer https://www.deezer.com/us/artist/354652062 | iHeartRadio https://www.iheart.com/artist/e-lion-46608091/ | Full catalog https://www.elionmusic.com/rap/

Family Feud: Grand Prize https://www.elionmusic.com/articles/hawaii-family-wins-grand-prize | Audition https://www.elionmusic.com/articles/hawaii-kai-family-feud-audition | Appearance https://www.elionmusic.com/articles/hawaii-kai-family-feud-appearance | Next Round https://www.elionmusic.com/articles/hawaii-family-moves-next-round

Interviews & press: Bored City https://www.elionmusic.com/articles/bored-city-interview-e-lion | Spotlight https://www.elionmusic.com/articles/spotlight-interview-e-lion | TBK247 https://www.elionmusic.com/articles/tbk247-island-roots-faith-healing-music | Zoho CRM https://www.elionmusic.com/articles/running-multiple-businesses-crm | Fatal House Fire https://www.elionmusic.com/articles/elion-fatal-house-fire | 93.9 The Beat https://www.elionmusic.com/articles/elion-radio-939 | 102.7 Radio https://www.elionmusic.com/articles/elion-radio-1027 | KHON2 https://www.elionmusic.com/articles/hurricane-iselle-sale-day | PopCandies TV https://www.elionmusic.com/articles/popcandies-hollywood-club | E Lion Wiki https://www.elionmusic.com/wiki/ | Learn More About Lions https://www.elionmusic.com/lions | elionmusic.com https://www.elionmusic.com

YouTube – my full released catalog (DistroKid & Landr): Playlist of all released songs https://www.youtube.com/playlist?list=OLAK5uy_m0vsiscmOx4zis5TVf72yCTOD7hTJA010 | All releases https://www.youtube.com/@elionreigns/releases

Music videos & live: Judah's Tribe https://www.youtube.com/watch?v=8MfXAAdALAA | HebrewFest Experience – my Entrust video and me performing at HebrewFest with the band The Highway https://www.youtube.com/watch?v=zz0oX6FIcPU&t=22s | Eye of the Storm (AI) https://www.youtube.com/watch?v=2kDvBNKly5s | 2012 World Tour video https://www.youtube.com/watch?v=2ZqlEh2ye4g

I'm looking for: funding to record, promotion, a Christian record deal or distribution, festivals and conferences, and management. Reply or call – I'm ready.

elionmusic.com | coralcrowntechnologies@gmail.com | (808) 393-0153`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#f5f3ff;border:2px solid #7c3aed;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(124,58,237,0.28),0 10px 28px -8px rgba(0,0,0,0.1);">
<div style="background:linear-gradient(145deg,#7c3aed 0%,#5b21b6 50%,#4c1d95 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #a78bfa;text-shadow:0 1px 2px rgba(0,0,0,0.2);text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.9;">E Lion Music – Record label (Christian / Holy Hip-Hop)</p>
<h1 style="margin:0;font-size:22px;font-weight:800;letter-spacing:-0.03em;line-height:1.2;">100+ songs. Family Feud – 115M+ saw. World tour vision.</h1>
<p style="margin:14px 0 0;font-size:14px;opacity:0.95;">Holy Hip-Hop from Hawaii – I'd like to see the world tour come to pass.</p>
</div>
<div style="padding:28px 26px;color:#4c1d95;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#6d28d9;text-transform:uppercase;">Hi {{Name}},</p>
<p style="margin:0 0 16px;font-size:15px;line-height:1.7;">I'm <strong>E Lion</strong> – Holy Hip-Hop from Hawaii with <strong>100+ songs on every major platform</strong> and a <strong>full YouTube catalog</strong> (DistroKid &amp; Landr). I write every lyric. I won <strong>Family Feud's grand prize</strong> (2016 – 115M+ saw); I have a <strong>2012 world tour video</strong> I'd like to see come to pass. I'm ready for a <strong>Christian record label</strong> or partner: funding to record, travel, festivals, and get out of Hawaii. <strong>Call me: (808) 393-0153</strong> – I answer and I'm ready to talk.</p>
<p style="margin:18px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#6d28d9;text-transform:uppercase;">YouTube – full catalog &amp; videos</p>
<p style="margin:0 0 10px;font-size:14px;line-height:1.6;"><strong>All my released songs</strong> (DistroKid &amp; Landr): <a href="https://www.youtube.com/playlist?list=OLAK5uy_m0vsiscmOx4zis5TVf72yCTOD7hTJA010" style="color:#6d28d9;">Playlist – every release</a> · <a href="https://www.youtube.com/@elionreigns/releases" style="color:#6d28d9;">YouTube Releases</a></p>
<p style="margin:0 0 14px;font-size:14px;line-height:1.6;"><strong>Watch:</strong> <a href="https://www.youtube.com/watch?v=8MfXAAdALAA" style="color:#6d28d9;">Judah's Tribe</a> · <a href="https://www.youtube.com/watch?v=zz0oX6FIcPU&t=22s" style="color:#6d28d9;">HebrewFest Experience</a> – my Entrust video and me performing at HebrewFest with the band The Highway · <a href="https://www.youtube.com/watch?v=2ZqlEh2ye4g" style="color:#6d28d9;">2012 World Tour video</a></p>
<p style="margin:18px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#6d28d9;text-transform:uppercase;">Watch first: 2012 World Tour video</p>
<p style="margin:0 0 14px;font-size:14px;line-height:1.6;">My world tour vision for Christian music: <a href="https://www.youtube.com/watch?v=2ZqlEh2ye4g" style="color:#6d28d9;">YouTube – World Tour video</a>. I'd like to see it come to pass.</p>
<p style="margin:18px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#6d28d9;text-transform:uppercase;">Stats &amp; proof</p>
<p style="margin:0 0 12px;font-size:14px;line-height:1.65;"><strong>10M+ YouTube views</strong> · <strong>1,000+ performances</strong> · <strong>30K+ CDs sold</strong> hand-to-hand. Messianic rapper – Hawaiian and Hebrew fusion, broadcast-friendly. <a href="https://www.elionmusic.com/mosaic" style="color:#6d28d9;">elionmusic.com/mosaic</a></p>
<p style="margin:18px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#6d28d9;text-transform:uppercase;">Stream &amp; catalog</p>
<p style="margin:0 0 12px;font-size:14px;line-height:1.6;"><a href="https://open.spotify.com/artist/2S3rAhbq65ECikmOW1k2EA" style="color:#6d28d9;">Spotify</a> · <a href="https://music.apple.com/us/artist/e-lion/1111804063" style="color:#6d28d9;">Apple Music</a> · <a href="https://www.pandora.com/artist/e-lion/AR9vZJllkt3JmVq" style="color:#6d28d9;">Pandora</a> · <a href="https://www.amazon.com/music/player/artists/B01GOGAW4W/e-lion" style="color:#6d28d9;">Amazon Music</a> · <a href="https://www.tiktok.com/@elionreigns" style="color:#6d28d9;">TikTok</a> · <a href="https://soundcloud.com/elionrapmusic" style="color:#6d28d9;">SoundCloud</a> · <a href="https://www.deezer.com/us/artist/354652062" style="color:#6d28d9;">Deezer</a> · <a href="https://www.iheart.com/artist/e-lion-46608091/" style="color:#6d28d9;">iHeartRadio</a> · <a href="https://www.elionmusic.com/rap/" style="color:#6d28d9;">Full catalog</a></p>
<p style="margin:18px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#6d28d9;text-transform:uppercase;">Family Feud articles</p>
<p style="margin:0 0 14px;font-size:14px;line-height:1.6;"><a href="https://www.elionmusic.com/articles/hawaii-family-wins-grand-prize" style="color:#6d28d9;">Grand Prize</a> · <a href="https://www.elionmusic.com/articles/hawaii-kai-family-feud-audition" style="color:#6d28d9;">Audition</a> · <a href="https://www.elionmusic.com/articles/hawaii-kai-family-feud-appearance" style="color:#6d28d9;">Appearance</a> · <a href="https://www.elionmusic.com/articles/hawaii-family-moves-next-round" style="color:#6d28d9;">Next Round</a></p>
<p style="margin:18px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.12em;color:#6d28d9;text-transform:uppercase;">Interviews &amp; press</p>
<p style="margin:0 0 16px;font-size:14px;line-height:1.6;"><a href="https://www.elionmusic.com/articles/bored-city-interview-e-lion" style="color:#6d28d9;">Bored City</a> · <a href="https://www.elionmusic.com/articles/spotlight-interview-e-lion" style="color:#6d28d9;">Spotlight</a> · <a href="https://www.elionmusic.com/articles/tbk247-island-roots-faith-healing-music" style="color:#6d28d9;">TBK247</a> · <a href="https://www.elionmusic.com/articles/running-multiple-businesses-crm" style="color:#6d28d9;">Zoho CRM</a> · <a href="https://www.elionmusic.com/articles/elion-fatal-house-fire" style="color:#6d28d9;">Fatal House Fire</a> · <a href="https://www.elionmusic.com/articles/elion-radio-939" style="color:#6d28d9;">93.9 The Beat</a> · <a href="https://www.elionmusic.com/articles/elion-radio-1027" style="color:#6d28d9;">102.7 Radio</a> · <a href="https://www.elionmusic.com/articles/hurricane-iselle-sale-day" style="color:#6d28d9;">KHON2</a> · <a href="https://www.elionmusic.com/articles/popcandies-hollywood-club" style="color:#6d28d9;">PopCandies TV</a> · <a href="https://www.elionmusic.com/wiki/" style="color:#6d28d9;">E Lion Wiki</a></p>
<div style="background:linear-gradient(145deg,#ede9fe 0%,#ddd6fe 100%);border:2px solid #7c3aed;border-radius:16px;padding:22px 24px;margin:20px 0;box-shadow:0 4px 16px rgba(124,58,237,0.2);">
<p style="margin:0 0 10px;font-size:15px;color:#4c1d95;line-height:1.55;"><strong>What I'm looking for:</strong> Funding to record · Christian record deal or distribution · Festivals &amp; conferences · Management. I'd like to see the world tour come to pass – reply or call.</p>
<p style="margin:12px 0 8px;"><a href="https://www.youtube.com/playlist?list=OLAK5uy_m0vsiscmOx4zis5TVf72yCTOD7hTJA010" style="display:inline-block;background:rgba(124,58,237,0.2);color:#6d28d9;border:2px solid #7c3aed;padding:10px 20px;text-decoration:none;border-radius:999px;font-weight:700;font-size:13px;">YouTube: Full playlist (DistroKid &amp; Landr)</a></p>
<p style="margin:0 0 8px;"><a href="https://www.youtube.com/watch?v=8MfXAAdALAA" style="display:inline-block;background:rgba(124,58,237,0.2);color:#6d28d9;border:2px solid #7c3aed;padding:10px 20px;text-decoration:none;border-radius:999px;font-weight:700;font-size:13px;">Judah's Tribe</a> <a href="https://www.youtube.com/watch?v=zz0oX6FIcPU&t=22s" style="display:inline-block;background:rgba(124,58,237,0.2);color:#6d28d9;border:2px solid #7c3aed;padding:10px 20px;text-decoration:none;border-radius:999px;font-weight:700;font-size:13px;">HebrewFest Experience</a></p>
<p style="margin:0 0 10px;"><a href="https://www.youtube.com/watch?v=2ZqlEh2ye4g" style="display:inline-block;background:rgba(124,58,237,0.2);color:#6d28d9;border:2px solid #7c3aed;padding:12px 24px;text-decoration:none;border-radius:999px;font-weight:700;font-size:14px;">Watch: 2012 World Tour video</a></p>
<p style="margin:16px 0 10px;"><a href="https://www.elionmusic.com" style="display:inline-block;background:linear-gradient(145deg,#7c3aed 0%,#5b21b6 100%);color:#fff;padding:14px 28px;text-decoration:none;border-radius:999px;font-weight:700;font-size:14px;">elionmusic.com</a></p>
<p style="margin:0 0 10px;"><a href="https://www.elionmusic.com/lions" style="display:inline-block;background:rgba(124,58,237,0.2);color:#6d28d9;border:2px solid #7c3aed;padding:12px 24px;text-decoration:none;border-radius:999px;font-weight:700;font-size:14px;">Learn More About Lions</a></p>
<p style="margin:0;font-size:13px;color:#6d28d9;">Reply or call (808) 393-0153 – coralcrowntechnologies@gmail.com</p>
</div>
</div>
</div>`,
  },
  "elion-venue-dj": {
    subject: "E Lion – DJ E Lion for your event",
    text: `Hi {{Name}},

DJ E Lion is available for your event – he spins his own music and other artists, family-friendly and high-energy. Your crowd gets a clean set and a host who's been on stage 1,000+ times.

Why DJ E Lion: 15+ years in music, 1,000+ performances, 10M+ YouTube views, Family Feud grand prize. He knows how to read a room and keep the vibe right – Holy Hip-Hop and a mix that works for parties, youth events, and any venue that wants energy without the edge. Music on every major platform.

Next step: Reply with your event type, date(s), and duration – we'll get into rate and what you need (PA, tables, etc.). Let's turn it up.

Links: Full catalog https://www.elionmusic.com/rap/ | Family Feud: Grand Prize https://www.elionmusic.com/articles/hawaii-family-wins-grand-prize | Family Feud: Audition https://www.elionmusic.com/articles/hawaii-kai-family-feud-audition | Family Feud: Appearance https://www.elionmusic.com/articles/hawaii-kai-family-feud-appearance | Family Feud: Next Round https://www.elionmusic.com/articles/hawaii-family-moves-next-round | Bored City Interview https://www.elionmusic.com/articles/bored-city-interview-e-lion | Spotlight Interview https://www.elionmusic.com/articles/spotlight-interview-e-lion | TBK247 Island Roots https://www.elionmusic.com/articles/tbk247-island-roots-faith-healing-music | Zoho CRM https://www.elionmusic.com/articles/running-multiple-businesses-crm | Fatal House Fire https://www.elionmusic.com/articles/elion-fatal-house-fire | 93.9 The Beat https://www.elionmusic.com/articles/elion-radio-939 | 102.7 Radio https://www.elionmusic.com/articles/elion-radio-1027 | KHON2 Hurricane Iselle https://www.elionmusic.com/articles/hurricane-iselle-sale-day | PopCandies TV https://www.elionmusic.com/articles/popcandies-hollywood-club | E Lion Wiki https://www.elionmusic.com/wiki/ | Learn More About Lions https://www.elionmusic.com/lions | elionmusic.com https://www.elionmusic.com

We're here when you're ready.\nCoral Crown Solutions · coralcrowntechnologies@gmail.com · (808) 393-0153`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#1e1b4b;border:2px solid #a78bfa;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(167,139,250,0.35),0 10px 28px -8px rgba(0,0,0,0.12);">
<div style="background:linear-gradient(145deg,#4c1d95 0%,#5b21b6 50%,#6d28d9 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #c4b5fd;text-shadow:0 1px 2px rgba(0,0,0,0.2);text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.9;">E Lion Music</p>
<h1 style="margin:0;font-size:26px;font-weight:800;letter-spacing:-0.03em;line-height:1.2;">DJ E Lion – Book your event</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">His own music and more – family-friendly, high-energy. Your crowd gets a clean set and a host who's been on stage 1,000+ times.</p>
</div>
<div style="padding:32px 28px;color:#e9d5ff;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#a78bfa;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 24px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #5b21b6;padding-bottom:16px;">Hi {{Name}},</p>
<p style="margin:0 0 26px;font-size:15px;line-height:1.7;"><strong>DJ E Lion</strong> is available to DJ your event – his own music and other artists, family-friendly Holy Hip-Hop vibe. Perfect for parties, youth events, and any venue that wants a clean, high-energy set without the edge.</p>
<p style="margin:28px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#a78bfa;text-transform:uppercase;">Why DJ E Lion</p>
<p style="margin:0 0 18px;font-size:14px;line-height:1.7;"><strong>15+ years</strong> in music, <strong>1,000+ performances</strong>, <strong>10M+ YouTube views</strong>, Family Feud grand prize winner (2016). He knows how to read a room and keep the vibe right.</p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#a78bfa;text-transform:uppercase;">Family Feud articles</p>
<p style="margin:0 0 14px;font-size:14px;line-height:1.6;"><a href="https://www.elionmusic.com/articles/hawaii-family-wins-grand-prize" style="color:#a78bfa;">Family Feud: Grand Prize</a> · <a href="https://www.elionmusic.com/articles/hawaii-kai-family-feud-audition" style="color:#a78bfa;">Family Feud: Audition</a> · <a href="https://www.elionmusic.com/articles/hawaii-kai-family-feud-appearance" style="color:#a78bfa;">Family Feud: Appearance</a> · <a href="https://www.elionmusic.com/articles/hawaii-family-moves-next-round" style="color:#a78bfa;">Family Feud: Next Round</a></p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#a78bfa;text-transform:uppercase;">Interviews & press</p>
<p style="margin:0 0 24px;font-size:14px;line-height:1.6;"><a href="https://www.elionmusic.com/articles/bored-city-interview-e-lion" style="color:#a78bfa;">Bored City Interview</a> · <a href="https://www.elionmusic.com/articles/spotlight-interview-e-lion" style="color:#a78bfa;">Spotlight Interview</a> · <a href="https://www.elionmusic.com/articles/tbk247-island-roots-faith-healing-music" style="color:#a78bfa;">TBK247 Island Roots & Faith</a> · <a href="https://www.elionmusic.com/articles/running-multiple-businesses-crm" style="color:#a78bfa;">Zoho CRM</a> · <a href="https://www.elionmusic.com/articles/elion-fatal-house-fire" style="color:#a78bfa;">Fatal House Fire: A Turning Point</a> · <a href="https://www.elionmusic.com/articles/elion-radio-939" style="color:#a78bfa;">93.9 The Beat Freestyle</a> · <a href="https://www.elionmusic.com/articles/elion-radio-1027" style="color:#a78bfa;">102.7 Radio</a> · <a href="https://www.elionmusic.com/articles/hurricane-iselle-sale-day" style="color:#a78bfa;">KHON2 Hurricane Iselle</a> · <a href="https://www.elionmusic.com/articles/popcandies-hollywood-club" style="color:#a78bfa;">PopCandies TV</a> · <a href="https://www.elionmusic.com/wiki/" style="color:#a78bfa;">E Lion Wiki</a></p>
<div style="background:#312e81;border:2px solid #a78bfa;border-radius:18px;padding:24px 26px;margin:28px 0;box-shadow:0 4px 16px rgba(0,0,0,0.4);">
<p style="margin:0 0 14px;font-size:15px;color:#e9d5ff;line-height:1.55;"><strong>Next step:</strong> Reply with your event type, date(s), and duration. We'll get into rate and what you need (PA, tables, setup time). We typically respond within 24–48 hours – let's turn it up.</p>
<p style="margin:0 0 12px;"><a href="https://www.elionmusic.com" style="display:inline-block;background:linear-gradient(145deg,#7c3aed 0%,#5b21b6 100%);color:#fff;padding:16px 32px;text-decoration:none;border-radius:999px;font-weight:700;font-size:15px;box-shadow:0 8px 24px -4px rgba(124,58,237,0.4);">elionmusic.com</a></p>
<p style="margin:0 0 10px;"><a href="https://www.elionmusic.com/lions" style="display:inline-block;background:rgba(167,139,250,0.2);color:#a78bfa;border:2px solid #a78bfa;padding:14px 28px;text-decoration:none;border-radius:999px;font-weight:700;font-size:14px;">Learn More About Lions</a></p>
<p style="margin:0;font-size:13px;color:#a78bfa;font-style:italic;">P.S. 1,000+ stages – he knows how to read a room and keep the vibe right.</p>
</div>
</div>
</div>`,
  },
  "wedding-couples": {
    subject: "Plan your dream Hawaiian wedding – Hawaii Wedding Plans",
    text: `Hi {{Name}},

Plan your perfect Hawaiian wedding with Hawaii Wedding Plans – complete wedding planning for Oahu, Maui, Kauai, and Big Island. Choose your island, select venues and vendors (photographers, caterers, officiants, entertainment), and build your package with our interactive planner and AI chatbot.

Services: Island pages, venue selection, photographer & videographer portfolios, catering, florals, officiants, entertainment, themes (beach, underwater, mermaid, pirate), 7-day package builder, engagement rings, fashion, honeymoon, bachelor/bachelorette party resources.

Planning articles (full links):
• Why Hawaii for your destination wedding: https://www.hawaiiweddingplans.com/articles/why-hawaii-destination-wedding.php
• How to use our website: https://www.hawaiiweddingplans.com/articles/how-to-use-wedding-planning-website.php
• Should we get married?: https://www.hawaiiweddingplans.com/articles/should-we-get-married.php
• Best books for newlyweds: https://www.hawaiiweddingplans.com/articles/best-books-to-read.php
• Best bachelor party in Hawaii: https://www.hawaiiweddingplans.com/articles/how-to-throw-best-bachelor-party-hawaii.php
• Best bachelorette party in Hawaii: https://www.hawaiiweddingplans.com/articles/how-to-throw-best-bachelorette-party-hawaii.php
• How to pick best men & bridesmaids: https://www.hawaiiweddingplans.com/articles/how-to-pick-best-men-bridesmaids.php
• Who not to invite to your wedding: https://www.hawaiiweddingplans.com/articles/who-not-to-invite-to-wedding.php

Start planning: HawaiiWeddingPlans.com | (808) 994-9034 | Email: coralcrowntechnologies@gmail.com

We're here when you're ready.\nCoral Crown Solutions · coralcrowntechnologies@gmail.com · (808) 393-0153`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#fdf2f8;border:2px solid #be185d;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(190,24,93,0.2),0 10px 28px -8px rgba(0,0,0,0.1);">
<div style="background:linear-gradient(145deg,#be185d 0%,#9d174d 45%,#831843 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #f472b6;text-shadow:0 1px 2px rgba(0,0,0,0.2);text-align:center;">
<p style="margin:0 0 8px;font-size:14px;font-weight:800;letter-spacing:0.2em;text-transform:uppercase;opacity:0.95;">Hawaii Wedding Plans</p>
<h1 style="margin:0;font-size:28px;font-weight:800;letter-spacing:-0.02em;line-height:1.2;">Plan your dream Hawaiian wedding</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">Oahu, Maui, Kauai & Big Island – venues, vendors, and one place to plan it all.</p>
</div>
<div style="padding:32px 28px;color:#831843;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#be185d;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 24px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #fbcfe8;padding-bottom:16px;">Hi {{Name}},</p>
<p style="margin:0 0 26px;font-size:15px;line-height:1.7;">Whether you are dreaming of a beach ceremony on Oahu, a romantic sunset on Maui, lush Kauai, or the Big Island's dramatic landscapes, <strong>Hawaii Wedding Plans</strong> helps you plan from start to finish. Choose your island, select venues and vendors, and build your package with our interactive planner and AI-powered chatbot.</p>
<p style="margin:28px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#be185d;text-transform:uppercase;">What you get</p>
<ul style="margin:0 auto 22px;padding-left:22px;font-size:14px;line-height:1.75;display:table;text-align:left;">
<li style="margin-bottom:8px;"><strong>Island pages:</strong> Oahu, Maui, Kauai, Big Island – venues, photographers, videographers, caterers, officiants, entertainment</li>
<li style="margin-bottom:8px;"><strong>Interactive planner:</strong> Build your package, see real-time pricing, use the AI chatbot for recommendations</li>
<li style="margin-bottom:8px;"><strong>Themes:</strong> Beach, tropical, underwater, mermaid, pirate, and more</li>
<li style="margin-bottom:8px;"><strong>7-day package builder:</strong> Pre-designed options; English and Japanese</li>
<li style="margin-bottom:0;"><strong>Resources:</strong> Engagement rings, fashion, honeymoon, bachelor/bachelorette parties, planning articles</li>
</ul>
<p style="margin:26px 0 12px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#be185d;text-transform:uppercase;">Planning articles – guides for every step</p>
<ul style="margin:0 auto 24px;padding-left:22px;font-size:14px;line-height:2;display:table;text-align:left;list-style:disc;">
<li style="margin-bottom:6px;"><a href="https://www.hawaiiweddingplans.com/articles/why-hawaii-destination-wedding.php" style="color:#be185d;font-weight:600;text-decoration:none;">Why Hawaii for your destination wedding</a></li>
<li style="margin-bottom:6px;"><a href="https://www.hawaiiweddingplans.com/articles/how-to-use-wedding-planning-website.php" style="color:#be185d;font-weight:600;text-decoration:none;">How to use our website</a></li>
<li style="margin-bottom:6px;"><a href="https://www.hawaiiweddingplans.com/articles/should-we-get-married.php" style="color:#be185d;font-weight:600;text-decoration:none;">Should we get married?</a></li>
<li style="margin-bottom:6px;"><a href="https://www.hawaiiweddingplans.com/articles/best-books-to-read.php" style="color:#be185d;font-weight:600;text-decoration:none;">Best books for newlyweds</a></li>
<li style="margin-bottom:6px;"><a href="https://www.hawaiiweddingplans.com/articles/how-to-throw-best-bachelor-party-hawaii.php" style="color:#be185d;font-weight:600;text-decoration:none;">Best bachelor party in Hawaii</a></li>
<li style="margin-bottom:6px;"><a href="https://www.hawaiiweddingplans.com/articles/how-to-throw-best-bachelorette-party-hawaii.php" style="color:#be185d;font-weight:600;text-decoration:none;">Best bachelorette party in Hawaii</a></li>
<li style="margin-bottom:6px;"><a href="https://www.hawaiiweddingplans.com/articles/how-to-pick-best-men-bridesmaids.php" style="color:#be185d;font-weight:600;text-decoration:none;">How to pick best men & bridesmaids</a></li>
<li style="margin-bottom:6px;"><a href="https://www.hawaiiweddingplans.com/articles/who-not-to-invite-to-wedding.php" style="color:#be185d;font-weight:600;text-decoration:none;">Who not to invite to your wedding</a></li>
</ul>
<div style="background:linear-gradient(145deg,#fce7f3 0%,#fbcfe8 100%);border:2px solid #be185d;border-radius:18px;padding:24px 26px;margin:28px 0;box-shadow:0 4px 16px rgba(190,24,93,0.2);">
<p style="margin:0 0 14px;font-size:15px;color:#831843;line-height:1.55;"><strong>Start planning:</strong> Visit HawaiiWeddingPlans.com to choose your island and build your package. Need help? Call <strong>(808) 994-9034</strong> or <a href="mailto:coralcrowntechnologies@gmail.com" style="color:#be185d;">email us</a>. Making dreams come true – we are here for you.</p>
<p style="margin:0;"><a href="https://www.hawaiiweddingplans.com" style="display:inline-block;background:linear-gradient(145deg,#be185d 0%,#9d174d 100%);color:#fff;padding:16px 32px;text-decoration:none;border-radius:999px;font-weight:700;font-size:15px;box-shadow:0 8px 24px -4px rgba(190,24,93,0.4);">HawaiiWeddingPlans.com</a></p>
</div>
</div>
</div>`,
  },
  "wedding-contractors": {
    subject: "Get featured on Hawaii Wedding Plans – Submit your service or venue",
    text: `Hi {{Name}},

Hawaii Wedding Plans is the go-to wedding planning platform for Oahu, Maui, Kauai, and Big Island. We would love to feature your service or venue – photographers, videographers, caterers, florists, officiants, musicians/DJs, planners, venues, transportation, and more.

Submit your business: https://hawaiiweddingplans.com/submit/index.php – we will review and get back to you. Or email us your information (coralcrowntechnologies@gmail.com).

Categories we feature: Venues, photographers, videographers, caterers, florists, officiants, musicians/DJs, wedding planners, transportation, entertainment, themes (beach, underwater, mermaid, pirate). Couples use our interactive planner and AI chatbot to build packages – your listing gets in front of couples planning their dream Hawaii wedding.

We're here when you're ready.\nCoral Crown Solutions · coralcrowntechnologies@gmail.com · (808) 393-0153`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#f0fdf4;border:2px solid #15803d;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(21,128,61,0.22),0 10px 28px -8px rgba(0,0,0,0.1);">
<div style="background:linear-gradient(145deg,#15803d 0%,#166534 45%,#14532d 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #22c55e;text-shadow:0 1px 2px rgba(0,0,0,0.15);text-align:center;">
<p style="margin:0 0 8px;font-size:14px;font-weight:800;letter-spacing:0.2em;text-transform:uppercase;opacity:0.95;">Hawaii Wedding Plans</p>
<h1 style="margin:0;font-size:28px;font-weight:800;letter-spacing:-0.02em;line-height:1.2;">Get featured – submit your service or venue</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">Join our directory and reach couples planning their dream Hawaiian wedding.</p>
</div>
<div style="padding:32px 28px;color:#14532d;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#15803d;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 24px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #86efac;padding-bottom:16px;">Hi {{Name}},</p>
<p style="margin:0 0 26px;font-size:15px;line-height:1.7;"><strong>Hawaii Wedding Plans</strong> is the complete wedding planning platform for Oahu, Maui, Kauai, and Big Island. Couples choose their island, select venues and vendors, and build packages with our interactive planner and AI chatbot. We would love to <strong>feature your business</strong> – venues, photographers, videographers, caterers, florists, officiants, musicians/DJs, planners, transportation, entertainment, and more.</p>
<p style="margin:28px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#15803d;text-transform:uppercase;">Why get listed</p>
<ul style="margin:0 auto 22px;padding-left:22px;font-size:14px;line-height:1.75;display:table;text-align:left;">
<li style="margin-bottom:8px;">Couples browse by island and category – your listing is front and center</li>
<li style="margin-bottom:8px;">Unique, easy-to-use site: interactive vendor selection, real-time package building, AI chatbot for recommendations</li>
<li style="margin-bottom:8px;">Categories: Venues, photographers, videographers, caterers, florists, officiants, entertainment, themes (beach, underwater, mermaid, pirate)</li>
<li style="margin-bottom:0;">Celebrity appearances, catering, specialty services – we want to grow our directory with quality vendors like you</li>
</ul>
<div style="background:linear-gradient(145deg,#dcfce7 0%,#bbf7d0 100%);border:2px solid #15803d;border-radius:18px;padding:24px 26px;margin:28px 0;box-shadow:0 4px 16px rgba(21,128,61,0.2);">
<p style="margin:0 0 14px;font-size:15px;color:#14532d;line-height:1.55;"><strong>Submit your business:</strong> Use our quick submit form – we will review your listing and get back to you. Or send your business name, service type, contact info, website, location, and description by <a href="mailto:coralcrowntechnologies@gmail.com" style="color:#15803d;">email</a>. No obligation – we are building the go-to resource for Hawaii weddings and would love to include you.</p>
<p style="margin:0 0 10px;"><a href="https://hawaiiweddingplans.com/submit/index.php" style="display:inline-block;background:linear-gradient(145deg,#15803d 0%,#166534 100%);color:#fff;padding:16px 32px;text-decoration:none;border-radius:999px;font-weight:700;font-size:15px;box-shadow:0 8px 24px -4px rgba(21,128,61,0.4);">Submit – Hawaii Wedding Plans</a></p>
<p style="margin:0;font-size:13px;color:#166534;">Or <a href="mailto:coralcrowntechnologies@gmail.com" style="color:#15803d;">email us</a> | (808) 994-9034</p>
</div>
</div>
</div>`,
  },
  "p48x-personal": {
    subject: "P48X – Transform your mind with Philippians 4:8 (book, app & audiobook)",
    text: `Hi {{Name}},

P48X – Philippians 4:8 Expounded. In a world that constantly shifts, this book is an unshakable foundation. Each chapter explores one of the virtues Paul called us to meditate on: Purity, Truth, Praiseworthiness, Wholesomeness, Excellence, Admirable, Peace, Honor, and Lovely things – and how they show up in the lives of those who walked with God.

Why it helps: What you think shapes who you become. P48X gives you a daily path to center your mind on what is true, honorable, pure, and lovely – and the companion app makes it practical. Connect your Google Calendar; the app creates special links that take you to your reflection page. Log in with Google, get a randomized prompt for the day, journal and reflect. There is also a full audiobook (over 24 hours) in the author's voice on Kobo, Storytel, and Apple Books—read it, listen to it, or do both.

Audiobook (full book, 24+ hours):
- Kobo: https://www.kobo.com/us/en/audiobook/p48x-extreme-spiritual-fitness?sId=cc5e8a83-bdfa-48d0-ab84-3060a079e42b&ssId=jkhyG7sQSLoPfjDtXgmYj&cPos=1
- Storytel: https://www.storytel.com/tv/books/p48x-extreme-spiritual-fitness-your-guide-to-complete-spiritual-health-13769448
- Apple Books audiobook: https://books.apple.com/us/audiobook/p48x-extreme-spiritual-fitness-your-guide-to-complete/id1885081198?uo=4

Free intro chapter (YouTube): https://www.youtube.com/watch?v=UP6Wp5cNk_Y

Channel members also get access to custom biblically trained chatbots on Prayer Authority: the Urim & Thummim Chatbot (know God's will in any situation), the Dream Interpreter (interpret dreams biblically), the Spousal Translator (turns raw emotional words into loving, marriage-counseling-style language your spouse will want to respond to – from a husband's or wife's perspective), and the Biblical Counsel Chatbot (talk to 12 biblical advisors at once or one at a time). Dream Interpreter: https://prayerauthority.com/prayers/dreams.php | Spousal Translator: https://www.prayerauthority.com/translator/ | Urim & Thummim: https://www.prayerauthority.com/prayers/urim2.php | Biblical Counsel (12 counselors): https://www.prayerauthority.com/counsel/

Where to get the ebook: Barnes & Noble, Apple Books, Smashwords, Rakuten Kobo. Sign up for the free P48X app (daily reflections, journal) at Prayer Authority – use your Google account.

Direct link to P48X page (book info + app): https://www.prayerauthority.com/prayers/p48x.php

Demo: How to set up your daily P48X reflection schedule with Google Calendar: https://www.youtube.com/watch?v=tvY4niTN4jA

Book & app: https://www.prayerauthority.com/prayers/p48x.php | Barnes & Noble https://www.barnesandnoble.com/w/p48x-eric-schaefer/1147510577?ean=2940181543621 | Apple Books https://books.apple.com/us/book/p48x/id6746675717 | Smashwords https://www.smashwords.com/books/view/1780908 | Rakuten Kobo https://www.kobo.com/us/en/ebook/p48x

We're here when you're ready.\nCoral Crown Solutions · coralcrowntechnologies@gmail.com · (808) 393-0153`,
    html: `<div style="font-family:Georgia,'Times New Roman',serif;max-width:600px;margin:0 auto;background-color:#fefce8;background-image:linear-gradient(180deg,#fefce8 0%,#fef9c3 100%);border:2px solid #ca8a04;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(202,138,4,0.25),0 10px 28px -8px rgba(0,0,0,0.1);color-scheme:light;">
<div style="background:linear-gradient(145deg,#a16207 0%,#854d0e 45%,#713f12 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #eab308;text-shadow:0 1px 2px rgba(0,0,0,0.2);text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.95;">P48X · Philippians 4:8 Expounded</p>
<h1 style="margin:0;font-size:26px;font-weight:800;letter-spacing:-0.02em;line-height:1.2;">Transform your mind & spirit</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">Book, interactive app, and 24+ hours of audiobook in the author's voice – plus member-only chatbots.</p>
</div>
<div style="padding:32px 28px;background-color:#fffbeb;color:#1c1917;-webkit-text-fill-color:#1c1917;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#78350f;-webkit-text-fill-color:#78350f;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 24px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #fde047;padding-bottom:16px;color:#1c1917;-webkit-text-fill-color:#1c1917;">Hi {{Name}},</p>
<p style="margin:0 0 26px;font-size:15px;line-height:1.7;color:#1c1917;-webkit-text-fill-color:#1c1917;">In a world that constantly shifts, <strong>P48X</strong> offers an unshakable foundation rooted in Philippians 4:8. Each chapter explores one of the virtues Paul exhorted us to meditate on – Purity, Truth, Praiseworthiness, Wholesomeness, Excellence, Admirable, Peace, Honor, and Lovely things – and how they manifest in the lives of those who walked with God.</p>
<p style="margin:28px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#78350f;-webkit-text-fill-color:#78350f;text-transform:uppercase;">Why this book will help you</p>
<p style="margin:0 0 18px;font-size:14px;line-height:1.7;color:#1c1917;-webkit-text-fill-color:#1c1917;">What you think shapes who you become. Focusing your mind on what is <strong>true, honorable, pure, and lovely</strong> brings peace and clarity. P48X is both a deep read and a daily practice – and the <strong>free P48X app</strong> makes it practical: connect your Google Calendar, get special links to your reflection page, log in with Google, and receive a randomized prompt each day to journal and reflect.</p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#78350f;-webkit-text-fill-color:#78350f;text-transform:uppercase;">P48X book</p>
<p style="margin:0 0 18px;"><a href="https://www.prayerauthority.com/prayers/p48x.php" style="display:block;text-decoration:none;line-height:0;border-radius:14px;"><img src="https://www.coralcrownsolutions.com/promo/p48x-cover.png" alt="P48X by Eric Hans Schaefer book cover" width="560" style="display:block;max-width:100%;height:auto;border-radius:14px;border:2px solid #eab308;margin:0 auto;" /></a></p>
<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#78350f;-webkit-text-fill-color:#78350f;text-transform:uppercase;">Audiobook – 24+ hours in the author's voice</p>
<p style="margin:0 0 12px;font-size:14px;line-height:1.7;color:#1c1917;-webkit-text-fill-color:#1c1917;">Get the <strong>full audiobook</strong> on <strong>Kobo</strong>, <strong>Storytel</strong>, or <strong>Apple Books</strong>. Prefer a preview first? Watch the <strong>free intro chapter</strong> on YouTube (link below). <strong>Channel members</strong> also receive custom codes for Prayer Authority's biblically trained chatbots: <strong>Urim &amp; Thummim</strong>, <strong>Dream Interpreter</strong>, <strong>Spousal Translator</strong>, and <strong>Biblical Counsel</strong> (12 advisors).</p>
<p style="margin:0 0 10px;text-align:center;line-height:1.9;"><a href="https://www.kobo.com/us/en/audiobook/p48x-extreme-spiritual-fitness?sId=cc5e8a83-bdfa-48d0-ab84-3060a079e42b&ssId=jkhyG7sQSLoPfjDtXgmYj&cPos=1" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Kobo audiobook</a> <a href="https://www.storytel.com/tv/books/p48x-extreme-spiritual-fitness-your-guide-to-complete-spiritual-health-13769448" style="display:inline-block;background:#1e40af;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Storytel</a> <a href="https://books.apple.com/us/audiobook/p48x-extreme-spiritual-fitness-your-guide-to-complete/id1885081198?uo=4" style="display:inline-block;background:#0f172a;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Apple Books audiobook</a></p>
<p style="margin:0 0 16px;text-align:center;line-height:1.9;"><a href="https://www.youtube.com/watch?v=UP6Wp5cNk_Y" style="display:inline-block;background:#b45309;color:#fff;padding:10px 16px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 4px 8px 0;">Intro chapter on YouTube</a></p>
<p style="margin:0 0 16px;font-size:12px;color:#1c1917;-webkit-text-fill-color:#1c1917;"><strong>Prayer Authority chatbots (members):</strong> <a href="https://prayerauthority.com/prayers/dreams.php" style="color:#92400e;">Dream Interpreter</a> · <a href="https://www.prayerauthority.com/translator/" style="color:#92400e;">Spousal Translator</a> · <a href="https://www.prayerauthority.com/prayers/urim2.php" style="color:#92400e;">Urim &amp; Thummim</a> · <a href="https://www.prayerauthority.com/counsel/" style="color:#92400e;">Biblical Counsel (12)</a></p>
<div style="background-color:#ffffff;color:#1c1917;-webkit-text-fill-color:#1c1917;border:2px solid #eab308;border-radius:18px;padding:24px 26px;margin:28px 0;box-shadow:0 4px 16px rgba(202,138,4,0.15);">
<p style="margin:0 0 10px;"><a href="https://www.prayerauthority.com/prayers/p48x.php" style="display:inline-block;background:linear-gradient(145deg,#a16207 0%,#854d0e 100%);color:#fff;padding:16px 32px;text-decoration:none;border-radius:999px;font-weight:700;font-size:15px;box-shadow:0 8px 24px -4px rgba(202,138,4,0.4);">P48X page – book &amp; app</a></p>
<p style="margin:0 0 12px;font-size:15px;color:#1c1917;-webkit-text-fill-color:#1c1917;line-height:1.55;"><strong>Get the book:</strong> <a href="https://www.barnesandnoble.com/w/p48x-eric-schaefer/1147510577?ean=2940181543621" style="color:#92400e;">Barnes &amp; Noble</a> · <a href="https://books.apple.com/us/book/p48x/id6746675717" style="color:#92400e;">Apple Books</a> · <a href="https://www.smashwords.com/books/view/1780908" style="color:#92400e;">Smashwords</a> · <a href="https://www.kobo.com/us/en/ebook/p48x" style="color:#92400e;">Rakuten Kobo</a></p>
<p style="margin:0 0 12px;text-align:center;line-height:1.9;"><a href="https://www.kobo.com/us/en/audiobook/p48x-extreme-spiritual-fitness?sId=cc5e8a83-bdfa-48d0-ab84-3060a079e42b&ssId=jkhyG7sQSLoPfjDtXgmYj&cPos=1" style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Kobo audiobook</a> <a href="https://www.storytel.com/tv/books/p48x-extreme-spiritual-fitness-your-guide-to-complete-spiritual-health-13769448" style="display:inline-block;background:#1e40af;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Storytel</a> <a href="https://books.apple.com/us/audiobook/p48x-extreme-spiritual-fitness-your-guide-to-complete/id1885081198?uo=4" style="display:inline-block;background:#0f172a;color:#fff;padding:10px 14px;text-decoration:none;border-radius:999px;font-weight:700;font-size:12px;margin:0 6px 8px 0;">Apple Books audiobook</a></p>
<p style="margin:0 0 12px;font-size:15px;color:#1c1917;-webkit-text-fill-color:#1c1917;line-height:1.55;"><strong>Use the app:</strong> <a href="https://www.prayerauthority.com/prayers/p48x.php" style="color:#92400e;">P48X Reflections at Prayer Authority</a> – sign up with Google, set up daily prompts, journal and reflect.</p>
<p style="margin:0 0 10px;"><a href="https://www.youtube.com/watch?v=tvY4niTN4jA" style="display:inline-block;background:rgba(202,138,4,0.2);color:#78350f;border:2px solid #ca8a04;padding:14px 28px;text-decoration:none;border-radius:999px;font-weight:700;font-size:14px;">Watch: How to set up P48X with Google Calendar</a></p>
<p style="margin:0;font-size:13px;color:#451a03;-webkit-text-fill-color:#451a03;font-style:italic;">P.S. Get the full 24+ hour audiobook on Kobo, Storytel, or Apple Books. Join the channel as a member for custom codes to the Urim &amp; Thummim, Dream Interpreter, Spousal Translator, and Biblical Counsel chatbots.</p>
</div>
</div>
</div>`,
  },
  "p48x-physical-distributors": {
    subject: "P48X – Wholesale printed copies for your store (Eric Schaefer / E Lion)",
    text: `Hi {{Name}},

We're reaching out to stores and physical distributors who may want to carry P48X – Philippians 4:8 Expounded by Eric Schaefer. You can order printed copies wholesale and mark up the book to sell in your store.

About the author: Eric is also E Lion – Holy Hip-Hop artist from Hawaii, Family Feud grand prize winner (2016, first Hawaiian family to win 5 consecutive episodes), founder of Prayer Authority, and author of P48X. His music is at elionmusic.com – same heart for faith, excellence, and reaching people. The book has strong appeal for faith-based retailers, churches, and general inspirational readers.

P48X page (book & app info): https://www.prayerauthority.com/prayers/p48x.php

Family Feud coverage: https://www.elionmusic.com/articles/hawaii-family-wins-grand-prize

If you're interested in wholesale orders for your store, reply to this email and we'll send pricing and order details.

We're here when you're ready.\nCoral Crown Solutions · coralcrowntechnologies@gmail.com · (808) 393-0153`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background-color:#fefce8;background-image:linear-gradient(180deg,#fefce8 0%,#fef9c3 100%);border:2px solid #ca8a04;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(202,138,4,0.25),0 10px 28px -8px rgba(0,0,0,0.1);color-scheme:light;">
<div style="background:linear-gradient(145deg,#854d0e 0%,#713f12 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #eab308;text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.95;">P48X · Wholesale for retailers</p>
<h1 style="margin:0;font-size:26px;font-weight:800;letter-spacing:-0.02em;line-height:1.2;">Carry P48X in your store</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">Order printed copies wholesale and mark up to sell. Philippians 4:8 Expounded by Eric Schaefer.</p>
</div>
<div style="padding:32px 28px;background-color:#fffbeb;color:#1c1917;-webkit-text-fill-color:#1c1917;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#78350f;-webkit-text-fill-color:#78350f;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 24px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #fde047;padding-bottom:16px;color:#1c1917;-webkit-text-fill-color:#1c1917;">Hi {{Name}},</p>
<p style="margin:0 0 26px;font-size:15px;line-height:1.7;color:#1c1917;-webkit-text-fill-color:#1c1917;">We're reaching out to <strong>physical distributors and retail stores</strong> who may want to carry <strong>P48X – Philippians 4:8 Expounded</strong>. You can order printed copies wholesale and mark up the book to sell in your store. Ideal for faith-based retailers, churches, and inspirational book sections.</p>
<p style="margin:28px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#78350f;-webkit-text-fill-color:#78350f;text-transform:uppercase;">About the author</p>
<p style="margin:0 0 18px;font-size:14px;line-height:1.7;color:#1c1917;-webkit-text-fill-color:#1c1917;">Eric Schaefer is also <strong>E Lion</strong> – Holy Hip-Hop artist from Hawaii, <strong>Family Feud grand prize winner</strong> (2016 – first Hawaiian family to win 5 consecutive episodes), founder of Prayer Authority, and author of P48X. His music and brand at <a href="https://www.elionmusic.com" style="color:#92400e;">elionmusic.com</a> share the same heart for faith, excellence, and reaching people – so your customers who know E Lion or Family Feud will recognize the name.</p>
<p style="margin:0 0 10px;font-size:14px;line-height:1.6;color:#1c1917;-webkit-text-fill-color:#1c1917;"><a href="https://www.prayerauthority.com/prayers/p48x.php" style="color:#92400e;">P48X page – book &amp; app</a> · <a href="https://www.elionmusic.com/articles/hawaii-family-wins-grand-prize" style="color:#92400e;">Family Feud: Grand Prize article</a></p>
<div style="background-color:#ffffff;color:#1c1917;-webkit-text-fill-color:#1c1917;border:2px solid #eab308;border-radius:18px;padding:24px 26px;margin:28px 0;">
<p style="margin:0 0 14px;font-size:15px;color:#1c1917;-webkit-text-fill-color:#1c1917;line-height:1.55;"><strong>Next step:</strong> If you're interested in wholesale orders for your store, reply to this email and we'll send pricing, minimums, and order details. We typically respond within 24–48 hours.</p>
<p style="margin:0;font-size:13px;color:#451a03;-webkit-text-fill-color:#451a03;">Coral Crown Solutions | <a href="mailto:coralcrowntechnologies@gmail.com" style="color:#92400e;">Email us</a> | (808) 393-0153</p>
</div>
</div>
</div>`,
  },
  "p48x-affiliate-sellers": {
    subject: "P48X – Partner with us: 15% on direct book sales (affiliate sellers)",
    text: `Hi {{Name}},

We're looking for people who are willing to push P48X – Philippians 4:8 Expounded – and we want to reward you for it. If you sell the book directly and the buyer emails us with a receipt showing they got it from you, you get 15% off your own book purchases (or equivalent credit). One simple rule: the person says they got it from you and emails us with the receipt.

P48X is the ultimate guide to transforming your mind and spirit, rooted in Philippians 4:8. It's on Barnes & Noble, Apple Books, Smashwords, and Rakuten Kobo. There's also a free P48X app at Prayer Authority (daily reflections, Google Calendar integration, journal) and about 15 hours of audiobook in the author's voice.

Direct link to P48X page (book & app): https://www.prayerauthority.com/prayers/p48x.php

If you'd like to partner with us as an affiliate seller, reply to this email and we'll send you the exact terms and how to track referrals.

We're here when you're ready.\nCoral Crown Solutions · coralcrowntechnologies@gmail.com · (808) 393-0153`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#f0fdf4;border:2px solid #15803d;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(21,128,61,0.22),0 10px 28px -8px rgba(0,0,0,0.1);">
<div style="background:linear-gradient(145deg,#15803d 0%,#166534 45%,#14532d 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #22c55e;text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.95;">P48X · Affiliate sellers</p>
<h1 style="margin:0;font-size:26px;font-weight:800;letter-spacing:-0.02em;line-height:1.2;">Partner with us – 15% on direct sales</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">We're looking for people who want to push P48X. You get 15% off book purchases when your referral emails us with a receipt.</p>
</div>
<div style="padding:32px 28px;color:#14532d;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#15803d;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 24px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #86efac;padding-bottom:16px;">Hi {{Name}},</p>
<p style="margin:0 0 26px;font-size:15px;line-height:1.7;">We're looking for <strong>affiliate sellers</strong> who are willing to push <strong>P48X – Philippians 4:8 Expounded</strong>. Here's the deal: if you sell the book directly and that person emails us with a receipt showing they got it from you, <strong>you get 15% off your own book purchases</strong> (or equivalent credit). One simple rule: the buyer says they got it from you and emails us with the receipt.</p>
<p style="margin:28px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#15803d;text-transform:uppercase;">What you're promoting</p>
<p style="margin:0 0 18px;font-size:14px;line-height:1.7;">P48X is the ultimate guide to transforming your mind and spirit, rooted in Philippians 4:8. Available at <a href="https://www.barnesandnoble.com/w/p48x-eric-schaefer/1147510577?ean=2940181543621" style="color:#15803d;">Barnes &amp; Noble</a>, <a href="https://books.apple.com/us/book/p48x/id6746675717" style="color:#15803d;">Apple Books</a>, <a href="https://www.smashwords.com/books/view/1780908" style="color:#15803d;">Smashwords</a>, and <a href="https://www.kobo.com/us/en/ebook/p48x" style="color:#15803d;">Rakuten Kobo</a>. There's also a free <strong>P48X app</strong> at <a href="https://www.prayerauthority.com/prayers/p48x.php" style="color:#15803d;">Prayer Authority</a> (daily reflections, Google Calendar, journal) and about 15 hours of audiobook in the author's voice.</p>
<p style="margin:0 0 14px;font-size:14px;line-height:1.6;"><a href="https://www.prayerauthority.com/prayers/p48x.php" style="color:#15803d;font-weight:600;">Direct link: P48X page (book &amp; app)</a></p>
<div style="background:linear-gradient(145deg,#dcfce7 0%,#bbf7d0 100%);border:2px solid #15803d;border-radius:18px;padding:24px 26px;margin:28px 0;">
<p style="margin:0 0 14px;font-size:15px;color:#14532d;line-height:1.55;"><strong>Next step:</strong> If you'd like to partner with us as an affiliate seller, reply to this email and we'll send you the exact terms and how to track referrals. We're building a team of people who believe in this book and want to spread it.</p>
<p style="margin:0;font-size:13px;color:#166534;">Coral Crown Solutions | <a href="mailto:coralcrowntechnologies@gmail.com" style="color:#166534;">Email us</a> | (808) 393-0153</p>
</div>
</div>
</div>`,
  },
  "healing-herbals-smoke-shop": {
    subject: "Healing Herbals Wholesale 2025 – Kava, Blue Lotus, Kanna, Kratom | Smoke shop partner",
    text: `Hi {{Name}},

Healing Herbals Kava Collection – top-quality kava and botanicals from Vanuatu, Fiji, Samoa, and Hawaii. Kava (Piper methysticum) has been sought after for hundreds of years for relaxation, decreased anxiety, and mental clarity without the dulling effects of alcohol.

Why partner with Healing Herbals? Premium, lab-tested botanicals and beverages that sell fast: Kava vapes & products (our #1 seller), Kanna sprays & extracts, Blue Lotus, Kratom extracts & powders, exclusive Korthal alcohol-free THC/CBD/Kratom/Kava drinks. High margins (100–150% on wholesale), private labeling, custom blends, low MOQ, fast delivery.

Wholesale offers: 50% OFF at healingherbals.store – Code: Storefront3 (min $500 before discount). Code applies to packaged products and extracts under 1 g / herbs under 1 oz; for bulk see pricing doc below. Zelle to (631) 871-7641 for extra 2.5% off. We prefer $250 MOQ.

Our two most popular nicotine replacement products (see images): Kava Extract Juice and Blue Lotus Extract Juice – vape-ready, replaceable tops, refillable. Wholesale $27.50 each, suggested retail $50 each. For the full product list below, suggested retail for smoke shops is 40% markup on wholesale where not already specified.

Catalogs: 2025 product catalog (packaged & finished goods) – https://acrobat.adobe.com/id/urn:aaid:sc:VA6C2:f8168b99-2269-4e2b-8887-7781b959a710 | Bulk herbs & extracts (Kanna, Kava, Blue Lotus, Amanita, Kratom & more) – https://docs.google.com/document/d/1TB1pHCUEMJsMYjuiMs380r1Lly5bfE3UqCVKzxUZWB0/edit?usp=drivesdk | Korthal (exclusive wholesale) – https://acrobat.adobe.com/id/urn:aaid:sc:VA6C2:a6d3213b-821e-4c3a-b6ae-506bd5fa1587

To order wholesale: Robert "Robbie" Lattig (631) 871-7641 or E-mail for Wholesale: Herbalhealingsmarketing@gmail.com. Local Oahu: Eric (808) 393-0153.

Mahalo nui loa! Eric & Robbie – Healing Herbals Team`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#f0fdf4;border:2px solid #15803d;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(21,128,61,0.22),0 10px 28px -8px rgba(0,0,0,0.1);">
<div style="background:linear-gradient(145deg,#15803d 0%,#166534 45%,#14532d 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #22c55e;text-shadow:0 1px 2px rgba(0,0,0,0.15);text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.9;">Healing Herbals Wholesale 2025</p>
<h1 style="margin:0;font-size:26px;font-weight:800;letter-spacing:-0.03em;line-height:1.2;">Premium botanicals for smoke shops</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">Kava Collection · Blue Lotus · Kanna · Kratom · Korthal. Lab-tested, high margins.</p>
</div>
<div style="padding:32px 28px;color:#14532d;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#15803d;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 24px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #86efac;padding-bottom:16px;">Hi {{Name}},</p>
<p style="margin:0 0 26px;font-size:15px;line-height:1.7;"><strong>Healing Herbals Kava Collection</strong> – top-quality kava and botanicals from Vanuatu, Fiji, Samoa, and Hawaii. Kava (Piper methysticum) has been sought after for hundreds of years for relaxation, decreased anxiety, and mental clarity without the dulling effects of alcohol.</p>
<p style="margin:0 0 26px;font-size:15px;line-height:1.7;">Why partner with us? Premium, lab-tested botanicals that sell fast: <strong>Kava vapes & products</strong> (our #1 seller), <strong>Kanna</strong> sprays & extracts, <strong>Blue Lotus</strong>, <strong>Kratom</strong> extracts & powders, exclusive <strong>Korthal</strong> alcohol-free drinks. High margins (100–150% on wholesale), private labeling, custom blends, low MOQ, fast delivery.</p>
<p style="margin:28px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#15803d;text-transform:uppercase;">Wholesale offers</p>
<ul style="margin:0 auto 16px;padding-left:22px;font-size:14px;line-height:1.75;display:table;text-align:left;">
<li style="margin-bottom:6px;"><strong>50% OFF</strong> at healingherbals.store – Code: <strong>Storefront3</strong> (min $500 before discount). Applies to packaged products and extracts under 1 g / herbs under 1 oz; for bulk see links below.</li>
<li style="margin-bottom:6px;"><strong>Extra 2.5% OFF</strong> with Zelle to (631) 871-7641</li>
<li style="margin-bottom:0;">We prefer $250 MOQ. Direct invoice available.</li>
</ul>
<p style="margin:28px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#15803d;text-transform:uppercase;">Our two most popular nicotine replacement products</p>
<table style="margin:0 auto 22px;border-collapse:collapse;font-size:13px;text-align:left;">
<tr style="background:#dcfce7;"><th style="padding:10px 14px;border:1px solid #86efac;">Product</th><th style="padding:10px 14px;border:1px solid #86efac;">Wholesale</th><th style="padding:10px 14px;border:1px solid #86efac;">Retail</th></tr>
<tr><td style="padding:10px 14px;border:1px solid #86efac;">Kava Extract Juice (vape, replaceable top, refillable)</td><td style="padding:10px 14px;border:1px solid #86efac;">$27.50</td><td style="padding:10px 14px;border:1px solid #86efac;">$50</td></tr>
<tr><td style="padding:10px 14px;border:1px solid #86efac;">Blue Lotus Extract Juice (vape, replaceable top, refillable)</td><td style="padding:10px 14px;border:1px solid #86efac;">$27.50</td><td style="padding:10px 14px;border:1px solid #86efac;">$50</td></tr>
</table>
<p style="margin:24px 0 6px;font-size:11px;font-weight:700;letter-spacing:0.1em;color:#15803d;text-transform:uppercase;">Wholesale / smoke shop – full product list</p>
<p style="margin:0 0 12px;font-size:12px;color:#166534;">Suggested retail for smoke shops: 40% markup on wholesale where not already set (see Retail column below).</p>
<table style="margin:0 auto 16px;border-collapse:collapse;font-size:12px;text-align:left;width:100%;max-width:560px;">
<tr style="background:#dcfce7;"><th style="padding:8px 10px;border:1px solid #86efac;">Category / Product</th><th style="padding:8px 10px;border:1px solid #86efac;">Wholesale</th><th style="padding:8px 10px;border:1px solid #86efac;">Retail</th></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;font-weight:600;background:#ecfdf5;">Kanna</td><td colspan="2" style="padding:6px 10px;border:1px solid #86efac;"></td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">Loose leaf rough cut or milled (kilo / lb)</td><td style="padding:6px 10px;border:1px solid #86efac;">$225 / $145</td><td style="padding:6px 10px;border:1px solid #86efac;">$315 / $203</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">2.8% loose leaf (kilo / lb)</td><td style="padding:6px 10px;border:1px solid #86efac;">$545 / $325</td><td style="padding:6px 10px;border:1px solid #86efac;">$763 / $455</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">Resin / Channa Budder (25g–10 kg)</td><td style="padding:6px 10px;border:1px solid #86efac;">$15/g–$1.45/g</td><td style="padding:6px 10px;border:1px solid #86efac;">$21/g–$2.03/g</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">2.5%–8.6% white / beige / high-alkaloid extracts</td><td style="padding:6px 10px;border:1px solid #86efac;">From $165–$995</td><td style="padding:6px 10px;border:1px solid #86efac;">From $231–$1,393</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">Nasal sprays (regular / 2x)</td><td style="padding:6px 10px;border:1px solid #86efac;">$12.50 / $17.50</td><td style="padding:6px 10px;border:1px solid #86efac;">$17.50 / $24.50</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">Kanna vape juice (herb / extract infused L)</td><td style="padding:6px 10px;border:1px solid #86efac;">$95 / $525</td><td style="padding:6px 10px;border:1px solid #86efac;">$133 / $735</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;font-weight:600;background:#ecfdf5;">Blue Lotus</td><td colspan="2" style="padding:6px 10px;border:1px solid #86efac;"></td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">Flower (lb / kilo; 5–100 kg tiered)</td><td style="padding:6px 10px;border:1px solid #86efac;">$60 / $99; from $95–$80/kg</td><td style="padding:6px 10px;border:1px solid #86efac;">$84 / $139; from $133–$112/kg</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">Powdered extract (kilo / lb / 250g / 100g)</td><td style="padding:6px 10px;border:1px solid #86efac;">$275 / $190 / $135 / $95</td><td style="padding:6px 10px;border:1px solid #86efac;">$385 / $266 / $189 / $133</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">Resin extract</td><td style="padding:6px 10px;border:1px solid #86efac;">$379.99/kg–$100/100g</td><td style="padding:6px 10px;border:1px solid #86efac;">$532/kg–$140/100g</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">Refined high potency extract</td><td style="padding:6px 10px;border:1px solid #86efac;">$2,995/kg–$75/10g</td><td style="padding:6px 10px;border:1px solid #86efac;">$4,193/kg–$105/10g</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">Vape juice (gallon / ½ gal); medium/high potency ½ gal</td><td style="padding:6px 10px;border:1px solid #86efac;">$225 / $145; $575 / $975</td><td style="padding:6px 10px;border:1px solid #86efac;">$315 / $203; $805 / $1,365</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">Liquid extract 20% (gal–100 gal)</td><td style="padding:6px 10px;border:1px solid #86efac;">$325–$250/gal</td><td style="padding:6px 10px;border:1px solid #86efac;">$455–$350/gal</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">White Lotus flower / extract; Red Lotus; 98% Nuciferine</td><td style="padding:6px 10px;border:1px solid #86efac;">From $70–$545</td><td style="padding:6px 10px;border:1px solid #86efac;">From $98–$763</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;font-weight:600;background:#ecfdf5;">Kratom</td><td colspan="2" style="padding:6px 10px;border:1px solid #86efac;"></td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">81% / 70% freebase extract (100g / kg)</td><td style="padding:6px 10px;border:1px solid #86efac;">$750–$3,895; $575–$3,400</td><td style="padding:6px 10px;border:1px solid #86efac;">$1,050–$5,453; $805–$4,760</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">70% salt base (kg)</td><td style="padding:6px 10px;border:1px solid #86efac;">$4,200</td><td style="padding:6px 10px;border:1px solid #86efac;">$5,880</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">Red / Green / White vein (kg)</td><td style="padding:6px 10px;border:1px solid #86efac;">$7.49–$25</td><td style="padding:6px 10px;border:1px solid #86efac;">$15–$50</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">7-OH extract; 7-OH tablets 20mg (50–1000)</td><td style="padding:6px 10px;border:1px solid #86efac;">Inquire; $195–$1,150</td><td style="padding:6px 10px;border:1px solid #86efac;">Inquire; $273–$1,610</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;font-weight:600;background:#ecfdf5;">Kava</td><td colspan="2" style="padding:6px 10px;border:1px solid #86efac;"></td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">85% / 70% kavalactone paste (kg / lb / 250g / 100g)</td><td style="padding:6px 10px;border:1px solid #86efac;">$1,645–$325; $1,385–$275</td><td style="padding:6px 10px;border:1px solid #86efac;">$2,303–$455; $1,939–$385</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">Potent extract powder; instant 11.4% / heady 6.4% / body 6.6%</td><td style="padding:6px 10px;border:1px solid #86efac;">$515/kg–$105; $499–$195</td><td style="padding:6px 10px;border:1px solid #86efac;">$721/kg–$147; $699–$273</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">Micronized; medium grind (Fiji, Vanuatu, Tonga, Waka)</td><td style="padding:6px 10px;border:1px solid #86efac;">$135/lb–$225/kg; $90–$100/kg</td><td style="padding:6px 10px;border:1px solid #86efac;">$189/lb–$315/kg; $126–$140/kg</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">Liquid extract 5% (gal–100 gal); leaf per kg</td><td style="padding:6px 10px;border:1px solid #86efac;">$325–$250/gal; $185–$135</td><td style="padding:6px 10px;border:1px solid #86efac;">$455–$350/gal; $259–$189</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;font-weight:600;background:#ecfdf5;">Amanita Muscaria</td><td colspan="2" style="padding:6px 10px;border:1px solid #86efac;"></td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">Pantherina; Premium Closed Caps; Regalis; Grade A/B</td><td style="padding:6px 10px;border:1px solid #86efac;">$250–$1,295; $375–$1,050; $225–$775; $115–$250</td><td style="padding:6px 10px;border:1px solid #86efac;">$350–$1,813; $525–$1,470; $315–$1,085; $161–$350</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">Tincture 1L; extract (lb / kg)</td><td style="padding:6px 10px;border:1px solid #86efac;">$425; $1,500 / $2,350</td><td style="padding:6px 10px;border:1px solid #86efac;">$595; $2,100 / $3,290</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;font-weight:600;background:#ecfdf5;">Alternative herbs</td><td colspan="2" style="padding:6px 10px;border:1px solid #86efac;"></td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">Akuamma seed / extract powder / resin (low/high potency)</td><td style="padding:6px 10px;border:1px solid #86efac;">$45–$2,600/kg</td><td style="padding:6px 10px;border:1px solid #86efac;">$63–$3,640/kg</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">Mimosa Hostilis; Mad honey; African dream bean; Wild dagga</td><td style="padding:6px 10px;border:1px solid #86efac;">$275/kg; $275; $275; $195</td><td style="padding:6px 10px;border:1px solid #86efac;">$385/kg; $385; $385; $273</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;font-weight:600;background:#ecfdf5;">House products (15-item min)</td><td colspan="2" style="padding:6px 10px;border:1px solid #86efac;"></td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">Kanna nasal sprays (reg / 2x / 3x); mouth sprays (reg–4x)</td><td style="padding:6px 10px;border:1px solid #86efac;">$15–$25; $7.50–$25</td><td style="padding:6px 10px;border:1px solid #86efac;">$30–$50; $15–$50</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">High potency Kanna vapes; Kanna capsules; Kanna &amp; Blue Lotus gummies</td><td style="padding:6px 10px;border:1px solid #86efac;">$45/g, $25/half; $15/pack; $15/pack</td><td style="padding:6px 10px;border:1px solid #86efac;">$90/g, $50/half; $30; $30</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">High potency Blue Lotus vapes; regular vapes (Blue Lotus / Kanna)</td><td style="padding:6px 10px;border:1px solid #86efac;">$25/g, $15/half; $10</td><td style="padding:6px 10px;border:1px solid #86efac;">$50/g, $30/half; $20</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">Tinctures (Blue Lotus, Kanna, Sun Opener, California Poppy, Dagga, Wild Lettuce, Kava); mini Kava tincture</td><td style="padding:6px 10px;border:1px solid #86efac;">$13 each; $7.50</td><td style="padding:6px 10px;border:1px solid #86efac;">$26 each; $15</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">Kava shot bottles (72–5,000+ qty)</td><td style="padding:6px 10px;border:1px solid #86efac;">$4.375–$2.95/bottle</td><td style="padding:6px 10px;border:1px solid #86efac;">$8.75–$10</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;font-weight:600;background:#ecfdf5;">Individual retail (finished products)</td><td colspan="2" style="padding:6px 10px;border:1px solid #86efac;"></td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">Kava Extract Juice; Blue Lotus Extract Juice (vape, refillable)</td><td style="padding:6px 10px;border:1px solid #86efac;">$27.50 each</td><td style="padding:6px 10px;border:1px solid #86efac;">$50 each</td></tr>
<tr><td style="padding:6px 10px;border:1px solid #86efac;">Kava shots, seltzers, tinctures, instant, gummies; Kanna, Kratom; Korthal drinks</td><td style="padding:6px 10px;border:1px solid #86efac;">See house &amp; catalog</td><td style="padding:6px 10px;border:1px solid #86efac;">healingherbals.store</td></tr>
</table>
<p style="margin:20px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.1em;color:#15803d;text-transform:uppercase;">Catalogs</p>
<ul style="margin:0 auto 16px;padding-left:22px;font-size:13px;line-height:1.7;display:table;text-align:left;">
<li style="margin-bottom:8px;"><a href="https://acrobat.adobe.com/id/urn:aaid:sc:VA6C2:f8168b99-2269-4e2b-8887-7781b959a710" style="color:#15803d;font-weight:600;">2025 product catalog</a> (packaged &amp; finished goods)</li>
<li style="margin-bottom:8px;"><a href="https://docs.google.com/document/d/1TB1pHCUEMJsMYjuiMs380r1Lly5bfE3UqCVKzxUZWB0/edit?usp=drivesdk" style="color:#15803d;font-weight:600;">Bulk herbs &amp; extracts</a> (Kanna, Kava, Blue Lotus, Amanita, Kratom &amp; more)</li>
<li style="margin-bottom:0;"><a href="https://acrobat.adobe.com/id/urn:aaid:sc:VA6C2:a6d3213b-821e-4c3a-b6ae-506bd5fa1587" style="color:#15803d;font-weight:600;">Korthal</a> (exclusive wholesale)</li>
</ul>
<div style="background:linear-gradient(145deg,#dcfce7 0%,#bbf7d0 100%);border:2px solid #15803d;border-radius:18px;padding:24px 26px;margin:28px 0;box-shadow:0 4px 16px rgba(21,128,61,0.2);">
<p style="margin:0 0 10px;font-size:15px;color:#14532d;line-height:1.55;"><strong>To order wholesale:</strong> Robert "Robbie" Lattig <strong>(631) 871-7641</strong> · <a href="mailto:Herbalhealingsmarketing@gmail.com" style="color:#15803d;font-weight:600;">E-mail for Wholesale</a></p>
<p style="margin:0;font-size:14px;color:#166534;"><strong>Local Oahu:</strong> Eric (Healing Herbals) <strong>(808) 393-0153</strong></p>
</div>
<div style="margin-top:20px;text-align:center;"><img src="{{BASE_URL}}/promo/owner.png" alt="Owner" width="400" style="display:block;max-width:100%;height:auto;margin:0 auto;border:0;border-radius:16px;box-shadow:0 12px 32px -8px rgba(0,0,0,0.15);" /><p style="margin:8px 0 0;font-size:13px;color:#166534;font-weight:600;">Owner</p></div>
<div style="margin-top:28px;padding-top:24px;border-top:2px solid #86efac;"><p style="margin:0 0 10px;font-size:13px;color:#166534;">Our two most popular nicotine replacement products – Kava & Blue Lotus extract juices (vape-ready, replaceable tops, refillable). Wholesale $27.50 · Retail $50 each.</p><img src="{{BASE_URL}}/promo/healingherbals-bluelotus.png" alt="Blue Lotus Extract Juice" width="280" style="display:block;max-width:100%;height:auto;margin:0 auto;border:0;border-radius:20px;box-shadow:0 20px 52px -12px rgba(0,0,0,0.18);" /><img src="{{BASE_URL}}/promo/healingherbals-kava.png" alt="Kava Extract Juice" width="280" style="display:block;max-width:100%;height:auto;margin:12px auto 0;border:0;border-radius:20px;box-shadow:0 20px 52px -12px rgba(0,0,0,0.18);" /></div>
</div>
</div>`,
  },
  "healing-herbals-individual": {
    subject: "Healing Herbals – Kava & Blue Lotus for relaxation (vapes, shots, tinctures)",
    text: `Hi {{Name}},

Healing Herbals Kava Collection – top-quality kava and Blue Lotus from Vanuatu, Fiji, Samoa, and Hawaii. Kava (Piper methysticum) has been sought after for hundreds of years for relaxation, decreased anxiety, and mental clarity without the dulling effects of alcohol.

Our two most popular nicotine replacement products: Kava Extract Juice and Blue Lotus Extract Juice – vape-ready, replaceable tops, refillable – $50 each. Plus Kava shots, tinctures, seltzers, instant mixes, gummies; Kanna, Kratom; full catalog at healingherbals.store (50% off with code Storefront3, min $500 before discount).

Order: Herbalhealingsmarketing@gmail.com or Robbie (631) 871-7641. Local Oahu: Eric (808) 393-0153.

Mahalo nui loa! Eric & Robbie – Healing Herbals Team`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#f0fdf4;border:2px solid #15803d;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(21,128,61,0.22),0 10px 28px -8px rgba(0,0,0,0.1);">
<div style="background:linear-gradient(145deg,#15803d 0%,#166534 45%,#14532d 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #22c55e;text-shadow:0 1px 2px rgba(0,0,0,0.15);text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.9;">Healing Herbals</p>
<h1 style="margin:0;font-size:26px;font-weight:800;letter-spacing:-0.03em;line-height:1.2;">Kava & Blue Lotus – relaxation, naturally</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">Kava Collection · Blue Lotus · lab-tested. Vapes, shots, tinctures, gummies.</p>
</div>
<div style="padding:32px 28px;color:#14532d;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#15803d;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 24px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #86efac;padding-bottom:16px;">Hi {{Name}},</p>
<p style="margin:0 0 26px;font-size:15px;line-height:1.7;"><strong>Healing Herbals Kava Collection</strong> – top-quality kava and Blue Lotus from Vanuatu, Fiji, Samoa, and Hawaii. Kava (Piper methysticum) has been sought after for hundreds of years for relaxation, decreased anxiety, and mental clarity. Kavalactones and botanical compounds work without the dulling effects of alcohol.</p>
<p style="margin:28px 0 10px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#15803d;text-transform:uppercase;">Our two most popular nicotine replacement products</p>
<ul style="margin:0 auto 16px;padding-left:22px;font-size:14px;line-height:1.75;display:table;text-align:left;">
<li style="margin-bottom:6px;"><strong>Kava Extract Juice</strong> & <strong>Blue Lotus Extract Juice</strong> – suitable for vapes, replaceable tops, refillable juice – <strong>$50 each</strong></li>
<li style="margin-bottom:6px;">Kava shots, tinctures, seltzers, instant mixes, gummies; Kanna, Kratom</li>
<li style="margin-bottom:0;">Full catalog at <strong><a href="https://healingherbals.store" style="color:#15803d;">healingherbals.store</a></strong> (50% off with code Storefront3, min $500 before discount)</li>
</ul>
<div style="background:linear-gradient(145deg,#dcfce7 0%,#bbf7d0 100%);border:2px solid #15803d;border-radius:18px;padding:24px 26px;margin:28px 0;box-shadow:0 4px 16px rgba(21,128,61,0.2);">
<p style="margin:0 0 10px;font-size:15px;color:#14532d;line-height:1.55;"><strong>Order:</strong> <a href="mailto:Herbalhealingsmarketing@gmail.com" style="color:#15803d;">Herbalhealingsmarketing@gmail.com</a> or Robbie (631) 871-7641</p>
<p style="margin:0;font-size:14px;color:#166534;"><strong>Local Oahu:</strong> Eric (Healing Herbals) <strong>(808) 393-0153</strong></p>
</div>
<div style="margin-top:28px;padding-top:24px;border-top:2px solid #86efac;"><p style="margin:0 0 10px;font-size:13px;color:#166534;">Our two most popular nicotine replacement products – Kava & Blue Lotus extract juices (vape-ready, replaceable tops, refillable). $50 each.</p><img src="{{BASE_URL}}/promo/healingherbals-bluelotus.png" alt="Blue Lotus Extract Juice" width="280" style="display:block;max-width:100%;height:auto;margin:0 auto;border:0;border-radius:20px;box-shadow:0 20px 52px -12px rgba(0,0,0,0.18);" /><img src="{{BASE_URL}}/promo/healingherbals-kava.png" alt="Kava Extract Juice" width="280" style="display:block;max-width:100%;height:auto;margin:12px auto 0;border:0;border-radius:20px;box-shadow:0 20px 52px -12px rgba(0,0,0,0.18);" /></div>
</div>
</div>`,
  },
  "stella-brands": {
    subject: "Feature Stella the Cutest Corgi: brand sponsorship + healthy dog product placement",
    text: `Hi {{Name}},

I am reaching out with a sponsorship and product-placement opportunity for Stella the Cutest Corgi.

Stella is 12 years old, healthy, and has an active fan response in public and online: people regularly stop us at the beach and in public spaces to ask for photos, videos, and meet-and-greets. She is calm in crowds, takes direction, and performs well for camera setups and repeated takes.

She has been amazing in our lives, and we want the world to get to know her better.

Proof links:
- Spotify single: Stella the Cutest Corgi https://open.spotify.com/album/3XyAW4zKkR3ScrFiVvUEoN?si=UJ-q-jxoR2uFJBEw-9Hu4w
- Family Feud audition video: https://www.youtube.com/watch?v=Sq3to4XD7VY
- Family Feud grand prize local news: https://www.khon2.com/local-news/hawaii-family-wins-grand-prize-on-family-feud/
- News segment featuring Stella + audition story: https://www.youtube.com/watch?v=0GdFiJ51w4o
- Music video with Stella and me: https://youtu.be/i6fl1UcwlA8?si=cUP-dtYHeXH_Adzv
- Song lyric reference (corgi bold with a coat of gold): https://www.youtube.com/watch?v=G5NC6GGVolM

What we are hoping for from brand partners:
1) Paid sponsorships for healthy dog treats and supplements
2) Product placement in social media content and music-related media
3) Brand campaigns and ambassador relationships
4) Support for veterinary expenses (including dental cleaning)
5) Opportunities to feature and sell our Corgi children's books

If your team has any campaign where a standout, camera-ready corgi would increase engagement, this is the one to book. Passing on Stella would be a major missed opportunity for audience lift and brand warmth.

Tap here to contact me directly: mailto:coralcrowntechnologies@gmail.com
Phone: (808) 393-0153

Reply to this email and we can send rates, audience details, media kit, and available dates.

We're here when you're ready.
Coral Crown Solutions · coralcrowntechnologies@gmail.com · (808) 393-0153`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#fff7ed;border:2px solid #ea580c;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(234,88,12,0.25),0 10px 28px -8px rgba(0,0,0,0.1);">
<div style="background:linear-gradient(145deg,#ea580c 0%,#c2410c 50%,#9a3412 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #fdba74;text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.95;">Stella the Cutest Corgi</p>
<h1 style="margin:0;font-size:26px;font-weight:800;letter-spacing:-0.02em;line-height:1.2;">Sponsorship + Product Placement Opportunity</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">Healthy treats, supplements, social campaigns, and paid brand features.</p>
</div>
<div style="padding:32px 28px;color:#7c2d12;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#c2410c;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 24px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #fed7aa;padding-bottom:16px;">Hi {{Name}},</p>
<p style="margin:0 0 20px;font-size:15px;line-height:1.7;">I am reaching out with a sponsorship and product-placement opportunity for <strong>Stella the Cutest Corgi</strong>. Stella is <strong>12 years old</strong>, healthy, calm in public, extremely photogenic, and very easy to direct on camera.</p>
<p style="margin:0 0 18px;font-size:14px;line-height:1.7;">She has been amazing in our lives, and we want the world to get to know her better. People constantly stop us for photos at the beach and in public. If your team is looking for a high-engagement dog for brand content, Stella is a strong fit for immediate campaign impact.</p>
<div style="background:#fff;border:2px solid #fb923c;border-radius:18px;padding:20px 22px;margin:22px 0;text-align:left;">
<p style="margin:0 0 10px;font-size:13px;color:#9a3412;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;">Proof + media links</p>
<p style="margin:0 0 8px;font-size:13px;line-height:1.6;"><a href="https://open.spotify.com/album/3XyAW4zKkR3ScrFiVvUEoN?si=UJ-q-jxoR2uFJBEw-9Hu4w" style="color:#c2410c;">Spotify: Stella the Cutest Corgi</a></p>
<p style="margin:0 0 8px;font-size:13px;line-height:1.6;"><a href="https://www.youtube.com/watch?v=Sq3to4XD7VY" style="color:#c2410c;">Family Feud audition video</a></p>
<p style="margin:0 0 8px;font-size:13px;line-height:1.6;"><a href="https://www.khon2.com/local-news/hawaii-family-wins-grand-prize-on-family-feud/" style="color:#c2410c;">KHON2: Grand prize article</a></p>
<p style="margin:0 0 8px;font-size:13px;line-height:1.6;"><a href="https://www.youtube.com/watch?v=0GdFiJ51w4o" style="color:#c2410c;">News segment featuring Stella</a></p>
<p style="margin:0 0 8px;font-size:13px;line-height:1.6;"><a href="https://youtu.be/i6fl1UcwlA8?si=cUP-dtYHeXH_Adzv" style="color:#c2410c;">Music video with Stella</a></p>
<p style="margin:0;font-size:13px;line-height:1.6;"><a href="https://www.youtube.com/watch?v=G5NC6GGVolM" style="color:#c2410c;">Song reference (corgi bold with a coat of gold)</a></p>
</div>
<p style="margin:0 0 14px;font-size:14px;line-height:1.7;"><strong>What we are hoping for:</strong> paid sponsorships, healthy treat/supplement partnerships, paid product placement, and ongoing brand ambassador campaigns. We are also looking for support funding for vet care (including teeth cleaning), and opportunities to feature/sell our Corgi children's books.</p>
<div style="background:linear-gradient(145deg,#ffedd5 0%,#fed7aa 100%);border:2px solid #c2410c;border-radius:16px;padding:18px 20px;margin:22px 0;">
<p style="margin:0 0 10px;font-size:14px;color:#7c2d12;line-height:1.55;"><strong>Next step:</strong> Reply and we will send rates, media kit, audience fit, and availability.</p>
<p style="margin:0;font-size:13px;color:#9a3412;font-style:italic;">Passing on Stella would be a major missed opportunity for engagement and brand warmth.</p>
</div>
<div style="background:linear-gradient(145deg,#ffedd5 0%,#fdba74 100%);border:2px solid #ea580c;border-radius:14px;padding:16px;margin:18px 0 20px;">
<p style="margin:0 0 10px;font-size:14px;color:#7c2d12;"><strong>Contact me directly</strong></p>
<p style="margin:0 0 12px;"><a href="mailto:coralcrowntechnologies@gmail.com?subject=Stella%20Sponsorship%20Inquiry" style="display:inline-block;background:#c2410c;color:#fff;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:700;">Email coralcrowntechnologies@gmail.com</a></p>
<p style="margin:0;font-size:13px;color:#7c2d12;">Call/Text: <strong>(808) 393-0153</strong></p>
</div>
<div style="margin-top:8px;padding-top:18px;border-top:2px solid #fed7aa;">
<p style="margin:0 0 8px;font-size:12px;color:#7c2d12;font-weight:700;">1) Stella song cover - her official branding image</p>
<img src="{{BASE_URL}}/promo/stella-cover.png" alt="Stella the Cutest Corgi song cover and branding image" width="280" style="display:block;max-width:100%;height:auto;margin:0 auto 10px;border-radius:18px;" />
<p style="margin:0 0 8px;font-size:12px;color:#7c2d12;font-weight:700;">2) Stella featured in local news coverage</p>
<img src="{{BASE_URL}}/promo/stella-news.png" alt="Stella featured on local news" width="280" style="display:block;max-width:100%;height:auto;margin:0 auto 10px;border-radius:18px;" />
<p style="margin:0 0 8px;font-size:12px;color:#7c2d12;font-weight:700;">3) Stella at the dog park socializing with another corgi</p>
<img src="{{BASE_URL}}/promo/stella-dogpark.png" alt="Stella at the dog park with another corgi" width="280" style="display:block;max-width:100%;height:auto;margin:0 auto 10px;border-radius:18px;" />
<p style="margin:0 0 8px;font-size:12px;color:#7c2d12;font-weight:700;">4) Stella in her hat and vest on a platform</p>
<img src="{{BASE_URL}}/promo/stella-hat.png" alt="Stella wearing a hat and vest on a platform" width="280" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:18px;" />
</div>
<p style="margin:12px 0 0;font-size:13px;color:#7c2d12;">Coral Crown Solutions · <a href="mailto:coralcrowntechnologies@gmail.com" style="color:#c2410c;">coralcrowntechnologies@gmail.com</a> · (808) 393-0153</p>
</div>
</div>`,
  },
  "stella-media": {
    subject: "Stella the Cutest Corgi for magazines, commercials, TV, film, and featured media",
    text: `Hi {{Name}},

I am pitching Stella the Cutest Corgi for media placement, magazine features, commercial spots, and on-camera opportunities.

Stella is 12 years old, extremely well-behaved in public, takes direction, and is consistently requested for photos by strangers when we are out. She handles busy environments and performs well in front of cameras.

She has been amazing in our lives, and we want the world to get to know her better.

Media references:
- Spotify single: https://open.spotify.com/album/3XyAW4zKkR3ScrFiVvUEoN?si=UJ-q-jxoR2uFJBEw-9Hu4w
- Family Feud audition: https://www.youtube.com/watch?v=Sq3to4XD7VY
- KHON2 grand prize article: https://www.khon2.com/local-news/hawaii-family-wins-grand-prize-on-family-feud/
- News segment: https://www.youtube.com/watch?v=0GdFiJ51w4o
- Music video: https://youtu.be/i6fl1UcwlA8?si=cUP-dtYHeXH_Adzv

What we are hoping for from media partners:
- Print + digital magazine shoots
- Commercial and branded video work
- Film/TV featured dog roles
- Event appearances and social media collaborations
- Features that also mention support opportunities for vet care and our Corgi children's books

If your publication or production team wants a standout, camera-friendly corgi that drives positive audience reaction, Stella is ready.

Tap here to contact me directly: mailto:coralcrowntechnologies@gmail.com
Phone: (808) 393-0153

Reply for availability, media kit, and booking details.

We're here when you're ready.
Coral Crown Solutions · coralcrowntechnologies@gmail.com · (808) 393-0153`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#f8fafc;border:2px solid #2563eb;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(37,99,235,0.23),0 10px 28px -8px rgba(0,0,0,0.1);">
<div style="background:linear-gradient(145deg,#2563eb 0%,#1d4ed8 50%,#1e40af 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #93c5fd;text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.95;">Stella the Cutest Corgi</p>
<h1 style="margin:0;font-size:26px;font-weight:800;letter-spacing:-0.02em;line-height:1.2;">Media + Commercial Booking Inquiry</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">Magazine features, commercials, TV/film roles, and social campaigns.</p>
</div>
<div style="padding:32px 28px;color:#1e3a8a;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#1d4ed8;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 24px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #bfdbfe;padding-bottom:16px;">Hi {{Name}},</p>
<p style="margin:0 0 16px;font-size:15px;line-height:1.7;">I am pitching <strong>Stella the Cutest Corgi</strong> for media placement and production opportunities. Stella is <strong>12 years old</strong>, very well-behaved in public, follows direction, and is naturally camera-ready.</p>
<p style="margin:0 0 18px;font-size:14px;line-height:1.7;">She has been amazing in our lives, and we want the world to get to know her better. She gets constant attention in public and is frequently requested for photos and interaction, especially at beach and event locations.</p>
<div style="background:#fff;border:2px solid #60a5fa;border-radius:18px;padding:20px 22px;margin:22px 0;text-align:left;">
<p style="margin:0 0 10px;font-size:13px;color:#1e40af;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;">Links</p>
<p style="margin:0 0 8px;font-size:13px;"><a href="https://open.spotify.com/album/3XyAW4zKkR3ScrFiVvUEoN?si=UJ-q-jxoR2uFJBEw-9Hu4w" style="color:#1d4ed8;">Spotify single</a></p>
<p style="margin:0 0 8px;font-size:13px;"><a href="https://www.youtube.com/watch?v=Sq3to4XD7VY" style="color:#1d4ed8;">Family Feud audition video</a></p>
<p style="margin:0 0 8px;font-size:13px;"><a href="https://www.khon2.com/local-news/hawaii-family-wins-grand-prize-on-family-feud/" style="color:#1d4ed8;">KHON2 grand prize article</a></p>
<p style="margin:0 0 8px;font-size:13px;"><a href="https://www.youtube.com/watch?v=0GdFiJ51w4o" style="color:#1d4ed8;">News segment</a></p>
<p style="margin:0;font-size:13px;"><a href="https://youtu.be/i6fl1UcwlA8?si=cUP-dtYHeXH_Adzv" style="color:#1d4ed8;">Music video</a></p>
</div>
<p style="margin:0 0 14px;font-size:14px;line-height:1.7;"><strong>What we are hoping for:</strong> print/digital editorial, commercials, branded content, TV/film dog roles, and social collaborations. We also welcome partners willing to support vet care expenses (including teeth cleaning) and help feature our Corgi children's books.</p>
<div style="background:linear-gradient(145deg,#dbeafe 0%,#bfdbfe 100%);border:2px solid #1d4ed8;border-radius:16px;padding:18px 20px;margin:22px 0;">
<p style="margin:0 0 8px;font-size:14px;color:#1e3a8a;line-height:1.55;"><strong>Next step:</strong> Reply for media kit, availability, and booking details.</p>
<p style="margin:0;font-size:13px;color:#1e40af;font-style:italic;">If you need a standout corgi for visual impact, Stella is ready to go.</p>
</div>
<div style="background:linear-gradient(145deg,#dbeafe 0%,#93c5fd 100%);border:2px solid #1d4ed8;border-radius:14px;padding:16px;margin:18px 0 20px;">
<p style="margin:0 0 10px;font-size:14px;color:#1e3a8a;"><strong>Contact me directly</strong></p>
<p style="margin:0 0 12px;"><a href="mailto:coralcrowntechnologies@gmail.com?subject=Stella%20Media%20Feature%20Inquiry" style="display:inline-block;background:#1d4ed8;color:#fff;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:700;">Email coralcrowntechnologies@gmail.com</a></p>
<p style="margin:0;font-size:13px;color:#1e3a8a;">Call/Text: <strong>(808) 393-0153</strong></p>
</div>
<div style="margin-top:8px;padding-top:18px;border-top:2px solid #bfdbfe;">
<p style="margin:0 0 8px;font-size:12px;color:#1e3a8a;font-weight:700;">1) Stella song cover - official visual identity</p>
<img src="{{BASE_URL}}/promo/stella-cover.png" alt="Stella the Cutest Corgi song cover and official visual identity" width="280" style="display:block;max-width:100%;height:auto;margin:0 auto 10px;border-radius:18px;" />
<p style="margin:0 0 8px;font-size:12px;color:#1e3a8a;font-weight:700;">2) Stella highlighted in local TV news</p>
<img src="{{BASE_URL}}/promo/stella-news.png" alt="Stella highlighted in local TV news" width="280" style="display:block;max-width:100%;height:auto;margin:0 auto 10px;border-radius:18px;" />
<p style="margin:0 0 8px;font-size:12px;color:#1e3a8a;font-weight:700;">3) Stella in social/public setting at dog park</p>
<img src="{{BASE_URL}}/promo/stella-dogpark.png" alt="Stella in social public setting at dog park" width="280" style="display:block;max-width:100%;height:auto;margin:0 auto 10px;border-radius:18px;" />
<p style="margin:0 0 8px;font-size:12px;color:#1e3a8a;font-weight:700;">4) Stella in wardrobe (hat + vest), camera-ready look</p>
<img src="{{BASE_URL}}/promo/stella-hat.png" alt="Stella in camera-ready wardrobe wearing hat and vest" width="280" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:18px;" />
</div>
<p style="margin:12px 0 0;font-size:13px;color:#1e3a8a;">Coral Crown Solutions · <a href="mailto:coralcrowntechnologies@gmail.com" style="color:#1d4ed8;">coralcrowntechnologies@gmail.com</a> · (808) 393-0153</p>
</div>
</div>`,
  },
  "stella-talent": {
    subject: "Talent booking inquiry: Stella the Cutest Corgi (commercials, product shoots, paid appearances)",
    text: `Hi {{Name}},

I am reaching out to discuss talent representation and paid booking opportunities for Stella the Cutest Corgi.

Stella is 12 years old, highly social, calm in public, and follows directions well. She is ideal for:
- Commercials and ad campaigns
- Product placement for healthy dog treats/supplements
- Film/TV pet features
- Event appearances and sponsored content

She has been amazing in our lives, and we want the world to get to know her better through meaningful bookings and exposure.

Track record and proof:
- Family Feud audition + national TV story
- KHON2 grand prize local news coverage
- Original Spotify single and music/video content centered on Stella

Links:
https://open.spotify.com/album/3XyAW4zKkR3ScrFiVvUEoN?si=UJ-q-jxoR2uFJBEw-9Hu4w
https://www.youtube.com/watch?v=Sq3to4XD7VY
https://www.khon2.com/local-news/hawaii-family-wins-grand-prize-on-family-feud/
https://www.youtube.com/watch?v=0GdFiJ51w4o
https://youtu.be/i6fl1UcwlA8?si=cUP-dtYHeXH_Adzv

What we are hoping for from agencies/casting teams:
- Representation or direct paid bookings
- Commercial and film/TV casting opportunities
- Product placement and sponsorship deals
- Sponsor support for vet/dental maintenance (especially teeth cleaning)
- Opportunities to feature and promote our Corgi children's books

Tap here to contact me directly: mailto:coralcrowntechnologies@gmail.com
Phone: (808) 393-0153

Please reply if your agency or casting team is open to discussing representation or direct bookings.

We're here when you're ready.
Coral Crown Solutions · coralcrowntechnologies@gmail.com · (808) 393-0153`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#faf5ff;border:2px solid #7e22ce;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px -15px rgba(126,34,206,0.24),0 10px 28px -8px rgba(0,0,0,0.1);">
<div style="background:linear-gradient(145deg,#7e22ce 0%,#6b21a8 50%,#581c87 100%);color:#fff;padding:32px 28px;border-bottom:4px solid #d8b4fe;text-align:center;">
<p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.95;">Stella the Cutest Corgi</p>
<h1 style="margin:0;font-size:26px;font-weight:800;letter-spacing:-0.02em;line-height:1.2;">Talent Agency + Casting Booking</h1>
<p style="margin:14px 0 0;font-size:15px;opacity:0.95;">Commercials, paid appearances, product shoots, and sponsorship campaigns.</p>
</div>
<div style="padding:32px 28px;color:#581c87;text-align:center;">
<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#6b21a8;text-transform:uppercase;">Hello</p>
<p style="margin:0 0 24px;font-size:18px;font-weight:600;line-height:1.4;border-bottom:2px solid #e9d5ff;padding-bottom:16px;">Hi {{Name}},</p>
<p style="margin:0 0 16px;font-size:15px;line-height:1.7;">I am reaching out to discuss representation and paid bookings for <strong>Stella the Cutest Corgi</strong>. Stella is <strong>12 years old</strong>, calm, social, and highly responsive to direction on set.</p>
<ul style="margin:0 auto 18px;padding-left:20px;font-size:14px;line-height:1.75;display:table;text-align:left;">
<li>Commercial spots and ad campaigns</li>
<li>Product placement for healthy pet treats and supplements</li>
<li>Film and TV pet features</li>
<li>Live event appearances and sponsored social content</li>
</ul>
<div style="background:#fff;border:2px solid #c084fc;border-radius:18px;padding:20px 22px;margin:22px 0;text-align:left;">
<p style="margin:0 0 10px;font-size:13px;color:#6b21a8;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;">Proof + links</p>
<p style="margin:0 0 8px;font-size:13px;"><a href="https://open.spotify.com/album/3XyAW4zKkR3ScrFiVvUEoN?si=UJ-q-jxoR2uFJBEw-9Hu4w" style="color:#7e22ce;">Spotify single</a></p>
<p style="margin:0 0 8px;font-size:13px;"><a href="https://www.youtube.com/watch?v=Sq3to4XD7VY" style="color:#7e22ce;">Family Feud audition</a></p>
<p style="margin:0 0 8px;font-size:13px;"><a href="https://www.khon2.com/local-news/hawaii-family-wins-grand-prize-on-family-feud/" style="color:#7e22ce;">KHON2 grand prize article</a></p>
<p style="margin:0 0 8px;font-size:13px;"><a href="https://www.youtube.com/watch?v=0GdFiJ51w4o" style="color:#7e22ce;">News segment</a></p>
<p style="margin:0;font-size:13px;"><a href="https://youtu.be/i6fl1UcwlA8?si=cUP-dtYHeXH_Adzv" style="color:#7e22ce;">Music video</a></p>
</div>
<p style="margin:0 0 14px;font-size:14px;line-height:1.7;">She has been amazing in our lives, and we want the world to know her better. We are open to representation, direct paid placements, and sponsor support (including veterinary and dental care support). We also have Corgi children's books available for partner promotions.</p>
<div style="background:linear-gradient(145deg,#f3e8ff 0%,#e9d5ff 100%);border:2px solid #7e22ce;border-radius:16px;padding:18px 20px;margin:22px 0;">
<p style="margin:0 0 8px;font-size:14px;color:#581c87;line-height:1.55;"><strong>Next step:</strong> Reply if your team is open to representation or direct booking discussion.</p>
<p style="margin:0;font-size:13px;color:#6b21a8;font-style:italic;">Stella drives attention naturally and would be an immediate value-add on camera.</p>
</div>
<div style="background:linear-gradient(145deg,#f3e8ff 0%,#d8b4fe 100%);border:2px solid #7e22ce;border-radius:14px;padding:16px;margin:18px 0 20px;">
<p style="margin:0 0 10px;font-size:14px;color:#581c87;"><strong>Contact me directly</strong></p>
<p style="margin:0 0 12px;"><a href="mailto:coralcrowntechnologies@gmail.com?subject=Stella%20Talent%20Booking%20Inquiry" style="display:inline-block;background:#7e22ce;color:#fff;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:700;">Email coralcrowntechnologies@gmail.com</a></p>
<p style="margin:0;font-size:13px;color:#581c87;">Call/Text: <strong>(808) 393-0153</strong></p>
</div>
<div style="margin-top:8px;padding-top:18px;border-top:2px solid #e9d5ff;">
<p style="margin:0 0 8px;font-size:12px;color:#581c87;font-weight:700;">1) Stella song cover - core brand image</p>
<img src="{{BASE_URL}}/promo/stella-cover.png" alt="Stella the Cutest Corgi song cover core brand image" width="280" style="display:block;max-width:100%;height:auto;margin:0 auto 10px;border-radius:18px;" />
<p style="margin:0 0 8px;font-size:12px;color:#581c87;font-weight:700;">2) Stella featured on local news coverage</p>
<img src="{{BASE_URL}}/promo/stella-news.png" alt="Stella featured in local news coverage" width="280" style="display:block;max-width:100%;height:auto;margin:0 auto 10px;border-radius:18px;" />
<p style="margin:0 0 8px;font-size:12px;color:#581c87;font-weight:700;">3) Stella at dog park with another corgi (social temperament)</p>
<img src="{{BASE_URL}}/promo/stella-dogpark.png" alt="Stella at dog park with another corgi showing social temperament" width="280" style="display:block;max-width:100%;height:auto;margin:0 auto 10px;border-radius:18px;" />
<p style="margin:0 0 8px;font-size:12px;color:#581c87;font-weight:700;">4) Stella in hat + vest (wardrobe and set readiness)</p>
<img src="{{BASE_URL}}/promo/stella-hat.png" alt="Stella in hat and vest showing wardrobe and set readiness" width="280" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:18px;" />
</div>
<p style="margin:12px 0 0;font-size:13px;color:#581c87;">Coral Crown Solutions · <a href="mailto:coralcrowntechnologies@gmail.com" style="color:#7e22ce;">coralcrowntechnologies@gmail.com</a> · (808) 393-0153</p>
</div>
</div>`,
  },
};
