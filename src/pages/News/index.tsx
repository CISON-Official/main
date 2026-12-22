import { ArrowUpRightIcon, CalendarBlankIcon, NewspaperIcon } from "@phosphor-icons/react";
import { Link } from "react-router";
import { Breadcrumb, PageHero, type BreadcrumbType } from "@/components/Hero";
import { Reveal } from "@/animate";
import RoutePath from "@/routes";
import { NEWS_BY_DATE_DESC, type NewsInterface } from "@/data/news";

const MONTHS = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
];

function formatLongDate(date: Date) {
    return date.toLocaleDateString("en-NG", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}

function formatMonthDay(date: Date) {
    return {
        day: date.toLocaleDateString("en-NG", { day: "2-digit" }),
        month: date.toLocaleDateString("en-NG", { month: "short" }),
    };
}

type YearGroup = {
    year: string;
    months: { month: string; items: NewsInterface[] }[];
};

function groupByYearMonth(items: NewsInterface[]): YearGroup[] {
    const byYear: Record<string, Record<string, NewsInterface[]>> = {};

    for (const item of items) {
        const year = String(item.date.getFullYear());
        const month = item.date.toLocaleString("en-US", { month: "long" });
        byYear[year] ??= {};
        byYear[year][month] ??= [];
        byYear[year][month].push(item);
    }

    return Object.keys(byYear)
        .sort((a, b) => Number(b) - Number(a))
        .map((year) => {
            const months = Object.keys(byYear[year]).sort(
                (a, b) => MONTHS.indexOf(b) - MONTHS.indexOf(a),
            );
            return {
                year,
                months: months.map((month) => ({
                    month,
                    items: [...byYear[year][month]].sort(
                        (a, b) => b.date.getTime() - a.date.getTime(),
                    ),
                })),
            };
        });
}

function StoryTitle({ item, className }: { item: NewsInterface; className?: string }) {
    if (item.route) {
        return (
            <Link
                to={item.route}
                className={`group/title inline-flex items-start gap-2 hover:text-[#1a7a5e] dark:hover:text-[#3dd9a8] transition-colors ${className ?? ""}`}
            >
                <span>{item.title}</span>
                <ArrowUpRightIcon
                    className="mt-1 h-4 w-4 shrink-0 opacity-0 -translate-x-1 translate-y-1 transition-all duration-200 group-hover/title:opacity-100 group-hover/title:translate-x-0 group-hover/title:translate-y-0"
                    aria-hidden="true"
                />
            </Link>
        );
    }

    return <span className={className}>{item.title}</span>;
}

function FeaturedStory({ item }: { item: NewsInterface }) {
    return (
        <Reveal>
            <article className="relative overflow-hidden rounded-2xl border border-[#1a7a5e]/20 bg-[linear-gradient(135deg,rgba(26,122,94,0.10),rgba(26,122,94,0.02)_45%,rgba(255,255,255,0)_100%)] dark:bg-[linear-gradient(135deg,rgba(61,217,168,0.10),rgba(15,23,42,0)_55%)]">
                <div className="absolute top-0 right-0 h-40 w-40 translate-x-10 -translate-y-10 rounded-full bg-[#1a7a5e]/10 blur-2xl dark:bg-[#3dd9a8]/10" aria-hidden="true" />
                <div className="relative grid gap-8 p-7 md:p-10 lg:grid-cols-[minmax(0,1fr)_240px] lg:items-end">
                    <div className="max-w-3xl">
                        <p className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CalendarBlankIcon className="h-4 w-4" aria-hidden="true" />
                            <span>{formatLongDate(item.date)}</span>
                        </p>
                        <h2 className="mt-4 text-2xl md:text-4xl font-bold tracking-tight text-foreground leading-[1.12]">
                            <StoryTitle item={item} />
                        </h2>
                        {item.description && (
                            <p className="mt-5 max-w-2xl text-base md:text-lg leading-relaxed text-muted-foreground">
                                {item.description}
                            </p>
                        )}
                    </div>

                    <div className="flex lg:justify-end">
                        {item.route ? (
                            <Link
                                to={item.route}
                                className="inline-flex items-center gap-2 self-start rounded-full border border-[#1a7a5e]/30 bg-background/70 px-5 py-3 text-sm font-semibold text-[#1a7a5e] transition-colors hover:bg-[#1a7a5e] hover:text-white dark:text-[#3dd9a8] dark:hover:bg-[#1a7a5e] dark:hover:text-white"
                            >
                                Read announcement
                                <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
                            </Link>
                        ) : (
                            <div className="text-sm text-muted-foreground">Announcement</div>
                        )}
                    </div>
                </div>
            </article>
        </Reveal>
    );
}

function ArchiveRow({ item }: { item: NewsInterface }) {
    const { day, month } = formatMonthDay(item.date);

    return (
        <article className="group grid gap-3 py-5 sm:grid-cols-[84px_minmax(0,1fr)] sm:gap-6 border-b border-border last:border-b-0">
            <div className="flex items-baseline gap-2 sm:block">
                <p className="text-2xl font-semibold tracking-tight text-foreground leading-none">
                    {day}
                </p>
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-muted-foreground sm:mt-2">
                    {month}
                </p>
            </div>

            <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    <span>{formatLongDate(item.date)}</span>
                </div>
                <h3 className="mt-2 text-lg md:text-xl font-semibold tracking-tight text-foreground leading-snug">
                    <StoryTitle item={item} />
                </h3>
                {item.description && (
                    <p className="mt-2 max-w-3xl text-sm md:text-base leading-relaxed text-muted-foreground">
                        {item.description}
                    </p>
                )}
            </div>
        </article>
    );
}

export default function News() {
    const crumbs: BreadcrumbType[] = [
        { label: "Home", href: "/" },
        { label: "News", href: RoutePath.News, icon: NewspaperIcon },
    ];

    const [featured, ...rest] = NEWS_BY_DATE_DESC;
    const grouped = groupByYearMonth(rest);
    const total = NEWS_BY_DATE_DESC.length;

    return (
        <div id="main-content" className="min-h-screen bg-background text-foreground">
            <PageHero
                breadcrumb={<Breadcrumb Elements={crumbs} />}
                title="News"
                subtitle="Institute news"
                catchy="and announcements"
            />

            <main role="main">
                <section className="max-w-6xl mx-auto px-6 md:px-14 py-16 md:py-20">
                    <div className="flex flex-col gap-12 md:gap-16">
                        {featured && <FeaturedStory item={featured} />}

                        <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14 items-start">
                            <Reveal className="lg:sticky lg:top-24">
                                <div className="border-t border-border pt-5">
                                    <p className="text-4xl font-bold tracking-tight text-foreground">
                                        {total}
                                    </p>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        {total === 1 ? "published update" : "published updates"}
                                    </p>
                                    <p className="mt-6 text-sm leading-relaxed text-muted-foreground max-w-[24ch]">
                                        Official announcements, institute milestones, and programme updates, arranged by date.
                                    </p>
                                </div>
                            </Reveal>

                            <div className="space-y-12">
                                {grouped.map(({ year, months }) => (
                                    <Reveal key={year}>
                                        <section aria-labelledby={`year-${year}`}>
                                            <div className="flex items-end gap-4 mb-2">
                                                <h2
                                                    id={`year-${year}`}
                                                    className="text-3xl md:text-4xl font-bold tracking-tight text-foreground"
                                                >
                                                    {year}
                                                </h2>
                                                <div className="mb-2 h-px flex-1 bg-border" aria-hidden="true" />
                                            </div>

                                            <div className="space-y-8">
                                                {months.map(({ month, items }) => (
                                                    <div
                                                        key={`${year}-${month}`}
                                                        className="grid gap-2 md:grid-cols-[140px_minmax(0,1fr)] md:gap-8"
                                                    >
                                                        <div className="pt-5">
                                                            <h3 className="text-sm font-semibold tracking-[0.18em] uppercase text-[#1a7a5e] dark:text-[#3dd9a8]">
                                                                {month}
                                                            </h3>
                                                            <p className="mt-1 text-xs text-muted-foreground">
                                                                {items.length} {items.length === 1 ? "item" : "items"}
                                                            </p>
                                                        </div>

                                                        <div className="border-t border-border md:border-t-0">
                                                            {items.map((item) => (
                                                                <ArchiveRow
                                                                    key={`${item.title}-${item.date.toISOString()}`}
                                                                    item={item}
                                                                />
                                                            ))}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </section>
                                    </Reveal>
                                ))}

                                {featured && rest.length === 0 && (
                                    <p className="text-sm text-muted-foreground border-t border-border pt-5">
                                        More updates will appear here as they are published.
                                    </p>
                                )}

                                {!featured && (
                                    <p className="text-muted-foreground">No news items yet.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
