import { Laptop } from "lucide-react";
import ComingSoonView from "@/components/ComingSoonView";

export const metadata = {
  title: "Freelance (Coming Soon)",
  description:
    "Project-based freelance work for independent student talent on SHADENZA. Coming soon.",
};

export default function FreelancePage() {
  return (
    <ComingSoonView
      title="Freelance on SHADENZA"
      description="Project-based work for independent talent who want to build a portfolio on their terms. Launching right after our Internships rollout."
      icon={Laptop}
      sectionTitle="What to expect when Freelance launches"
      bullets={[
        "Short and long-term verified projects",
        "Work from anywhere with flexible timelines",
        "Skill-based matching with genuine clients",
      ]}
    />
  );
}
