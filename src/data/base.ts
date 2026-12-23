import type { AuthorsInterface } from "@/authors";

export interface Tenure {
    start: Date,
    end?: Date,
}
export interface Publication {
    title: string;
    journal: string;
    year: string;
    url?: string;
}

export interface Education {
    degree: string;
    institution: string;
    year: string;
}

export interface Social {
    twitter?: string;
    instagram?: string;
    linkedin?: string;
    email?: string;
    facebook?: string;
}

export interface PersonInterface {
    name: string;
    credentials?: string;
    role: string;
    category: string;
    img: string;
    backHref: string;
    bio: string;
    expertise: string[];
    education: Education[];
    publications: Publication[];
    appointments: string[];
    social: Social;
    fellowship?: string;
    membersince?: Number;
    tenure?: Tenure
};

export interface EventLocation {
    type: string;
    name: string;
    address: {
        type: string;
        addressCountry: string;
    };
}

export interface EventData {
    id: string;
    name: string;
    description: string;
    url: string;
    startDate: string;
    endDate: string;
    location?: EventLocation;
    displayDateRange: string;
    monthSection: string;
    dayNum: string;
    weekday: string;
}


export interface RuleType {
    from: string; to: string;
}

export interface PanTracker {
    isDragging?: boolean;
    startX: number;
    startY: number;
    startPanX: number;
    startPanY: number;
}

export interface SEOProps {
    title?: string;
    description?: string;
    canonicalUrl?: string;
    ogImage?: string;
    article?: boolean;
    publishedTime?: string;
    author?: string;
    keywords?: string;
    noIndex?: boolean;
    person?: AuthorsInterface
}
