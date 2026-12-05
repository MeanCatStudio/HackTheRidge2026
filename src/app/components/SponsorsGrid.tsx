"use client";

import React from "react";

export interface Sponsor {
  id: number;
  name: string;
  logoUrl: string;
  websiteUrl: string;
  tier: 1 | 2 | 3 | 4 | 5;
}

const CURRENT_YEAR_SPONSORS: Sponsor[] = [
  {
    id: 1,
    name: "Emkal",
    logoUrl: "https://www.dillonr.ca/user/pages/images/emkal.png",
    websiteUrl: "https://www.emkal.ca/",
    tier: 1,
  },
  {
    id: 2,
    name: "Shopify",
    logoUrl: "https://shopify-assets.shopifycdn.com/shopifycloud/brochure/assets/brand-assets/shopify-logo-primary-logo-456baa801ee66a0a435671082365958316831c9960c480451dd0330bcdae304f.svg",
    websiteUrl: "https://www.shopify.com",
    tier: 4,
  },  
  {
    id: 3,
    name: "Halton Environmental Network",
    logoUrl: "https://static.wixstatic.com/media/f9a1ee_18dd6de08f794181b8ee55e4a8e3f88e~mv2.png/v1/fit/w_2500,h_1330,al_c/f9a1ee_18dd6de08f794181b8ee55e4a8e3f88e~mv2.png",
    websiteUrl: "https://www.haltonenvironment.ca/",
    tier: 1,
  },
  {
    id: 4,
    name: "Toronto Metropolitan",
    logoUrl: "/tmu.png.png",
    websiteUrl: "https://www.torontomu.ca/",
    tier: 4,
  },  
  {
    id: 5,
    name: "Deloitte",
    logoUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Logo_of_Deloitte.svg/3840px-Logo_of_Deloitte.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail",
    websiteUrl: "https://www.deloitte.com/",
    tier: 4,
  },  
  {
    id: 6,
    name: "University of Waterloo",
    logoUrl: "/uwaterloo-logo.png",
    websiteUrl: "https://uwaterloo.ca/",
    tier: 4,
  },  
  {
    id: 7,
    name: "Brock University",
    logoUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Brock_University_Logo_2022.svg/1280px-Brock_University_Logo_2022.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20230630120706",
    websiteUrl: "https://brocku.ca/",
    tier: 5,
  },
  {
    id: 8,
    name: "Art of Problem Solving",
    logoUrl: "https://artofproblemsolving.com/assets/images/logos/aops-online.svg",
    websiteUrl: "https://artofproblemsolving.com/",
    tier: 5,
  },
  {
    id: 9,
    name: ".XYZ",
    logoUrl: "/xyz-logo.svg",
    websiteUrl: "https://gen.xyz/",
    tier: 4,
  },  
  {
    id: 10,
    name: "Geotab",
    logoUrl: "https://cdn-public.softwarereviews.com/production/logos/offerings/10438/large/Geotab.png?1662125876",
    websiteUrl: "https://www.geotab.com/",
    tier: 5
  },  
  {
    id: 11,
    name: "Vue School",
    logoUrl: "https://blog.vueschool.io/wp-content/uploads/2024/05/vueschool-logo.png",
    websiteUrl: "https://vueschool.io/",
    tier: 5
  },  
  {
    id: 12,
    name: "Dominos",
    logoUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Domino%27s_pizza_logo.svg/3840px-Domino%27s_pizza_logo.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail",
    websiteUrl: "https://www.dominos.ca/",
    tier: 5
  },  
  {
    id: 13,
    name: "Pup and Patio",
    logoUrl: "https://theoakvillepump.com/wp-content/uploads/2026/08/5f7e0da408d3fa9b1f660d14_favicon-256px.png",
    websiteUrl: "https://theoakvillepump.com/",
    tier: 5
  },  
  {
    id: 14,
    name: "Gotcha Bubble Tea",
    logoUrl: "https://www.gotchabubbletea.ca/images/l1.webp",
    websiteUrl: "https://www.gotchabubbletea.ca/",
    tier: 5
  }
];

const FEATURED_SPONSOR = CURRENT_YEAR_SPONSORS.filter(
  (sponsor) => sponsor.tier === 1,
);
const SUPPORTING_SPONSORS = CURRENT_YEAR_SPONSORS.filter(
  (sponsor) => sponsor.tier !== 1,
);
SUPPORTING_SPONSORS.sort((a, b) => { return a.tier - b.tier; })

function SponsorCard({
  sponsor,
  featured = false,
}: {
  sponsor: Sponsor;
  featured?: boolean;
}) {
  return (
    <article
      key={`${sponsor.id}`}
      className={`flex min-w-0 flex-col border p-3 sm:p-4 ${
        featured
          ? "col-span-full border-2 sm:col-span-full sm:grid sm:grid-cols-2 sm:items-stretch"
          : sponsor.tier == 4 ? "border-2"
          : ""
      }`}
      style={{
        borderColor: featured ? "var(--city-accent)" 
        // : sponsor.tier == 4 ? "var(--city-muted)" 
        : "var(--city-rule)",
        backgroundColor: "var(--city-paper)",
      }}
    >
      <a
        href={sponsor.websiteUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit ${sponsor.name}`}
        className={`group flex min-h-24 items-center justify-center p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--city-accent)] sm:min-h-36 sm:p-6 ${
          featured ? "bg-[#263b37]" : "bg-[#f7eedb]"
        }`}
      >
        <img
          src={sponsor.logoUrl}
          alt={`${sponsor.name} logo`}
          className={`w-full object-contain transition-transform duration-200 group-hover:scale-[1.04] ${
            featured
              ? "max-h-36 sm:max-h-48"
              : "max-h-16 sm:max-h-20"
          }`}
          loading="lazy"
          draggable={false}
        />
      </a>
      <div
        className={`flex flex-col justify-center ${
          featured ? "px-2 py-5 sm:px-5 sm:py-6" : "px-2 pb-1 pt-4"
        }`}
      >
        <h3
          className={`font-semibold ${
            featured
              ? "font-sacco text-3xl sm:text-4xl"
              : "text-sm sm:text-base"
          }`}
          style={{
            letterSpacing: 1 
          }}
        >
          {sponsor.name}
        </h3>
        {featured && (
          <p className="mt-2 text-sm leading-6">
            Thank you for supporting Hack the Ridge 2026.
          </p>
        )}
      </div>
    </article>
  );
}

export default function SponsorsGrid() {
  if (!FEATURED_SPONSOR) {
    throw new Error("The featured 2026 sponsor is missing.");
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {FEATURED_SPONSOR.map((sponser) => (
        <SponsorCard sponsor={sponser} featured />
      ))}
      {SUPPORTING_SPONSORS.map((sponsor) => (
        <SponsorCard key={sponsor.id} sponsor={sponsor} />
      ))}
    </div>
  );
}
