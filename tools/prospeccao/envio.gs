/**
 * Envio automático da prospecção de agências, direto do Gmail.
 *
 * Envia pela própria conta do Gmail em que o script está instalado. Para mandar com o endereço da Slowexe,
 * preencha REMETENTE abaixo e siga o passo a passo no fim deste arquivo.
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
 *   - Manda o follow-up 1 depois de 5 dias úteis sem resposta e o follow-up 2 depois de 10.
 *   - A partir de DATA_RETOMADA (fim de janeiro), manda um último e-mail, em fio novo, para quem não respondeu.
 *   - Teste A/B: metade recebe o assunto A, metade o C. A versão fica anotada em Observações.
 *
 * Para tirar uma agência da fila, mude o Status dela para qualquer coisa diferente de "A enviar".
 * Para parar tudo: Prospecção > Desligar envio automático.
 */

const CONFIG = {
  ABA: 'Agências',
  // Vazio: envia pelo próprio Gmail. Para usar a Slowexe: 'eduardo.araujo@slowx.com' (veja o fim do arquivo)
  REMETENTE: '',
  ESTUDIO: 'Slowexe',
  // Se trocar para o endereço da Slowexe, comece com 10 por dia na primeira semana
  NOVOS_POR_DIA: 20,
  HORA_INICIO: 9,
  HORA_FIM: 17,
  DIAS_FOLLOWUP_1: 5,
  DIAS_FOLLOWUP_2: 10,
  // Quem não respondeu aos 3 primeiros recebe o e-mail de retomada a partir desta data (ano-mês-dia)
  DATA_RETOMADA: '2027-01-26',
  // true: só manda para quem tem "Projeto deles" preenchido (e-mail mais pessoal, resposta melhor)
  SO_COM_PROJETO: false,
  NOME: 'Eduardo Araújo',
  PORTFOLIO: 'https://eduaraujogh.github.io/portfolioedu/portfolio/',
  WHATSAPP: '(41) 98871-4749',
};

const STATUS = ['A enviar', 'Enviado', 'Follow-up 1', 'Follow-up 2', 'Retomada', 'Respondeu', 'Reunião', 'Cliente', 'Sem interesse', 'E-mail voltou'];
const AGUARDANDO = ['Enviado', 'Follow-up 1', 'Follow-up 2', 'Retomada'];
const PROVEDORES = /@(gmail|hotmail|outlook|yahoo|live|icloud|uol|bol|terra)\./i;

// ---------- Textos ----------

function assinatura() {
  return `Abraço,\n${CONFIG.NOME}\nDesigner sênior · ${CONFIG.ESTUDIO}\nWhatsApp: ${CONFIG.WHATSAPP}\n\n` +
    'Se não fizer sentido para vocês, é só responder "não" que eu não envio mais nada.';
}

function saudacao(a) {
  return a.contato ? `Oi, ${a.contato}, tudo bem?` : 'Oi, pessoal, tudo bem?';
}

// Teste A/B de assunto: metade das agências recebe cada versão. Vai pelo e-mail (e não pela linha)
// para continuar igual mesmo se a planilha for reordenada; os follow-ups repetem o mesmo assunto.
function variante(a) {
  let n = 0;
  for (const c of a.email.toLowerCase()) n += c.charCodeAt(0);
  return n % 2 === 0 ? 'A' : 'C';
}

function assunto(a) {
  return variante(a) === 'A'
    ? `${a.nome} + um designer sênior white label`
    : 'Parceiro de design para quando o time apertar';
}

function emailInicial(a) {
  const gancho = a.projeto ? `Vi o ${a.projeto} de vocês e curti muito o resultado.\n\n` : '';
  return {
    assunto: assunto(a),
    corpo:
      `${saudacao(a)}\n\n${gancho}` +
      `Sou o Eduardo Araújo, designer sênior em Curitiba. Toco a ${CONFIG.ESTUDIO}, um estúdio de design e tecnologia, ` +
      'e trabalho como parceiro de produção para agências: identidade visual, campanha, interface e motion, em white label. ' +
      'O cliente é de vocês: eu entro no projeto, sigo o padrão da casa e entrego.\n\n' +
      `Meu portfólio, com marca, campanha, interface e motion:\n${CONFIG.PORTFOLIO}\n\n` +
      'Se fizer sentido, separo os trabalhos mais próximos do que vocês fazem. Posso mandar?\n\n' +
      assinatura(),
  };
}

function followup1(a) {
  return {
    assunto: 'Re: ' + assunto(a),
    corpo:
      `${saudacao(a)}\n\n` +
      'Complementando a mensagem de cima: além de marca, também faço interface e produto digital. ' +
      'Num projeto recente, redesenhei com o time de produto um cadastro de parceiros que levava até 7 dias ' +
      'e passou a levar cerca de 2 minutos.\n\n' +
      'Quando um job de vocês tiver essa parte digital e o time estiver cheio, posso assumir essa entrega inteira, sem aparecer para o cliente.\n\n' +
      'Vale uma conversa rápida de 15 minutos, sem compromisso?\n\n' +
      assinatura(),
  };
}

