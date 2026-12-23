import Image from "@/assets/council/prof_chinelo_igwenagu.jpeg";
import type { PersonInterface } from "@/data/base";
import RoutePath from "@/routes";


const ElectedMemberFour: PersonInterface = {
    name: "Prof. Chinelo Mercy Igwenagu",
    credentials: "Ph.D., FCISON",
    role: "Council Member, Elected",
    category: "Governing Council",
    img: Image,
    backHref: RoutePath.OurPeople,
    bio: "Chinelo Mercy Igwenagu is a Professor of Statistics at Enugu State University of Science and Technology (ESUT), holding the distinction of being the 2nd Female Professor of Statistics in Nigeria and the 1st Female Professor of Statistics in Enugu State. On June 6, 2024, she delivered ESUT's 36th Inaugural Lecture titled \"Statistics: A Giant that is Everywhere Dense.\" A long-standing member of the Nigerian Statistical Association (since 2005), she migrated to the Chartered Institute of Statisticians of Nigeria (CISON) in 2024, served as Enugu State Chapter Chairperson, and was elected to the CISON Governing Council. She also serves as Country Representative for MERC DATA Consulting, has co-supervised over 15 Ph.D. candidates (seven of whom have become full Professors), and was conferred the Fellowship of CISON on October 15, 2026.",
    expertise: [
        "Applied Statistics",
        "Biostatistics",
        "Multivariate Data Analysis",
        "Demography",
        "Environmental Statistics",
        "Statistical Modelling",
        "Research Methodology",
    ],
    education: [
        {
            degree: "Ph.D. in Statistics",
            institution: "Nnamdi Azikiwe University, Awka",
            year: "2012",
        },
        {
            degree: "M.Sc. in Statistics",
            institution: "Nnamdi Azikiwe University, Awka",
            year: "2004",
        },
        {
            degree: "B.Sc. in Statistics",
            institution: "Enugu State University of Science and Technology (ESUT)",
            year: "1999",
        },
    ],
    publications: [
        {
            title: "Statistics: A Giant that is Everywhere Dense (36th Inaugural Lecture)",
            journal: "Enugu State University of Science and Technology (ESUT)",
            year: "2024",
            url: "https://www.esut.edu.ng/inaugural-lectures/",
        },
        {
            title: "Fundamentals of Research Methodology and Data Collection",
            journal: "LAP Lambert Academic Publishing",
            year: "2016",
        },
        {
            title: "An alternative approach to Cochran Q test for dichotomous data",
            journal: "MOJ Public Health",
            year: "2016",
        },
        {
            title: "The Application of Life Table Functions: A Demographic Study",
            journal: "IOSR Journal of Mathematics",
            year: "2014",
        },
        {
            title: "The impact of micro finance banks on the performance of small and medium scale enterprises in Nigeria",
            journal: "IJSAR Journal of Management and Social Sciences",
            year: "2014",
        },
        {
            title: "Principal component analysis of global warming with respect to CO2 emission in Nigeria: an exploratory study",
            journal: "Asian Journal of Mathematics and Statistics",
            year: "2011",
        },
    ],
    appointments: [
        "Governing Council Member, CISON (October 2026 – Present)",
        "Pioneer Head, Department of Statistics, ESUT (2024 – Present)",
        "Board Member, ESUT Open and Distance Learning Center (2023 – Present)",
        "Country Representative, MERC DATA Consulting",
        "Member, ESUT Governing Council (2022 – 2025)",
        "Director of Admissions, ESUT (2021 – 2024)",
        "Chairperson, CISON Enugu State Chapter",
        "Pioneer Director, Intellectual Property and Technology Transfer Office (IPTTO), ESUT (2018 – 2020)",
        "Head, Department of Industrial Mathematics/Applied Statistics, ESUT (2015 – 2020)",
        "National Treasurer, Pope's Worldwide Prayer Network (PWPN) (2022 – 2026)",
        "National Secretary, Pope's Worldwide Prayer Network (PWPN) (2017 – 2022)",
    ],
    social: {
        linkedin: "https://ng.linkedin.com/in/chinelo-igwenagu-87484a77",
    },
    fellowship: "Fellow of the Chartered Institute of Statisticians of Nigeria (FCISON) — Conferred October 15, 2026",
    membersince: 2024,
    tenure: {
        start: new Date("2026-10-01"),
    },
};


export default ElectedMemberFour;