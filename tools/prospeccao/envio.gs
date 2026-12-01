/**
 * Envio automático da prospecção de agências, direto do Gmail.
 *
 * Como instalar (uma vez só):
 *   1. Na planilha "Prospecção de agências", abra Extensões > Apps Script.
 *   2. Apague o que estiver lá, cole este arquivo inteiro e salve (Ctrl+S).
 *   3. Volte para a planilha e recarregue a página. Aparece o menu "Prospecção".
 *   4. Prospecção > 1. Enviar teste para mim. O Google pede autorização: Avançado > Acessar (não seguro).
 *      É seguro: o script é seu e só roda na sua conta.
 *   5. Leia os 3 e-mails de teste na sua caixa. Se estiver tudo certo: Prospecção > 2. Ligar envio automático.
 *
 * O que ele faz, de hora em hora, em dias úteis entre 9h e 17h:
 *   - Confere se alguém respondeu (Status vira "Respondeu") ou se o e-mail voltou ("E-mail voltou").
 *   - Manda os e-mails novos das linhas com Status "A enviar", de cima para baixo, até NOVOS_POR_DIA por dia,
 *     espalhados ao longo do dia.
 *   - Manda o follow-up 1 depois de 5 dias úteis sem resposta e o follow-up 2 depois de 10. Depois disso, para.
 *
 * Para tirar uma agência da fila, mude o Status dela para qualquer coisa diferente de "A enviar".
 * Para parar tudo: Prospecção > Desligar envio automático.
 */

const CONFIG = {
  ABA: 'Agências',
  NOVOS_POR_DIA: 20,
  HORA_INICIO: 9,
  HORA_FIM: 17,
  DIAS_FOLLOWUP_1: 5,
  DIAS_FOLLOWUP_2: 10,
  // true: só manda para quem tem "Projeto deles" preenchido (e-mail mais pessoal, resposta melhor)
  SO_COM_PROJETO: false,
  NOME: 'Eduardo Araújo',
  PORTFOLIO: 'https://eduaraujogh.github.io/portfolioedu/',
  WHATSAPP: '(41) 98871-4749',
};

const STATUS = ['A enviar', 'Enviado', 'Follow-up 1', 'Follow-up 2', 'Respondeu', 'Reunião', 'Cliente', 'Sem interesse', 'E-mail voltou'];
const AGUARDANDO = ['Enviado', 'Follow-up 1', 'Follow-up 2'];
const PROVEDORES = /@(gmail|hotmail|outlook|yahoo|live|icloud|uol|bol|terra)\./i;

// ---------- Textos ----------

function assinatura() {
  return `Abraço,\n${CONFIG.NOME}\nPortfólio: ${CONFIG.PORTFOLIO}\nWhatsApp: ${CONFIG.WHATSAPP}\n\n` +
    'Se não fizer sentido para vocês, é só responder "não" que eu não envio mais nada.';
}

function saudacao(a) {
  return a.contato ? `Oi, ${a.contato}, tudo bem?` : 'Oi, pessoal, tudo bem?';
}

function assunto(a) {
  return `${a.nome}: reforço de design sênior quando o time apertar`;
}

function emailInicial(a) {
  const gancho = a.projeto ? `Vi o ${a.projeto} de vocês e curti muito o resultado.\n\n` : '';
  return {
    assunto: assunto(a),
    corpo:
      `${saudacao(a)}\n\n${gancho}` +
      'Sou o Eduardo, designer sênior em Curitiba, com mais de 10 anos em branding, digital e motion. ' +
      'Trabalho como reforço para agências e estúdios: entro no projeto, entrego no padrão da casa e sem precisar de muita mão.\n\n' +
      'Se em algum momento faltar braço em identidade visual, campanha, interface ou animação, me chama. ' +
      'Posso começar com um job pequeno para vocês testarem.\n\n' +
      assinatura(),
  };
}

function followup1(a) {
  return {
    assunto: 'Re: ' + assunto(a),
    corpo:
      `${saudacao(a)}\n\n` +
      'Passando só para trazer minha mensagem de volta para o topo da caixa de entrada. ' +
      'Se tiver algum projeto rodando em que um designer sênior extra ajudaria, consigo entrar rápido e no ritmo de vocês.\n\n' +
      assinatura(),
  };
}

