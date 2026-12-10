export const nav = [
  { href: "/explore", label: "Explore" },
  { href: "/products", label: "Features" },
  { href: "/creators", label: "For creators" },
  { href: "/safety", label: "Safety" },
  { href: "/support", label: "Support" },
  { href: "/pricing", label: "Pricing" },
] as const;

/** Full-screen mobile menu, in the order of the Figma mobile navigation menu. */
export const mobileNav = [
  { href: "/", label: "Home" },
  ...nav.slice(0, 5),
  { href: "/about", label: "About" },
  { href: "/download", label: "Download" },
  { href: "/help", label: "Help" },
  { href: "/legal/privacy", label: "Privacy" },
  { href: "/legal/terms", label: "Terms" },
  { href: "/legal/guidelines", label: "Guidelines" },
  { href: "/legal/refunds", label: "Refund policy" },
  { href: "/legal/account-deletion", label: "Delete account" },
  { href: "/pricing", label: "Pricing" },
] as const;

/** Footer link columns, each with a heading. */
export const footer = [
  {
    title: "Quick links",
    links: [
      { href: "/explore", label: "Explore" },
      { href: "/products", label: "Features" },
      { href: "/live", label: "Live" },
      { href: "/creators", label: "For creators" },
      { href: "/pricing", label: "Pricing" },
      { href: "/about", label: "About us" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "/help", label: "Help center" },
      { href: "/support", label: "Contact us" },
      { href: "/safety", label: "Safety" },
      { href: "/download", label: "Download the app" },
    ],
  },
  {
    title: "Legal & trust",
    links: [
      { href: "/legal/terms", label: "Terms of service" },
      { href: "/legal/privacy", label: "Privacy policy" },
      { href: "/legal/guidelines", label: "Community guidelines" },
      { href: "/legal/refunds", label: "Refund policy" },
      { href: "/legal/account-deletion", label: "Delete account" },
    ],
  },
] as const;

export const faqs = [
  {
    q: "What is Cheebo?",
    a: "Cheebo is a place for real conversations. Video calls, voice, chat, and live streams with people you choose — not another feed to scroll.",
  },
  {
    q: "How do calls work?",
    a: "Open a creator’s profile, see if they are available, and start a private video call, voice call, or chat. Live streams are open when a creator is on air.",
  },
  {
    q: "How do creators get paid?",
    a: "Creators set up a profile, go available or go live, and get paid for eligible interactions. Earnings and eligibility are subject to creator terms.",
  },
  {
    q: "Is Cheebo private?",
    a: "Private calls stay between the people on them. You control who you talk to, and you can leave any conversation. Safety tools live in the app and on the Safety page.",
  },
] as const;

/** Home page FAQ — questions from the Figma home design. */
export const homeFaqs = [
  {
    q: "How do I start a conversation?",
    a: "Open a creator’s profile, see if they are available, and start a private video call, voice call, or chat. Live streams are open when a creator is on air.",
  },
  {
    q: "Can I earn as a creator?",
    a: "Yes. Creators set up a profile, go available or go live, and get paid for eligible interactions. Earnings depend on activity and applicable creator terms.",
  },
  {
    q: "Is Cheebo available on Android?",
    a: "Yes. Download it from Google Play to get started.",
  },
  {
    q: "Can someone record my call?",
    a: "No. In-call screenshots and screen recording are restricted on supported devices. Recording or sharing a private call without everyone’s consent also breaks our community guidelines.",
  },
] as const;

export const legalPages = {
  guidelines: {
    title: "Community guidelines",
    lede: "Cheebo is for conversations people can leave feeling okay. These are the rules of the room.",
    sections: [
      {
        heading: "Be a person, not a problem",
        body: "Talk to the human on the other side. No harassment, hate, sexual content involving minors, threats, or spam. One warning is not a promise of another.",
      },
      {
        heading: "Consent is the whole call",
        body: "Do not record, screenshot, or share a private call unless everyone on it agrees. Leave when someone asks you to.",
      },
      {
        heading: "Creators set the tone",
        body: "A creator can end a call, block an account, or decline a request. Paying for time does not buy permission to cross a boundary.",
      },
    ],
  },
  privacy: {
    title: "Privacy policy",
    lede: "Private by design means we collect what the product needs, and we say so in plain language.",
    sections: [
      {
        heading: "What we use",
        body: "Account details such as your phone number, profile name, and the calls, chats, and payments you make. Device and log data help us keep the service up and spot abuse.",
      },
      {
        heading: "What we do not do",
        body: "We do not sell your conversations. Private calls are not a public feed. We do not use your chats to train a public model.",
      },
      {
        heading: "Your controls",
        body: "You can edit your profile, block people, and ask us to delete your account. Deletion removes the account from the product, subject to records we must keep for safety, fraud, and law.",
      },
    ],
  },
  "account-deletion": {
    title: "Delete your Cheebo account.",
    lede: "You can ask us to delete your Cheebo account and its data at any time, even if you no longer have the app.",
    sections: [
      {
        heading: "Request deletion",
        body: "Use the account deletion option in the app if available, or submit a request below.",
      },
      {
        heading: "Verification",
        body: "The team may need to verify account ownership before processing your request.",
      },
      {
        heading: "What happens next",
        body: "Your profile, chat history, and creator availability leave the product. People you talked to will no longer see you as available.",
      },
      {
        heading: "What we may keep",
        body: "We may retain limited records for fraud prevention, safety investigations, tax, and legal claims. Those records are not used to put you back in the app.",
      },
      {
        heading: "Coins left behind",
        body: "Spend or request a review of unused coins before you delete. Deletion does not cash out a balance on its own.",
      },
    ],
  },
} as const;

export type LegalSlug = keyof typeof legalPages;
