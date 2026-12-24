import { useRef } from "react";
import { type Tenure } from "@/data/base"
import { motion, useInView } from "framer-motion";
import { Separator } from "@/components/ui/separator";
import { ArrowSquareOutIcon, BookOpenIcon, BuildingIcon, CaretRightIcon, HouseIcon, IdentificationBadgeIcon, TreeEvergreenIcon, UsersIcon } from "@phosphor-icons/react";
import { Reveal } from "@/animate";
import { Breadcrumb, PageHero, type BreadcrumbType } from "@/components/Hero";
import PersonDetailPage from "@/components/people";
import RoutePath from "@/routes";

interface Person {
    name: string;
    tenure: Tenure,
    href: string;
    img: string;
    credentials?: string;
}

// President Imports
import DrGoddayEbuh from "@/data/former/president/dr_godday_ebuh";

// Vice President Imports
import ProfGulumbe from "@/data/former/vice_president/prof_gulumbe";

// Elected Council Member Imports
import AiyedunStephen from "@/data/former/elected/aiyedun_stephen";
import BelloJaafar from "@/data/former/elected/comr_jaafar_bello";
import DrBrightAjibade from "@/data/former/elected/dr_bright_ajibade";
import DrUchennaOgoke from "@/data/former/elected/dr_uchenna_ogoke";

// CBN Representative Imports
import DrMichaelMba from "@/data/former/cbn/dr_micheal_mba";

// NPC Representative Imports
import CrownPrinceAbubakarBelloAfegbua from "@/data/former/npc/CrownPrinceAbubakarBelloAfegbua";

const presidents: Person[] = [
    {
        name: DrGoddayEbuh.name,
        tenure: DrGoddayEbuh.tenure as Tenure,
        href: RoutePath.DrGoddayEbuh,
        img: DrGoddayEbuh.img,
        credentials: DrGoddayEbuh.credentials
    }
];

const vicePresidents: Person[] = [
    {
        name: ProfGulumbe.name,
        tenure: ProfGulumbe.tenure as Tenure,
        href: RoutePath.ProfGulumbe,
        img: ProfGulumbe.img,
        credentials: ProfGulumbe.credentials
    }
];

const electedMembers: Person[] = [
    {
        name: AiyedunStephen.name,
        tenure: AiyedunStephen.tenure as Tenure,
        href: RoutePath.AiyedunStephenMosimabale,
        img: AiyedunStephen.img,
        credentials: AiyedunStephen.credentials
    },
    {
        name: BelloJaafar.name,
        tenure: BelloJaafar.tenure as Tenure,
        href: RoutePath.BelloJaafar,
        img: BelloJaafar.img,
        credentials: BelloJaafar.credentials
    },
    {
        name: DrBrightAjibade.name,
        tenure: DrBrightAjibade.tenure as Tenure,
        href: RoutePath.DrBrightAjibade,
        img: DrBrightAjibade.img,
        credentials: DrBrightAjibade.credentials
    },
    {
        name: DrUchennaOgoke.name,
        tenure: DrUchennaOgoke.tenure as Tenure,
        href: RoutePath.DrUchennaOgoke,
        img: DrUchennaOgoke.img,
        credentials: DrUchennaOgoke.credentials
    }
];

const cbnRepresentatives: Person[] = [
    {
        name: DrMichaelMba.name,
        tenure: DrMichaelMba.tenure as Tenure,
        href: RoutePath.DrMichaelMba,
        img: DrMichaelMba.img,
        credentials: DrMichaelMba.credentials
    }
];

const npcRepresentatives: Person[] = [
    {
        name: CrownPrinceAbubakarBelloAfegbua.name,
        tenure: CrownPrinceAbubakarBelloAfegbua.tenure as Tenure,
        href: RoutePath.CrownPrinceAbubakarBelloAfegbua,
        img: CrownPrinceAbubakarBelloAfegbua.img,
        credentials: CrownPrinceAbubakarBelloAfegbua.credentials
    }
];



