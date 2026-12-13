/**
 * A live example for a service page, shown after the workflow.
 *
 * Service pages described what we do and offered nothing to click. Someone
 * reading one is deciding whether to buy; proof belongs there more than
 * anywhere else on the site.
 *
 * Only add an entry when there is a real, visitable result and the figures
 * were measured. Every number below came from the project's own case-study
 * document and was measured on the live site.
 */
export interface ServiceProof {
  eyebrow: string;
  heading: string;
  intro: string;
  points: string[];
  visitUrl: string;
  visitLabel: string;
  caseStudyUrl?: string;
}

export const serviceProof: Record<string, ServiceProof> = {
  "author-website": {
    eyebrow: "See It In The Wild",
    heading: "A site the author actually runs",
    intro:
      "We built encouragingpoetics.com for poet Kalandice Thomas — and then handed her the keys. She writes posts, adds events and updates her book page herself, without us in the loop.",
    points: [
      "Images she uploads are compressed automatically — a 3.4 MB phone photo became 17 KB",
      "The whole site's image weight: 42 MB reduced to 2.8 MB",
      "9 pages submitted and indexed, with structured data for her book and events",
      "Running cost after handover: the domain. Around $15 a year",
      "Built, tested and live in about a week",
    ],
    visitUrl: "https://encouragingpoetics.com",
    visitLabel: "Visit the site",
    caseStudyUrl: "/journal/case-study-encouraging-poetics",
  },
};

export function getServiceProof(id: string): ServiceProof | undefined {
  return serviceProof[id];
}
