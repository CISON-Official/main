import RoutePath from "@/routes";

export interface NewsInterface {
    title: string;
    description?: string;
    route?: string;
    date: Date;
    expiry: Date;
}

const NewsAnnouncementData: NewsInterface[] = [
    // ── 2026 ─────────────────────────────────────────────────────────────
    // December 2026
    {
        title: "New Governing Council Inaugurated",
        route: RoutePath.SecondGoverningCouncilInauguration,
        description:
            "CISON inaugurates its Second Governing Council in Abuja, ushering in a new era of leadership, professional excellence, and institutional development.",
        date: new Date("2026/12/10"),
        expiry: new Date("2027/12/31"),
    },

    // November 2026
    {
        title: "Q4 PRS Registration",
        route: RoutePath.ThirdFourthQuarterPRS2026,
        description:
            "Empowering Institutional Leaders and Technical professionals with data-driven methodologies and executive tools to shape the future of governance.",
        date: new Date("2026/11/01"),
        expiry: new Date("2026/11/23"),
    },
    {
        title: "African Statistics Day 2026",
        route: RoutePath.AfricanStatisticsDay2026,
        description:
            "CISON celebrates African Statistics Day 2026: Institutionalising Water and Sanitation Statistics for Sustainable and Climate-Resilient Development in Africa.",
        date: new Date("2026/11/18"),
        expiry: new Date("2026/11/31"),
    },

    // October 2026
    {
        title: "JCISON CPDI Best Papers at the 2026 International Conference",
        route: RoutePath.JCISONCPDI2026Conference,
        description:
            "JCISON launched the Conference-Linked Paper Development Initiative (CPDI) at the 2026 CISON International Conference and recognised four best papers across three award positions.",
        date: new Date("2026/10/16"),
        expiry: new Date("2027/1/31"),
    },
    {
        title: "3rd CISON International Annual Conference (2026)",
        route: RoutePath.Conference2026,
        description: "Intensive technical sessions, member induction and certification.",
        date: new Date("2026/10/12"),
        expiry: new Date("2026/10/12"),
    },
    {
        title: "2026 Induction List",
        route: RoutePath.InductionList2026,
        description:
            "CISON has officially released the comprehensive list of approved inductees for the upcoming 2026 Annual International Conference.",
        date: new Date("2026/10/01"),
        expiry: new Date("2026/10/12"),
    },

    // Undated / rolling announcements
    {
        title: "JCISON Call for Papers",
        description:
            "The Journal of CISON invites researchers, academicians, and practitioners to submit original research papers, review articles, and case studies for our upcoming edition.",
        route: RoutePath.JCISONCallForPapers,
        date: new Date("2026/01/01"),
        expiry: new Date("2026/12/31"),
    },
    {
        title: "Fellowship Application",
        route: RoutePath.Fellows,
        description:
            "Apply now for Fellowship and join the highest professional membership category of the Institute.",
        date: new Date("2026/01/01"),
        expiry: new Date("2026/10/31"),
    },
];

const byDateDesc = (a: NewsInterface, b: NewsInterface) => b.date.getTime() - a.date.getTime();

export const NEWS_BY_DATE_DESC = [...NewsAnnouncementData].sort(byDateDesc);

export const NEWS_BY_YEAR = NEWS_BY_DATE_DESC.reduce<Record<string, NewsInterface[]>>((acc, item) => {
    const year = String(item.date.getFullYear());
    (acc[year] ??= []).push(item);
    return acc;
}, {});

export function getNewsByYearMonth() {
    return NEWS_BY_DATE_DESC.reduce<Record<string, Record<string, NewsInterface[]>>>((acc, item) => {
        const year = String(item.date.getFullYear());
        const month = item.date.toLocaleString("en-US", { month: "long" });
        acc[year] ??= {};
        acc[year][month] ??= [];
        acc[year][month].push(item);
        return acc;
    }, {});
}

export default NEWS_BY_DATE_DESC;