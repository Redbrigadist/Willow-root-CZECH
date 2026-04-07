export const MOUSE_NAMES = [
  "Pippin","Jetel","Trní","Kopřiva","Sítina","Žaluď","Kapradí","Bodlák",
  "Mech","Líska","Rákos","Šťovík","Lopuch","Střízlík","Cvrček","Dlažba","Žár",
  "Popel","Křemen","Hloh","Řebříček","Jalovec","Oříšek","Bodlínek","Rákosník",
  "Kamínek","Janovec","Rosa","Len","Kaštan",
];

export const TRAITS = [
  {id:"brave",   label:"Statečný",      glyph:"⚔", desc:"Snižuje hrozbu při průzkumu."},
  {id:"green",   label:"Zelená tlapka", glyph:"☘", desc:"Sběrači přinášejí +1 jídlo/tah."},
  {id:"stocky",  label:"Robustní",      glyph:"⚒", desc:"Nosiči přinášejí +1 dřevo/tah."},
  {id:"clever",  label:"Chytrý",        glyph:"✦", desc:"Staví rychleji."},
  {id:"nervous", label:"Ustrašený",     glyph:"~", desc:"Postih při průzkumu."},
  {id:"cheerful",label:"Veselý",        glyph:"♪", desc:"Morálka +0.5 pasivně každý tah."},
  {id:"greedy",  label:"Hladový",       glyph:"$", desc:"Spotřebuje více jídla."},
  {id:"careful", label:"Pečlivý",       glyph:"◎", desc:"Spolehlivý stavař."},
  {id:"swift",   label:"Hbitý",         glyph:"→", desc:"Snížení hrozby při průzkumu zdvojnásobeno."},
  {id:"forager", label:"Rodilý sběrač", glyph:"⁂", desc:"Sběr přináší +1.5 jídla/tah."},
];

export const ACTIONS = [
  {id:"forage", label:"Sbírat",        glyph:"⁂", desc:"Shánět jídlo. Zelená tlapka a Rodilý sběrač vynikají."},
  {id:"haul",   label:"Nosit dřevo",   glyph:"⊞", desc:"Shánět dřevo. Robustní myši toho unesou víc."},
  {id:"gather", label:"Shánět zásoby", glyph:"◈", desc:"Sbírat materiály z okrajů zahrady."},
  {id:"build",  label:"Stavět",        glyph:"⌂", desc:"Pracovat na zařazené stavbě."},
  {id:"explore",label:"Průzkum",       glyph:"◎", desc:"Stopovat svět. Odhaluje hexagonální mapu."},
  {id:"rest",   label:"Odpočívat",     glyph:"☽", desc:"Obnovit morálku a léčit zranění."},
  {id:"watch",  label:"Noční hlídka",  glyph:"◉", desc:"Snížit hrozbu."},
  {id:"craft",  label:"Vyrábět",       glyph:"⚒", desc:"Vyžaduje Proutěnou dílnu. Přeměňuje zásoby na jídlo a dřevo."},
];

export const POLICIES = [
  {id:"harvest_fest", name:"Sklizňový svátek",    pos:"Morálka +15, sběrači +1",              neg:"Stojí 5 jídla",                     flavor:"Celá vesnice tančí kolem hromady žaludů až do svítání."},
  {id:"strict_ration",name:"Přídělové hospodářství", pos:"Spotřeba jídla -2/tah",             neg:"Morálka -10",                        flavor:"Půl semínka k večeři. Každý počítá dny."},
  {id:"forager_guild",name:"Cech sběračů",         pos:"Sběrači +1 výstup",                   neg:"Stavitelé -1",                       flavor:"Červená žaludová čepička označuje ty, kdo se vydávají za kořeny."},
  {id:"night_watch",  name:"Výnos noční hlídky",   pos:"Hrozba -2/tah",                       neg:"Jedna myš vždy na hlídce",           flavor:"Dva malé oči ve tmě, střeží hradební zeď zahrady."},
  {id:"open_burrow",  name:"Otevřená nora",         pos:"Morálka +10, více příchozích",        neg:"Hrozba +1/tah",                      flavor:"Nech dveře pootevřené. Tam venku jsou ještě jiní."},
  {id:"deep_roots",   name:"Hluboké kořeny",        pos:"Zásoby +1/tah, kapacita skladu +10", neg:"Žádné nové budovy",                  flavor:"Kopej hlouběji, než začneš stavět výš."},
  {id:"communal",     name:"Společná spíž",         pos:"Spotřeba jídla -1/tah, morálka +5",  neg:"Hladové myši jsou penalizovány",     flavor:"Starý Mech křídou zaznamenává každé semínko."},
  {id:"scouts",       name:"Udatní průzkumníci",    pos:"Bonus hrozby při průzkumu zdvojnásoben", neg:"Průzkumníci riskují 10% zranění", flavor:"Vydávají se sami, jen s náprstkovitou čapkou a statečným srdcem."},
  {id:"stone_law",    name:"Kamenný zákon",         pos:"Žádná zraněná myš nepracuje",        neg:"Morálka -5 u každého zranění",       flavor:"Tři rýhy na kameni: žádná zraněná myš nepracuje."},
  {id:"harvest_moon", name:"Vigílie měsíce sklizně",pos:"Morálka +8 při návratu myši",        neg:"Hrozba +0.5/tah",                    flavor:"Každý návrat je hlasitě oslavován, což přitahuje pozornost."},
];
