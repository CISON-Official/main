import { NewspaperIcon } from "@phosphor-icons/react";
import { Breadcrumb, PageHero, type BreadcrumbType } from "@/components/Hero";
import { Reveal } from "@/animate";
import RoutePath from "@/routes";

const RECOGNISED_PAPERS = [
    {
        position: "First Position",
        paper: "Multivariate Weibull–Copula Framework for Real-Time Anomaly Detection in Internet Traffic: Simulation-Based Analysis (TM001.26)",
        authors: [
            {
                name: "Friday I. Agu",
                affiliation:
                    "Department of Sensory Information Systems and Technologies, Institute of Informatics, Slovak Academy of Sciences, Bratislava, Slovakia",
            },
            {
                name: "Robert Andok",
                affiliation:
                    "Department of Sensory Information Systems and Technologies, Institute of Informatics, Slovak Academy of Sciences, Bratislava, Slovakia",
            },
            {
                name: "Jaromír Klarak",
                affiliation:
                    "Department of Sensory Information Systems and Technologies, Institute of Informatics, Slovak Academy of Sciences, Bratislava, Slovakia",
            },
            {
                name: "Jean Rosemond Dora",
                affiliation:
                    "Department of Parallel and Distributed Information Processing, Institute of Informatics, Slovak Academy of Sciences, Bratislava, Slovakia",
            },
            {
                name: "Onyekachi Williams",
                affiliation:
                    "Division of Physics, Engineering, Mathematics, and Computer Science, College of Agriculture, Science and Technology, Delaware State University, Dover, Delaware, USA",
            },
        ],
    },
    {
        position: "Second Position",
        paper: "Robust Parametric Variance Tests Based on Mean Absolute Deviations for One-Sample Situation: Theory and Applications (TM003.26)",
        authors: [
            {
                name: "Rasaki Y. Akinbo",
                affiliation:
                    "Department of Mathematics and Statistics, The Federal Polytechnic, Ilaro, Ogun State, Nigeria; Ogun State Polytechnic of Allied and Applied Sciences, Ogun State, Nigeria",
            },
            {
                name: "Kayode Ayinde",
                affiliation:
                    "Department of Mathematics and Statistics, Northwest Missouri State University, Maryville, Missouri 64468, USA",
            },
            {
                name: "O. O. Alabi",
                affiliation:
                    "Department of Statistics, Federal University of Technology, Akure, Ondo State, Nigeria",
            },
            {
                name: "H. A. Bello",
                affiliation:
                    "Department of Statistics, Federal University of Technology, Akure, Ondo State, Nigeria",
            },
            {
                name: "W. G. Ogunmefun",
                affiliation:
                    "Department of Statistics, Federal University of Technology, Akure, Ondo State, Nigeria",
            },
        ],
    },
    {
        position: "Third Position",
        paper: "Digital Financial Innovation and Monetary Policy Transmission in West Africa: Panel Evidence from ECOWAS Economies (AA002.26)",
        authors: [
            { name: "Umeokwobi Richard", affiliation: "Central Bank of Nigeria" },
            {
                name: "Victor Ocheni",
                affiliation: "Hochschule für Technik und Wirtschaft Berlin (HTW Berlin), Germany",
            },
            { name: "Obeta John", affiliation: "Central Bank of Nigeria" },
            { name: "Dalhatu Bello", affiliation: "Central Bank of Nigeria" },
        ],
    },
    {
        position: "Third Position",
        paper: "Range-Based Multivariate Generalized Autoregressive Conditional Heteroskedasticity Modelling of Nigerian Oil and Gas Stock Returns (AA003.26)",
        authors: [
            {
                name: "Mohammed Tanimu",
                affiliation: "Department of Statistics, Federal University of Technology, Minna, Nigeria",
            },
            {
                name: "Audu Isah",
                affiliation: "Department of Statistics, Federal University of Technology, Minna, Nigeria",
            },
            {
                name: "Yisa Yakubu",
                affiliation: "Department of Statistics, Federal University of Technology, Minna, Nigeria",
            },
            {
                name: "Olayiwola Matthew Adetutu",
                affiliation: "Department of Statistics, Federal University of Technology, Minna, Nigeria",
            },
        ],
    },
];

