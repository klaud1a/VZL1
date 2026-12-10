/**
 * CENTRALIZOVANÁ KONFIGURACE A TECHNICKÁ DATA LETOUNU BERNOULLI
 * -----------------------------------------------------------------------------
 * Všechny texty, metrické parametry, materiály, kroky výroby, fotografie
 * z dílny a obchodní údaje jsou soustředěny v tomto souboru.
 */

export interface SpecRow {
  code: string;
  parameter: string;
  value: string;
  unit: string;
  notes: string;
}

export interface ConceptBlock {
  code: string;
  title: string;
  value: string;
  description: string;
}

export interface MaterialComponentRow {
  componentId: string;
  componentName: string;
  material: string;
  selectionRationale: string;
  structuralMethod: string;
  keyProperties: string;
}

export interface MediaAssetSlot {
  id: string;
  code: string;
  title: string;
  assetType:
    | "FOTOGRAFIE Z DÍLNY"
    | "FOTOGRAFIE KOMPONENTU"
    | "CAD VÝKRES"
    | "NÁČRT"
    | "RENDER"
    | "FINÁLNÍ FOTOGRAFIE";
  imageSrc?: string;
  aspectNote: string;
  description: string;
}

export interface ManufacturingStepItem {
  stepNumber: string;
  title: string;
  status: string;
  summary: string;
  toolingAndEquipment: string;
  toleranceTarget?: string;
  media: MediaAssetSlot;
}

export interface FlightMetricItem {
  code: string;
  label: string;
  value: string;
  unit: string;
  method: string;
}

export interface CommercialField {
  code: string;
  label: string;
  value: string;
  detail: string;
}

