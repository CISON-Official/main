import { NewspaperIcon } from "@phosphor-icons/react";
import { Breadcrumb, PageHero, type BreadcrumbType } from "@/components/Hero";
import { Reveal } from "@/animate";
import RoutePath from "@/routes";

export default function SecondGoverningCouncilInaugurationPage() {
    const crumbs: BreadcrumbType[] = [
        { label: "Home", href: "/" },
        { label: "News", href: RoutePath.News, icon: NewspaperIcon },
        { label: "Second Governing Council Inauguration", href: RoutePath.SecondGoverningCouncilInauguration },
    ];

    return (
        <div id="main-content" className="min-h-screen bg-background text-foreground">
            <PageHero
                breadcrumb={<Breadcrumb Elements={crumbs} />}
                title="News"
                subtitle="A New Era of Leadership"
                catchy="CISON Inaugurates Second Governing Council in Abuja"
            />

            <main role="main">
                <section className="max-w-6xl mx-auto px-6 md:px-14 py-16">
                    <div className="grid lg:grid-cols-[minmax(0,1fr)_400px] gap-10 lg:gap-12 items-start">
                        <div className="flex flex-col gap-8">
                            <Reveal>
                                <div className="rounded-2xl border border-[#1a7a5e]/30 bg-[#1a7a5e]/5 p-6 md:p-7">
                                    <p className="text-xs tracking-widest uppercase text-[#1a7a5e] dark:text-[#3dd9a8] font-semibold mb-2">
                                        Theme
                                    </p>
                                    <p className="text-lg md:text-xl font-semibold text-foreground leading-relaxed">
                                        A New Era of Leadership, Professional Excellence and Institutional Development.
                                    </p>
                                </div>
                            </Reveal>

                            <Reveal delay={0.05}>
                                <div className="space-y-5 text-base text-muted-foreground leading-relaxed">
                                    <p>
                                        The Chartered Institute of Statisticians of Nigeria (CISON) has formally ushered in its second administrative leadership following the inauguration of its Second Governing Council in Abuja. Held on Thursday, December 10, 2026, at the Boardroom of the National Commission for Colleges of Education (NCCE) in the Central Business District, the ceremony brought together fellows, senior members, institutional stakeholders, and regulators under the theme “A New Era of Leadership, Professional Excellence and Institutional Development.” The event marked the official transition from the Institute’s pioneer Governing Council, inaugurated in March 2024, to the newly elected administration led by Dr. Umaru Baba.
                                    </p>
                                    <p>
                                        In his valedictory remarks, immediate past President and Chairman of Council, Dr. Godday Uwawunkonye Ebuh, described his tenure as a rewarding collective effort. He thanked members of the outgoing council for their sacrifices in laying the statutory and administrative foundations of the Institute following the enactment of the CISON Establishment Act of 2022, before formally dissolving the first Governing Council. Outgoing council members were also presented with awards in recognition of their pioneer service.
                                    </p>
                                    <p>
                                        Following the dissolution, incoming President Dr. Umaru Baba, Head of Research and Statistics at the National Insurance Commission (NAICOM), and Vice President Dr. Bright Ajibade took their oaths of office alongside members of the new Governing Council. Constituted in line with the CISON Establishment Act, the inaugurated council includes Prof. Chinelo Igwenagu, Dr. Abuh Musa, Dr. Kufre Bassey, Matthews Nganjiozor, Sharang Jennifer, and Samuel Augustine. During the administration of the oath, council members pledged to uphold integrity, transparency, and accountability, placing the Institute’s statutory mandate above personal or sectional interests.
                                    </p>
                                    <p>
                                        Addressing the newly sworn-in leadership, CISON Registrar and Chief Executive Officer, Mrs. Ngozi Theresa Agboegbulem, charged the council to focus on institutional development, accountability, financial sustainability, and the advancement of research publications. She underscored the need for harmonious collaboration between the Governing Council and the Secretariat, assuring members of the Registrar’s Office’s full administrative and technical backing in implementing council policies.
                                    </p>
                                    <p>
                                        In his inaugural address, President Dr. Umaru Baba thanked members for the confidence reposed in him and outlined a five-point strategic agenda to guide his administration. The agenda prioritises stronger institutional structures through transparent, disciplined, and self-sustaining governance; a Professional Certification Academy to standardise training, examinations, and certification pathways for practising statisticians across Nigeria; and greater public statistics advocacy and literacy to champion credible, reliable data in national policymaking and public discourse.
                                    </p>
                                    <p>
                                        The President also pledged to enhance professional leadership and visibility through partnerships with government agencies, regulators, academia, and international bodies so that chartered statisticians lead statistical practice. He further committed to expanding nationwide membership across all 36 states and the Federal Capital Territory (FCT), welcoming students, young graduates, and statisticians from both public and private sectors. With the oath of office administered and a clear policy roadmap laid out, the December 10 inauguration signals CISON’s transition from its formative establishment phase into an era focused on regulatory enforcement, capacity building, and national statistical impact.
                                    </p>
                                </div>
                            </Reveal>
                        </div>

                        <aside className="lg:sticky lg:top-24">
                            <Reveal delay={0.1}>
                                <div className="rounded-2xl border border-border bg-card p-3">
                                    <div className="overflow-hidden rounded-xl border border-border bg-muted/20">
                                        <iframe
                                            className="block aspect-video w-full"
                                            src="https://www.youtube.com/embed/i5Q09S7tN-U"
                                            title="CISON Inaugurates Second Governing Council in Abuja"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                            referrerPolicy="strict-origin-when-cross-origin"
                                            allowFullScreen
                                        />
                                    </div>
                                </div>
                            </Reveal>
                        </aside>
                    </div>
                </section>
            </main>
        </div>
    );
}
