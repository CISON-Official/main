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
  bio: "Dr. Umaru Baba is the Head of the Research & Statistics Department at the National Insurance Commission, Abuja, where he has diligently held various positions of responsibility over the course of a meritorious career spanning more than two decades. He is an accomplished financial statistics specialist and a dynamic econometric modelling expert. A multifaceted professional, Dr. Baba belongs to a number of professional institutes as a fellow or as member including the CISON, in which he served as the Secretary to the College of Fellows of the then Nigerian Statistical Association (NSA) and, severally as a Member of Council. He is a strategic member at National and Sub-National Technical Committees including, the Economics and Statistics Committee of the Lagos Chamber of Commerce & Industry (LCCI). His scope of expertise extends to Data Analytics, Sustainability Science, Green Growth and Risk Management. Dr. U. Baba is a Life Fellow of the International Society for Development and Sustainability.",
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
