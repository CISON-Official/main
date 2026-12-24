import RoutePath from "@/routes";
import type { PersonInterface } from "@/data/base";
import Image from "@/assets/council/Bello-Jaafar.jpg"


const BelloJaafar: PersonInterface = {
    name: "Bello Jaafar",
    role: "Former Council Member",
    category: "Governing Council",
    img: Image,
    backHref: RoutePath.OurPeople,
    bio: "Bello Jaafar serves as an elected Council Member of CISON and contributes to institutional governance, policy discussions, and strategic professional administration.",
    expertise: [
        "Statistics",
        "Governance",
        "Institutional Administration"
    ],
    education: [],
    publications: [],
    appointments: [
        "Council Member, CISON"
    ],
    social: {},
    tenure: { start: new Date("2024/10/1"), end: new Date("2026/12/10") }
}
export default BelloJaafar;