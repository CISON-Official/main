import RoutePath from "@/routes";
import type { PersonInterface } from "@/data/base";
import Image from "@/assets/council/Dr_umaru_baba.jpeg"

export const President: PersonInterface = {
  name: "Dr. Umaru Baba",
  role: "President",
  credentials: "Ph.D., FCISON",
  category: "Governing Council",
  img: Image,
  backHref: RoutePath.OurPeople,
  bio: "Dr. Umaru Baba is the President of the Chartered Institute of Statisticians of Nigeria (CISON), elected in October 2026 and inaugurated in Abuja on December 10, 2026, to lead the Institute's second Governing Council. A seasoned Financial Statistics specialist, Economist, Certified Accountant, and Chartered Risk Manager, he serves as a senior technical resource person and Head of Statistics at the National Insurance Commission (NAICOM), with over two decades of regulatory and research service. He previously chaired the committee that actualised the CISON Act of the National Assembly and served as Secretary to the College of Fellows of the Nigerian Statistical Association (NSA).",
  expertise: [
    "Statistics",
    "Financial Statistics",
    "Econometric Modeling",
    "Data Analytics",
    "Sustainability Science",
    "Green Growth",
    "Risk Management",
    "Research",
    "Professional Governance",
  ],
  education: [
    {
      degree: "Doctor of Philosophy (Ph.D.) in Economics",
      institution: "",
      year: "",
    },
    {
      degree: "Master of Science (M.Sc.) in Economics",
      institution: "",
      year: "",
    },
    {
      degree: "Bachelor of Science (B.Sc.) in Economics",
      institution: "",
      year: "",
    },
  ],
  publications: [
    {
      title: "2017–2022 Performance of the Nigerian Insurance Market: Facts Behind the Figures",
      journal: "NAICOM Seminars for Insurance Journalists and Stakeholders",
      year: "2022",
    },
  ],
  appointments: [
    "President, Governing Council, Chartered Institute of Statisticians of Nigeria (CISON) (December 2026 – Present)",
    "Head of Statistics / Assistant Director, National Insurance Commission (NAICOM)",
    "Chairman, Committee for the Actualisation of the CISON Bill / Act of the National Assembly",
    "Member, Economics and Statistics Committee, Lagos Chamber of Commerce & Industry (LCCI)",
    "Secretary, College of Fellows, Nigerian Statistical Association (NSA)",
  ],
  social: {
    linkedin: "https://linkedin.com",
  },
  fellowship: "Fellow of the Chartered Institute of Statisticians of Nigeria (FCISON); Life Fellow, International Society for Development and Sustainability (ISDS)",
  tenure: {
    start: new Date("2026-12-10"),
  },
};

export default President;