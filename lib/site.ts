export const SITE = {
  name: "HUNGARY TESTÉPÍTÉS",
  wordmark: ["HUNGARY", "TESTÉPÍTÉS"],
  domain: "hungarytestepites.com",
  email: "info@hungarytestepites.com",
}

export type NavItem = {
  label: string
  href: string
  index: string
  excerpt: string
}

export const SECTIONS: NavItem[] = [
  {
    label: "Edzéselvek",
    href: "/edzeselvek",
    index: "01",
    excerpt: "Az erőedzés alapjai, izomcsoportok fókusza és a felépített edzésstruktúra.",
  },
  {
    label: "Edzéstervek",
    href: "/edzestervek",
    index: "02",
    excerpt: "Felső- és alsótest, split rutinok, regeneráció és a következetesség egyensúlya.",
  },
  {
    label: "Történelem",
    href: "/tortenelem",
    index: "03",
    excerpt: "A magyar testépítés útja egy prémium, vizuális idővonalon.",
  },
  {
    label: "Táplálkozás",
    href: "/taplalkozas",
    index: "04",
    excerpt: "Kiegyensúlyozott táplálkozás, fehérje, hidratáció és az étkezés ritmusa.",
  },
  {
    label: "Technika",
    href: "/technika",
    index: "05",
    excerpt: "Forma, testtartás, progresszív túlterhelés és az edzői mentalitás.",
  },
  {
    label: "Verseny",
    href: "/verseny",
    index: "06",
    excerpt: "Fizikai kategóriák, a pózolás alapjai és a felkészülés elvei.",
  },
  {
    label: "Érdekességek",
    href: "/erdekessegek",
    index: "07",
    excerpt: "Izomtudomány, regenerációs kuriózumok és teljesítménypszichológia.",
  },
  {
    label: "Kezdő útmutató",
    href: "/kezdo-utmutato",
    index: "08",
    excerpt: "Az első edzésrutin, az önbizalom építése és a gyakori hibák.",
  },
]
