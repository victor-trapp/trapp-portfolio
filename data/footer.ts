import type { IconType } from "react-icons";
import { RxDiscordLogo, RxEnvelopeClosed, RxGithubLogo, RxLinkedinLogo } from "react-icons/rx";

type FooterLink = {
  name: string;
  icon: IconType | null;
  link: string;
};

export const FOOTER_DATA: ReadonlyArray<{
  title: string;
  data: readonly FooterLink[];
}> = [
  {
    title: "Code",
    data: [
      {
        name: "antunes-lab",
        icon: RxGithubLogo,
        link: "https://github.com/victor-trapp/antunes-lab",
      },
      {
        name: "This site",
        icon: RxGithubLogo,
        link: "https://github.com/victor-trapp/trapp-portfolio",
      },
    ],
  },
  {
    title: "Elsewhere",
    data: [
      {
        name: "LinkedIn",
        icon: RxLinkedinLogo,
        link: "https://www.linkedin.com/in/victor-antunes-3267a1241",
      },
      { name: "Discord", icon: RxDiscordLogo, link: "https://discord.com/users/trapp7778" },
    ],
  },
  {
    title: "Contact",
    data: [
      {
        name: "victorsysadm@gmail.com",
        icon: RxEnvelopeClosed,
        link: "mailto:victorsysadm@gmail.com",
      },
    ],
  },
];
