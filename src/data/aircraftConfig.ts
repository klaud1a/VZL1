/**
 * CENTRALIZOVANÁ KONFIGURACE A TECHNICKÁ DATA LETOUNU BERNOULLI
 * -----------------------------------------------------------------------------
 * Všechny texty, metrické parametry, materiály, kroky výroby, letové testy,
 * fotografie z dílny a obchodní údaje jsou soustředěny v tomto souboru.
 *
 * Neuzavřené technické parametry jsou označeny zástupnými hodnotami „TBD“
 * nebo „Bude upřesněno“.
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
  toleranceTarget: string;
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
    modelDesignation: "VZL-1 // REV 0.1",
    institution: "Univerzitní letecký inženýrský projekt",
    documentStatus: "PŘEDBĚŽNÁ VÝVOJOVÁ DOKUMENTACE",
    lastUpdated: "Bude upřesněno",
    viewerModelPath: null as string | null, // Po exportu finálního modelu zadejte např. '/models/bernoulli.glb'
  },

  navigation: [
    { id: "overview", num: "01", label: "Přehled" },
    { id: "concept", num: "02", label: "Koncept" },
    { id: "specifications", num: "03", label: "Specifikace" },
    { id: "materials", num: "04", label: "Materiály" },
    { id: "manufacturing", num: "05", label: "Výroba" },
    { id: "visualization", num: "06", label: "Vizualizace" },
    { id: "performance", num: "07", label: "Výkony" },
    { id: "commercial", num: "08", label: "Produkt" },
  ],

  hero: {
    documentCode: "DOK // BERNOULLI-SPEC-001",
    headline: "BERNOULLI",
    subDesignation: "Modelové označení: TBD // Ve vývoji",
    introduction:
      "Studentský bezmotorový letoun navržený pro univerzitní leteckou soutěž a prezentaci konstrukční metodiky. Finální geometrie draku, skladba materiálů, hmotnostní bilance a letové výkony jsou předmětem probíhajícího vývoje a budou upřesněny po dokončení prototypu.",
    quickOverview: [
      { label: "KATEGORIE", value: "TBD" },
      { label: "ROZPĚTÍ KŘÍDEL", value: "TBD mm" },
      { label: "HMOTNOST", value: "TBD g" },
      { label: "POHON", value: "TBD" },
      { label: "STAV VÝVOJE", value: "PROTOTYP / DÍLNA" },
    ],
    viewerNote:
      "Aktivní dočasná referenční geometrie. Struktura prohlížeče umožňuje přímé nahrazení finálním souborem .GLB / .GLTF.",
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
        value: "Bude upřesněno",
        description:
          "Přesná soutěžní kategorie a konfigurace draku (uspořádání nosné plochy a ocasních ploch) budou uzavřeny po dokončení srovnávací analýzy.",
      },
      {
        code: "KN-02",
        title: "Účel a zamýšlené použití",
        value: "Univerzitní letecká soutěž a produktový koncept",
        description:
          "Návrh cílí na splnění pravidel univerzitní letové soutěže při současném ověření opakovatelné dílenské vyrobitelnosti pro potenciální výukové či hobby nasazení.",
      },
      {
        code: "KN-03",
        title: "Zdůvodnění konstrukčních voleb",
        value: "Bude upřesněno",
        description:
          "Podrobná argumentace pro volbu profilu křídla, štíhlosti, tvaru trupu, ramene ocasních ploch a způsobu spojení dílů bude doplněna po zmrazení návrhu.",
      },
      {
        code: "KN-04",
        title: "Aerodynamické vlastnosti a principy",
        value: "Bude upřesněno",
        description:
          "Provozní Reynoldsovo číslo, cílová klouzavost (L/D), polára křídla a rezervy statické i dynamické stability jsou předmětem výpočtů a zkoušek.",
      },
      {
        code: "KN-05",
        title: "Klíčové konstrukční prvky a výhody",
        value: "Bude upřesněno",
        description:
          "Hlavní funkční přednosti návrhu (např. žebrovaná konstrukce křídla, dovážení přídě, snadná opravitelnost v terénu a přesnost lícování) budou ověřeny na zkušebním kusu.",
      },
    ] as ConceptBlock[],
  },

  technicalSpecifications: {
    sectionNumber: "03",
    title: "Technické specifikace",
    subtitle:
      "Přehled základních rozměrových, hmotnostních a výkonových parametrů v metrické soustavě SI.",
    statusNotice: "STAV: PŘEDBĚŽNÉ ÚDAJE // NEUZAVŘENÉ HODNOTY OZNAČENY TBD",
    rows: [
      {
        code: "SPEC-01",
        parameter: "Typ letounu",
        value: "TBD",
        unit: "—",
        notes:
          "Klasifikace a uspořádání draku budou stanoveny po finální kontrole návrhu.",
      },
      {
        code: "SPEC-02",
        parameter: "Rozpětí křídel",
        value: "TBD",
        unit: "mm",
        notes:
          "Celkové rozpětí od konce po konec křídla po optimalizaci štíhlosti.",
      },
      {
        code: "SPEC-03",
        parameter: "Celková délka",
        value: "TBD",
        unit: "mm",
        notes: "Vzdálenost od špičky přídě po odtokovou hranu ocasních ploch.",
      },
      {
        code: "SPEC-04",
        parameter: "Celková výška",
        value: "TBD",
        unit: "mm",
        notes: "Výška od spodního obrysu trupu po vrchol svislé ocasní plochy.",
      },
      {
        code: "SPEC-05",
        parameter: "Hmotnost",
        value: "TBD",
        unit: "g",
        notes:
          "Cílová vzletová hmotnost draku včetně lepidel a případné dovažovací zátěže.",
      },
      {
        code: "SPEC-06",
        parameter: "Nosná plocha křídla",
        value: "TBD",
        unit: "cm² / dm²",
        notes: "Referenční půdorysná plocha určující plošné zatížení křídla.",
      },
      {
        code: "SPEC-07",
        parameter: "Konstrukční materiál",
        value: "Bude upřesněno (rozpracováno: balza / překližka)",
        unit: "—",
        notes:
          "Finální specifikace tlouštěk balzových prkének, žeber a lepidel bude potvrzena.",
      },
      {
        code: "SPEC-08",
        parameter: "Pohonný systém",
        value: "TBD (pokud je relevantní)",
        unit: "—",
        notes:
          "Bude upřesněno, zda půjde o čistě bezmotorový hod/katapult nebo poháněnou variantu.",
      },
      {
        code: "SPEC-09",
        parameter: "Očekávané letové vlastnosti",
        value: "TBD",
        unit: "—",
        notes:
          "Očekávaná klouzavost (L/D), opadání (m/s) a pádová rychlost budou stanoveny.",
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
        material: "Balzové přířezy / žebra (finální specifikace TBD)",
        selectionRationale:
          "Bude upřesněno — volba nízké objemové hmotnosti při zachování ohybové tuhosti křídla.",
        structuralMethod:
          "Žebrovaná konstrukce na spodním potahu (viz fotodokumentace z dílny)",
        keyProperties: "Hustota: TBD | Tloušťka prkénka: TBD mm",
      },
      {
        componentId: "MAT-02",
        componentName: "Trup a příďová část",
        material: "Balza / dřevěné kolíky (finální specifikace TBD)",
        selectionRationale:
          "Bude upřesněno — odolnost přídě při dopadu a tvarová stálost ocasního nosníku.",
        structuralMethod:
          "Tvarovaný profilový trup s kolíkovanými/lepenými spoji",
        keyProperties: "Tuhost nosníku: TBD | Hmotnost trupu: TBD g",
      },
      {
        componentId: "MAT-03",
        componentName: "Ocasní plochy (VOP a SOP)",
        material: "Balzové desky (finální specifikace TBD)",
        selectionRationale:
          "Bude upřesněno — minimalizace hmotnosti za těžištěm pro udržení podélné stability.",
        structuralMethod:
          "Rovinné / profilované deskové plochy lícované k trupu",
        keyProperties: "Odolnost proti kroucení: TBD | Tloušťka: TBD mm",
      },
      {
        componentId: "MAT-04",
        componentName: "Spojovací materiál a lepidla",
        material: "Disperzní lepidlo na dřevo / TBD",
        selectionRationale:
          "Bude upřesněno — poměr pevnosti spoje, pružnosti při přistání a hmotnostního přírůstku.",
        structuralMethod: "Bude upřesněno",
        keyProperties: "Doba vytvrzení: TBD | Přírůstek hmotnosti: TBD g",
      },
    ] as MaterialComponentRow[],
    structuralNotes: {
      designMethod:
        "Konstrukční řešení draku kombinuje tvarovaný trup a žebrovanou strukturu křídla pro přenos ohybového zatížení. Přesné dimenzování nosníků, úhel vzepětí a vyztužení spojů budou uzavřeny po vyhodnocení prototypu.",
      advantagesSummary:
        "Podrobné porovnání tuhosti vůči hmotnosti, nákladů na materiál a ekologické odbouratelnosti bude doplněno po finálním vážení dílů.",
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
      {
        id: "mat-drawing-1",
        code: "VÝKR 04-C",
        title: "Technický řez konstrukcí a spoji",
        assetType: "CAD VÝKRES",
        aspectNote: "16:10 // VEKTOROVÝ ŘEZ (TBD)",
        description:
          "Zástupný prostor pro finální CAD výkres uložení křídla, sedla a vnitřní struktury.",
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
        toleranceTarget: "Dle dostupných tlouštěk desek",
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
        toleranceTarget: "Rovinnost potahu dle oka",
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
  },

  designAndVisualization: {
    sectionNumber: "06",
    title: "Design a vizualizace",
    subtitle:
      "Třípohledové ortogonální technické výkresy, detailní pohledy na díly a dokumentace prototypu.",
    appearanceNotes:
      "Celkové barevné schéma, povrchová úprava a finální grafické značení modelu Bernoulli jsou ve fázi řešení. Ortogonální projekce níže slouží jako referenční schéma do uzavření rozměrů.",
    orthographicDimensions: {
      wingspan: "B = TBD mm",
      length: "L = TBD mm",
      height: "H = TBD mm",
      wingChord: "c = TBD mm",
      tailSpan: "Bt = TBD mm",
      cgDatum: "CG = TBD mm",
    },
    componentAndRenderSlots: [
      {
        id: "vis-1",
        code: "FOTO 06-A",
        title: "Sada dílů trupu, křídla a ocasních ploch na stole",
        assetType: "FOTOGRAFIE KOMPONENTU",
        imageSrc: `${import.meta.env.BASE_URL}photos/10-komponenty-stul.jpg`,
        aspectNote: "16:10",
        description:
          "Rozložené díly draku společně s posuvným měřítkem a ruční pilou.",
      },
      {
        id: "vis-2",
        code: "FOTO 06-B",
        title: "Detail opracovaného trupu s lícovacími kolíky",
        assetType: "FOTOGRAFIE KOMPONENTU",
        imageSrc: `${import.meta.env.BASE_URL}photos/04-trup-detail.jpg`,
        aspectNote: "16:10",
        description:
          "Tvarovaný balzový trup s otvory pro ustavovací kolíky křídla.",
      },
      {
        id: "vis-3",
        code: "FOTO 06-C",
        title: "Porovnání vyřezaného trupu a dílenské sestavy",
        assetType: "FOTOGRAFIE Z DÍLNY",
        imageSrc: `${import.meta.env.BASE_URL}photos/03-trup-a-listy.jpg`,
        aspectNote: "16:10",
        description:
          "Rozpracovaný trup vedle referenčního křídla a balzových polotovarů.",
      },
      {
        id: "vis-4",
        code: "FOTO 06-D",
        title: "Díly před finálním slepením",
        assetType: "FOTOGRAFIE KOMPONENTU",
        imageSrc: `${import.meta.env.BASE_URL}photos/hazedlo/bonus-dily-pred-slepenim.jpg`,
        aspectNote: "16:10",
        description:
          "Vyřezaná žebra, trup a výztužné díly rozložené na dílenském stole před lepením.",
      },
      {
        id: "vis-5",
        code: "FOTO 06-E",
        title: "Zkouška pevnosti a pružnosti křídla",
        assetType: "FOTOGRAFIE KOMPONENTU",
        imageSrc: `${import.meta.env.BASE_URL}photos/hazedlo/bonus-test-pevnosti-kridla.jpg`,
        aspectNote: "16:10",
        description:
          "Ruční test ohybové tuhosti hotového křídla před montáží na trup.",
      },
      {
        id: "vis-6",
        code: "REND 06-F",
        title: "Finální vizualizace / fotografie dokončeného letounu",
        assetType: "FINÁLNÍ FOTOGRAFIE",
        aspectNote: "16:10 // BUDE DOPLNĚNO",
        description:
          "Zástupný rámec pro finální studiový render nebo fotografii dokončeného letounu Bernoulli.",
      },
    ] as MediaAssetSlot[],
  },

  flightPerformance: {
    sectionNumber: "07",
    title: "Letové výkony",
    subtitle:
      "Plánované letové charakteristiky, stabilita, metodika testování a záznamy ze soutěže.",
    metrics: [
      {
        code: "VYK-01",
        label: "Letové charakteristiky (Klouzavost L/D)",
        value: "TBD",
        unit: "poměr",
        method:
          "Bude stanoveno pomocí kontrolovaných klouzavých hodů v hale i venku.",
      },
      {
        code: "VYK-02",
        label: "Letová stabilita (podélná a stranová)",
        value: "TBD",
        unit: "hodnocení / zásoba",
        method:
          "Vyhodnocení návratu do rovnovážného kluzu po poruchách při vypuštění.",
      },
      {
        code: "VYK-03",
        label: "Délka doletu",
        value: "TBD",
        unit: "m",
        method:
          "Měřená horizontální dráha letu od místa vypuštění po první dotyk se zemí.",
      },
      {
        code: "VYK-04",
        label: "Doba letu",
        value: "TBD",
        unit: "s",
        method: "Stopovaný čas od opuštění ruky po přistání.",
      },
    ] as FlightMetricItem[],
    testingMethodology:
      "Bude upřesněno — postupný zkušební program zahrnující kontrolu vyvážení bezvětřím v hale, dolaďování těžiště pomocí přídavné zátěže a sérii opakovaných venkovních letů.",
    testResultsSummary:
      "Letové zkoušky zatím neproběhly. Naměřené hodnoty doletu, času ve vzduchu, rychlosti větru a chování modelu budou doplněny po zahájení záletů.",
    competitionEvaluation:
      "Vyhodnocení výkonu v univerzitní letecké soutěži proběhne po soutěžním dni. Výsledné umístění, bodové hodnocení a technické poznatky budou zapsány sem.",
    testLogColumns: [
      "ID POKUSU",
      "DATUM",
      "KONFIGURACE",
      "VÍTR (m/s)",
      "DOLET (m)",
      "ČAS LETU (s)",
      "POZNÁMKA",
    ],
    testLogRows: [
      [
        "Z-001",
        "TBD",
        "Základní vyvážení",
        "TBD",
        "TBD",
        "TBD",
        "Čeká na dokončení prototypu",
      ],
      [
        "Z-002",
        "TBD",
        "Úprava těžiště #1",
        "TBD",
        "TBD",
        "TBD",
        "Čeká na realizaci",
      ],
      [
        "Z-003",
        "TBD",
        "Soutěžní konfigurace",
        "TBD",
        "TBD",
        "TBD",
        "Čeká na univerzitní soutěž",
      ],
    ],
  },

  commercialProposal: {
    sectionNumber: "08",
    title: "Produkt a obchodní nabídka",
    subtitle:
      "Koncepce letounu Bernoulli jako potenciálního komerčního a vzdělávacího produktu.",
    fields: [
      {
        code: "OBC-01",
        label: "Hodnota produktu pro zákazníka",
        value: "Bude upřesněno",
        detail:
          "Hlavní užitná hodnota (např. přesně vyrobená výuková stavebnice pro technické kroužky nebo soutěžní kluzák) bude definována po uzavření finálního návrhu.",
      },
      {
        code: "OBC-02",
        label: "Cílová skupina",
        value: "Bude upřesněno",
        detail:
          "Primární segmenty zákazníků (střední a vysoké školy, letecké kroužky, studenti a nadšenci do volných modelů) budou upřesněny.",
      },
      {
        code: "OBC-03",
        label: "Konkurenční výhody",
        value: "Bude upřesněno",
        detail:
          "Hlavní odlišnosti oproti běžným pěnovým modelům z hračkářství (aerodynamická přesnost, konstrukční opravitelnost, přírodní materiál) budou ověřeny.",
      },
    ] as CommercialField[],
    financialSummary: [
      {
        code: "FIN-01",
        label: "Odhadované materiálové náklady na kus",
        value: "TBD Kč",
        notes: "Čeká na uzavření finálního kusovníku (BOM).",
      },
      {
        code: "FIN-02",
        label: "Odhadované výrobní a montážní náklady",
        value: "TBD Kč",
        notes: "Čeká na vyhodnocení časové náročnosti výroby a přípravků.",
      },
      {
        code: "FIN-03",
        label: "Celkové odhadované náklady na kus",
        value: "TBD Kč",
        notes: "Součet materiálu, práce a balení.",
      },
      {
        code: "FIN-04",
        label: "Navrhovaná prodejní cena",
        value: "TBD Kč",
        notes: "Bude stanovena na základě cílové marže a velikosti série.",
      },
    ],
  },
};
