export const STATIC_LOCATIONS = [
  // ── ŘETĚZCOVÉ LOKACE ───────────────────────────────────────────────────────
  {
    id:"E7", name:"Pavučí říši", danger:true, chain:"spider", fluff:false,
    desc:{
      calm:"Jemné sítě téměř neviditelné. Pavouk je trpělivý a inteligentní.",
      disturbed:"Sítě jsou hustší. Pavouk se rozrůstá.",
      corrupted:"Sítě pokrývají vše. V krajních kruzích uvízlo něco velkého.",
    },
    safe:{
      calm:"Vaši průzkumníci vycítí sítě a ustoupí čistě.",
      disturbed:"Nové sítě téměř chytily jednoho průzkumníka. Stáhnete se.",
      corrupted:"Vaši průzkumníci se podívají a otočí.",
    },
    outcomes:{
      calm:[
        {w:2,type:"good",title:"Pavouk mluví",             lore:"Nabídne informace výměnou za zapamatovaný dluh.",                                   food:0,wood:0,mats:0, morale:0,  threat:-2, special:"spider_chain"},
        {w:2,type:"good",title:"Sklizeno hedvábí sítí",    lore:"Opuštěné části — neuvěřitelně pevné.",                                              food:0,wood:0,mats:6, morale:0,  threat:0 },
        {w:1,type:"bad", title:"Uvěznění v síti",          lore:"Pavouk sledoval trpělivými oči, než ostatní ji vyřízli.",                            food:0,wood:0,mats:0, morale:-5, threat:0, special:"injure", locState:"disturbed"},
      ],
      disturbed:[
        {w:2,type:"bad", title:"Sítě se stahují",          lore:"Vaši průzkumníci sotva vyvázli.",                                                    food:0,wood:0,mats:0, morale:0,  threat:2, locState:"corrupted"},
        {w:1,type:"good",title:"Je rozptýlena",            lore:"Něco jiného má její pozornost. Proklouzli jste bezpečně.",                            food:0,wood:0,mats:4, morale:0,  threat:0 },
      ],
      corrupted:[
        {w:2,type:"bad", title:"Žádný vstup",              lore:"Území je neprůchodné.",                                                              food:0,wood:0,mats:0, morale:0,  threat:1 },
        {w:1,type:"good",title:"Dluh se pamatuje",         lore:"Nit zanechaná jako průvodce.",                                                       food:0,wood:0,mats:3, morale:0,  threat:-1},
      ],
    },
  },
  {
    id:"D3", name:"Obrovská mraveniště", danger:true, chain:"ants", fluff:false,
    desc:{
      calm:"Země pulzuje životem. Mravenci pochodují v nekonečných proudech.",
      disturbed:"Proudy jsou narušeny. Hlídky jsou agresivnější.",
      corrupted:"Kolonie ve válečném stavu. Každý vchod hlídán.",
    },
    safe:{
      calm:"Vaši průzkumníci pozorují z bezpečné vzdálenosti.",
      disturbed:"Hlídky se otáčejí k vašim průzkumníkům.",
      corrupted:"Ozbrojené dělnice u každého přístupu.",
    },
    outcomes:{
      calm:[
        {w:3,type:"good",title:"Feromonový obchod",        lore:"Kapka ovocné šťávy. Mravenci odpověděli zbytky jídla.",                              food:9,wood:0,mats:0, morale:0,  threat:0,  special:"ants_chain"},
        {w:1,type:"bad", title:"Kolonie napadena",          lore:"Něco se pokazilo. Vlna se mobilizovala.",                                            food:0,wood:0,mats:0, morale:-8, threat:2,  locState:"disturbed"},
      ],
      disturbed:[
        {w:2,type:"good",title:"Signál spojence",           lore:"Hliněný žeton rozpoznán.",                                                           food:0,wood:0,mats:0, morale:0,  threat:0,  special:"ants_chain2"},
        {w:2,type:"bad", title:"Odvráceni",                 lore:"Kusadla a počty.",                                                                   food:0,wood:0,mats:0, morale:0,  threat:1 },
      ],
      corrupted:[
        {w:1,type:"good",title:"Staré spojenectví",         lore:"Jeden mravenec vyrazí z formace.",                                                   food:0,wood:0,mats:0, morale:0,  threat:0,  special:"ants_chain3"},
        {w:3,type:"bad", title:"Válečná situace",           lore:"Zachyceni na okraji války.",                                                         food:0,wood:0,mats:0, morale:-5, threat:2 },
      ],
    },
  },
  {
    id:"G7", name:"Myší oltář", danger:false, chain:"shrine", fluff:false,
    desc:{
      calm:"Malý kamenný oltář s obětinami. Někdo ho udržuje.",
      disturbed:"Obětiny přeskupeny. Strážce je aktivní.",
      corrupted:"Oltář je bez dozoru. Obětiny odfouknuty.",
    },
    safe:{
      calm:"Vaši průzkumníci zanechají malé semínko.",
      disturbed:"Čerstvé obětiny — strážce byl nedávno tady.",
      corrupted:"Vaši průzkumníci uklidí oltář, jak nejlépe mohou.",
    },
    outcomes:{
      calm:[
        {w:3,type:"good",title:"Požehnání oltáře",          lore:"Ticho tady je jiné než jiná ticha.",                                                food:0,wood:0,mats:0, morale:12, threat:0,  special:"shrine_chain"},
        {w:1,type:"bad", title:"Obětina sražena",           lore:"Náhodou. Atmosféra se okamžitě změnila.",                                           food:0,wood:0,mats:0, morale:-5, threat:0 },
      ],
      disturbed:[
        {w:2,type:"good",title:"Setkání se strážcem",       lore:"Podívala se na každého průzkumníka, než promluvila.",                               food:3,wood:0,mats:0, morale:8,  threat:0,  special:"shrine_chain2"},
        {w:1,type:"bad", title:"Podivné znamení",           lore:"Obětiny uspořádané do varování, které nikdo nedokázal přečíst.",                    food:0,wood:0,mats:0, morale:-4, threat:1 },
      ],
      corrupted:[
        {w:1,type:"good",title:"Zanechala zprávu",          lore:"Jedno slovo vyryté do oltáře: 'Vytrvej.'",                                          food:0,wood:0,mats:0, morale:6,  threat:0 },
        {w:2,type:"bad", title:"Tichý kámen",               lore:"Nic. Jen starý kámen.",                                                             food:0,wood:0,mats:0, morale:-4, threat:0 },
      ],
    },
  },
  {
    id:"J7", name:"Opuštěná osada", danger:true, chain:"settlement", fluff:false,
    desc:{
      calm:"Zbytky hnízd hovoří o náhlém odchodu. Jídlo ponechané na stolech. Ohně nezhasnuté.",
      disturbed:"Osada byla prohledána. Deník je pryč.",
      corrupted:"Nastěhovalo se tam něco jiného. Hnízda přestavěna do špatných tvarů.",
    },
    safe:{
      calm:"Vaši průzkumníci procházejí prázdnými ulicemi v tichu.",
      disturbed:"Někdo jiný tu byl.",
      corrupted:"Hnízda špatných tvarů. Odejděte okamžitě.",
    },
    outcomes:{
      calm:[
        {w:2,type:"good",title:"Plné vyrabování",           lore:"Zásoby stále plné. Zimní přípravy cizinců se staly vašimi.",                        food:10,wood:5,mats:6, morale:0,   threat:0,  special:"settlement_chain"},
        {w:1,type:"good",title:"Přeživší nalezen",          lore:"Jedna myš skrytá v náprstku. Přidá se k Willowrootu.",                              food:0, wood:0,mats:0, morale:8,   threat:0,  special:"add_mouse"},
        {w:1,type:"bad", title:"Proč odešli",               lore:"Průzkumníci to zjistili na vlastní kůži.",                                          food:0, wood:0,mats:0, morale:-10, threat:4,  locState:"disturbed"},
      ],
      disturbed:[
        {w:1,type:"good",title:"Přehlédnutý zásobník",      lore:"Kdo prohledával, přehlédl poklop v podlaze.",                                       food:0,wood:0,mats:4, morale:0,  threat:0 },
        {w:2,type:"bad", title:"Obsazeno",                  lore:"Už není prázdné.",                                                                  food:0,wood:0,mats:0, morale:0,  threat:3,  locState:"corrupted"},
      ],
      corrupted:[
        {w:2,type:"bad", title:"Špatné tvary",              lore:"Vaši průzkumníci se nedívají dostatečně dlouho, aby identifikovali obyvatele.",      food:0,wood:0,mats:0, morale:-7, threat:2 },
      ],
    },
  },

  // ── MECHANICKÉ LOKACE ──────────────────────────────────────────────────────
  {
    id:"A3", name:"Kořenové jeskyně", danger:false, chain:null, fluff:false,
    desc:{
      calm:"Úzké tunely pod kořeny, vonící mokrou zemí.",
      disturbed:"Hladina vody vyšší. Některé tunely zaplaveny.",
      corrupted:"Zcela zaplaveno.",
    },
    safe:{
      calm:"Průzkumníci mapují vnější tunely.",
      disturbed:"Hladina vody znepokojuje.",
      corrupted:"Zcela zaplaveno.",
    },
    outcomes:{
      calm:[
        {w:3,type:"good",title:"Starý zásobník",            lore:"Semínka, houby, nit. Zanechané někým, kdo se nikdy nevrátil. Zásobník byl ukryt ve výklenku, kde se kříží dva kořeny, zabalený v listu, jenž uschnutím změnil na pergamen.",                                                                food:8,wood:0,mats:3, morale:0, threat:0 },
        {w:1,type:"bad", title:"Bleskové záplavy",          lore:"Voda stoupla bez varování a bez zvuku — jeden okamžik bylo dno tunelu vlhké, příště se pohybovalo. Všichni se dostali ven. Bylo to těsné.",                                                                                                 food:0,wood:0,mats:0, morale:0, threat:0, special:"injure", locState:"disturbed"},
      ],
      disturbed:[
        {w:1,type:"good",title:"Zásobník na vysoké polici", lore:"Nad hladinou vody — kdo to zanechal, dobře plánoval. Věděli, že voda stoupá, a zásobili výše než nejvyšší značku, a pak ještě o trochu výše.",                                                                                               food:4,wood:0,mats:0, morale:0, threat:0 },
        {w:2,type:"bad", title:"Zhoršuje se",               lore:"Tunely se zužují vodou.",                                                                                                                                                                                                                   food:0,wood:0,mats:0, morale:0, threat:0, locState:"corrupted"},
      ],
      corrupted:[
        {w:1,type:"good",title:"Nakonec se vyprázdní",      lore:"Hladina vody klesla. Vnější komory jsou nyní průchozí, pokud vám nevadí bláto.",                                                                                                                                                            food:3,wood:0,mats:0, morale:0, threat:0, locState:"calm"},
        {w:2,type:"bad", title:"Stále zaplaveno",           lore:"Přijďte později.",                                                                                                                                                                                                                          food:0,wood:0,mats:0, morale:0, threat:0 },
      ],
    },
  },
  {
    id:"A7", name:"Opuštěná farní zeď", danger:false, chain:null, fluff:false,
    desc:{
      calm:"Cihly prosycené myšími vchody. Uvnitř: chodby a hnízda.",
      disturbed:"Někdo nový se nastěhoval do horních komor.",
      corrupted:"Zcela obsazeno. Ne myšmi.",
    },
    safe:{
      calm:"Průzkumníci opatrně nahlížejí skrz vchody.",
      disturbed:"Nad nimi znaky aktivity.",
      corrupted:"Uvnitř žije něco velkého.",
    },
    outcomes:{
      calm:[
        {w:3,type:"good",title:"Zásobník ve zdi",           lore:"Knoflíky, měděný drát, jehla velikosti meče. Průzkumníci udělali čtyři výpravy. Na čtvrté se Chytrá myš zastavila a podívala se na police, které kdysi dávno někdo vyškrábal do malty.",                                                  food:0,wood:4,mats:7, morale:0,  threat:0 },
        {w:1,type:"bad", title:"Již obsazeno",              lore:"Není opuštěné. Zvuk z horních komor — nízký a rytmický. Průzkumníci ustoupili opatrným způsobem, způsobem, jakým se pohybujete, když nechcete vyjádřit naléhavost.",                                                                        food:0,wood:0,mats:0, morale:-8, threat:3, locState:"disturbed"},
      ],
      disturbed:[
        {w:1,type:"good",title:"Dolní zásobník",            lore:"Noví obyvatelé nenašli dolní komory. Průzkumníci se pohybovali tiše, cítíce váhu něčeho velkého přímo nad sebou.",                                                                                                                         food:0,wood:0,mats:4, morale:0,  threat:0 },
        {w:2,type:"bad", title:"Spor",                      lore:"Dvě skupiny squatterů se hádaly. Průzkumníci ustoupili do dolní úrovně a čekali, než se hádka přesunula výše.",                                                                                                                             food:0,wood:0,mats:0, morale:0,  threat:2, locState:"corrupted"},
      ],
      corrupted:[
        {w:2,type:"bad", title:"Neprůchodné",               lore:"Cokoliv je uvnitř, usadilo se.",                                                                                                                                                                                                            food:0,wood:0,mats:0, morale:0,  threat:0 },
        {w:1,type:"good",title:"Odešli znovu",              lore:"Obyvatel se přestěhoval, dostatečně nedávno, že teplo osídlení stále linulo vnitřními komorami.",                                                                                                                                           food:0,wood:0,mats:0, morale:0,  threat:0, locState:"calm"},
      ],
    },
  },
  {
    id:"C5", name:"Vosí hnízdo", danger:true, chain:null, fluff:false,
    desc:{
      calm:"Dutý strom hostí obrovské vosí hnízdo. Bzukot slyšitelný zdaleka.",
      disturbed:"Hnízdo narušeno. Rozzuřené bzučení, jiné výšky.",
      corrupted:"Hnízdo je mrtvé. Šedé a tiché.",
    },
    safe:{
      calm:"Vaši průzkumníci udělají velký oblouk.",
      disturbed:"Bzučení je rozrušené.",
      corrupted:"Nyní bezpečně průchodné.",
    },
    outcomes:{
      calm:[
        {w:1,type:"good",title:"Bezpečný průchod",          lore:"Je cesta, jež prochází pod hlavním vchodem hnízda v úhlu, který vosy zjevně shledávají nezajímavým. Průzkumníci ji našli sledováním vzorců letu dlouho z bezpečné vzdálenosti.",                                                            food:0,wood:0,mats:0, morale:0,  threat:-2},
        {w:1,type:"good",title:"Starý plástev",             lore:"Plást byl z části hnízda opuštěné před dvěma sezónami — tmavý jako jantarová pryskyřice, hustý jako hlína, sladký způsobem, jakým čerstvý med není. Zpět v noře vyvolal zvláštní ticho, které dělá dobré jídlo.",                          food:5,wood:0,mats:0,morale:10,threat:0},
        {w:2,type:"bad", title:"Bodnutí",                   lore:"Vosa, která je našla, byla stejně překvapená jako oni, a reagovala instinktivně. Jedno bodnutí. Jeden průzkumník. Cesta domů byla pomalá. Rameno bylo ztuhlé týden.",                                                                       food:0,wood:0,mats:0, morale:-8, threat:0, special:"injure", locState:"disturbed"},
      ],
      disturbed:[
        {w:2,type:"bad", title:"Velmi rozzuřené",           lore:"Cokoliv narušilo hnízdo, je zhoršilo.",                                                                                                                                                                                                    food:0,wood:0,mats:0, morale:-5, threat:2 },
        {w:1,type:"good",title:"Ignorováni",                lore:"Příliš zaměřeny na vlastní krizi. Průzkumníci prošli rychle a odnesli kus padlého plástu ze země u základny hnízda.",                                                                                                                      food:0,wood:0,mats:3, morale:0,  threat:0 },
      ],
      corrupted:[
        {w:3,type:"good",title:"Mrtvé hnízdo vyrabováno",   lore:"Kolonie odešla, všechny. Hnízdo viselo šedé a tiché. Papírové vnější vrstvy se trhaly v listech. Uvnitř byly plástové rámy nedotčené, vosk stále dobrý.",                                                                                 food:0,wood:0,mats:8, morale:0,  threat:0, locState:"calm"},
      ],
    },
  },
  {
    id:"H7", name:"Starý úl", danger:false, chain:null, fluff:false,
    desc:{
      calm:"Opuštěný úl. Med je starý, ale cenný.",
      disturbed:"Některé včely se vrátily.",
      corrupted:"Plně znovu obsazeno.",
    },
    safe:{
      calm:"Průzkumníci kontrolují z dálky. Žádné včely.",
      disturbed:"Bzučení je zpět.",
      corrupted:"Aktivní úl.",
    },
    outcomes:{
      calm:[
        {w:2,type:"good",title:"Starý med",                 lore:"Tmavý jako melasa, hustý, vyžadující nástroj k přemístění. Bohatý a složitý, sladký způsobem, jenž v paměti seděl jinak než běžná sladkost. Někdo řekl, že chutná jako vzpomínky.",                                                       food:8,wood:0,mats:0, morale:7,  threat:0 },
        {w:2,type:"good",title:"Vosk a plást",              lore:"Včelí vosk neshniví. Průzkumníci vzali vše, co mohli nést, a zanechali jen rámy příliš velké k přemístění.",                                                                                                                               food:0,wood:0,mats:7, morale:0,  threat:0 },
        {w:1,type:"bad", title:"Není opuštěný",             lore:"Tři včely. To bylo vše, co to stálo. Jeden průzkumník. Jedno bodnutí.",                                                                                                                                                                     food:0,wood:0,mats:0, morale:0,  threat:0, special:"injure", locState:"disturbed"},
      ],
      disturbed:[
        {w:1,type:"good",title:"Malá sklizeň",              lore:"Rychlý vstup a výstup. Včely byly přítomny, ale zaneprázdněny — nová kolonie stále hodnotí starý úl, ještě ne defenzivní.",                                                                                                                food:3,wood:0,mats:0, morale:0,  threat:0 },
        {w:2,type:"bad", title:"Více včel",                 lore:"Zhoršuje se.",                                                                                                                                                                                                                              food:0,wood:0,mats:0, morale:0,  threat:0, locState:"corrupted"},
      ],
      corrupted:[
        {w:1,type:"good",title:"Znovu opuštěný",            lore:"Čerstvý plást, který nová kolonie postavila a pak opustila. Čerstvý plást je lepší než starý. Průzkumníci ho vzali vše.",                                                                                                                  food:0,wood:0,mats:0, morale:0,  threat:0, locState:"calm"},
        {w:2,type:"bad", title:"Aktivní kolonie",           lore:"Do toho rozhodně nevstupovat.",                                                                                                                                                                                                             food:0,wood:0,mats:0, morale:0,  threat:0 },
      ],
    },
  },
  {
    id:"D7", name:"Zahrabaný vůz", danger:false, chain:null, fluff:false,
    desc:{
      calm:"Napůl potopený lidský vůz. Přirozené komory mezi prkny.",
      disturbed:"Vůz se posunul — více potopen.",
      corrupted:"Většinou pod zemí.",
    },
    safe:{
      calm:"Průzkumníci opatrně obcházejí.",
      disturbed:"Pod novou váhou skřípe.",
      corrupted:"Většinou nepřístupný.",
    },
    outcomes:{
      calm:[
        {w:3,type:"good",title:"Plné vyrabování",           lore:"Lana, železné hřebíky, plátno. Průzkumníci pracovali v týmech. Čtyři výpravy. Dobrý den.",                                                                                                                                                 food:0,wood:4,mats:8, morale:0, threat:0 },
        {w:1,type:"bad", title:"Shnilá podlaha",            lore:"Horní paluba vypadala pevně. Průzkumník, který šel první, našel měkký kus tři kroky do prostoru — našel ho nohou, náhle. Přistál špatně.",                                                                                                 food:0,wood:0,mats:0, morale:0, threat:0, special:"injure"},
      ],
      disturbed:[
        {w:1,type:"good",title:"Jedna komora",              lore:"Většina vozu byla mokrá nebo měkká. Jedna komora zůstala, uzavřená náhodou úhlu a bláta — uvnitř suchá, malý zázrak.",                                                                                                                     food:0,wood:0,mats:3, morale:0, threat:0 },
        {w:2,type:"bad", title:"Nestabilní",                lore:"Vůz jednou zapraskil ve větru. Nebezpečné.",                                                                                                                                                                                                food:0,wood:0,mats:0, morale:0, threat:0 },
      ],
      corrupted:[
        {w:2,type:"bad", title:"Zmizelo",                   lore:"Zcela potopeno.",                                                                                                                                                                                                                           food:0,wood:0,mats:0, morale:0, threat:0 },
      ],
    },
  },
  {
    id:"B4", name:"Střežený pramen", danger:true, chain:null, fluff:false,
    desc:{
      calm:"Křišťálová voda tryská ze skály. Místní myši ji střeží s fanatickým zápalem.",
      disturbed:"Hlídky jsou zdvojeny.",
      corrupted:"Pramen je prázdný.",
    },
    safe:{
      calm:"Vaši průzkumníci sledují z kapradin.",
      disturbed:"Ozbrojení strážci vás odmávají.",
      corrupted:"Jen prázdná trhlina.",
    },
    outcomes:{
      calm:[
        {w:2,type:"good",title:"Voda z pramene vyměněna",   lore:"Šest semen za náprstek — sazba, která je zjevně pevná a oběma stranám vědomě férovná. Voda byla mimořádně čistá. Tu noc všichni dobře spali.",                                                                                             food:3,wood:0,mats:0, morale:10, threat:0 },
        {w:1,type:"bad", title:"Odmítnuti",                  lore:"Ne hrubě. Ne dnes. Žádné další vysvětlení.",                                                                                                                                                                                               food:0,wood:0,mats:0, morale:-4, threat:0 },
      ],
      disturbed:[
        {w:1,type:"good",title:"Krizová diplomacie",         lore:"Pramen klesl. Do toho přišli průzkumníci s nabídkou — ne moc, ale něco, svobodně dáno. Krizová diplomacie funguje nejlépe, než má každá strana čas vybudovat postoje.",                                                                    food:-3,wood:0,mats:0,morale:0,  threat:-2},
        {w:2,type:"bad", title:"Žádný vstup",                lore:"Kopí ven.",                                                                                                                                                                                                                                food:0, wood:0,mats:0,morale:0,  threat:1 },
      ],
      corrupted:[
        {w:1,type:"good",title:"Zásobník prázdného pramene", lore:"Zásobník, který zanechali, byl druhem, jaký zanecháváte, když se nevracíte.",                                                                                                                                                              food:4,wood:0,mats:2, morale:0,  threat:0 },
        {w:2,type:"bad", title:"Pramen vyschl",              lore:"Zde není nic.",                                                                                                                                                                                                                            food:0,wood:0,mats:0, morale:0,  threat:0 },
      ],
    },
  },
  {
    id:"B7", name:"Borové lanové cesty", danger:false, chain:null, fluff:false,
    desc:{
      calm:"Síť lan udržovaných hlídkovými myšmi.",
      disturbed:"Některá lana byla přestřižena.",
      corrupted:"Cesty jsou opuštěny.",
    },
    safe:{
      calm:"Vaši průzkumníci signalizují pozdrav zdola.",
      disturbed:"Shora ticho.",
      corrupted:"Prázdné nebe.",
    },
    outcomes:{
      calm:[
        {w:3,type:"good",title:"Zpravodajství hlídky",      lore:"Časy hlídek koček, poloha krysího doupěte, tři bezpečné trasy vyznačené záseky v kůře níže.",                                                                                                                                              food:0,wood:0,mats:0, morale:0, threat:-3},
        {w:1,type:"bad", title:"Nehodou větru",             lore:"Vítr přišel odnikud. Kotník se obrátil. Ne zlomený. Špatně vyvrtnutý.",                                                                                                                                                                    food:0,wood:0,mats:0, morale:0, threat:0, special:"injure"},
      ],
      disturbed:[
        {w:1,type:"good",title:"Přeživší setkání",          lore:"Dvě hlídkové myši, obě ve špatném stavu. Přijaly sběračovu potravinovou nabídku s důstojností zkušených profesionálů přijímajících nutnou pomoc.",                                                                                         food:0,wood:0,mats:0, morale:5, threat:-2},
        {w:2,type:"bad", title:"Přepadové území",           lore:"Kdo přestřihl ta lana, je stále nablízku.",                                                                                                                                                                                                food:0,wood:0,mats:0, morale:0, threat:2 },
      ],
      corrupted:[
        {w:1,type:"good",title:"Stará zásobárna",           lore:"Na zemi pod starou hlavní plošinou — druh zásobárny, jaký si hlídkové myši nechávají jako nouzovou zásobu, umístěný níže pro případ, že by vzdušné trasy staly nedostupnými.",                                                            food:5,wood:3,mats:0, morale:0, threat:0 },
        {w:2,type:"bad", title:"Nic nezbylo",               lore:"Jen staré lano a vítr.",                                                                                                                                                                                                                   food:0,wood:0,mats:0, morale:0, threat:0 },
      ],
    },
  },
  {
    id:"C3", name:"Balvan na lesní mýtině", danger:false, chain:null, fluff:false,
    desc:{
      calm:"Obrovský lišejníkový balvan označený stopami malých ohňů. V noci se tu shromažďují světlušky.",
      disturbed:"Lišejník byl seškrábaný. Někdo ho nedávno četl.",
      corrupted:"Balvan stojí sám. Žádné světlušky.",
    },
    safe:{
      calm:"Vaši průzkumníci skicují vzory lišejníkových písmen.",
      disturbed:"Čerstvé stopy škrábání.",
      corrupted:"Jen skála.",
    },
    outcomes:{
      calm:[
        {w:2,type:"good",title:"Lišejníková mapa rozluštěna",lore:"Značky tvoří záznam zahrady, který předchází každou mapu v sbírce Willowrootu. Tři dříve neznámé polohy zásobníků. Dvě potvrzená nebezpečná místa.",                                                                                      food:0,wood:0,mats:5, morale:0,  threat:-2},
        {w:2,type:"good",title:"Světlušičí vedení",          lore:"Jedna světluška se zastavila — vznášela se, pulzující svým malým studeným světlem — nad trhlinou v základně balvanu, kterou průzkumníci nepozorovali. Trhlina obsahovala semínka, chladná a suchá a dokonale zachovaná.",                food:7,wood:0,mats:0, morale:0,  threat:0 },
        {w:1,type:"bad", title:"Rituál přerušen",            lore:"Šest myší v šedě barveném oděvu. Nejstarší udělala gesto, které bylo zjevně propuštěním spíše než hrozbou. Průzkumníci odešli.",                                                                                                         food:0,wood:0,mats:0, morale:-6, threat:2 },
      ],
      disturbed:[
        {w:2,type:"good",title:"Druhé čtení",               lore:"Nový nápis je vyškrábaný jiným stylem — jednodušším, naléhavějším. Někdo přišel na balvan nedávno, aby přidal nové informace ke starému dokumentu.",                                                                                       food:4,wood:0,mats:0, morale:0,  threat:-1},
        {w:1,type:"bad", title:"Soupeři",                   lore:"Šedě odění myši znovu. Tentokrát méně trpělivé.",                                                                                                                                                                                          food:0,wood:0,mats:0, morale:-5, threat:2 },
      ],
      corrupted:[
        {w:1,type:"good",title:"Poslední nápis",             lore:"Jedna poslední věc vyškrábaná do kamene, úplně dole. Jeden symbol a pod ním, prostým písmem, dvě slova. Chytrá myš je přesně zkopírovala. Dosud nikomu nesdělila, co říkala.",                                                          food:0,wood:0,mats:0, morale:5,  threat:0 },
        {w:2,type:"bad", title:"Prázdná mýtina",             lore:"Jen lišejník a starý popel.",                                                                                                                                                                                                              food:0,wood:0,mats:0, morale:0,  threat:0 },
      ],
    },
  },

  // ── ATMOSFÉRICKÉ LOKACE ─────────────────────────────────────────────────────
  {
    id:"FL1", name:"Rozbitý květináč", danger:false, chain:null, fluff:true,
    desc:{
      calm:"Terakotový hrnec leží na boku, čistě rozlomený. Někdo vyryje malou mapku do vnitřní stěny — nyní vybledlou, ale myši ji stejně sledují tlapkami.",
      disturbed:"Hrnec byl mírně posunut. Čerstvá hlína kolem trhliny.",
      corrupted:"Hrnec je pryč. Zbývá jen otisk.",
    },
    safe:{
      calm:"Průzkumníci si chvíli sedí uvnitř chladného stínu.",
      disturbed:"Něco to přemístilo.",
      corrupted:"Není zde co vidět.",
    },
    outcomes:{
      calm:[
        {w:3,type:"fluff",title:"Tichý oběd",               lore:"Průzkumníci jedli svá semínka uvnitř chladného oblouku hrnce a sledovali brouka procházet. Pohyboval se s velkou odhodlaností směrem, který neměl zjevný cíl. Jeden průzkumník ho sledoval očima, dokud nezmizel za okrajem. Nikdo nemluvil. Nic se nestalo. Bylo to, nějak, přesně to, co bylo třeba.",food:0,wood:0,mats:0,morale:3,threat:0},
        {w:1,type:"fluff",title:"Mapa na zdi",              lore:"Jeden průzkumník strávil dlouhou dobu sledováním vyškrábaných linií konečkem drátu. Linie byly záměrné — ne náhodné škrábance, ale něco uvažovaného, vytvářeného v průběhu času někým, kdo se stále vracel přidat detaily. Udělala kopii na kůru. Neodpovídá žádnému místu, které kdokoliv z nich zná. Kopie je přichycena ke stěně nory. Několik myší přidalo otazníky.",food:0,wood:0,mats:0,morale:2,threat:0},
      ],
      disturbed:[
        {w:2,type:"fluff",title:"Někdo tu byl",             lore:"Čerstvá narušení půdy. Průzkumníci se rozhlédnou, nic nenajdou a odejdou domů s nepříjemným pocitem, jako by právě minuli něco důležitého.",food:0,wood:0,mats:0,morale:0,threat:0},
      ],
      corrupted:[
        {w:1,type:"fluff",title:"Jen otisk",                lore:"Stín ve tvaru hrnce v suché zemi. Tráva začíná přerůstat přes okraje.",food:0,wood:0,mats:0,morale:0,threat:0},
      ],
    },
  },
  {
    id:"FL2", name:"Zrezivělý kompas", danger:false, chain:null, fluff:true,
    desc:{
      calm:"Napůl zahrabaný pod zahradní zdí, obrovský a červený stářím. Jehla stále chvěje, když se ho dotknete.",
      disturbed:"Něco narušilo půdu kolem kompasu.",
      corrupted:"Kompas je pryč. Jen rez-skvrna v zemi.",
    },
    safe:{
      calm:"Průzkumníci chvíli pozorují chvějící se jehlu.",
      disturbed:"Něco bylo tady před vašimi průzkumníky.",
      corrupted:"Jen červený stín.",
    },
    outcomes:{
      calm:[
        {w:2,type:"fluff",title:"Jehla ukazuje",            lore:"Kamkoliv ho otočíte, jehla najde sever. Kryt je projedený rzí, skleněná tvář rozpraskala do tří kusů držených pohromadě ničím než zvykem, a přesto se jehla chvěje a usadí, vždy na stejném místě. Průzkumníci debatovali, zda je sever důležitý. Toto nevyřešili.",food:0,wood:0,mats:0,morale:4,threat:-1},
        {w:2,type:"fluff",title:"Jeho váha",                lore:"Jeden průzkumník se pokusil zvednout roh. Dala do toho celá záda a kompas se vůbec nepohnul, ani o píď, jako by byl součástí země spíše než aby na ní spočíval. Seděly kolem něj v odpoledním slunci a přemýšlely způsobem, jakým velké nepohnutelné věci dávají přemýšlet — o měřítku, trvalosti, o tom, co znamená být té velikosti, jakou jsou, ve světě postaveném tak mnohem větším.",food:0,wood:0,mats:0,morale:5,threat:0},
      ],
      disturbed:[
        {w:2,type:"fluff",title:"Někdo jiný ví",            lore:"Jiné myši tu byly. Stopy tlapek jsou záměrné. Někdo toto místo označuje.",food:0,wood:0,mats:0,morale:0,threat:0},
      ],
      corrupted:[
        {w:1,type:"fluff",title:"Vzat nebo ztracen",        lore:"Zbývá jen rez-skvrna. Kompas je pryč.",food:0,wood:0,mats:0,morale:-2,threat:0},
      ],
    },
  },
  {
    id:"FL3", name:"Zahrada skleněných kuliček", danger:false, chain:null, fluff:true,
    desc:{
      calm:"Někdo roztroušil skleněné kuličky po zahradní cestě. Z myší výšky je to jako být v katedrále.",
      disturbed:"Některé kuličky byly přesunuty, uspořádány do záměrného vzoru.",
      corrupted:"Kuličky jsou pryč. Zbývají jen kruhové otisky.",
    },
    safe:{
      calm:"Vaši průzkumníci procházejí kolem kuliček a přicházejí domů mluvit o světle.",
      disturbed:"Vzor je záměrný. Ale kdo ho uspořádal, není jasné.",
      corrupted:"Kuličky jsou pryč.",
    },
    outcomes:{
      calm:[
        {w:3,type:"fluff",title:"Světlo katedrály",         lore:"Světlo prošlo kuličkami a rozlomilo se do barev, které v podzimní zahradě neměly co dělat. Průzkumníci stáli v barevných stínech bez mluvení déle, než kdokoliv z nich poté přiznal. Cestou domů dva z nich začali malé hádky — druh, který se stane jen tehdy, kdy na chvíli cítíte, že věci jsou krásnější, než je dokážete udržet.",food:0,wood:0,mats:0,morale:6,threat:0},
        {w:1,type:"fluff",title:"Jedna kulička přinesena domů",lore:"Dost malá k valení, sotva, pokud tlačily čtyři myši dohromady. Dost velká, aby zachytila každou barvu v zahradě a podržela je zároveň. Nyní sedí v malém výklenku u vchodu do nory. Každá myš, která prochází kolem, se na ni podívá. Dosud nikdo nedokázal vysvětlit nikomu jinému, na co přesně se dívá, nebo proč na tom záleží. Záleží to ale.",food:0,wood:0,mats:1,morale:3,threat:0},
      ],
      disturbed:[
        {w:2,type:"fluff",title:"Vzor",                     lore:"Soustředné kruhy, mezera na severu, tři kuličky stranou. Průzkumníci to skicují. Nikdo se nemůže shodnout, co to znamená.",food:0,wood:0,mats:0,morale:2,threat:0},
      ],
      corrupted:[
        {w:1,type:"fluff",title:"Obyčejná cesta",           lore:"Jen hlína a staré stopy. Krása se přestěhovala jinam, kamkoliv krása jde.",food:0,wood:0,mats:0,morale:-1,threat:0},
      ],
    },
  },
  {
    id:"FL4", name:"Hřbitov bot", danger:false, chain:null, fluff:true,
    desc:{
      calm:"Tři obrovské boty leží pohozené u kůlny. Uvnitř té největší opuštěné hnízdo ze suché trávy a peří.",
      disturbed:"Jedna z bot byla přesunuta. Nedávno ji něco používalo.",
      corrupted:"Boty jsou pryč.",
    },
    safe:{
      calm:"Vaši průzkumníci opatrně prozkoumávají zvenku.",
      disturbed:"Přesunutá bota má nedávné znaky.",
      corrupted:"Tři bledé obdélníky v trávě.",
    },
    outcomes:{
      calm:[
        {w:2,type:"fluff",title:"Prázdné hnízdo",           lore:"Uvnitř největší boty bylo opuštěné hnízdo postavené s péčí — chmýří pampelišky, kousek něčeho tkaného, tři malá pírka formovaná do dokonalé misky. Průzkumníci seděli uvnitř kožené vůně dlouho, v zvláštním tichu prostoru vytvořeného pro pohodlí, které v sobě už nikoho nemá. Kdokoliv to postavil, velmi se snažil, a pak byl pryč.",food:0,wood:0,mats:0,morale:4,threat:0},
        {w:2,type:"fluff",title:"Tunel tkanicí",            lore:"Tkanička visí z ústí střední boty přes cestu do trávy. Od konce ke konci je delší než tři nory v jedné linii. Průzkumníci šli celou její délku, v řadě za sebou, sledujíce bílý provázek trávou jako by to byla cesta. Na vzdáleném konci stáli a dívali se zpět na boty, jež byly nyní velmi vzdálené. Pár minut byli průzkumníky, kteří překonali značnou vzdálenost. Pocit se na cestě zpět vytratil, jak pocity dělají, ale ne úplně.",food:0,wood:0,mats:0,morale:5,threat:-1},
      ],
      disturbed:[
        {w:2,type:"fluff",title:"Stopy použití",           lore:"Něco tu nedávno spalo. Průzkumníci zaznamenávají přibližnou velikost toho, co to bylo.",food:0,wood:0,mats:0,morale:0,threat:1},
      ],
      corrupted:[
        {w:1,type:"fluff",title:"Bledé obdélníky",          lore:"Tráva pod botami zezloutla. Tři bledé otisky na trávníku. Svět se mění ať jste na to připraveni nebo ne.",food:0,wood:0,mats:0,morale:-2,threat:0},
      ],
    },
  },
  {
    id:"FL5", name:"Zpívající drát", danger:false, chain:null, fluff:true,
    desc:{
      calm:"Kus drátu se ve větru chvěje a vydává slabý nepřetržitý tón. Myši, které u něj sedí, si často začnou pobrukovat něco, co nedokáží identifikovat.",
      disturbed:"Drát povolil. Již nezpívá.",
      corrupted:"Drát je pryč.",
    },
    safe:{
      calm:"Vaši průzkumníci chvíli sedí u drátu a poslouchají.",
      disturbed:"Ticho tam, kde bylo zpívání, připadá jako něco chybějícího.",
      corrupted:"Jen prázdný kus zahrady.",
    },
    outcomes:{
      calm:[
        {w:3,type:"fluff",title:"Píseň drátu",              lore:"Drát vydává tón tak slabý, že ho slyšíte jen pokud se úplně přestanete pohybovat a čekáte. Tři průzkumníci seděli vedle něj většinu odpoledne. Než přišli domů, složili mezi sebou a aniž by se formálně rozhodli, malou melodii. Do večera, po večeři, ji jedna z nich pobrukovala. Do následujícího rána ji znala celá nora, způsobem, jakým se věci šíří, když nikdo příliš nepozoruje.",food:0,wood:0,mats:0,morale:8,threat:0},
        {w:1,type:"fluff",title:"Frekvence",                lore:"Chytrá myš to náhodou zjistila — bod, přesně v polovině, kde dotyk drátu jedním drátem v přesně správném tlaku způsobil, že dva nejbližší brouci se úplně zastavili. Stáli nehybně několik sekund. Když zvedla drát, pokračovali. Experiment zopakovala čtyřikrát. Dosud nikomu neřekla, co by s tímto informací mohla dělat. Pečlivě o tom přemýšlí.",food:0,wood:0,mats:0,morale:3,threat:-1},
      ],
      disturbed:[
        {w:2,type:"fluff",title:"Povolel",                  lore:"Něco uvolnilo drát. Ticho je horší než zvuk byl.",food:0,wood:0,mats:0,morale:-2,threat:0},
      ],
      corrupted:[
        {w:1,type:"fluff",title:"Vzat",                     lore:"Drát je pryč. Jakoukoliv píseň znal, vzal si ji s sebou.",food:0,wood:0,mats:0,morale:-3,threat:0},
      ],
    },
  },
];

// Hexagonální polohy pro mapu
export const LOC_HEXES = {
  "E7":{c:4,r:3},"D3":{c:3,r:2},"G7":{c:6,r:4},"J7":{c:7,r:5},
  "A3":{c:1,r:1},"A7":{c:1,r:3},"C5":{c:2,r:4},"H7":{c:7,r:2},
  "D7":{c:3,r:5},"FL1":{c:5,r:1},"FL2":{c:8,r:3},"FL3":{c:0,r:5},
  "FL4":{c:2,r:6},"FL5":{c:6,r:2},"B4":{c:1,r:5},"B7":{c:4,r:6},
  "C3":{c:5,r:5},
};
