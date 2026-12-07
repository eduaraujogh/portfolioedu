/**
 * Automated outreach to US agencies, sent from Gmail. English version of envio.gs.
 *
 * Use it in a SEPARATE spreadsheet ("Prospecção EUA"), with its own Apps Script project, so it never touches the
 * Brazilian sheet. Both scripts share the same Gmail daily quota (about 100 recipients/day on a regular Gmail account).
 *
 * Setup (once):
 *   1. Import prospeccao_agencias_us.xlsx into Google Sheets. The tab must be called "Agencies".
 *   2. File > Settings > Time zone: (GMT-05:00) New York. The send window below is in that time zone.
 *   3. Extensions > Apps Script: paste this whole file, save, reload the sheet. The menu "Outreach" appears.
 *   4. Outreach > 1. Send test to me. Read the 3 test emails. If all good: Outreach > 2. Turn on automatic sending.
 *
 * Every hour, Mon to Fri, between 9am and 5pm New York time (11h to 19h in Brasília), starting on DATA_INICIO:
 *   - Checks for replies (Status becomes "Replied") and bounces ("Bounced").
 *   - Sends new emails to rows with Status "To send", top to bottom, up to NOVOS_POR_DIA per day, spread through the day.
 *   - Follow-up 1 after 5 business days without a reply, follow-up 2 after 10. Then it stops.
 *
 * To skip an agency, change its Status to anything other than "To send".
 */

const CONFIG = {
  ABA: 'Agencies',
  NOVOS_POR_DIA: 15,
  HORA_INICIO: 9,
  HORA_FIM: 17,
  DIAS_FOLLOWUP_1: 5,
  DIAS_FOLLOWUP_2: 10,
  // Nothing goes out before this date (year-month-day): US agencies are mostly off between mid-December and New Year
  DATA_INICIO: '2027-01-05',
  NOME: 'Eduardo Araújo',
  PORTFOLIO: 'https://eduaraujogh.github.io/portfolioedu/en/portfolio/',
  BOTAO: false,
  WHATSAPP: '+55 41 98871-4749',
  // US law (CAN-SPAM) asks commercial emails to carry a postal address. Fill in, e.g. "Rua ..., Curitiba, PR, Brazil"
  ENDERECO: '',
  GIF: 'https://eduaraujogh.github.io/portfolioedu/email/capas.gif',
  FOTO: 'https://eduaraujogh.github.io/portfolioedu/email/eduardo.jpg',
};

const STATUS = ['To send', 'Sent', 'Follow-up 1', 'Follow-up 2', 'Replied', 'Meeting', 'Client', 'Not interested', 'Bounced'];
const AGUARDANDO = ['Sent', 'Follow-up 1', 'Follow-up 2'];
const PROVEDORES = /@(gmail|hotmail|outlook|yahoo|live|icloud|aol|me)\./i;

// ---------- Texts ----------

function assinatura() {
  return '[[ASSINATURA]]';
}

function rodape() {
  return 'If this isn\'t relevant, just reply "no" and I won\'t email again.' + (CONFIG.ENDERECO ? ` · ${CONFIG.ENDERECO}` : '');
}

function assinaturaTexto() {
  return `Best,\n${CONFIG.NOME}\nSenior Designer · Brand, UX/UI, campaigns and motion\nPortfolio: ${CONFIG.PORTFOLIO}\n\n` + rodape();
}

function assinaturaHtml(temFoto) {
  const link = 'color:#121211;font-weight:bold;text-decoration:underline';
  const foto = temFoto
    ? '<td style="padding:0 14px 0 0;vertical-align:middle"><img src="cid:foto" width="60" height="60" alt="" ' +
      'style="display:block;width:60px;height:60px;border-radius:50%;border:0"></td>'
    : '';
  return (
    'Best,<br><br>' +
    '<table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;font-family:Arial,Helvetica,sans-serif;color:#121211">' +
    `<tr>${foto}<td style="vertical-align:middle">` +
    `<div style="font-size:15px;line-height:20px;font-weight:bold">${CONFIG.NOME}</div>` +
    '<div style="font-size:13px;line-height:18px;color:#6b6a66">Senior Designer · Brand, UX/UI, campaigns and motion</div>' +
    '<div style="font-size:13px;line-height:18px;padding-top:6px">' +
    `<a href="${CONFIG.PORTFOLIO}" style="${link}">View portfolio</a>&nbsp;&nbsp;|&nbsp;&nbsp;` +
    `<a href="https://wa.me/${CONFIG.WHATSAPP.replace(/\D/g, '')}" style="${link}">WhatsApp</a>` +
    '</div></td></tr></table><br>' +
    `<div style="font-size:11px;line-height:16px;color:#8a8984">${rodape()}</div>`
  );
}

function saudacao(a) {
  return a.contato ? `Hi ${a.contato},` : 'Hi there,';
}

// Follow-ups reuse the same subject, with "Re:", in the same thread
function assunto(a) {
  return `Design support for ${a.nome}`;
}

