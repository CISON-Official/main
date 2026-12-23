import RoutePath from "@/routes";
import type { PersonInterface } from "@/data/base";
import Image from "@/assets/council/dr_abuh_musa.jpeg"

const ElectedMemberFive: PersonInterface = {
    name: "Dr. Abuh Musa",
    credentials: "Ph.D.",
    role: "Council Member, Elected",
    category: "Governing Council",
    img: Image,
    backHref: RoutePath.OurPeople,
    bio: "Dr. Abuh Musa is an accomplished Nigerian statistician, academic, researcher, and higher education administrator with extensive professional experience in statistical science, mathematics, research methodology, institutional administration, and academic development. He holds a Ph.D. in Statistics from Nnamdi Azikiwe University, Awka (2023) and serves as Principal Lecturer and Deputy Director, Directorate of Industrial Training at the Federal Polytechnic, Idah, Kogi State. His research spans statistical modelling, probability distributions, estimation theory, time-series analysis, electoral statistics, and public policy evaluation. A native of Igalamela Local Government Area of Kogi State, he is a member of the Nigerian Statistical Association (NSA) and the Chartered Institute of Statisticians of Nigeria (CISON), and previously served as Assistant National Secretary of the Igalamela Community Development Association (2009–2017).",
    expertise: [
        "Statistical Modelling",
        "Probability Distributions",
        "Estimation Theory",
        "Time-Series Analysis",
        "Sampling Techniques",
        "Statistical Simulation",
        "Electoral Statistics",
        "Public Policy Evaluation",
        "Applied Econometrics",
        "Research Methodology",
    ],
    education: [
        {
            degree: "Doctor of Philosophy (Ph.D.) in Statistics",
            institution: "Nnamdi Azikiwe University, Awka",
            year: "2023",
        },
        {
            degree: "Master of Science (M.Sc.) in Statistics",
            institution: "Nnamdi Azikiwe University, Awka",
            year: "2010",
        },
        {
            degree: "Postgraduate Diploma in Education (PGDE)",
            institution: "",
            year: "2007",
        },
        {
            degree: "Postgraduate Diploma in Statistics (PGDS)",
            institution: "",
            year: "2005",
        },
        {
            degree: "Higher National Diploma (HND) in Statistics",
            institution: "Kaduna Polytechnic",
            year: "1999",
        },
        {
            degree: "National Diploma (ND) in Statistics",
            institution: "Federal Polytechnic, Idah",
            year: "1995",
        },
    ],
    publications: [
        // {
        //   title: "Impact of Electoral Reforms on Nigeria's National Elections: Evidence from Presidential Elections (1999–2023)",
        //   journal: "",
        //   year: "",
        // },
        // {
        //   title: "Delimitation of Legislative Constituencies in Nigeria: Constitutional Framework, Representation Equity, and Structural Constraints",
        //   journal: "",
        //   year: "",
        // },
        // {
        //   title: "Statistical Evaluation of the Role of Political Interference on Public Policy Effectiveness in Nigeria",
        //   journal: "",
        //   year: "",
        // },
    ],
    appointments: [
        "Deputy Director, Directorate of Industrial Training, Federal Polytechnic, Idah (2023 – Present)",
        "Principal Lecturer, Federal Polytechnic, Idah",
        "Senior Lecturer, Federal Polytechnic, Idah",
        "Chief Technologist, Federal Polytechnic, Idah",
        "Assistant Chief Technologist, Federal Polytechnic, Idah",
        "Principal Technologist, Federal Polytechnic, Idah",
        "Senior Technologist, Federal Polytechnic, Idah",
        "Technologist I, Federal Polytechnic, Idah",
        "Assistant National Secretary, Igalamela Community Development Association (2009 – 2017)",
    ],
    social: {
        linkedin: "https://ng.linkedin.com/in/abuh-musa-93262a243",
        facebook: "https://www.facebook.com/abuh.musa.349084/",
    },
    tenure: {
        start: new Date("2026-10-01"),
    },
};


export default ElectedMemberFive;