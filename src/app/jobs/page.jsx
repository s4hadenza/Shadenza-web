import { Briefcase } from "lucide-react";
import ComingSoonView from "@/components/ComingSoonView";

export const metadata = {
  title: "Jobs (Coming Soon)",
  description:
    "Entry-level and early-career job opportunities on SHADENZA. Coming soon.",
};

export default function JobsPage() {
  return (
    <ComingSoonView
      title="Jobs on SHADENZA"
      description="Entry-level and early-career positions for graduates taking their first professional step. We are currently focused on launching verified Internships first."
      icon={Briefcase}
      sectionTitle="What to expect when Jobs launch"
      bullets={[
        "Full-time and part-time early-career roles",
        "Transparent salary and role expectations",
        "Direct application process with verified organizations",
      ]}
    />
  );
}
