export type Article = {
  slug: string
  category: string
  title: string
  excerpt: string
  readingNote: string
  body: { heading: string; paragraphs: string[] }[]
}

export const ARTICLES: Article[] = [
  {
    slug: "az-elso-het-az-edzoteremben",
    category: "Kezdő",
    title: "Az első hét az edzőteremben",
    excerpt: "Hogyan tedd le az alapokat nyugalommal, türelemmel és világos szerkezettel az első napokban.",
    readingNote: "Alapozó olvasmány",
    body: [
      {
        heading: "A tempó, ami megtart",
        paragraphs: [
          "Az első hét nem a teljesítményről szól, hanem a szokás kialakításáról. A test fokozatosan ismerkedik a mozgásmintákkal, az idegrendszer pedig tanulja a koordinációt. A cél az, hogy a következő edzésre is visszatérj.",
          "Érdemes kevesebb gyakorlattal, de tiszta végrehajtással indulni. A nehéz súlyok helyét ilyenkor a forma és a kontroll veszi át.",
        ],
      },
      {
        heading: "Egyszerű szerkezet",
        paragraphs: [
          "Egy teljes testes rutin a hét két-három pontján bőven elegendő. Az összetett gyakorlatok — guggolás, húzás, nyomás — egyszerre több izomcsoportot mozgatnak meg, így a kezdő időszakban a legtöbbet adják.",
          "A pihenőnapok ugyanolyan fontosak, mint maguk az edzések. A fejlődés a regeneráció alatt történik.",
        ],
      },
    ],
  },
  {
    slug: "a-progressziv-tulterheles-elve",
    category: "Technika",
    title: "A progresszív túlterhelés elve",
    excerpt: "Miért a fokozatos terhelésnövelés a hosszú távú fejlődés legmegbízhatóbb alapköve.",
    readingNote: "Elméleti alap",
    body: [
      {
        heading: "Mit jelent valójában",
        paragraphs: [
          "A progresszív túlterhelés azt jelenti, hogy az izomra ható ingert idővel fokozatosan növeljük. Ez történhet több súllyal, több ismétléssel, jobb formával vagy rövidebb pihenőkkel.",
          "Az izom alkalmazkodik a rá ható terheléshez, ezért a stagnáló inger idővel lassuló fejlődéshez vezet.",
        ],
      },
      {
        heading: "Türelmes növekedés",
        paragraphs: [
          "A növelés nem lineáris és nem korlátlan. A kulcs a kis, fenntartható lépések sorozata, amelyek hosszú távon jelentős eredményt adnak.",
          "A naplózás segít követni a haladást, és tárgyilagos képet ad a fejlődésről.",
        ],
      },
    ],
  },
  {
    slug: "feherje-es-a-regeneracio",
    category: "Táplálkozás",
    title: "Fehérje és a regeneráció",
    excerpt: "Hogyan támogatja a megfelelő fehérjebevitel az izomszövet helyreállítását az edzések között.",
    readingNote: "Táplálkozási alapok",
    body: [
      {
        heading: "Az építőkövek szerepe",
        paragraphs: [
          "A fehérje az izomszövet alapvető építőanyaga. Az edzés mikroszakadásokat okoz az izomrostokban, amelyek helyreállítása fehérjét igényel.",
          "A bevitel elosztása a nap során egyenletesebb ellátást biztosíthat, mint az egyszeri nagy mennyiség.",
        ],
      },
      {
        heading: "Általános tájékoztatás",
        paragraphs: [
          "A konkrét mennyiségek egyénenként eltérnek, és számos tényezőtől függenek. Az itt leírtak kizárólag oktató jellegűek.",
          "A változatos, teljes értékű élelmiszereken alapuló étrend a legtöbb esetben jó kiindulópont.",
        ],
      },
    ],
  },
  {
    slug: "a-pihenonap-ereje",
    category: "Regeneráció",
    title: "A pihenőnap ereje",
    excerpt: "Miért a regeneráció az edzés láthatatlan, mégis döntő része.",
    readingNote: "Regenerációs olvasmány",
    body: [
      {
        heading: "Amikor a test épül",
        paragraphs: [
          "A fejlődés nem az edzőteremben, hanem a pihenés alatt valósul meg. Ilyenkor áll helyre az izomszövet, és töltődik fel az energiaraktár.",
          "A túl sűrű terhelés a regeneráció rovására megy, és hosszú távon visszaveti a haladást.",
        ],
      },
      {
        heading: "Aktív pihenés",
        paragraphs: [
          "A teljes mozdulatlanság helyett a könnyű mozgás — séta, nyújtás — segítheti a keringést és a regenerációt.",
          "A pihenőnap tervezett része az edzésciklusnak, nem pedig a fegyelem hiánya.",
        ],
      },
    ],
  },
  {
    slug: "az-alvas-mint-edzoeszkoz",
    category: "Regeneráció",
    title: "Az alvás mint edzőeszköz",
    excerpt: "Hogyan befolyásolja a pihentető alvás a teljesítményt és a felépülést.",
    readingNote: "Életmód",
    body: [
      {
        heading: "A láthatatlan tényező",
        paragraphs: [
          "Az alvás minősége és mennyisége közvetlenül hat a regenerációra és a koncentrációra. A pihent test jobban teljesít és pontosabban hajtja végre a mozdulatokat.",
          "A rendszeres alvási ritmus stabilabb energiaszintet adhat a nap során.",
        ],
      },
      {
        heading: "Nyugodt rutin",
        paragraphs: [
          "A lefekvés előtti nyugodt környezet és a képernyők kerülése sokak számára segíti az elalvást.",
          "Az alvás éppolyan tudatos döntés, mint maga az edzés.",
        ],
      },
    ],
  },
  {
    slug: "a-helyes-legzes-az-edzes-soran",
    category: "Technika",
    title: "A helyes légzés az edzés során",
    excerpt: "A ritmusos légzés szerepe a stabilitásban és a végrehajtás minőségében.",
    readingNote: "Technikai részlet",
    body: [
      {
        heading: "Ritmus és stabilitás",
        paragraphs: [
          "A légzés ritmusa segít fenntartani a törzs stabilitását a megerőltető fázisokban. A kontrollált légzés a kontrollált mozgás alapja.",
          "A visszatartott levegő rövid pillanatra növelheti a törzs feszességét összetett gyakorlatoknál.",
        ],
      },
      {
        heading: "Tudatos figyelem",
        paragraphs: [
          "A légzésre figyelve a végrehajtás is tudatosabbá válik, és a tempó is egyenletesebb marad.",
          "A nyugodt légzés a pihenők alatt gyorsabb felépülést támogathat a sorozatok között.",
        ],
      },
    ],
  },
  {
    slug: "osszetett-gyakorlatok-alapjai",
    category: "Edzés",
    title: "Az összetett gyakorlatok alapjai",
    excerpt: "Miért épül a legtöbb hatékony edzésterv néhány alapvető mozgásmintára.",
    readingNote: "Edzéselmélet",
    body: [
      {
        heading: "Több izom, egy mozdulat",
        paragraphs: [
          "Az összetett gyakorlatok egyszerre több ízületet és izomcsoportot mozgatnak meg, így hatékonyan terhelik a testet.",
          "A guggolás, a húzás és a nyomás variációi szinte minden tervnek a gerincét adják.",
        ],
      },
      {
        heading: "Alap az izolációhoz",
        paragraphs: [
          "Az izoláló gyakorlatok kiegészítő szerepet tölthetnek be, miután az alapok stabilan állnak.",
          "A sorrend jellemzően az összetett mozgásoktól halad az izoláció felé.",
        ],
      },
    ],
  },
  {
    slug: "a-forma-fontosabb-a-sulynal",
    category: "Technika",
    title: "A forma fontosabb a súlynál",
    excerpt: "Hogyan véd a tiszta technika, és miért hosszú távú befektetés a türelem.",
    readingNote: "Technikai alap",
    body: [
      {
        heading: "A minőség elsőbbsége",
        paragraphs: [
          "A pontos végrehajtás célzottabban terheli a kívánt izmot, és csökkenti a felesleges kompenzációt.",
          "A túl nagy súly gyakran a forma rovására megy, ami hosszú távon visszaveti a fejlődést.",
        ],
      },
      {
        heading: "Tükör és tudatosság",
        paragraphs: [
          "A mozdulat lassítása és megfigyelése segít felismerni a pontatlanságokat.",
          "A jó technika idővel automatikussá válik, és stabil alapot ad a terhelésnöveléshez.",
        ],
      },
    ],
  },
  {
    slug: "felso-test-edzes-szerkezete",
    category: "Edzés",
    title: "A felsőtest edzésének szerkezete",
    excerpt: "Hogyan oszlik el a hát, a mell, a váll és a kar terhelése egy átgondolt rutinban.",
    readingNote: "Edzésterv",
    body: [
      {
        heading: "Húzás és nyomás egyensúlya",
        paragraphs: [
          "A felsőtest fejlesztésében a húzó és nyomó mozgások egyensúlya segíti a kiegyensúlyozott felépítést.",
          "A hátizmok és a mellizmok arányos terhelése a testtartást is támogatja.",
        ],
      },
      {
        heading: "A kisebb izmok helye",
        paragraphs: [
          "A vállak és a karok jellemzően a nagy izomcsoportok után kapnak célzott figyelmet.",
          "A térfogat elosztása a heti szerkezettől és a regenerációtól függ.",
        ],
      },
    ],
  },
  {
    slug: "also-test-es-a-stabil-alap",
    category: "Edzés",
    title: "Az alsótest és a stabil alap",
    excerpt: "Miért a lábedzés ad szilárd alapot az egész test fejlődéséhez.",
    readingNote: "Edzésterv",
    body: [
      {
        heading: "Az erő gyökere",
        paragraphs: [
          "Az alsótest a test legnagyobb izomcsoportjait foglalja magában, ezért edzése komoly ingert ad az egész szervezetnek.",
          "A guggolás és variációi, valamint a húzó mozgások az alsótest gerincét adják.",
        ],
      },
      {
        heading: "Egyensúly és kontroll",
        paragraphs: [
          "A stabil boka, térd és csípő pontos mozgáspályát biztosít a nehezebb gyakorlatokhoz.",
          "A láb elhanyagolása aránytalan felépítéshez és gyengébb alaphoz vezethet.",
        ],
      },
    ],
  },
  {
    slug: "a-split-rutin-logikaja",
    category: "Edzés",
    title: "A split rutin logikája",
    excerpt: "Hogyan osztja fel a hetet az izomcsoportok között a megfelelő regeneráció érdekében.",
    readingNote: "Edzésterv",
    body: [
      {
        heading: "Felosztás és fókusz",
        paragraphs: [
          "A split rutin külön napokra bontja az izomcsoportokat, így célzottabb terhelést és több regenerációs időt ad.",
          "A felosztás módja az edzésgyakoriságtól és a céloktól függ.",
        ],
      },
      {
        heading: "Kinek való",
        paragraphs: [
          "A split jellemzően a már tapasztaltabb edzők számára nyújt előnyt, akik nagyobb térfogatot bírnak el.",
          "Kezdőknek gyakran a teljes testes rutin a kézenfekvőbb kiindulás.",
        ],
      },
    ],
  },
  {
    slug: "a-hidratacio-szerepe",
    category: "Táplálkozás",
    title: "A hidratáció szerepe",
    excerpt: "Miért alapfeltétele a megfelelő folyadékbevitel a teljesítménynek és a regenerációnak.",
    readingNote: "Táplálkozási alap",
    body: [
      {
        heading: "Folyamatos ellátás",
        paragraphs: [
          "A test működésének szinte minden folyamata vízhez kötött, így a hidratáció a teljesítmény alapfeltétele.",
          "Az egyenletes, napközbeni folyadékpótlás stabilabb állapotot tart fenn.",
        ],
      },
      {
        heading: "Figyelni a jelekre",
        paragraphs: [
          "A szervezet jelzései — szomjúság, fáradtság — iránymutatást adnak a folyadékbevitelhez.",
          "A pontos igények egyénenként és körülményenként eltérnek; az itt leírtak tájékoztató jellegűek.",
        ],
      },
    ],
  },
  {
    slug: "az-etkezes-idozitese",
    category: "Táplálkozás",
    title: "Az étkezés időzítése",
    excerpt: "Általános elvek arról, hogyan illeszthető az étkezés az edzés köré.",
    readingNote: "Táplálkozási koncepció",
    body: [
      {
        heading: "Energia az edzéshez",
        paragraphs: [
          "Az edzés előtti és utáni étkezés hozzájárulhat a teljesítményhez és a felépüléshez.",
          "A teljes napi bevitel jellemzően nagyobb hatással van, mint egyetlen étkezés pontos időzítése.",
        ],
      },
      {
        heading: "Rugalmas keret",
        paragraphs: [
          "Az időzítés a napirendhez igazítható, nem szükséges merev szabályokhoz ragaszkodni.",
          "Az itt leírtak általános, oktató jellegű tájékoztatást nyújtanak.",
        ],
      },
    ],
  },
  {
    slug: "a-koncentracio-mint-keszseg",
    category: "Mentalitás",
    title: "A koncentráció mint készség",
    excerpt: "Hogyan fejleszthető a figyelem és a jelenlét az edzés minőségének érdekében.",
    readingNote: "Pszichológia",
    body: [
      {
        heading: "Jelenlét a mozdulatban",
        paragraphs: [
          "A célzott figyelem a végrehajtásra javítja a mozdulat minőségét és a kapcsolatot a dolgozó izommal.",
          "A koncentráció gyakorlással fejleszthető készség, nem csupán pillanatnyi állapot.",
        ],
      },
      {
        heading: "Zavaró tényezők kizárása",
        paragraphs: [
          "A rutin és a tudatos felkészülés segít a figyelem fenntartásában a sorozatok alatt.",
          "A nyugodt, fókuszált hozzáállás hosszú távon a következetesség alapja.",
        ],
      },
    ],
  },
  {
    slug: "a-kovetkezetesseg-titka",
    category: "Mentalitás",
    title: "A következetesség titka",
    excerpt: "Miért győz hosszú távon a kitartás a rövid távú intenzitás felett.",
    readingNote: "Mentalitás",
    body: [
      {
        heading: "A halmozódó hatás",
        paragraphs: [
          "A rendszeres, mérsékelt erőfeszítés idővel többet ad, mint a ritka, kimerítő edzések.",
          "A fejlődés apró, ismételt döntések összegéből épül fel.",
        ],
      },
      {
        heading: "Fenntartható ritmus",
        paragraphs: [
          "A reális, betartható terv fenntartja a motivációt és csökkenti a kihagyás kockázatát.",
          "A következetesség nem tökéletességet jelent, hanem visszatérést a megszokott rutinhoz.",
        ],
      },
    ],
  },
  {
    slug: "a-pozolas-alapjai",
    category: "Verseny",
    title: "A pózolás alapjai",
    excerpt: "Hogyan mutatja meg a testkontroll és a tartás a felépített formát.",
    readingNote: "Verseny ABC",
    body: [
      {
        heading: "A forma bemutatása",
        paragraphs: [
          "A pózolás a felépített izomzat tudatos bemutatása, amely testkontrollt és gyakorlást igényel.",
          "A tartás és az átmenetek folyékonysága a felkészülés fontos része.",
        ],
      },
      {
        heading: "Gyakorlás és tudatosság",
        paragraphs: [
          "A pózok rendszeres gyakorlása fejleszti az izomtudatosságot és az állóképességet.",
          "Az itt leírtak kizárólag általános, oktató jellegű bemutatást adnak.",
        ],
      },
    ],
  },
  {
    slug: "a-fizikai-kategoriak-attekintese",
    category: "Verseny",
    title: "A fizikai kategóriák áttekintése",
    excerpt: "Általános bevezető a versenyek különböző megjelenési kategóriáiba.",
    readingNote: "Verseny ABC",
    body: [
      {
        heading: "Eltérő megközelítések",
        paragraphs: [
          "A versenykategóriák eltérő hangsúlyt helyeznek a tömegre, az arányokra és az általános megjelenésre.",
          "Minden kategória sajátos felkészülési elveket és bemutatási stílust kíván.",
        ],
      },
      {
        heading: "Tájékozódás",
        paragraphs: [
          "A kategóriák megismerése segít a célok tisztázásában és a felkészülés irányának kijelölésében.",
          "Ez az áttekintés általános, oktató jellegű tájékoztatás.",
        ],
      },
    ],
  },
  {
    slug: "gyakori-kezdo-hibak",
    category: "Kezdő",
    title: "Gyakori kezdő hibák",
    excerpt: "A leggyakoribb buktatók, amelyeket egyszerű figyelemmel elkerülhetsz.",
    readingNote: "Kezdő útmutató",
    body: [
      {
        heading: "Túl sok, túl gyorsan",
        paragraphs: [
          "A kezdeti lelkesedés gyakran túlzott terheléshez vezet, ami a regenerációt és a kedvet is felemésztheti.",
          "A fokozatos belépés stabilabb alapot és hosszabb távú kitartást ad.",
        ],
      },
      {
        heading: "A türelem hiánya",
        paragraphs: [
          "A látványos eredmény idő kérdése; a folyamat tisztelete az egyik legértékesebb szokás.",
          "A kis lépések követése segít megőrizni a motivációt a látható változásokig.",
        ],
      },
    ],
  },
]

export function getArticle(slug: string) {
  return ARTICLES.find((a) => a.slug === slug)
}