export default function JCISONCPDI2026ConferencePage() {
    const crumbs: BreadcrumbType[] = [
        { label: "Home", href: "/" },
        { label: "News", href: RoutePath.News, icon: NewspaperIcon },
        { label: "JCISON CPDI at 2026 Conference", href: RoutePath.JCISONCPDI2026Conference },
    ];

    return (
        <div id="main-content" className="min-h-screen bg-background text-foreground">
            <PageHero
                breadcrumb={<Breadcrumb Elements={crumbs} />}
                title="News"
                subtitle="JCISON Conference-Linked"
                catchy="Paper Development Initiative"
            />

            <main role="main">
                <section className="max-w-6xl mx-auto px-6 md:px-14 py-16">
                    <div className="max-w-4xl flex flex-col gap-8">
                        <Reveal>
                            <div className="rounded-2xl border border-[#1a7a5e]/30 bg-[#1a7a5e]/5 p-6 md:p-7">
                                <p className="text-xs tracking-widest uppercase text-[#1a7a5e] dark:text-[#3dd9a8] font-semibold mb-2">
                                    2026 CISON International Conference
                                </p>
                                <p className="text-lg md:text-xl font-semibold text-foreground leading-relaxed">
                                    Best papers recognised at CHIDA Hotel, Utako, Abuja, 14–16 October 2026.
                                </p>
                            </div>
                        </Reveal>

                        <Reveal delay={0.05}>
                            <div className="space-y-5 text-base text-muted-foreground leading-relaxed">
                                <p>
                                    The Journal of the Chartered Institute of Statisticians of Nigeria (JCISON) is the flagship publication of the Chartered Institute of Statisticians of Nigeria (CISON) and a principal outlet for statistical research in Nigeria. It advances statistical science and informs policy and professional practice. To boost the flow of high-quality manuscripts from researchers in Nigeria and across Africa, the JCISON Editorial Board developed the Conference-Linked Paper Development Initiative (CPDI) to connect research presented at CISON conferences with opportunities for mentorship and publication.
                                </p>
                                <p>
                                    The Board launched the CPDI at the 2026 CISON International Conference, held at CHIDA Hotel, Utako, Abuja, from 14 to 16 October 2026. The Board assessed the abstracts of all 70 conference proposals for originality, methodological rigour and relevance to statistical science, and 16 papers were selected for a dedicated scientific session at the conference to determine the top three. Four papers earned recognition across three award positions, with two sharing third place.
                                </p>
                                <p>
                                    The authors were recognised at the conference gala and encouraged to finalise their manuscripts in line with JCISON’s editorial and publication requirements. Each award will be presented upon publication of the corresponding paper in the Journal.
                                </p>
                            </div>
                        </Reveal>

                        <Reveal delay={0.1}>
                            <div>
                                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
                                    Best Papers Presented at the 2026 CISON International Conference
                                </h2>
                                <p className="mt-2 text-sm text-muted-foreground">
                                    CHIDA Hotel, Utako, Abuja · 14–16 October 2026
                                </p>

                                <div className="mt-8 space-y-6">
                                    {RECOGNISED_PAPERS.map((entry, index) => (
                                        <article
                                            key={`${entry.position}-${entry.paper}`}
                                            className="rounded-2xl border border-border bg-card p-6 md:p-7"
                                        >
                                            <div className="flex flex-wrap items-center gap-3">
                                                <span className="inline-flex rounded-full border border-[#1a7a5e]/30 bg-[#1a7a5e]/8 px-3 py-1 text-xs font-semibold tracking-[0.14em] uppercase text-[#1a7a5e] dark:text-[#3dd9a8]">
                                                    {entry.position}
                                                </span>
                                                <span className="text-xs text-muted-foreground">#{index + 1}</span>
                                            </div>

                                            <h3 className="mt-4 text-lg md:text-xl font-semibold leading-snug text-foreground">
                                                {entry.paper}
                                            </h3>

                                            <div className="mt-5 space-y-4">
                                                {entry.authors.map((author) => (
                                                    <div key={`${entry.paper}-${author.name}`} className="border-l-2 border-[#1a7a5e]/25 pl-4">
                                                        <p className="font-medium text-foreground">{author.name}</p>
                                                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                                                            {author.affiliation}
                                                        </p>
                                                    </div>
                                                ))}
                                            </div>
                                        </article>
                                    ))}
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </section>
            </main>
        </div>
    );
}
