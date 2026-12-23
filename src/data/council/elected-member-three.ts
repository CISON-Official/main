import Image from "@/assets/council/Dr_Kufre_Bassey.jpeg"
import type { PersonInterface } from "@/data/base";
import RoutePath from "@/routes";

const ElectedMemberThree: PersonInterface = {
  name: "Dr. Kufre Bassey",
  credentials: "FCISON",
  role: "Council Member, Elected",
  category: "Governing Council",
  img: Image,
  backHref: RoutePath.OurPeople,
  bio: "Dr. Kufre Bassey is a seasoned Economic Statistician, researcher, and former University Lecturer. He currently serves as an Assistant Director and Head of Household and Socioeconomic Statistics at the Central Bank of Nigeria (CBN). He holds a PhD in Operations Research and an MSc in Statistics, both from the University of Nigeria, Nsukka. His professional expertise spans economic statistics, survey methodology, socioeconomic research, data analytics, and evidence-based policy formulation. In October 2026, he was elected a Member of the Governing Council of the Chartered Institute of Statisticians of Nigeria (CISON), reflecting his commitment to advancing the statistical profession in Nigeria.",
  expertise: [
    "Economic Statistics",
    "Survey Methodology",
    "Socioeconomic Research",
    "Data Analytics",
    "Operations Research",
    "Policy Formulation",
  ],
  education: [
    {
      degree: "Ph.D. in Operations Research",
      institution: "University of Nigeria, Nsukka",
      year: "2014",
    },
    {
      degree: "M.Sc. in Statistics",
      institution: "University of Nigeria, Nsukka",
      year: "",
    },
  ],
  publications: [
    {
      title: "Improving exponential ratio-type estimators",
      journal: "CBN Journal of Applied Statistics",
      year: "2023",
      url: "https://dc.cbn.gov.ng/jas/vol14/iss1/5/",
    },
    {
      title: "Economic growth and reserve accumulation",
      journal: "West African Journal of Monetary and Economic Integration",
      year: "2019",
    },
    {
      title: "Balance sheet channel of monetary policy",
      journal: "CBN Journal of Applied Statistics",
      year: "2014",
      url: "https://dc.cbn.gov.ng/jas/vol5/iss2/5/",
    },
  ],
  appointments: [
    "Governing Council Member, CISON (October 2026 – Present)",
    "Assistant Director & Head, Household and Socioeconomic Statistics, CBN (2025 – Present)",
    "Principal Survey/Economic Statistician, CBN (2023 – Present)",
    "Senior Statistician, CBN (2014 – 2023)",
    "Senior Research Statistician, CBN (2011 – 2014)",
    "University Lecturer (2006 – 2011)",
  ],
  social: {
    linkedin: "https://ng.linkedin.com/in/kufre-bassey-phd-54653b6a",
  },
  tenure: {
    start: new Date("2026-10-01"),
  },
};


export default ElectedMemberThree;