function emailInicial(a) {
  return {
    assunto: assunto(a),
    corpo:
      `${saudacao(a)}\n\n` +
      "I'm Eduardo Araújo, a senior designer based in Brazil. I work on brand identity, UX/UI for digital products, " +
      'websites, campaigns and motion design.\n\n' +
      "I'm building a small network of agency partners in the US and wanted to share my work. I can help with one-off " +
      'requests, lead full projects, or work white label as an extension of your team. My working hours overlap with ' +
      'US business hours, so we can work within the same day.\n\n' +
      '[[PORTFOLIO]]\n\n[[GIF]]' +
      'Would a 15-minute call this week or next make sense?\n\n' +
      assinatura(),
  };
}

function followup1(a) {
  return {
    assunto: 'Re: ' + assunto(a),
    corpo:
      `${saudacao(a)}\n\n` +
      'Following up on my last note. Besides brand and campaigns, I also design interfaces and digital products. ' +
      'In a recent project, I worked with a product team to redesign the account opening flow for businesses: ' +
      'a process that took up to 7 days now takes 2 minutes.\n\n' +
      "If a project with a digital side comes up and your team is at capacity, I'd be glad to help.\n\n" +
      'Worth a quick 15-minute chat?\n\n' +
      assinatura(),
  };
}

function followup2(a) {
  return {
    assunto: 'Re: ' + assunto(a),
    corpo:
      `${saudacao(a)}\n\n` +
      "This is my last note. If now isn't the right time, no problem: keep my contact for the next workload peak, " +
      'tight deadline or week when someone on the team is out.\n\n' +
      `And if someone else at ${a.nome} handles freelancers, could you point me to them?\n\n` +
      assinatura(),
  };
}

// ---------- Menu e gatilho ----------

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Outreach')
        .addItem('1. Send test to me', 'testar')
    .addItem('2. Turn on automatic sending', 'ligar')
    .addSeparator()
    .addItem('Send one round now', 'rodadaManual')
    .addItem('Turn off automatic sending', 'desligar')
    .addToUi();
}

function testar() {
  const { linhas } = lerPlanilha();
  const a = linhas.find((l) => l.status === 'To send') || linhas[0];
  const eu = Session.getActiveUser().getEmail();
  [emailInicial(a), followup1(a), followup2(a)].forEach((m, i) => {
    enviarPara(eu, `[TEST ${i + 1}/3] ${m.assunto}`, m.corpo);
  });
  SpreadsheetApp.getUi().alert(`Sent 3 test emails to ${eu}, using the row for ${a.nome}. Nothing went to any agency.`);
}

function ligar() {
  desligar(true);
  ScriptApp.newTrigger('rodada').timeBased().everyHours(1).create();
  const { sh, col, total } = lerPlanilha();
  if (total > 0) {
    const regra = SpreadsheetApp.newDataValidation().requireValueInList(STATUS, true).setAllowInvalid(true).build();
    sh.getRange(2, col['Status'] + 1, total, 1).setDataValidation(regra);
  }
  SpreadsheetApp.getUi().alert(
    `Automatic sending is on: up to ${CONFIG.NOVOS_POR_DIA} new emails per business day, ${CONFIG.HORA_INICIO}h to ${CONFIG.HORA_FIM}h (sheet time zone), starting ${CONFIG.DATA_INICIO}, plus follow-ups.`
  );
}

function desligar(silencioso) {
  ScriptApp.getProjectTriggers()
    .filter((t) => t.getHandlerFunction() === 'rodada')
    .forEach((t) => ScriptApp.deleteTrigger(t));
  if (silencioso !== true) SpreadsheetApp.getUi().alert('Automatic sending is off.');
}