function followup2(a) {
  return {
    assunto: 'Re: ' + assunto(a),
    corpo:
      `${saudacao(a)}\n\n` +
      'Última mensagem, prometo. Se agora não for o momento, sem problema: deixo meu contato aqui para quando a demanda apertar. ' +
      'Freela de última hora, pico de campanha, alguém de férias: é para isso que eu sirvo.\n\n' +
      assinatura(),
  };
}

// ---------- Menu e gatilho ----------

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Prospecção')
    .addItem('1. Enviar teste para mim', 'testar')
    .addItem('2. Ligar envio automático', 'ligar')
    .addSeparator()
    .addItem('Enviar uma rodada agora', 'rodadaManual')
    .addItem('Desligar envio automático', 'desligar')
    .addToUi();
}

function testar() {
  const { linhas } = lerPlanilha();
  const a = linhas.find((l) => l.status === 'A enviar') || linhas[0];
  const eu = Session.getActiveUser().getEmail();
  [emailInicial(a), followup1(a), followup2(a)].forEach((m, i) => {
    GmailApp.sendEmail(eu, `[TESTE ${i + 1}/3] ${m.assunto}`, m.corpo, { name: CONFIG.NOME });
  });
  SpreadsheetApp.getUi().alert(`Mandei 3 e-mails de teste para ${eu}, usando a linha de ${a.nome}. Nada foi enviado para agências.`);
}

function ligar() {
  desligar(true);
  ScriptApp.newTrigger('rodada').timeBased().everyHours(1).create();
  // Inclui o status "E-mail voltou" no menu da coluna Status
  const { sh, col, total } = lerPlanilha();
  if (total > 0) {
    const regra = SpreadsheetApp.newDataValidation().requireValueInList(STATUS, true).setAllowInvalid(true).build();
    sh.getRange(2, col['Status'] + 1, total, 1).setDataValidation(regra);
  }
  SpreadsheetApp.getUi().alert(
    `Envio automático ligado: até ${CONFIG.NOVOS_POR_DIA} e-mails novos por dia útil, entre ${CONFIG.HORA_INICIO}h e ${CONFIG.HORA_FIM}h, mais os follow-ups.`
  );
}

function desligar(silencioso) {
  ScriptApp.getProjectTriggers()
    .filter((t) => t.getHandlerFunction() === 'rodada')
    .forEach((t) => ScriptApp.deleteTrigger(t));
  if (silencioso !== true) SpreadsheetApp.getUi().alert('Envio automático desligado.');
}

function rodadaManual() {
  const n = rodada(null);
  SpreadsheetApp.getUi().alert(`Rodada feita: ${n} e-mail(s) enviado(s).`);
}

// ---------- Rodada ----------

