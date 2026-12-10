import guidelines from "./guidelines.json";
import privacy from "./privacy.json";
import refunds from "./refunds.json";
import safety from "./safety.json";
import terms from "./terms.json";

/** A paragraph, or a list with an optional lead-in line. */
export type PolicyBlock = string | { intro?: string; items: string[] };

export type PolicySection = {
  id: string;
  title: string;
  content?: PolicyBlock[];
  subsections?: PolicySection[];
};

export type Policy = {
  title: string;
  lede: string;
  lastUpdated: string;
  sections: PolicySection[];
};

/**
 * The wording of these documents matches the Biffle policies, with the product
 * name changed. Keep the two in step when either changes.
 */
export const policies = { privacy, terms, refunds, guidelines, safety } satisfies Record<string, Policy>;

export type PolicySlug = keyof typeof policies;