const DrGoddayEbuhPage = () => { return PersonDetailPage({ person: DrGoddayEbuh, route: RoutePath.DrGoddayEbuh }) }
const ProfGulumbePage = () => { return PersonDetailPage({ person: ProfGulumbe, route: RoutePath.ProfGulumbe }) };
const AiyedunStephenMosimabalePage = () => { return PersonDetailPage({ person: AiyedunStephen, route: RoutePath.AiyedunStephenMosimabale }) };
const BelloJaafarPage = () => { return PersonDetailPage({ person: BelloJaafar, route: RoutePath.BelloJaafar }) };
const DrBrightAjibadePage = () => { return PersonDetailPage({ person: DrBrightAjibade, route: RoutePath.DrBrightAjibade }) };
const DrUchennaOgokePage = () => { return PersonDetailPage({ person: DrUchennaOgoke, route: RoutePath.DrUchennaOgoke }) };
const DrMichaelMbaPage = () => { return PersonDetailPage({ person: DrMichaelMba, route: RoutePath.DrMichaelMba }) };
const CrownPrinceAbubakarBelloAfegbuaPage = () => { return PersonDetailPage({ person: CrownPrinceAbubakarBelloAfegbua, route: RoutePath.CrownPrinceAbubakarBelloAfegbua }) };

export {
    DrGoddayEbuhPage,
    ProfGulumbePage,
    AiyedunStephenMosimabalePage,
    BelloJaafarPage,
    DrBrightAjibadePage,
    DrUchennaOgokePage,
    DrMichaelMbaPage,
    CrownPrinceAbubakarBelloAfegbuaPage,
};

function PersonCard({
    person,
    index,
}: {
    person: Person;
    index: number;
}) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-50px" });
    const formatUtcDate = (date: Date) =>
        new Intl.DateTimeFormat("en-US", {
            day: "numeric",
            month: "short",
            year: "numeric",
            timeZone: "UTC",
        }).format(date);

    const startLabel = formatUtcDate(person.tenure.start);
    const endLabel = person.tenure.end ? formatUtcDate(person.tenure.end) : null;
    const tenureLabel = `${startLabel} - ${endLabel ?? "Present"}`;

    return (
        <motion.a
            ref={ref}
            href={person.href}
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card hover:border-[#6dd249]/50 transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-[#6dd249]/5"
        >
            {/* Photo */}
            <div className="relative overflow-hidden aspect-387/460 bg-muted">
                <motion.img
                    src={person.img}
                    alt={person.name}
                    className="w-full h-full object-cover object-top grayscale"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.5 }}
                    loading="lazy"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-linear-to-t from-[#06080f]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-7 h-7 rounded-full bg-[#6dd249] flex items-center justify-center">
                        <ArrowSquareOutIcon className="w-3 h-3 text-[#06080f]" />
                    </div>
                </div>
            </div>

            {/* Info */}
            <div className="flex flex-col gap-1 p-5">
                <h3 className="font-bold text-sm md:text-base text-foreground leading-snug group-hover:text-[#6dd249] transition-colors duration-200 tracking-tight">
                    {person.name}
                    {person.credentials && (
                        <span className="text-[10px] font-normal block md:inline md:ml-1 text-muted-foreground">
                            {person.credentials}
                        </span>
                    )}
                </h3>

                <p className="text-xs text-muted-foreground leading-relaxed">
                    {tenureLabel}
                </p>
            </div>
        </motion.a>
    );
}


