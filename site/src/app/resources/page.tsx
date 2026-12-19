import { PageHero } from "@/components/ui";
import { ResourcesBody } from "@/components/ResourcesBody";

export const metadata = {
  title: "Resources — Guides on Missed Calls, After-Hours Answering & Booking",
  description: "Practical guides for contractors: auditing missed calls, after-hours answering, emergency call protocols, AI receptionist setup and lead follow-up.",
  alternates: { canonical: "/resources" },
};

export default function Resources() {
  return (
    <>
      <PageHero eyebrow="Resources" title="Practical playbooks for answering every call." sub="Short, useful guides for owners and office managers — whether or not you ever use Jobline." />
      <section className="py-[88px]">
        <ResourcesBody />
      </section>
    </>
  );
}