export const AIRCRAFT_CONFIG = {
  meta: {
    projectCode: "BERNOULLI",
    aircraftName: "BERNOULLI",
    modelDesignation: "VZL-1",
    institution: "Univerzitní letecký inženýrský projekt",
    documentStatus: "TECHNICKÁ DOKUMENTACE",
    lastUpdated: "Prosinec 2026",
    viewerModelPath: null as string | null, // Po exportu finálního modelu zadejte např. '/models/bernoulli.glb'
  },

  navigation: [
    { id: "overview", num: "01", label: "Přehled" },
    { id: "concept", num: "02", label: "Koncept" },
    { id: "specifications", num: "03", label: "Specifikace" },
    { id: "materials", num: "04", label: "Materiály" },
    { id: "manufacturing", num: "05", label: "Výroba" },
    { id: "commercial", num: "06", label: "Produkt" },
  ],

  hero: {
    documentCode: "BERNOULLI",
    headline: "BERNOULLI",
    introduction:
      "Studentský bezmotorový letoun navržený pro univerzitní leteckou soutěž a prezentaci konstrukční metodiky.",
    quickOverview: [
      { label: "KATEGORIE", value: "Házedlo" },
      { label: "ROZPĚTÍ KŘÍDEL", value: "1020 mm" },
      { label: "DÉLKA", value: "610 mm" },
      { label: "HMOTNOST", value: "112 g" },
      { label: "STAV VÝVOJE", value: "HOTOVO" },
    ],
    viewerNote:
      "Interaktivní 3D model házedla VZL1.",
  },

  designConcept: {
    sectionNumber: "02",
    title: "Koncept návrhu",
    subtitle:
      "Základní účel projektu, aerodynamická koncepce a zdůvodnění konstrukčních voleb.",
    blocks: [
      {
        code: "KN-01",
        title: "Typ a klasifikace letounu",
        value: "Házedlo",
        description:
          "Ručně házený bezmotorový kluzák s klasickým uspořádáním: balzový trup, křídlo se vzepětím a T-ocasní plochy.",
      },
      {
        code: "KN-02",
        title: "Účel a zamýšlené použití",
        value: "Univerzitní letecká soutěž a produktový koncept",
        description:
          "Návrh cílí na splnění pravidel univerzitní letové soutěže při současném ověření opakovatelné dílenské vyrobitelnosti pro potenciální výukové či hobby nasazení.",
      },
      {
        code: "KN-05",
        title: "Klíčové konstrukční prvky a výhody",
        value: "Balza",
        description:
          "Žebrovaná konstrukce křídla, dovážení přídě, snadná opravitelnost v terénu a přesné lícování dílů.",
      },
    ] as ConceptBlock[],
  },

  technicalSpecifications: {
    sectionNumber: "03",
    title: "Technické specifikace",
    subtitle:
      "Přehled základních rozměrových, hmotnostních a výkonových parametrů v metrické soustavě SI.",
    rows: [
      {
        code: "SPEC-01",
        parameter: "Typ letounu",
        value: "Házedlo",
        unit: "—",
        notes: "Ručně házený bezmotorový kluzák.",
      },
      {
        code: "SPEC-02",
        parameter: "Rozpětí křídel",
        value: "1020",
        unit: "mm",
        notes:
          "Celkové rozpětí od konce po konec křídla.",
      },
      {
        code: "SPEC-03",
        parameter: "Celková délka",
        value: "610",
        unit: "mm",
        notes: "Vzdálenost od špičky přídě po odtokovou hranu ocasních ploch.",
      },
      {
        code: "SPEC-05",
        parameter: "Hmotnost",
        value: "112",
        unit: "g",
        notes:
          "Vzletová hmotnost včetně lepidel a dovažovací zátěže.",
      },
      {
        code: "SPEC-07",
        parameter: "Konstrukční materiál",
        value: "Balza a překližka",
        unit: "—",
        notes: "Balzová prkénka, lišty a žebra, překližka a disperzní lepidlo na dřevo.",
      },
    ] as SpecRow[],
  },

  materialsAndConstruction: {
    sectionNumber: "04",
    title: "Materiály a konstrukce",
    subtitle:
      "Rozdělení materiálů podle konstrukčních celků, technologické postupy a fotodokumentace z dílny.",
    components: [
      {
        componentId: "MAT-01",
        componentName: "Křídlo (nosná plocha)",
        material: "Balzové přířezy / žebra",
        selectionRationale:
          "Volba nízké objemové hmotnosti při zachování ohybové tuhosti křídla.",
        structuralMethod:
          "Žebrovaná konstrukce na spodním potahu (viz fotodokumentace z dílny)",
        keyProperties: "—",
      },
      {
        componentId: "MAT-02",
        componentName: "Trup a příďová část",
        material: "Balza",
        selectionRationale:
          "Odolnost přídě při dopadu a tvarová stálost ocasního nosníku.",
        structuralMethod:
          "Tvarovaný profilový trup s kolíkovanými/lepenými spoji",
        keyProperties: "—",
      },
      {
        componentId: "MAT-03",
        componentName: "Ocasní plochy (VOP a SOP)",
        material: "Balzové desky",
        selectionRationale:
          "Minimalizace hmotnosti za těžištěm pro udržení podélné stability.",
        structuralMethod:
          "Rovinné / profilované deskové plochy lícované k trupu",
        keyProperties: "—",
      },
      {
        componentId: "MAT-04",
        componentName: "Spojovací materiál a lepidla",
        material: "Disperzní lepidlo na dřevo",
        selectionRationale:
          "Poměr pevnosti spoje, pružnosti při přistání a hmotnostního přírůstku.",
        structuralMethod: "Lepené spoje",
        keyProperties: "Doba vytvrzení: 2 dny",
      },
    ] as MaterialComponentRow[],
    structuralNotes: {
      designMethod:
        "Konstrukční řešení draku kombinuje tvarovaný trup a žebrovanou strukturu křídla pro přenos ohybového zatížení.",
      advantagesSummary:
        "Balza nabízí velmi nízkou hmotnost při dostatečné tuhosti, snadno se opracovává ručním nářadím a poškozené díly lze rychle opravit nebo vyměnit.",
    },
    mediaAssets: [
      {
        id: "mat-photo-1",
        code: "FOTO 04-A",
        title: "Výchozí balzové přířezy, lišty a překližková deska",
        assetType: "FOTOGRAFIE Z DÍLNY",
        imageSrc: `${import.meta.env.BASE_URL}photos/01-material-balsa.jpg`,
        aspectNote: "DÍLNA // PŘÍPRAVA POLOTOVARŮ",
        description:
          "Zásobní balzová prkénka, nosníkové lišty a deska připravená k rozměření a řezání.",
      },
      {
        id: "mat-photo-2",
        code: "FOTO 04-B",
        title: "Žebrovaná konstrukce křídla při lepení",
        assetType: "FOTOGRAFIE KOMPONENTU",
        imageSrc: `${import.meta.env.BASE_URL}photos/06-lepeni-zeber.jpg`,
        aspectNote: "DÍLNA // KONSTRUKCE KŘÍDLA",
        description:
          "Detail ručního ustavení a lepení balzových žeber na spodní plochu křídla.",
      },
    ] as MediaAssetSlot[],
  },

  manufacturingProcess: {
    sectionNumber: "05",
    title: "Výrobní postup",
    subtitle:
      "Reálný dílenský postup stavby házedla Bernoulli, zaznamenaný krok za krokem od přípravy materiálu po vyvážení a trim.",
    steps: [
      {
        stepNumber: "01",
        title: "Příprava materiálu",
        status: "HOTOVO",
        summary:
          "Na stavbu bylo použito: 3× balzová deska 10×100 cm tl. 10 mm, 1× balzová deska 10×100 cm tl. 3 mm, 1× balzová deska 10×100 cm tl. 2 mm, 1× překližka tl. 1,5 mm, 1× smrkový nosník 5×5 mm délky 1 m a 2× dřívko od nanuku.",
        toolingAndEquipment: "Posuvné měřítko, pravítko",
        media: {
          id: "mfg-1",
          code: "VYR-FOTO-01",
          title: "Krok 01 — Příprava materiálu",
          assetType: "FOTOGRAFIE Z DÍLNY",
          imageSrc: `${import.meta.env.BASE_URL}photos/hazedlo/krok01-material.jpg`,
          aspectNote: "4:3",
          description:
            "Balzové desky, překližka, smrkový nosník a dřívka od nanuku připravené ke zpracování.",
        },
      },
      {
        stepNumber: "02",
        title: "Vyřezání polotovarů",
        status: "HOTOVO",
        summary:
          "Pomocí pilky čepovky s jemnými zuby je z balzy vyřezán hrubý tvar trupu, části křídel a uch (hlavní část, odtoková část a žebra) a ocasní plochy. Z překližky jsou vyřezány doplňkové výztužné díly.",
        toolingAndEquipment: "Pilka čepovka s jemnými zuby",
        toleranceTarget: "Hrubý tvar — na přesno dle kroku 03",
        media: {
          id: "mfg-2",
          code: "VYR-FOTO-02",
          title: "Krok 02 — Vyřezání polotovarů",
          assetType: "FOTOGRAFIE Z DÍLNY",
          imageSrc: `${import.meta.env.BASE_URL}photos/hazedlo/krok02-vyrezani-polotovaru.jpg`,
          aspectNote: "4:3",
          description:
            "Hrubě vyřezané balzové a překližkové polotovary trupu, křídel, uch a ocasních ploch.",
        },
      },
      {
        stepNumber: "03",
        title: "Tvarování dílů",
        status: "HOTOVO",
        summary:
          "Pilníkem a brusnými papíry jsou jednotlivé části upraveny na přesno. V ocasní části trupu je vytvořena drážka pro vertikální stabilizátor a do trupu jsou vyvrtány 2 díry pro kolíky sloužící k uchycení křídla — kolíky jsou vytvořeny zakulacením smrkového nosníku.",
        toolingAndEquipment: "Pilník, brusný papír, vrtačka, dílenský svěrák",
        toleranceTarget: "Dle oka a zkušebního přiložení dílů",
        media: {
          id: "mfg-3",
          code: "VYR-FOTO-03",
          title: "Krok 03 — Tvarování dílů",
          assetType: "FOTOGRAFIE Z DÍLNY",
          imageSrc: `${import.meta.env.BASE_URL}photos/hazedlo/krok03-tvarovani-dilu.jpg`,
          aspectNote: "4:3",
          description:
            "Opracování dílu ve svěráku — vytváření drážky a přesného tvaru pilníkem a pilou.",
        },
      },
      {
        stepNumber: "04",
        title: "Lepení křídel",
        status: "HOTOVO",
        summary:
          "Nejdříve jsou přilepena žebra na spodní straně křídla, po vytvrzení lepidla následuje odtoková hrana. Totéž se provede u uch házedla. Následně se pomocí brusného papíru doladí finální podoba.",
        toolingAndEquipment: "Disperzní lepidlo na dřevo, kolíčky/svorky, brusný papír",
        media: {
          id: "mfg-4",
          code: "VYR-FOTO-04",
          title: "Krok 04 — Lepení křídel",
          assetType: "FOTOGRAFIE Z DÍLNY",
          imageSrc: `${import.meta.env.BASE_URL}photos/hazedlo/krok04-lepeni-kridel.jpg`,
          aspectNote: "4:3",
          description:
            "Žebra a odtoková hrana křídla přichycené svorkami během tuhnutí lepidla.",
        },
      },
      {
        stepNumber: "05",
        title: "Zkosení konců křídel",
        status: "HOTOVO",
        summary:
          "Pro zjednodušení manipulace jsou zbroušena pouze ucha. Aby bylo dosaženo stejného zkosení uch na obou stranách křídla, byl vytvořen přípravek umožňující i při opakované výrobě držet stejný úhel zkosení.",
        toolingAndEquipment: "Dílenský přípravek na zkosení, brusný papír",
        toleranceTarget: "Shodný úhel zkosení na obou uších",
        media: {
          id: "mfg-5",
          code: "VYR-FOTO-05",
          title: "Krok 05 — Zkosení konců křídel",
          assetType: "FOTOGRAFIE Z DÍLNY",
          imageSrc: `${import.meta.env.BASE_URL}photos/hazedlo/krok05-zkoseni-koncu.jpg`,
          aspectNote: "4:3",
          description:
            "Broušení zkosení ucha křídla za použití dílenského přípravku pro konzistentní úhel.",
        },
      },
      {
        stepNumber: "06",
        title: "Přilepení uch ke křídlu",
        status: "HOTOVO",
        summary:
          "Ucha jsou ke křídlu přilepena pomocí dalšího přípravku, který je drží ve správné poloze po dobu tvrdnutí lepidla.",
        toolingAndEquipment: "Montážní přípravek, disperzní lepidlo na dřevo",
        toleranceTarget: "Fixovaná poloha dle přípravku",
        media: {
          id: "mfg-6",
          code: "VYR-FOTO-06",
          title: "Krok 06 — Přilepení uch ke křídlu",
          assetType: "FOTOGRAFIE Z DÍLNY",
          imageSrc: `${import.meta.env.BASE_URL}photos/hazedlo/krok06-ucho-kridlo.jpg`,
          aspectNote: "4:3",
          description: "Hotové křídlo s přilepenými zkosenými uchy a vybroušenou náběžnou hranou.",
        },
      },
      {
        stepNumber: "07",
        title: "Tvorba ocasních ploch",
        status: "HOTOVO",
        summary:
          "Na vrch vertikálního stabilizátoru a na střed horizontálního stabilizátoru se přilepí dřívka od nanuků.",
        toolingAndEquipment: "Dřívka od nanuku, disperzní lepidlo na dřevo, svorka",
        toleranceTarget: "Kolmost SOP vůči VOP dle oka",
        media: {
          id: "mfg-7",
          code: "VYR-FOTO-07",
          title: "Krok 07 — Tvorba ocasních ploch",
          assetType: "FOTOGRAFIE Z DÍLNY",
          imageSrc: `${import.meta.env.BASE_URL}photos/hazedlo/krok07-ocasni-plochy.jpg`,
          aspectNote: "4:3",
          description:
            "Vertikální stabilizátor se svorkou přichycenou během lepení výztužného dřívka.",
        },
      },
      {
        stepNumber: "08",
        title: "Vyřezání dutiny na závaží",
        status: "HOTOVO",
        summary:
          "V přední části trupu se pomocí lupínkové pily vytvoří dutina, do které se následně vkládá závaží dle potřeby.",
        toolingAndEquipment: "Lupínková pila",
        toleranceTarget: "Dle potřebné velikosti závaží",
        media: {
          id: "mfg-8",
          code: "VYR-FOTO-08",
          title: "Krok 08 — Vyřezání dutiny na závaží",
          assetType: "FOTOGRAFIE Z DÍLNY",
          imageSrc: `${import.meta.env.BASE_URL}photos/hazedlo/krok08-dutina-zavazi.jpg`,
          aspectNote: "4:3",
          description:
            "Příďová část trupu před vložením dovažovacího závaží.",
        },
      },
      {
        stepNumber: "09",
        title: "Kompletace",
        status: "HOTOVO",
        summary:
          "Na vrchní část odtokové části křídla se přilepí obdélník z překližky chránící balzu před poškozením gumičkami. Na vrchní část trupu se nalepí další pás překližky, na který se křídlo pomocí gumiček usadí. Do drážky v ocase se vloží vertikální stabilizátor, na který je gumičkou přichycen horizontální stabilizátor.",
        toolingAndEquipment: "Překližkové výztuhy, gumičky, disperzní lepidlo na dřevo",
        toleranceTarget: "Rozebíratelné spoje (gumičky) pro rychlou údržbu",
        media: {
          id: "mfg-9",
          code: "VYR-FOTO-09",
          title: "Krok 09 — Kompletace",
          assetType: "FOTOGRAFIE Z DÍLNY",
          imageSrc: `${import.meta.env.BASE_URL}photos/hazedlo/krok09-kompletace.jpg`,
          aspectNote: "4:3",
          description:
            "Sestavení trupu, křídla a ocasních ploch pomocí gumičkových spojů před vyvážením.",
        },
      },
      {
        stepNumber: "10",
        title: "Vyvážení a trim",
        status: "HOTOVO",
        summary:
          "Házedlo se dováží tak, aby těžiště bylo přibližně v třetině hloubky křídla. Pomocí testovacích hodů se pak dováží podle potřeby. Testovacími lety se také zjistí vhodné nastavení trimu podložením horizontálního stabilizátoru. Po dokončení vyvážení se ještě přilepí překližkové výztuhy přední části.",
        toolingAndEquipment: "Závaží do příďové dutiny, podložky pro trim HOP, testovací hody",
        toleranceTarget: "CG ≈ 1/3 hloubky křídla",
        media: {
          id: "mfg-10",
          code: "VYR-FOTO-10",
          title: "Krok 10 — Vyvážení a trim",
          assetType: "FOTOGRAFIE Z DÍLNY",
          imageSrc: `${import.meta.env.BASE_URL}photos/hazedlo/krok10-vyvazeni.jpg`,
          aspectNote: "4:3",
          description:
            "Kompletně sestavené házedlo připravené na testovací hody a doladění vyvážení.",
        },
      },
    ] as ManufacturingStepItem[],
    finalPhoto: {
      id: "mfg-final",
      code: "FOTO 05-Z",
      title: "Hotové házedlo Bernoulli v letu",
      assetType: "FINÁLNÍ FOTOGRAFIE",
      imageSrc: `${import.meta.env.BASE_URL}photos/hazedlo/finalni-let.jpg`,
      aspectNote: "3:2",
      description: "",
    } as MediaAssetSlot,
  },

  commercialProposal: {
    sectionNumber: "06",
    title: "Produkt a obchodní nabídka",
    subtitle:
      "Koncepce letounu Bernoulli jako potenciálního komerčního a vzdělávacího produktu.",
    fields: [
      {
        code: "OBC-01",
        label: "Hodnota produktu pro zákazníka",
        value: "Stavebnice",
        detail:
          "Přesně vyrobená výuková stavebnice házedla pro technické kroužky a začínající modeláře.",
      },
      {
        code: "OBC-02",
        label: "Cílová skupina",
        value: "Školy a kroužky",
        detail:
          "Střední a vysoké školy, letecké kroužky, studenti a nadšenci do volných modelů.",
      },
      {
        code: "OBC-03",
        label: "Konkurenční výhody",
        value: "Balza místo pěny",
        detail:
          "Oproti běžným pěnovým modelům z hračkářství nabízí aerodynamickou přesnost, opravitelnost a přírodní materiál.",
      },
    ] as CommercialField[],
    financialSummary: [
      {
        code: "FIN-01",
        label: "Odhadované materiálové náklady na kus",
        value: "500 Kč",
        notes: "Balza, překližka, lepidlo a dovažovací zátěž.",
      },
      {
        code: "FIN-02",
        label: "Odhadované výrobní a montážní náklady",
        value: "1200 Kč",
        notes: "Ruční výroba a montáž.",
      },
      {
        code: "FIN-03",
        label: "Celkové odhadované náklady na kus",
        value: "1700 Kč",
        notes: "Součet materiálu, práce a balení.",
      },
      {
        code: "FIN-04",
        label: "Navrhovaná prodejní cena",
        value: "2500 Kč",
        notes: "Cena jednoho kusu stavebnice.",
      },
    ],
  },
};
