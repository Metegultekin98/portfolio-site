import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { Contact } from "../interfaces/IContact";

export const contacts: Contact[] = [
  {
    label: "Email",
    href: "mailto:metegultekin98@hotmail.com",
    Icon: MdEmail,
  },
  {
    label: "GitHub",
    href: "https://github.com/Metegultekin98",
    Icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mete-g%C3%BCltekin-3b0a64232/",
    Icon: FaLinkedin,
  },
];