function PeopleSection({
    id,
    sectionLabel,
    heading,
    subheading,
    icon,
    people,
}: {
    id?: string;
    sectionLabel: string;
    heading: string;
    subheading?: string;
    icon: React.ReactNode;
    people: Person[];
    sectionIndex: number;
}) {
    return (
        <section id={id} className="flex flex-col gap-8">
            <Reveal delay={0}>
                <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-[#6dd249]/10 border border-[#6dd249]/25 flex items-center justify-center text-[#6dd249] shrink-0">
                            {icon}
                        </div>
                        <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#6dd249]/80 font-semibold">
                            {sectionLabel}
                        </span>
                    </div>
                    <div className="flex items-end gap-4 flex-wrap">
                        <h2
                            className="text-2xl md:text-3xl font-black text-foreground tracking-tight"
                            style={{ fontFamily: "'Georgia', serif" }}
                        >
                            {heading}
                        </h2>
                        {subheading && (
                            <>
                                <div className="hidden md:block opacity-20">
                                    <svg xmlns="http://www.w3.org/2000/svg" height="28" viewBox="0 0 17.7768741 44.236648" width="12">
                                        <path d="m16.8432936 0 .9335805.35836795-.179184.46679021-16.4849257 42.94469964-.17918397.4667902-.93358043-.358368.17918398-.4667902 16.48492572-42.94469959z" fill="#6dd249" />
                                    </svg>
                                </div>
                                <span className="text-sm font-semibold text-muted-foreground">{subheading}</span>
                            </>
                        )}
                    </div>
                </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {people.map((person, i) => (
                    <PersonCard key={person.name} person={person} index={i} />
                ))}
            </div>
        </section>
    );
}


const navItems = [
    { label: "Presidents", href: "#presidents" },
    { label: "Vice Presidents", href: "#vicepresidents" },
    { label: "Elected Council Members", href: "#elected" },
    { label: "Editor In Chief", href: "#editorinchief" },
    { label: "Managing Editor", href: "#managingeditor" },
    { label: "Associate Editor", href: "#associateeditor" },
    { label: "National Population Council Reps", href: "#npcreps" },
    { label: "Central Bank of Nigeria Reps", href: "#cbnreps" },
];

function SectionNav() {
    return (
        <Reveal>
            <div className="flex flex-wrap gap-2 pt-2 pb-6 border-b border-border/40">
                {navItems.map((item) => (
                    <a
                        key={item.label}
                        href={item.href}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-border/60 text-xs font-mono tracking-wide text-muted-foreground hover:text-[#6dd249] hover:border-[#6dd249]/40 hover:bg-[#6dd249]/5 transition-all duration-200"
                    >
                        <CaretRightIcon className="w-3 h-3" />
                        {item.label}
                    </a>
                ))}
            </div>
        </Reveal>
    );
}


function MainContent() {
    return (
        <main role="main" className="max-w-6xl mx-auto px-6 md:px-14 py-14 flex flex-col gap-20">
            <SectionNav />

            <PeopleSection
                id="presidents"
                sectionLabel=""
                heading="Previous Presidents"
                icon={<UsersIcon className="w-4 h-4" />}
                people={presidents}
                sectionIndex={0}
            />

            <Separator className="opacity-20" />

            <PeopleSection
                id="vicepresidents"
                sectionLabel=""
                heading="Previous Vice Presidents"
                icon={<BookOpenIcon className="w-4 h-4" />}
                people={vicePresidents}
                sectionIndex={1}
            />

            <Separator className="opacity-20" />

            <PeopleSection
                id="elected"
                sectionLabel=""
                heading="Previous Elected Council Members"
                icon={<IdentificationBadgeIcon className="w-4 h-4" />}
                people={electedMembers}
                sectionIndex={2}
            />

            <Separator className="opacity-20" />

            <PeopleSection
                id="npcreps"
                sectionLabel=""
                heading="Former National Population Commission Representatives"
                icon={<BuildingIcon className="w-4 h-4" />}
                people={npcRepresentatives}
                sectionIndex={3}
            />

            <Separator className="opacity-20" />

            <PeopleSection
                id="cbnreps"
                sectionLabel=""
                heading="Former Central Bank of Nigeria Representatives"
                icon={<BuildingIcon className="w-4 h-4" />}
                people={cbnRepresentatives}
                sectionIndex={4}
            />
        </main>
    );
}


export default function OurPeoplePage() {
    const crumbles: BreadcrumbType[] = [
        {
            label: "Home",
            href: '/',
            icon: HouseIcon
        },

        {
            label: "Preivous Leadership",
            href: RoutePath.FormerLeadership,
            icon: TreeEvergreenIcon
        }
    ];
    return (
        <>
            <div id="page" className="min-h-screen bg-background font-sans">
                <PageHero
                    title="Previous Leadership" subtitle="Explore CISON Previous Leaders" catchy="" breadcrumb={<Breadcrumb Elements={crumbles} />} />
                <MainContent />

            </div>
        </>
    );
}