function rodadaManual() {
  const n = rodada(null);
  SpreadsheetApp.getUi().alert(`Round done: ${n} email(s) sent.`);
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
    if (e && Utilities.formatDate(agora, tz, 'yyyy-MM-dd') < CONFIG.DATA_INICIO) return 0;

    const marcar = (l, campo, valor) => sh.getRange(l.linha, col[campo] + 1).setValue(valor);
    const hoje = Utilities.formatDate(agora, tz, 'yyyy-MM-dd');
    let enviados = 0;
    let cotaGmail = MailApp.getRemainingDailyQuota() - 5;

    // 1. Respostas e e-mails que voltaram
    linhas.filter((l) => AGUARDANDO.includes(l.status) && l.enviadoEm).forEach((l) => {
      const desde = Utilities.formatDate(l.enviadoEm, tz, 'yyyy/MM/dd');
      const remetente = PROVEDORES.test(l.email) ? l.email : l.email.split('@')[1];
      if (GmailApp.search(`from:(${remetente}) after:${desde}`, 0, 1).length) {
        l.status = 'Replied';
        marcar(l, 'Status', l.status);
      } else if (GmailApp.search(`from:(mailer-daemon OR postmaster) "${l.email}" after:${desde}`, 0, 1).length) {
        l.status = 'Bounced';
        marcar(l, 'Status', l.status);
      }
    });

    // 2. Follow-ups
    linhas.forEach((l) => {
      if (!l.enviadoEm || cotaGmail <= 0) return;
      const dias = diasUteis(l.enviadoEm, agora);
      let msg = null;
      let novo = null;
      if (l.status === 'Sent' && dias >= CONFIG.DIAS_FOLLOWUP_1) {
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
      if (l.status !== 'To send' || !l.email) continue;
      enviar(l, emailInicial(l));
      marcar(l, 'Status', 'Sent');
      marcar(l, 'Sent on', agora);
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
  enviarPara(l.email, m.assunto, m.corpo);
}

// Vai sempre em duas versões: texto puro e HTML (assinatura com foto e, no primeiro e-mail, o GIF das capas)
function enviarPara(para, assuntoEmail, corpo) {
  const opcoes = { name: CONFIG.NOME };
  const texto = corpo.replace('[[PORTFOLIO]]', `Portfolio: ${CONFIG.PORTFOLIO}`).replace('[[GIF]]', '').replace('[[ASSINATURA]]', assinaturaTexto());
  const imagens = {};
  const foto = imagem('foto', CONFIG.FOTO);
  if (foto) imagens.foto = foto;
  let html = paraHtml(corpo).replace('[[ASSINATURA]]', assinaturaHtml(!!foto)).replace('[[PORTFOLIO]]', portfolioHtml());
  const gif = corpo.indexOf('[[GIF]]') !== -1 ? imagem('capas', CONFIG.GIF) : null;
  html = html.replace(
    '[[GIF]]',
    gif
      ? `<a href="${CONFIG.PORTFOLIO}"><img src="cid:capas" width="440" ` +
          'alt="Recent work: Riverside, Sabores de Curitiba, Fense, Thalles and more" ' +
          'style="display:block;width:440px;max-width:100%;height:auto;border:0;border-radius:6px"></a><br>'
      : ''
  );
  opcoes.htmlBody = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.55;color:#222">${html}</div>`;
  if (gif) imagens.capas = gif;
  if (Object.keys(imagens).length) opcoes.inlineImages = imagens;
  GmailApp.sendEmail(para, assuntoEmail, texto, opcoes);
}

// No HTML, o link do portfólio vira um botão (BOTAO: true) ou um link com texto, sem o endereço aparecendo
function portfolioHtml() {
  if (CONFIG.BOTAO) {
    return '<table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse"><tr>' +
      '<td bgcolor="#121211" style="border-radius:6px">' +
      `<a href="${CONFIG.PORTFOLIO}" style="display:inline-block;padding:11px 22px;font-family:Arial,Helvetica,sans-serif;` +
      'font-size:14px;font-weight:bold;color:#ffffff;text-decoration:none;border-radius:6px">View my portfolio</a>' +
      '</td></tr></table>';
  }
  return `<a href="${CONFIG.PORTFOLIO}" style="color:#121211;font-weight:bold">View my portfolio →</a>`;
}

function paraHtml(t) {
  return t
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" style="color:#121211">$1</a>')
    .replace(/\n/g, '<br>');
}

// Baixa as imagens do site uma vez por execução; se o site estiver fora, o e-mail sai sem elas
const cacheImagens = {};
function imagem(nome, url) {
  if (!url) return null;
  if (!(nome in cacheImagens)) {
    try {
      cacheImagens[nome] = UrlFetchApp.fetch(url).getBlob().setName(url.split('/').pop());
    } catch (err) {
      cacheImagens[nome] = null;
    }
  }
  return cacheImagens[nome];
}

// ---------- Planilha ----------

function lerPlanilha() {
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName(CONFIG.ABA);
  const dados = sh.getDataRange().getValues();
  const col = {};
  dados[0].forEach((h, i) => (col[String(h).trim()] = i));
  ['Agency', 'Email', 'Contact', 'Their project', 'Status', 'Sent on'].forEach((c) => {
    if (!(c in col)) throw new Error(`Column "${c}" not found in tab ${CONFIG.ABA}.`);
  });
  const linhas = dados.slice(1).map((r, i) => ({
    linha: i + 2,
    nome: nomeCurto(String(r[col['Agency']])),
    email: String(r[col['Email']]).trim(),
    contato: String(r[col['Contact']]).trim(),
    projeto: String(r[col['Their project']]).trim(),
    status: String(r[col['Status']]).trim(),
    enviadoEm: r[col['Sent on']] instanceof Date ? r[col['Sent on']] : null,
    obs: 'Notes' in col ? String(r[col['Notes']]).trim() : '',
  }));
  return { sh, col, linhas, total: linhas.length, tz: ss.getSpreadsheetTimeZone() };
}

// "Envoy Chicago (formerly Leviathan)" becomes "Envoy Chicago"
function nomeCurto(n) {
  return n.replace(/\s*\(.*\)\s*$/, '').replace(/\s+[-–|]\s+.*$/, '').trim() || n;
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
