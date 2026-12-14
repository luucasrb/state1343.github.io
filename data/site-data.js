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
    nextOpponent: ""                // ex.: "S1408". Vazio = "TBD"
  },

  /* ---------- Bear Trap ---------- */
  bearTrap: {
    knownEventDate: "2026-12-14"    // qualquer dia em que o Bear Trap acontece (UTC).
                                    // A partir dele, o site conta dia sim, dia não.
  },

  /* ---------- Alianças ----------
     discord:       link de convite (vazio = "coming soon")
     bearTrap:      horários do Bear Trap
     foundryBattle: horários da Foundry Battle (opcional)
     foundryNote:   observação da Foundry Battle (opcional)
     canyonClash:   horários do Canyon Clash (opcional)
     canyonNote:    observação do Canyon Clash (opcional)
     Deixe a lista vazia [] ou apague a linha quando não houver horário. */
  alliances: {
    WLF: {
      discord: "https://discord.gg/zJSGh49PJ6",
      bearTrap: ["19:00", "20:00"],
      foundryBattle: ["19:00"],
      foundryNote: "Both legions at the same time",
      canyonClash: ["21:00", "19:00"]
    },
    ESO: {
      discord: "",
      bearTrap: ["19:00", "20:00"]
    },
    GRU: {
      discord: "https://discord.gg/2da8h7X3vV",
      bearTrap: ["19:00", "23:00"],
      foundryBattle: ["19:00"],
      canyonClash: ["19:00"]
    },
    KOR: {
      discord: "",
      bearTrap: ["08:00", "14:00"],
      foundryBattle: ["12:00", "14:00"]
    },
    BAT: {
      discord: "https://discord.gg/yTjTdqGvvV",
      bearTrap: ["19:00", "01:25"],
      foundryBattle: ["02:00"],
      canyonClash: ["02:00"]
    },
    P4F: {
      discord: "",
      bearTrap: []
    },
    BUR: {
      discord: "",
      bearTrap: ["01:00", "14:00"],
      foundryBattle: ["14:00"],
      canyonClash: ["14:00"]
    },
    X43: {
      discord: "https://discord.gg/fGra62Ut4m",
      bearTrap: []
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
  guideInfo: {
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
