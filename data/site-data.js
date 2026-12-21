/* =====================================================================
   STATE #1343 – DADOS DO SITE
   Edite só este arquivo para atualizar horários, links e histórico.

   Regras rápidas:
   - Textos e horários ficam entre aspas: "19:00"
   - Horários sempre em UTC, no formato HH:MM (24 h).
   - Para dar um nome ao horário, coloque entre parênteses depois dele:
       "21:00 (Legion 1)"
   - Datas no formato ANO-MÊS-DIA: "2026-12-05"
   - Separe os itens com vírgula. Não deixe vírgula depois do último item
     de uma lista se preferir evitar dúvidas (o site aceita, mas é mais limpo).
   - Se algo estiver errado, o site mostra uma faixa vermelha no topo
     dizendo qual linha corrigir.
   ===================================================================== */

window.SITE_DATA = {

  /* ---------- Castle Battle (SvS) ---------- */
  castleBattle: {
    lastBattleDate: "2026-12-05",   // data de uma batalha já ocorrida (UTC)
    startTimeUTC: "12:00",          // horário de início (UTC)
    durationHours: 5,               // duração em horas
    everyDays: 28,                  // intervalo entre batalhas, em dias
    nextOpponent: "",               // ex.: "S1408". Vazio = "TBD"
    showDaysBefore: 3,              // no menu de eventos especiais: avisar quando faltar até 3 dias
    // Batalha do Castelo "in-state" (entre membros do próprio estado). Acontece a cada 4 semanas,
    // intercalada com a batalha SvS (cross-state) acima, ou seja, uma batalha a cada 2 semanas.
    inState: { firstDate: "2026-12-19", startTimeUTC: "12:00", durationHours: 5, everyDays: 28 },
    // Aliança que será presidente do estado em cada batalha (aparece na aba Castle Battle).
    // Formato: "ANO-MÊS-DIA da batalha": "SIGLA". Sem entrada = "TBD".
    president: { "2026-12-19": "ESO" }
  },

  /* ---------- Ciclos dos eventos recorrentes (menu de agenda) ----------
     knownEventDate: qualquer dia (UTC) em que o evento acontece. A partir dele o
                     site conta de N em N dias, para frente e para trás.
     everyDays:      intervalo em dias (2 = dia sim, dia não · 14 = a cada 2 semanas
                     · 28 = a cada 4 semanas).
     dayOffsets:     (opcional) dias extras dentro de cada ciclo. [0, 2] = o evento
                     acontece no dia da data e 2 dias depois (rounds 1 e 2).
     locked:         true = a aba aparece com cadeado e não abre (sem dados ainda). */
  bearTrap:      { knownEventDate: "2026-12-14", everyDays: 2 },
  foundryBattle: { knownEventDate: "2026-12-13", everyDays: 14 },   // 13/12 (domingo) e a cada 2 semanas
  crazyJoe:      { knownEventDate: "2026-12-15", everyDays: 14, dayOffsets: [0, 2] },   // round 1 em 15/12; round 2 dois dias depois (17/12); repete a cada 2 semanas
  canyonClash:   { knownEventDate: "2026-12-26", everyDays: 28 },   // 26/12 (sábado) e a cada 4 semanas

  /* ⚠️ ALIANÇAS E ANÚNCIOS AGORA SÃO EDITADOS PELO PAINEL DO SITE (banco Supabase, tabela site_content).
     Os trechos "alliances" e "announcements" deste arquivo são só reserva (usados se o Supabase
     estiver fora do ar). Editar aqui NÃO muda o site. */
  /* ---------- Alianças ----------
     discord:       link de convite (vazio = "coming soon")
     bearTrap:      horários do Bear Trap
     foundryBattle: horários da Foundry Battle (opcional)
     foundryNote:   observação da Foundry Battle (opcional)
     crazyJoe:      horários do Crazy Joe (opcional; só aparecem quando a aba for liberada)
     canyonClash:   horários do Canyon Clash (opcional)
     canyonNote:    observação do Canyon Clash (opcional)
     Deixe a lista vazia [] ou apague a linha quando não houver horário. */
  alliances: {
    WLF: {
      discord: "https://discord.gg/zJSGh49PJ6",
      bearTrap: ["19:00", "20:00"],
      foundryBattle: ["19:00"],
      foundryNote: "Both legions at the same time",
      canyonClash: ["21:00", "19:00"],
      crazyJoe: ["19:30"]
    },
    ESO: {
      discord: "",
      bearTrap: ["19:00", "20:00"],
      foundryBattle: ["19:00"],
      canyonClash: ["19:00"],
      crazyJoe: ["20:00"]
    },
    GRU: {
      discord: "https://discord.gg/2da8h7X3vV",
      bearTrap: ["19:00", "23:00"],
      foundryBattle: ["19:00"],
      canyonClash: ["19:00"],
      crazyJoe: ["20:00"]
    },
    KOR: {
      discord: "",
      bearTrap: ["08:00", "14:00"],
      foundryBattle: ["12:00", "14:00"],
      canyonClash: ["12:00", "14:00"],
      crazyJoe: ["13:20"]
    },
    BAT: {
      discord: "https://discord.gg/yTjTdqGvvV",
      bearTrap: ["19:00", "01:25"],
      foundryBattle: ["02:00", "19:00"],
      canyonClash: ["02:00", "19:00"]
    },
    P4F: {
      discord: "",
      bearTrap: []
    },
    BUR: {
      discord: "https://discord.gg/zJSGh49PJ6",
      bearTrap: ["01:00", "14:00"],
      foundryBattle: ["14:00"],
      canyonClash: ["14:00"],
      crazyJoe: ["14:00"]
    },
    X43: {
      discord: "https://discord.gg/fGra62Ut4m",
      bearTrap: [],
      crazyJoe: ["18:00"]
    }
  },

  /* ---------- Full guide: detalhes de cada célula ----------
     Ao clicar em um ícone da tabela, o site mostra o texto daqui.
     Chave: "tipo|nível|coluna"
       tipo:   comp (Competitive) ou cas (Casual)
       nível:  T12 + Skill, T12 Mixed, T11, T10 or less
       coluna: Castle Defense, Castle Attack, Counter Rally Attack,
               Turrets Defense, Turrets Attack
     Use \n para quebrar parágrafo. Sem texto = "More details coming soon."
     Exemplo:
       "comp|T12 + Skill|Castle Defense": "Texto aqui.\nSegundo parágrafo."  */
  /* ---------- Proporção de tropas recomendada (aparece no modal do Full guide / My rally) ----------
     Ordem dos números: [Infantaria, Lanceiro, Atiradores] (somam 100).
     "attack" vale para Castle Attack, Counter Rally e Turrets Attack; "defense" para Castle/Turrets Defense. */
  troopRatios: {
    attack:  [ [50, 10, 40], [59, 1, 40], [60, 40, 0] ],
    defense: [ [60, 40, 0], [50, 10, 40] ]
  },

  /* ---------- Joiner Heroes (aparecem no modal do Full guide) ----------
     Heróis recomendados para quem entra (joiner) nos rallies.
     "attack" vale para Castle Attack, Counter Rally e Turrets Attack; "defense" para Castle/Turrets Defense.
     id = nome do arquivo em img/heroes/128/<id>.webp ; name = nome exibido. */
  joinerHeroes: {
    attack: [
      { id: "mia", name: "Mia" }, { id: "norah", name: "Norah" }, { id: "jessie", name: "Jessie" },
      { id: "seo-yeon", name: "Seo-yeon" }, { id: "hendrik", name: "Hendrik" }, { id: "reina", name: "Reina" },
      { id: "rufus", name: "Rufus" }, { id: "blanchette", name: "Blanchette" }
    ],
    defense: [
      { id: "philly", name: "Philly" }, { id: "molly", name: "Molly" }, { id: "gatot", name: "Gatot" },
      { id: "wuming", name: "Wu Ming" }, { id: "hendrik", name: "Hendrik" }, { id: "patrick", name: "Patrick" },
      { id: "eleonora", name: "Eleonora" }
    ]
  },

  guideInfo: {
  },

  /* ---------- Dicas da linha do tempo da semana do SvS ("Next battle") ----------
     Cada etapa da barra é clicável e abre estas dicas. Ids: opp (próximo adversário),
     d1..d5 (dias da preparação; o d5 vai de sexta 00:00 a sábado 10:00 UTC, 34 h), inv1 (Invasão antes da batalha), cb (Batalha do Castelo),
     inv2 (Invasão depois da batalha). "text" = frase de abertura (nos dias d1–d4 é só o foco do dia, mostrado em caixa alta); "tips" = lista de dicas; "best" = itens a usar neste dia (✅) e "ok" = itens que também servem (OK), nos dias de preparação.
     Textos: string em inglês (já traduzida se estiver igual ao que está aqui) ou { en: "...", pt: "...", ... }. */
  timelineTips: {
    opp:  { text: "The opponent state for this SvS is revealed today.",
            tips: ["Watch the announcements and our Discord for the matchup.", "Read the Full guide so you know the plan before Preparation starts."] },
    d1:   { text: "Construction",
            best: ["Fire Crystals", "Refined Fire Crystals", "Construction speedups"],
            ok: ["Fire Crystal shards", "Research speedups", "Expert skills", "Chief Charms"] },
    d2:   { text: "Research",
            best: ["Research speedups", "Fire Crystal shards", "Hero shards", "Lucky Wheel", "Gathering", "Expert skills", "Expert sigils", "Book of Knowledge"],
            ok: ["Fire Crystals", "Refined Fire Crystals", "Construction speedups"] },
    d3:   { text: "Hero development",
            best: ["Beast Hunt"],
            ok: ["Hero shards", "Lucky Wheel", "Expert skills", "Expert sigils", "Book of Knowledge", "Pets advance", "Chief Charms"] },
    d4:   { text: "Troop training",
            best: ["Training speedups", "Chief Charms"],
            ok: ["Widget gear", "Mithril", "Essence Stones"] },
    d5:   { best: ["Pets advance", "Chief Gear", "Widget gear", "Mithril", "Essence Stones"],
            ok: ["Fire Crystals", "Refined Fire Crystals", "Fire Crystal shards", "Construction speedups", "Training speedups", "Research speedups", "Expert skills"] },
    inv1: { text: "The Invasion starts two hours before the Castle Battle.",
            tips: ["Be online and in Discord, ready for the rally calls.", "Keep your troops healed and your marches ready.", "If you will not be active during the battle, turn on a 24-hour shield that lasts the whole battle."] },
    cb:   { text: "Castle Battle",
            tips: ["Follow the rally calls and your role in My rally or the Full guide.", "Use your joiner heroes and keep to the troop ratio.", "If you will not be active during the battle, turn on a 24-hour shield that lasts the whole battle."] },
    inv2: { text: "The Invasion continues after the Castle Battle.",
            tips: ["Heal and refill your marches between fights.", "If you will not be active during the battle, turn on a 24-hour shield that lasts the whole battle."] }
  },

  /* ---------- Eventos especiais ----------
     O botão de eventos especiais (ao lado do calendário) só aparece se houver
     um evento acontecendo agora ou começando em até "showDaysBefore" dias.
     Eventos que já terminaram somem sozinhos.

     Abas do menu: FDT (type "fdt"), Castle Battle (gerada sozinha a partir de castleBattle),
     TAL = Tundra Arms League (type "tal") e Transfer (type "transfer").
     A aba TAL fica com cadeado ("Coming soon") até existir um evento type "tal" aqui.

     Evento com fases (as fases começam uma após a outra, a partir de "start"):
       { name: "Frostdragon Tyrant", start: "2026-12-14 00:00",   // UTC
         phases: [ { name: "Alliance Signup", hours: 48, text: "..." }, ... ] }

     "alert" (opcional, por fase): acende o ponto vermelho no botão nas últimas
       N horas da fase (ex.: alert: 12). Use alert: "all" para a fase inteira.

     Evento simples (sem fases), por datas ("alert" também funciona aqui):
       { name: "State Transfer", start: "2027-01-03", end: "2027-01-09", text: "..." }
       - Se "end" for só uma data, o evento vai até o FIM desse dia (UTC).
       - Se "end" tiver horário ("2027-01-09 12:00"), termina naquele horário.

     transfer: true (opcional): marca o evento como janela de transferência; a data aparece
       no botão flutuante "Transfer to #1343" enquanto o evento não terminar.

     Os textos ("text") em inglês já têm tradução pronta nos 11 idiomas.
     Se você escrever um texto novo, ele aparece em inglês em todos os idiomas. */
  specialEvents: {
    showDaysBefore: 14,             // mostrar o botão quando faltar até 14 dias
    list: [
      /* FDT: quando a última fase termina (hoje: Fase 4, 20/12/2026 18:00 UTC), a aba FDT trava sozinha
         (cadeado + "No upcoming events"). Para liberar no próximo evento, mude SÓ o "start" abaixo para a
         nova data de início (UTC, "AAAA-MM-DD HH:MM"): as fases se ajustam (48 h + 48 h + 59 h + 7 h).
         A aba destrava assim que "start" for uma data futura; o botão de eventos especiais passa a
         aparecer quando faltarem "showDaysBefore" dias. */
      {
        type: "fdt",                    // fdt, tal ou transfer (define a aba do menu)
        name: "Frostdragon Tyrant",
        start: "2026-12-14 00:00",
        phases: [
          { name: "Alliance Signup",     hours: 48, alert: "all", text: "Members who want to take part must be in the alliance when this phase ends." },
          { name: "Combatant Dispatch",  hours: 48, alert: "all", text: "Pre-registered members must still be in the alliance when this phase ends to be assigned as combatants." },
          { name: "Eve of Battle",       hours: 59, alert: "all", text: "Everyone must donate chests to complete the buffs mission." },
          { name: "Battlefield Opens",   hours: 7,  alert: "all", text: "The battlefield is open. Today is the day of the battle." }
        ]
      },
      /* Evento de Natal "Winter Festivities" (type "winter"): uma entrada por atividade, cada uma vira um bloco na aba "Winter".
         Datas em UTC (só data = o dia inteiro). Fonte: notas de atualização de 21/12/2026 (outof.games), não oficial; confira no jogo.
         Para remover a aba depois do evento, basta apagar estas entradas (ou deixar: elas somem sozinhas ao terminar). */
      { type: "winter", name: "Winter Festivities", start: "2026-12-22", end: "2026-12-28", alert: 24,
        text: "The Christmas event. Dates and details come from the pre-release patch notes and may change." },
      { type: "winter", name: "Penguin Park", start: "2026-12-22", end: "2026-12-28", alert: 24,
        text: "Earn Ice Orbs from event missions and drop them down the board to win Penguin Coins. Unused Ice Orbs become a Secured Resource Supply Chest when the event ends." },
      { type: "winter", name: "Ice Bomb Frenzy", start: "2026-12-22", end: "2026-12-28", alert: 24,
        text: "A penguin-themed game in the tundra. Check the in-game event page for the rules." },
      { type: "winter", name: "Lost Loot", start: "2026-12-23", end: "2026-12-25", alert: 24,
        text: "Dig up hidden treasures with Snow Shovels and return the lost items to their owners. Starts one day later than the rest of the event." },
      { type: "winter", name: "Penguin Shop", start: "2026-12-22", end: "2026-12-29", alert: 24,
        text: "Exchange Penguin Coins for rewards, including skins. It runs one day longer than the event, and unused coins turn into Meat, so spend them in time." },
      { type: "winter", name: "Chiefs of Wintertide", start: "2026-12-22", end: "2026-12-28", alert: 24,
        text: "Reach the target points to get a guaranteed Permanent Name Card. Ranking rewards stay the same." },
      { type: "winter", name: "Christmas Symphony", start: "2026-12-22", end: "2026-12-28", alert: 24,
        text: "Complete missions on the board. A full row or column unlocks a Stage Chest, and finishing every mission earns the Christmas Treasure. Unclaimed rewards are sent by mail after the event." },
      { type: "winter", name: "Find the Santa", start: "2026-12-22", end: "2026-12-28", alert: 24,
        text: "A traveler visits your city with gifts. Find him to get a surprise gift, up to 3 per day." },
      { type: "winter", name: "Holiday Greetings", start: "2026-12-22", end: "2026-12-28", alert: 24,
        text: "Share your warmest wishes in the festive spirit of the Wintertide Celebrations." },
      { type: "winter", name: "Top-up Benefits", start: "2026-12-22", end: "2026-12-28", alert: 24,
        text: "Accumulate Top Up Points to earn special rewards." },
      {
        type: "transfer",
        name: "State Transfer",
        transfer: true,                 // mostra a data no botão flutuante "Transfer to #1343"
        start: "2027-01-03",
        end: "2027-01-09",
        text: "Transfers between states are possible during this window."
      }
    ]
  },

  /* ⚠️ Editados pelo painel do site (banco). Este trecho é só reserva – veja o aviso em "alliances". */
  /* ===== Anúncios do estado (menu flutuante "Announcements") =====
     type: "general" (sobre o jogo) ou "state" (do estado; use author).
     id: único e fixo (usado para marcar como lido). Para um anúncio novo, use um id novo.
     date: "AAAA-MM-DD". title/body: texto simples ou { en: "...", pt: "...", ... }.
     codes (opcional): códigos de presente; atualize à mão (fonte: wosgiftcodes.com).
     expires (opcional): "AAAA-MM-DD"; o anúncio some depois dessa data.
     Os anúncios aparecem do mais novo para o mais antigo. */
  announcements: [
    {
      id: "svs-prep-prize-2026-12",
      type: "state",
      author: "Mr. Panda",
      date: "2026-12-16",
      title: {"en": "Prize for the SvS Preparation top scorer", "de": "Preis für den besten Spieler der SvS-Vorbereitung", "ko": "SvS 준비 단계 최고 득점자 보상", "ja": "SvS準備フェーズ最高得点者に賞品", "pt": "Premiação para o maior pontuador da preparação do SvS", "pl": "Nagroda dla najlepszego gracza fazy przygotowań SvS", "fr": "Récompense pour le meilleur score de la préparation SvS", "zh": "SvS 准备阶段最高分奖励", "es": "Premio al máximo puntuador de la preparación del SvS", "ar": "جائزة لصاحب أعلى نقاط في مرحلة التحضير لـ SvS", "zh-TW": "SvS 準備階段最高分獎勵"},
      body: {"en": "The State #1343 player who scores the most points in the SvS Preparation Phase will receive a prize. Give it your all!", "de": "Der Spieler aus State #1343 mit den meisten Punkten in der SvS-Vorbereitungsphase erhält einen Preis. Gebt alles!", "ko": "SvS 준비 단계에서 가장 많은 점수를 얻은 국가 #1343 플레이어에게 상품이 지급됩니다. 최선을 다해 주세요!", "ja": "SvS準備フェーズで最も多くのポイントを獲得した王国 #1343 のプレイヤーに賞品を贈ります。全力で挑みましょう！", "pt": "O jogador do Estado #1343 que mais pontuar na fase de preparação do SvS vai receber uma premiação. Deem o seu melhor!", "pl": "Gracz z Państwa #1343, który zdobędzie najwięcej punktów w fazie przygotowań SvS, otrzyma nagrodę. Dajcie z siebie wszystko!", "fr": "Le joueur de l’État #1343 qui marquera le plus de points pendant la phase de préparation du SvS recevra une récompense. Donnez tout !", "zh": "在 SvS 准备阶段得分最高的州 #1343 玩家将获得奖励。全力以赴吧！", "es": "El jugador del Estado #1343 que más puntos consiga en la fase de preparación del SvS recibirá un premio. ¡Dalo todo!", "ar": "سيحصل لاعب الولاية #1343 صاحب أعلى نقاط في مرحلة التحضير لـ SvS على جائزة. ابذلوا قصارى جهدكم!", "zh-TW": "在 SvS 準備階段得分最高的州 #1343 玩家將獲得獎勵。全力以赴吧！"}
    },
    {
      id: "giftcodes",
      type: "general",
      date: "2026-12-16",
      title: {"en": "Gift codes", "de": "Geschenkcodes", "ko": "선물 코드", "ja": "ギフトコード", "pt": "Códigos de presente", "pl": "Kody prezentowe", "fr": "Codes cadeaux", "zh": "礼包码", "es": "Códigos de regalo", "ar": "رموز الهدايا", "zh-TW": "禮包碼"},
      body: {"en": "Active gift codes right now. Redeem them in the game: Avatar › Settings › Gift Code.", "de": "Aktuell gültige Geschenkcodes. Im Spiel einlösen: Avatar › Einstellungen › Geschenkcode.", "ko": "현재 사용 가능한 선물 코드입니다. 게임에서 입력하세요: 프로필 › 설정 › 선물 코드.", "ja": "現在使えるギフトコードです。ゲーム内で引き換え：アバター › 設定 › ギフトコード。", "pt": "Códigos de presente ativos no momento. Resgate no jogo: Avatar › Configurações › Código de presente.", "pl": "Aktualnie aktywne kody prezentowe. Wykorzystaj je w grze: Awatar › Ustawienia › Kod prezentowy.", "fr": "Codes cadeaux actifs en ce moment. À utiliser dans le jeu : Avatar › Paramètres › Code cadeau.", "zh": "当前可用的礼包码。在游戏中兑换：头像 › 设置 › 礼包码。", "es": "Códigos de regalo activos ahora mismo. Canjéalos en el juego: Avatar › Ajustes › Código de regalo.", "ar": "رموز الهدايا الفعّالة حاليًا. استبدلها داخل اللعبة: الصورة الرمزية › الإعدادات › رمز الهدية.", "zh-TW": "目前可用的禮包碼。在遊戲中兌換：頭像 › 設定 › 禮包碼。"},
      codes: ["4EmrNaz4a"],
      source: "https://wosgiftcodes.com/"
    }
  ],

  /* ===== Gerações de heróis (menu "Heroes") =====
     stateCreated: data de criação do estado (UTC).
     Cada geração: gen, day (idade do estado em dias em que costuma sair) e heroes.
     Dias conforme wosheroes.com (dez/2026). Gen 18 (dia 1400) é estimativa: ~90 dias após a 17.
     A data estimada = stateCreated + day. Se souber a data real em que a geração
     saiu no #1343, adicione date: "AAAA-MM-DD" e ela substitui a estimativa.
     Imagens: img/heroes/128/<id>.webp (id = nome em minúsculas, sem espaços).
     Se o arquivo tiver outro nome, use { name: "Nome", id: "arquivo" }.
     O site mostra as gerações já liberadas e a próxima. */
  heroGenerations: {
    stateCreated: "2024-06-18",
    list: [
      { gen: 1,  day: 0,    heroes: ["Jeronimo", "Molly", "Natalia", "Sergey", "Ling Shuang", "Bahiti", "Jessie", "Zinman", "Jasser", "Gina", { name: "Seo-yoon", id: "seo-yeon" }, "Walis Bokan", "Smith", "Cloris", "Patrick", "Charlie", "Eugene"] },
      { gen: 2,  day: 40,   heroes: ["Flint", "Philly", "Alonso"] },
      { gen: 3,  day: 120,  heroes: ["Logan", "Mia", "Greg"] },
      { gen: 4,  day: 195,  heroes: ["Ahmose", "Reina", "Lynn"] },
      { gen: 5,  day: 270,  heroes: ["Hector", "Norah", "Gwen"] },
      { gen: 6,  day: 360,  heroes: ["Wu Ming", "Renee", "Wayne"] },
      { gen: 7,  day: 440,  heroes: ["Edith", "Gordon", "Bradley"] },
      { gen: 8,  day: 520,  heroes: ["Gatot", "Sonya", "Hendrik"] },
      { gen: 9,  day: 600,  heroes: ["Magnus", "Fred", "Xura"] },
      { gen: 10, day: 700,  heroes: ["Gregory", "Freya", "Blanchette"] },
      { gen: 11, day: 800,  heroes: ["Eleonora", "Lloyd", "Rufus"] },
      { gen: 12, day: 870,  heroes: ["Hervor", "Karol", "Ligeia"] },
      { gen: 13, day: 950,  heroes: ["Gisela", "Flora", "Vulcanus"] },
      { gen: 14, day: 1040, heroes: ["Elif", "Dominic", "Cara"] },
      { gen: 15, day: 1130, heroes: ["Hank", "Estrella", "Viveca"] },
      { gen: 16, day: 1220, heroes: ["Seigel", "Ursar", "Aisling"] },
      { gen: 17, day: 1310, heroes: ["Aiden", "Bertha", "Eleanor"] },
      { gen: 18, day: 1400, heroes: ["Jordan", "Nikola", "Aisha"] }
    ]
  },

  /* ---------- Histórico de Castle Battles ----------
     result: "conquered" (vencemos tudo), "repelled" (vencemos a preparação,
     perdemos a batalha) ou "lost" (castelo perdido).
     A ordem não importa: o site ordena do mais recente para o mais antigo. */
  history: [
    { date: "2026-12-05", opponent: "S1408", result: "conquered" },
    { date: "2026-11-07", opponent: "S1349", result: "conquered" },
    { date: "2026-10-10", opponent: "S1444", result: "conquered" },
    { date: "2026-09-11", opponent: "S1400", result: "repelled" },
    { date: "2026-08-14", opponent: "S1336", result: "repelled" },
    { date: "2026-07-18", opponent: "S1296", result: "conquered" },
    { date: "2026-06-20", opponent: "S1308", result: "conquered" },
    { date: "2026-05-23", opponent: "S1347", result: "repelled" },
    { date: "2026-04-25", opponent: "S1265", result: "conquered" },
    { date: "2026-03-27", opponent: "S1400", result: "repelled" },
    { date: "2026-02-28", opponent: "S1361", result: "lost" },
    { date: "2026-01-31", opponent: "S1454", result: "conquered" }
  ]
};