function rodada(e) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return 0;
  try {
    const { sh, col, linhas, tz } = lerPlanilha();
    const agora = new Date();
    const diaSemana = Number(Utilities.formatDate(agora, tz, 'u')); // 1 = segunda, 7 = domingo
    const hora = Number(Utilities.formatDate(agora, tz, 'H'));
    // Pelo gatilho, só em dias úteis e no horário comercial. Pelo menu, roda na hora.
    if (e && (diaSemana > 5 || hora < CONFIG.HORA_INICIO || hora >= CONFIG.HORA_FIM)) return 0;

    const marcar = (l, campo, valor) => sh.getRange(l.linha, col[campo] + 1).setValue(valor);
    const hoje = Utilities.formatDate(agora, tz, 'yyyy-MM-dd');
    let enviados = 0;
    let cotaGmail = MailApp.getRemainingDailyQuota() - 5;

    // 1. Respostas e e-mails que voltaram
    linhas.filter((l) => AGUARDANDO.includes(l.status) && l.enviadoEm).forEach((l) => {
      const desde = Utilities.formatDate(l.enviadoEm, tz, 'yyyy/MM/dd');
      const remetente = PROVEDORES.test(l.email) ? l.email : l.email.split('@')[1];
      if (GmailApp.search(`from:(${remetente}) after:${desde}`, 0, 1).length) {
        l.status = 'Respondeu';
        marcar(l, 'Status', l.status);
      } else if (GmailApp.search(`from:(mailer-daemon OR postmaster) "${l.email}" after:${desde}`, 0, 1).length) {
        l.status = 'E-mail voltou';
        marcar(l, 'Status', l.status);
      }
    });

    // 2. Follow-ups
    linhas.forEach((l) => {
      if (!l.enviadoEm || cotaGmail <= 0) return;
      const dias = diasUteis(l.enviadoEm, agora);
      let msg = null;
      let novo = null;
      if (l.status === 'Enviado' && dias >= CONFIG.DIAS_FOLLOWUP_1) {
        msg = followup1(l);
        novo = 'Follow-up 1';
      } else if (l.status === 'Follow-up 1' && dias >= CONFIG.DIAS_FOLLOWUP_2) {
        msg = followup2(l);
        novo = 'Follow-up 2';
      }
      if (!msg) return;
      enviar(l, msg);
      l.status = novo;
      marcar(l, 'Status', novo);
      cotaGmail--;
      enviados++;
    });

    // 3. E-mails novos, espalhados ao longo do dia
    const jaHoje = linhas.filter((l) => l.enviadoEm && Utilities.formatDate(l.enviadoEm, tz, 'yyyy-MM-dd') === hoje).length;
    const restanteDia = CONFIG.NOVOS_POR_DIA - jaHoje;
    const horasRestantes = Math.max(1, CONFIG.HORA_FIM - hora);
    let cota = Math.min(e ? Math.ceil(restanteDia / horasRestantes) : restanteDia, cotaGmail);
    for (const l of linhas) {
      if (cota <= 0) break;
      if (l.status !== 'A enviar' || !l.email) continue;
      if (CONFIG.SO_COM_PROJETO && !l.projeto) continue;
      enviar(l, emailInicial(l));
      marcar(l, 'Status', 'Enviado');
      marcar(l, 'Enviado em', agora);
      cota--;
      enviados++;
      Utilities.sleep(3000 + Math.random() * 7000);
    }
    return enviados;
  } finally {
    lock.releaseLock();
  }
}

function enviar(l, m) {
  GmailApp.sendEmail(l.email, m.assunto, m.corpo, { name: CONFIG.NOME });
}

// ---------- Planilha ----------

function lerPlanilha() {
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName(CONFIG.ABA);
  const dados = sh.getDataRange().getValues();
  const col = {};
  dados[0].forEach((h, i) => (col[String(h).trim()] = i));
  ['Agência', 'E-mail', 'Contato', 'Projeto deles', 'Status', 'Enviado em'].forEach((c) => {
    if (!(c in col)) throw new Error(`Não achei a coluna "${c}" na aba ${CONFIG.ABA}.`);
  });
  const linhas = dados.slice(1).map((r, i) => ({
    linha: i + 2,
    nome: nomeCurto(String(r[col['Agência']])),
    email: String(r[col['E-mail']]).trim(),
    contato: String(r[col['Contato']]).trim(),
    projeto: String(r[col['Projeto deles']]).trim(),
    status: String(r[col['Status']]).trim(),
    enviadoEm: r[col['Enviado em']] instanceof Date ? r[col['Enviado em']] : null,
  }));
  return { sh, col, linhas, total: linhas.length, tz: ss.getSpreadsheetTimeZone() };
}

// "AllQ Agência de Marketing Digital" vira "AllQ"; "Hera Visual Comunicação e Publicidade" vira "Hera Visual"
function nomeCurto(n) {
  let s = n.replace(/\s+[-–|]\s+.*$/, '').trim();
  s = s.replace(/^ag[êe]ncia\s+(digital\s+)?/i, '');
  const sufixo = /\s+(e\s+)?(ag[êe]ncia|de|marketing|publicidade|comunica[çc][ãa]o|propaganda|digital)$/i;
  while (sufixo.test(s)) s = s.replace(sufixo, '');
  return s.trim() || n;
}

// Dias úteis entre duas datas (não conta sábado e domingo)
function diasUteis(de, ate) {
  const d = new Date(de.getFullYear(), de.getMonth(), de.getDate());
  const fim = new Date(ate.getFullYear(), ate.getMonth(), ate.getDate());
  let n = 0;
  while (d < fim) {
    d.setDate(d.getDate() + 1);
    const w = d.getDay();
    if (w !== 0 && w !== 6) n++;
  }
  return n;
}