function followup2(a) {
  return {
    assunto: 'Re: ' + assunto(a),
    corpo:
      `${a.contato ? `Oi, ${a.contato},` : 'Oi, pessoal,'}\n\n` +
      'Última mensagem, prometo. Se agora não for o momento, sem problema: fica meu contato para quando a demanda apertar. ' +
      'Pico de campanha, prazo curto, alguém de férias: é exatamente aí que eu entro.\n\n' +
      'E se fizer mais sentido falar com outra pessoa daí, você me indica quem?\n\n' +
      assinatura(),
  };
}

// Novo fio, só para quem não respondeu aos 3 primeiros
function retomada(a) {
  return {
    assunto: `Começo de ano na ${a.nome}`,
    corpo:
      `${saudacao(a)}\n\n` +
      'Voltando depois das festas: começo de ano costuma encher de rebranding e planejamento de campanha. ' +
      'Se vocês forem precisar de reforço em marca, interface ou motion, minha agenda de fevereiro ainda está aberta.\n\n' +
      `Portfólio: ${CONFIG.PORTFOLIO}\n\n` +
      'Posso mandar alguns trabalhos para vocês terem como referência?\n\n' +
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

// Confere se o endereço da Slowexe já está liberado como remetente no Gmail
function conferirRemetente() {
  if (!CONFIG.REMETENTE) return;
  if (GmailApp.getAliases().indexOf(CONFIG.REMETENTE) === -1) {
    throw new Error(
      `O Gmail ainda não pode enviar como ${CONFIG.REMETENTE}. Configure em Gmail > Configurações > ` +
        'Contas e importação > Enviar e-mail como (passo a passo no fim do script) e tente de novo.'
    );
  }
}

function testar() {
  conferirRemetente();
  const { linhas } = lerPlanilha();
  const a = linhas.find((l) => l.status === 'A enviar') || linhas[0];
  const eu = Session.getActiveUser().getEmail();
  [emailInicial(a), followup1(a), followup2(a), retomada(a)].forEach((m, i) => {
    GmailApp.sendEmail(eu, `[TESTE ${i + 1}/4] ${m.assunto}`, m.corpo, opcoesEnvio());
  });
  SpreadsheetApp.getUi().alert(`Mandei 4 e-mails de teste para ${eu}, usando a linha de ${a.nome}. Nada foi enviado para agências.`);
}

function ligar() {
  conferirRemetente();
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
    conferirRemetente();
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
      } else if (l.status === 'Follow-up 2' && hoje >= CONFIG.DATA_RETOMADA) {
        msg = retomada(l);
        novo = 'Retomada';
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
      if ('Observações' in col) marcar(l, 'Observações', ('Assunto ' + variante(l) + ' ' + l.obs).trim());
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
  GmailApp.sendEmail(l.email, m.assunto, m.corpo, opcoesEnvio());
}

function opcoesEnvio() {
  return CONFIG.REMETENTE ? { name: CONFIG.NOME, from: CONFIG.REMETENTE } : { name: CONFIG.NOME };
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
    obs: 'Observações' in col ? String(r[col['Observações']]).trim() : '',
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

/*
 * Opcional. Passo a passo para enviar com o endereço da Slowexe (Hostinger)
 * Depois de configurar, preencha REMETENTE no topo do arquivo.
 *
 * A. Mandar as respostas para o Gmail (para o script saber quem respondeu)
 *    hPanel da Hostinger > E-mails > slowx.com > Encaminhamentos (Forwarders) >
 *    encaminhar eduardo.araujo@slowx.com para o seu Gmail, mantendo uma cópia na caixa da Hostinger.
 *
 * B. Liberar o endereço da Slowexe como remetente no Gmail
 *    Gmail > engrenagem > Ver todas as configurações > Contas e importação > Enviar e-mail como >
 *    Adicionar outro endereço de e-mail:
 *      Nome: Eduardo Araújo
 *      E-mail: eduardo.araujo@slowx.com
 *      Desmarque "Tratar como alias"
 *    Próxima etapa:
 *      Servidor SMTP: smtp.hostinger.com   Porta: 465
 *      Usuário: eduardo.araujo@slowx.com (o endereço completo)
 *      Senha: a senha dessa caixa de e-mail na Hostinger
 *      Conexão segura usando SSL
 *    O Gmail manda um código de confirmação para a caixa da Slowexe (chega pelo encaminhamento do passo A
 *    ou no webmail da Hostinger). Cole o código e pronto.
 *
 * C. Conferir se o domínio está autenticado (evita cair no spam)
 *    hPanel > E-mails > slowx.com: a Hostinger mostra se SPF, DKIM e DMARC estão ok.
 *    Se algum estiver pendente, use o botão de configurar automaticamente que aparece ali.
 */
