"use client";

import { ArrowUpRight } from "lucide-react";
import { branchOption, type Branch } from "@/data/branches";
import { whatsappUrl } from "@/data/site";

export const BRANCH_EVENT = "scaje:branch";

export function BranchActions({ branch }: { branch: Branch }) {
  const href = branch.mapUrl ?? whatsappUrl(`Hello SCAJE FIT, please share the location of ${branchOption(branch)}.`);

  return (
    <div className="flex flex-wrap gap-2">
      <a href={href} target="_blank" rel="noopener noreferrer" className="pill pill-dark">
        Explore Location <ArrowUpRight aria-hidden />
        <span className="sr-only">
          {" "}
          for {branch.name}
          {branch.mapUrl ? " on Google Maps" : " on WhatsApp"}, opens in a new tab
        </span>
      </a>
      <a
        href="#contact"
        className="pill pill-light"
        onClick={() => window.dispatchEvent(new CustomEvent(BRANCH_EVENT, { detail: branchOption(branch) }))}
      >
        Enquire<span className="sr-only"> about {branch.name}</span>
      </a>
    </div>
  );
}
