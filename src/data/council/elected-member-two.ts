import type { PersonInterface } from "@/data/base";
import Image from "@/assets/council/prof_arowolo.jpeg";
import RoutePath from "@/routes";

const ElectedMemberTwo: PersonInterface = {
  name: "Prof. Olatunji Taofik Arowolo",
  credentials: "FCISON",
  role: "Council Member, Elected",
  category: "Governing Council",
  img: Image,
  backHref: RoutePath.OurPeople,
  bio: "Professor Olatunji Taofik Arowolo is a Professor of Statistics and Head of the Department of Mathematical Sciences at Lagos State University of Science and Technology (LASUSTECH). He holds a Ph.D. in Statistics from Ladoke Akintola University of Technology and an M.Sc. in Statistics from the University of Lagos. His research interests include statistical modelling and parameter estimation in simultaneous equation models. A Fellow of the Chartered Institute of Statisticians of Nigeria (CISON), Professor Arowolo served as its National Secretary from 2016 to 2021. He was elected to the Institute’s Governing Council in October 2026.",
  expertise: [
    "Statistics",
    "Statistical Modelling",
    "Parameter Estimation in Simultaneous Equation Models",
  ],
  education: [
    {
      degree: "Ph.D. in Statistics",
      institution: "Ladoke Akintola University of Technology",
      year: "",
    },
    {
      degree: "M.Sc. in Statistics",
      institution: "University of Lagos",
      year: "",
    },
  ],
  publications: [],
  appointments: [
    "Governing Council Member, Chartered Institute of Statisticians of Nigeria (CISON) (October 2026 – Present)",
    "Professor of Statistics, Lagos State University of Science and Technology (LASUSTECH)",
    "Head of the Department of Mathematical Sciences, Lagos State University of Science and Technology (LASUSTECH)",
    "National Secretary, Chartered Institute of Statisticians of Nigeria (CISON) (2016 – 2021)",
  ],
  social: {},
  fellowship: "Fellow of the Chartered Institute of Statisticians of Nigeria (CISON)",
  tenure: {
    start: new Date("2026-10-01"),
  },
};


export default ElectedMemberTwo;
