import guidelines from "./guidelines.json";
import privacy from "./privacy.json";
import safety from "./safety.json";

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

export const policies = { privacy, guidelines, safety } satisfies Record<string, Policy>;

export type PolicySlug = keyof typeof policies;
