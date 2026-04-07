import { Effects } from '../lib/effects';
import { injureRandom, pick } from '../lib/helpers';

export const CHAINS = {
  spider: { steps: [
    {
      title: "Pavučí úmluva",
      body: "Sedí uprostřed své sítě jako královna u dvora. Její hlas je nízký a slavnostní. Ví, kde jsou tři zásobníky pohřbeny. Žádá jen, abyste si dluh pamatovali.",
      choices: [
        { label: "Přijmout úmluvu",
          effect: s => ({ ...Effects.compose(Effects.food(8), Effects.mats(5))(s), factions: { ...s.factions, spider: 1 }, log: [...s.log, { t: s.turn, msg: "Pavučí úmluva přijata. +8 jídla, +5 zásoby.", good: true, title: "Úmluva zpečetěna", lore: "Nepodala tlapy. Jednoduše čekala, dokud jste nepřikývli. Dluh je zapamatován." }] }) },
        { label: "Zdvořile odmítnout",
          effect: s => ({ ...s, factions: { ...s.factions, spider: 0 }, log: [...s.log, { t: s.turn, msg: "Pavučí úmluva odmítnuta.", good: true, title: "Žádná úmluva", lore: "'Jindy,' řekla. Ale zněla jistě, že jindy nebude." }] }) },
      ],
    },
    {
      title: "Pavouk požaduje dluh",
      body: "Jediná nit u vchodu do nory, uvázaná ve specifickém uzlu. Pavouk požaduje platbu.",
      choices: [
        { label: "Poslat jídlo (stojí 8 jídla)",
          effect: s => ({ ...Effects.food(-8)(s), factions: { ...s.factions, spider: 2 }, log: [...s.log, { t: s.turn, msg: "Dluh splacen jídlem. Pavouk spojencem.", good: true, title: "Dluh ctěn", lore: "Jídlo bylo pryč do rána. Nad vchodem se usadil pocit bdělé ochrany." }] }) },
        { label: "Poslat dobrovolníka (pryč 3 tahy)",
          effect: s => {
            const ok = s.mice.filter(m => !m.injured && !m.lost);
            if (!ok.length) return { ...s, log: [...s.log, { t: s.turn, msg: "Žádná myš není k dispozici.", good: false, title: "Dluh nesplacen", lore: "Toto si zapamatuje." }] };
            const c = pick(ok);
            return { ...s, mice: s.mice.map(m => m.id === c.id ? { ...m, lost: true, lostTurns: 3, lostReason: "poslána k pavoukovi" } : m), factions: { ...s.factions, spider: 2 }, log: [...s.log, { t: s.turn, msg: `${c.name} poslána k pavoukovi.`, good: true, title: "Myš odeslána", lore: `${c.name} vstoupila do sítí bez ohlédnutí.` }] };
          } },
        { label: "Odmítnout",
          effect: s => ({ ...Effects.threat(3)(s), factions: { ...s.factions, spider: -2 }, log: [...s.log, { t: s.turn, msg: "Pavučí dluh odmítnut. Hrozba +3.", good: false, title: "Dluh odmítnut", lore: "Tři myši hlásily noční můry ten týden." }] }) },
      ],
    },
    {
      title: "Pavučí síť — Spojenec",
      body: "Zpráva přichází přes síť pavučí nitě: pavouk zadržel krysí průzkumnou skupinu a odvrátil ji zpět.",
      choices: [
        { label: "Přijmout dar s díky",
          effect: s => ({ ...Effects.compose(Effects.threat(-3), Effects.morale(8))(s), log: [...s.log, { t: s.turn, msg: "Spojenec pavouk jedná — hrozba -3, morálka +8.", good: true, title: "Síť drží", lore: "Tři krysy odvráceny u starého kamene." }] }) },
      ],
    },
  ]},

  ants: { steps: [
    {
      title: "Mravenčí vyslanec",
      body: "Jeden mravenec nese malý hliněný žeton — starý diplomatický signál. Kolonie navrhuje vzájemnou obranu.",
      choices: [
        { label: "Přijmout dohodu",
          effect: s => ({ ...Effects.threat(-2)(s), factions: { ...s.factions, ants: 1 }, log: [...s.log, { t: s.turn, msg: "Mravenčí dohoda přijata. Hrozba -2.", good: true, title: "Mravenčí dohoda", lore: "To odpoledne mravenec dvakrát zaklepal na kořenovou stěnu: krysí hlídka, severní strana." }] }) },
        { label: "Odmítnout",
          effect: s => ({ ...s, factions: { ...s.factions, ants: -1 }, log: [...s.log, { t: s.turn, msg: "Mravenčí dohoda odmítnuta.", good: false, title: "Dohoda zamítnuta", lore: "Mravenec odešel s důstojností tvora, který nezapomene." }] }) },
      ],
    },
    {
      title: "Kolonie potřebuje pomoc",
      body: "Mravenčí síť ztichlá. Jediný dělník, sotva se pohybující, dosáhne nory. Plísňová nákaza zasáhla jejich zásoby.",
      choices: [
        { label: "Poslat 6 jídla",
          effect: s => ({ ...Effects.food(-6)(s), factions: { ...s.factions, ants: 2 }, log: [...s.log, { t: s.turn, msg: "Kolonie pomožena. Mravenci jsou spojenci.", good: true, title: "Pomoc poskytnuta", lore: "Kolonie se zotavila. Zprávy o hrozbách se staly podrobnějšími než kdy dříve." }] }) },
        { label: "Poslat 3 jídla",
          effect: s => ({ ...Effects.food(-3)(s), factions: { ...s.factions, ants: 1 }, log: [...s.log, { t: s.turn, msg: "Kolonie pomožena 3 jídly.", good: true, title: "Částečná pomoc", lore: "Ne dost, ale něco. Kolonie si pamatovala." }] }) },
        { label: "Neposlat nic",
          effect: s => ({ ...s, factions: { ...s.factions, ants: -1 }, log: [...s.log, { t: s.turn, msg: "Kolonii nepomoženo.", good: false, title: "Žádná pomoc", lore: "Vztahy se staly opatrně formálními — v mravenčích termínech téměř nepřátelskými." }] }) },
      ],
    },
    {
      title: "Kolonie pochoduje",
      body: "Zem se chvěje pod deseti tisíci chodidly. Mravenčí kolonie se mobilizovala ve váš prospěch.",
      choices: [
        { label: "Přihlížet a vzdát dík",
          effect: s => ({ ...Effects.morale(12)({ ...s, threat: 0 }), log: [...s.log, { t: s.turn, msg: "Mravenčí armáda vyčistí vše. Hrozba→0, morálka +12.", good: true, title: "Pochod spojenců", lore: "Řada za řadou, pohybující se jednou myslí. Když bylo po všem, zahrada byla naprosto tichá." }] }) },
      ],
    },
  ]},

  shrine: { steps: [
    {
      title: "Strážce oltáře promlouvá",
      body: "Stará myš v prostém rouchu. Nabídne požehnání — ale nejprve: 'Co dlužíte mrtvým?'",
      choices: [
        { label: "'Pamatujeme je.'",
          effect: s => ({ ...Effects.morale(10)(s), factions: { ...s.factions, shrine: 1 }, log: [...s.log, { t: s.turn, msg: "Strážce oltáře spokojen. Morálka +10.", good: true, title: "Upřímná odpověď", lore: "Dotkla se čela každé myši. Všichni se poté cítili o něco jistěji." }] }) },
        { label: "'Dlužíme jim zimní zásoby.'",
          effect: s => ({ ...s, factions: { ...s.factions, shrine: 0 }, log: [...s.log, { t: s.turn, msg: "Strážce oltáře zvažuje.", good: true, title: "Praktická odpověď", lore: "'Praktické,' řekla tónem, který nebyl zcela komplimentem." }] }) },
        { label: "'Nic. Mrtví jsou pryč.'",
          effect: s => ({ ...Effects.morale(-5)(s), factions: { ...s.factions, shrine: -1 }, log: [...s.log, { t: s.turn, msg: "Strážce oltáře nespokojen. Morálka -5.", good: false, title: "Tvrdá odpověď", lore: "Tři myši se cítily chladné po zbytek dne." }] }) },
      ],
    },
    {
      title: "Strážcova zkouška",
      body: "Jedna myš musí sedět sama u kamenného oltáře celou noc, v tichu, bez spánku.",
      choices: [
        { label: "Poslat nejstatečnější myš",
          effect: s => {
            const b = s.mice.find(m => m.trait === "brave" && !m.injured && !m.lost) || s.mice.find(m => !m.injured && !m.lost);
            if (!b) return { ...s, log: [...s.log, { t: s.turn, msg: "Žádná myš není k dispozici.", good: false, title: "Zkouška odmítnuta", lore: "'Jinou sezónu,' řekla." }] };
            return { ...Effects.compose(Effects.morale(15), Effects.threat(-2))(s), mice: s.mice.map(m => m.id === b.id ? { ...m, history: [...(m.history || []), "Přežila strážcovu zkoušku"] } : m), factions: { ...s.factions, shrine: 2 }, log: [...s.log, { t: s.turn, msg: `${b.name} dokončila Zkoušku. Morálka +15, hrozba -2.`, good: true, title: "Zkouška dokončena", lore: `${b.name} se vrátila za úsvitu vypadajíc staršeji. Poté pracovala s tichým přesvědčením.` }] };
          } },
        { label: "Odmítnout",
          effect: s => ({ ...s, factions: { ...s.factions, shrine: Math.max(-2, s.factions.shrine - 1) }, log: [...s.log, { t: s.turn, msg: "Zkouška odmítnuta.", good: false, title: "Zkouška odmítnuta", lore: "'Praktické,' řekla znovu, přesně stejným tónem." }] }) },
      ],
    },
    {
      title: "Velké požehnání",
      body: "Přijde za úsvitu a mluví dlouho v jazyce starším než myší řeč.",
      choices: [
        { label: "Přijmout požehnání",
          effect: s => ({ ...Effects.compose(Effects.morale(20), Effects.threat(-3), Effects.food(6))(s), log: [...s.log, { t: s.turn, msg: "Velké požehnání — morálka +20, hrozba -3, jídlo +6.", good: true, title: "Velké požehnání", lore: "Kopřiva řekla, že se už nezimě nebojí. Nikdo nesouhlasil ani nerozporoval." }] }) },
      ],
    },
  ]},

  settlement: { steps: [
    {
      title: "Prázdná vesnice",
      body: "Průzkumníci se vrátili z J7 s otázkami. Poslední zápis v deníku: 'Našli to pod kamenným kruhem. Musíme jít. Nenásledujte nás.'",
      choices: [
        { label: "Prozkoumat kamenný kruh",
          effect: s => ({ ...s, chainFlags: { ...s.chainFlags, settle_investigate: true }, log: [...s.log, { t: s.turn, msg: "Nařízeno prozkoumat kamenný kruh.", good: true, title: "Rozkaz vydán", lore: "Tři průzkumníci se přihlásí dobrovolně bez vyzvání." }] }) },
        { label: "Nechat to — nejdříve zima",
          effect: s => ({ ...s, chainFlags: { ...s.chainFlags, settle_avoided: true }, log: [...s.log, { t: s.turn, msg: "Kruh ponechán neprozkoumaný.", good: true, title: "Moudrost nebo zbabělost", lore: "Deník byl spálen, aby nebyl nikdo v pokušení." }] }) },
      ],
    },
    {
      title: "Popraskaný kamenný kruh",
      body: "Kameny jsou popraskané a částečně roztavené. Zabalená v látce: čočka, velikosti palce, jež ukazuje něco různého podle toho, kdo ji drží.",
      choices: [
        { label: "Vzít čočku",
          effect: s => ({ ...Effects.mats(3)(s), chainFlags: { ...s.chainFlags, lens: true }, log: [...s.log, { t: s.turn, msg: "Čočka získána.", good: true, title: "Čočka", lore: "Přiložena ke světlu uvidíte něco — mění se podle toho, kdo se dívá." }] }) },
        { label: "Nechat čočku",
          effect: s => ({ ...Effects.morale(5)(s), chainFlags: { ...s.chainFlags, lens_left: true }, log: [...s.log, { t: s.turn, msg: "Čočka ponechána. Morálka +5.", good: true, title: "Ponecháno nedotčeno", lore: "Nechat ji tam připadalo správné." }] }) },
      ],
    },
    {
      title: "Co čočka ukázala",
      body: "Teplo nebylo zdola — byla to čočka soustřeďující žár. Věc, kterou našli, nebyla příšera. Byla to mapa vyrytá do kamene.",
      choices: [
        { label: "Použít mapu",
          effect: s => ({ ...Effects.threat(-4)(s), foodCap: Math.min(s.foodCap + 10, 90), chainFlags: { ...s.chainFlags, map_found: true }, log: [...s.log, { t: s.turn, msg: "Starověká mapa rozluštěna. Hrozba -4, kapacita jídla +10.", good: true, title: "Mapa pěti hexů", lore: "Předchozí vesnice utekla v panice před něčím, čemu nerozuměla. Willowroot rozumí." }] }) },
      ],
    },
  ]},
};
