/**
 * Envio automático da prospecção de agências, direto do Gmail.
 *
 * Envia pela própria conta do Gmail em que o script está instalado.
 *
 * Como instalar (uma vez só):
 *   1. Na planilha "Prospecção de agências", abra Extensões > Apps Script.
 *   2. Apague o que estiver lá, cole este arquivo inteiro e salve (Ctrl+S).
 *   3. Volte para a planilha e recarregue a página. Aparece o menu "Prospecção".
 *   4. Prospecção > 1. Enviar teste para mim. O Google pede autorização: Avançado > Acessar (não seguro).
 *      É seguro: o script é seu e só roda na sua conta.
 *   5. Leia os 4 e-mails de teste na sua caixa. Se estiver tudo certo: Prospecção > 2. Ligar envio automático.
 *
 * O que ele faz, de hora em hora, em dias úteis entre 9h e 17h:
 *   - Confere se alguém respondeu (Status vira "Respondeu") ou se o e-mail voltou ("E-mail voltou").
 *   - Manda os e-mails novos das linhas com Status "A enviar", de cima para baixo, até NOVOS_POR_DIA por dia,
 *     espalhados ao longo do dia.
 *   - Manda o follow-up 1 depois de 5 dias úteis sem resposta e o follow-up 2 depois de 10.
 *   - A partir de DATA_RETOMADA (fim de janeiro), manda um último e-mail, em fio novo, para quem não respondeu.
 *
 * Para tirar uma agência da fila, mude o Status dela para qualquer coisa diferente de "A enviar".
 * Para parar tudo: Prospecção > Desligar envio automático.
 */

const CONFIG = {
  ABA: 'Agências',
  // O Gmail comum aceita ~100 destinatários por dia, somando novos e follow-ups (e o script dos EUA, se estiver ligado).
  // Os follow-ups saem primeiro; os novos usam o que sobrar da cota.
  NOVOS_POR_DIA: 40,
  HORA_INICIO: 9,
  HORA_FIM: 17,
  DIAS_FOLLOWUP_1: 5,
  DIAS_FOLLOWUP_2: 10,
  // Quem não respondeu aos 3 primeiros recebe o e-mail de retomada a partir desta data (ano-mês-dia)
  DATA_RETOMADA: '2027-01-26',
  NOME: 'Eduardo Araújo',
  PORTFOLIO: 'https://eduaraujogh.github.io/portfolioedu/portfolio/',
  // true: link do portfólio como botão escuro; false: link com o texto "Ver meu portfólio →"
  BOTAO: false,
  WHATSAPP: '(41) 98871-4749',
  LINKEDIN: 'https://www.linkedin.com/in/eduardo-ara%C3%BAjo-95a349165/',
  // GIF decorativo (trechos do showreel) no primeiro e-mail, abaixo do link do portfólio (vazio para não usar)
  GIF: 'https://eduaraujogh.github.io/portfolioedu/email/capas.gif',
  // Foto da assinatura (vazio para assinatura sem foto)
  FOTO: 'https://eduaraujogh.github.io/portfolioedu/email/eduardo.jpg',
};

const STATUS = ['A enviar', 'Enviado', 'Follow-up 1', 'Follow-up 2', 'Retomada', 'Respondeu', 'Reunião', 'Cliente', 'Sem interesse', 'E-mail voltou'];
const AGUARDANDO = ['Enviado', 'Follow-up 1', 'Follow-up 2', 'Retomada'];
const PROVEDORES = /@(gmail|hotmail|outlook|yahoo|live|icloud|uol|bol|terra)\./i;

// ---------- Textos ----------

// Marcador trocado pela assinatura em texto puro ou em HTML (com foto) na hora do envio
function assinatura() {
  return '[[ASSINATURA]]';
}

function assinaturaTexto() {
  return `Abraço,\n${CONFIG.NOME}\nDesigner sênior\n${CONFIG.PORTFOLIO}\nWhatsApp: ${CONFIG.WHATSAPP}\n\n` +
    'Se não fizer sentido para vocês, é só responder "não" que eu não envio mais nada.';
}

function assinaturaHtml(temFoto) {
  const link = 'color:#121211;font-weight:bold;text-decoration:none';
  const foto = temFoto
    ? '<td style="padding:0 14px 0 0;vertical-align:middle"><img src="cid:foto" width="64" height="64" alt="" ' +
      'style="display:block;width:64px;height:64px;border-radius:50%;border:0"></td>'
    : '';
  return (
    'Abraço,<br><br>' +
    '<table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;font-family:Arial,Helvetica,sans-serif;color:#121211">' +
    `<tr>${foto}<td style="padding:2px 0 2px 14px;border-left:2px solid #121211;vertical-align:middle">` +
    `<div style="font-size:15px;line-height:20px;font-weight:bold">${CONFIG.NOME}</div>` +
    `<div style="font-size:13px;line-height:18px;color:#6b6a66">Designer sênior</div>` +
    '<div style="font-size:13px;line-height:18px;padding-top:6px">' +
    `<a href="${CONFIG.PORTFOLIO}" style="${link}">Portfólio</a>&nbsp;&nbsp;·&nbsp;&nbsp;` +
    `<a href="${CONFIG.LINKEDIN}" style="${link}">LinkedIn</a>&nbsp;&nbsp;·&nbsp;&nbsp;` +
    `<a href="https://wa.me/${CONFIG.WHATSAPP.replace(/\D/g, '').replace(/^/, '55')}" style="${link}">WhatsApp ${CONFIG.WHATSAPP}</a>` +
    '</div><div style="font-size:12px;line-height:18px;color:#8a8984">Curitiba, PR</div>' +
    '</td></tr></table><br>' +
    '<div style="font-size:11px;line-height:16px;color:#8a8984">Se não fizer sentido para vocês, é só responder "não" que eu não envio mais nada.</div>'
  );
}

function saudacao(a) {
  return a.contato ? `Oi, ${a.contato}, tudo bem?` : 'Oi, pessoal, tudo bem?';
}

// Os follow-ups repetem o mesmo assunto, com "Re:", no mesmo fio
function assunto(a) {
  return 'Apresentação | parceria em design';
}

function emailInicial(a) {
  return {
    assunto: assunto(a),
    corpo:
      `${saudacao(a)}\n\n` +
      'Sou o Eduardo Araújo, designer sênior em Curitiba. Trabalho com identidade visual, campanhas, sites, interfaces e motion.\n\n' +
      'Estou ampliando minha rede de parcerias com agências e queria apresentar meu trabalho. Posso apoiar demandas pontuais, ' +
      'conduzir projetos completos ou entrar como parceiro de produção no modelo white label.\n\n' +
      '[[PORTFOLIO]]\n\n[[GIF]]' +
      'Faz sentido a gente conversar por 15 minutos nesta ou na próxima semana?\n\n' +
      assinatura(),
  };
}

function followup1(a) {
  return {
    assunto: 'Re: ' + assunto(a),
    corpo:
      `${saudacao(a)}\n\n` +
      'Retomando minha mensagem anterior. Além de marca e campanhas, também atuo em interface e produto digital. ' +
      'Em um projeto recente, redesenhei com o time de produto o onboarding de abertura de conta para empresas: ' +
      'um processo que levava até 7 dias passou a ser concluído em 2 minutos.\n\n' +
      'Se surgir uma demanda com essa frente digital e o time de vocês estiver com a agenda cheia, posso apoiar.\n\n' +
      'Faz sentido a gente conversar por 15 minutos?\n\n' +
      assinatura(),
  };
}

function followup2(a) {
  return {
    assunto: 'Re: ' + assunto(a),
    corpo:
      `${saudacao(a)}\n\n` +
      'Esta é minha última mensagem por aqui. Se agora não for o momento, sem problema: fica meu contato para quando ' +
      'surgir um pico de demanda, um prazo apertado ou alguém do time de férias.\n\n' +
      'E, se fizer mais sentido falar com outra pessoa da agência, vocês poderiam me indicar quem?\n\n' +
      assinatura(),
  };
}

// Novo fio, só para quem não respondeu aos 3 primeiros
function retomada(a) {
  return {
    assunto: 'Agenda de fevereiro | parceria em design',
    corpo:
      `${saudacao(a)}\n\n` +
      'Escrevi para vocês no fim do ano sobre parcerias em design. O começo do ano costuma trazer rebrandings ' +
      'e planejamento de campanhas, e estou com agenda disponível em fevereiro para apoiar novos projetos.\n\n' +
      '[[PORTFOLIO]]\n\n' +
      'Faz sentido a gente conversar por 15 minutos nas próximas semanas?\n\n' +
      assinatura(),
  };
}

// ---------- Menu e gatilho ----------

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Prospecção')
    .addItem('0. Aplicar pesquisa nos sites', 'aplicarPesquisa')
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
  [emailInicial(a), followup1(a), followup2(a), retomada(a)].forEach((m, i) => {
    enviarPara(eu, `[TESTE ${i + 1}/4] ${m.assunto}`, m.corpo);
  });
  SpreadsheetApp.getUi().alert(`Mandei 4 e-mails de teste para ${eu}, usando a linha de ${a.nome}. Nada foi enviado para agências.`);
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
  enviarPara(l.email, m.assunto, m.corpo);
}

// Vai sempre em duas versões: texto puro e HTML (assinatura com foto e, no primeiro e-mail, o GIF das capas)
function enviarPara(para, assuntoEmail, corpo) {
  const opcoes = { name: CONFIG.NOME };
  const texto = corpo.replace('[[PORTFOLIO]]', `Meu portfólio: ${CONFIG.PORTFOLIO}`).replace('[[GIF]]', '').replace('[[ASSINATURA]]', assinaturaTexto());
  const imagens = {};
  const foto = imagem('foto', CONFIG.FOTO);
  if (foto) imagens.foto = foto;
  let html = paraHtml(corpo).replace('[[ASSINATURA]]', assinaturaHtml(!!foto)).replace('[[PORTFOLIO]]', portfolioHtml());
  const gif = corpo.indexOf('[[GIF]]') !== -1 ? imagem('capas', CONFIG.GIF) : null;
  html = html.replace(
    '[[GIF]]',
    gif
      ? `<a href="${CONFIG.PORTFOLIO}"><img src="cid:capas" width="440" ` +
          'alt="Trabalhos recentes: Riverside, Sabores de Curitiba, Fense, Thalles e outros projetos" ' +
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
      'font-size:14px;font-weight:bold;color:#ffffff;text-decoration:none;border-radius:6px">Ver meu portfólio</a>' +
      '</td></tr></table>';
  }
  return `<a href="${CONFIG.PORTFOLIO}" style="color:#121211;font-weight:bold">Ver meu portfólio →</a>`;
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

// ---------- Pesquisa nos sites das agências (dezembro de 2026) ----------
// Projetos encontrados nos sites de cada agência (só referência na planilha, não entram no texto), e empresas que entraram
// na lista por engano (o site não é de agência). Prospecção > Aplicar pesquisa nos sites preenche a planilha:
// só escreve em "Projeto deles" vazio e só tira da fila quem ainda está "A enviar".
const PESQUISA = {
  'falecom@agenciarhema.com.br': { projeto: "projeto do Café do Couto" }, // Agência Rhema
  'talk@matilha.digital': { projeto: "site da Beauty Color" }, // Matilha Estúdio de Design
  'falecom@straubdesign.com.br': { projeto: "rebranding do Lapinha SPA" }, // Straub Design
  'contato@garoa.digital': { projeto: "case da Rota do Whisky" }, // Agência Garoa
  'contato@agenciahamo.com': { projeto: "projeto de identidade visual para a marca de moda streetwear" }, // Agência Hamo
  'atendimento@agencianoz.com': { projeto: "case da Unicred" }, // Agência NOZ
  'contato@allq.com.br': { projeto: "case da CRP Computadores" }, // AllQ Agência de Marketing Digital
  'contato@amzstudio.com.br': { projeto: "rebranding da Leiteria 639" }, // AMZ Design Studio
  'contato@baloodesign.com.br': { projeto: "projeto de embalagem e lançamento da MixCream" }, // Baloodesign
  'contato@casarex.com': { projeto: "projeto da Vogue Brasil 50 anos" }, // Casa Rex
  'comercial@castelbras.com.br': { projeto: "projeto da Genius Canning" }, // Castelbras
  'falecom@coletivomombak.com.br': { projeto: "projeto Artesanía Warao" }, // Coletivo MOMBAK
  'contato@di20.com.br': { projeto: "projeto de identidade visual da Hauseful" }, // Di20 Design
  'diversa@diversa.com.br': { projeto: "projeto do Arlequim Café e Gastronomia" }, // Diversa Studio
  'ola@estudioroxo.com.br': { projeto: "branding da Raízes Vivas" }, // Estúdio Roxo
  'contato@gruporec.com.br': { projeto: "projeto dos 190 anos da Assembleia Legislativa do RS" }, // Grupo REC
  'jal@jaldesign.com.br': { projeto: "projeto editorial do livro Família Gelbaum" }, // JAL Design
  'comercial@kukula.com.br': { projeto: "case da Bottan" }, // Kukula
  'ateliemiarte@gmail.com': { projeto: "projeto do Hannover Day Spa" }, // Miarte
  'contato@ordostudio.com.br': { projeto: "rebranding da Nero Farofa" }, // Ordo Studio
  'paulo@paulotannus.com': { projeto: "trabalho para a Mercury Marine" }, // Paulo Tannus - Comunicação
  'appio@spraydesign.com.br': { projeto: "reposicionamento da Móveis Carraro" }, // Spray Design e Comunicação
  'alexcarvalho@triunit.com.br': { projeto: "site da Arena Fonte Nova" }, // Triunit Agência Digital
  'newbiz@tatil.com.br': { projeto: "rebranding do Vanto Group" }, // Tátil Design
  'contato@forteapache.com.br': { projeto: "rebranding da Tucanos" }, // Forte Apache
  'contato@mercadobinario.com.br': { projeto: "case da Panelinha Fit" }, // Mercado Binário
  'relacionamento@opusmultipla.com.br': { projeto: "projeto Fogo & Sabor, da Frimesa" }, // OpusMúltipla
  'hello@arctouch.com': { projeto: "trabalho para a SKIMS" }, // ArcTouch
  'marketing@atomsix.com.br': { projeto: "projeto para a IKEA" }, // Atomsix Studio
  'agencia@bedez.com.br': { projeto: "projeto do Leilão Guarita Origens" }, // Bedez Comunicação
  'contato@edm2.com.br': { projeto: "case da Caixaplast" }, // Edm2 Marketing
  'comercial@grupolibertempo.com.br': { projeto: "lançamento das cervejas de inverno da Mr. Tugas" }, // Grupo Libertempo
  'anna.azevedo@guerrilhafilmes.com.br': { projeto: "trabalho para a Unimed" }, // Guerrilha Filmes
  'contact@koifactory.com': { projeto: "projeto O Hexa é Nosso" }, // Koi Factory
  'contato@noblinddz.com.br': { projeto: "case do Instituto Suassuna" }, // Noblinddz
  'contato@trape360.com.br': { projeto: "case da Candice" }, // trape360 Comunicação
  'comercial@wama.digital': { projeto: "site da Camila Farani" }, // Wama
  'contato@labgrowth.com.br': { projeto: "case da Climasul" }, // Lab Growth
  'claudenir@agenciajungle.com.br': { projeto: "projeto de marca da BirdStyle" }, // Agência Digital Jungle
  'contato@e-deas.com.br': { projeto: "projeto do Jambú Café" }, // Edeas Marketing
  'beto@taket.com.br': { projeto: "branding da Proper Marine" }, // Taket Marketing
  'assessoria.aproa@gmail.com': { remover: "site de licitações, não é agência" }, // aproa design
  'contato@ucreative.com.br': { remover: "mídia em painéis de LED, não é agência" }, // uCreative
  'contato@uzer.com.br': { remover: "controle de acesso, não é agência" }, // agencia uzer
  'comercial@comunix.com.br': { remover: "benefícios de RH, não é agência" }, // Comunix Publicidade
  'eloar@eloar.com.br': { remover: "ar-condicionado, não é agência" }, // Eloar Comunicação
  'contato@horteladesign.com.br': { remover: "software ERP, não é agência" }, // Hortelã Design
  'contato@vazlen.com': { remover: "registro de marcas no INPI, não é agência" }, // Vazlen
  'carlo@oneagencia.com.br': { remover: "eventos e cliente oculto, fora do perfil" }, // ONE Agência
  'contato@avangard.com.br': { remover: "TI e vigilância, não é agência" }, // Avangard Digital
  'comercial@breeze.com.br': { remover: "energia solar, não é agência" }, // Breeze Marketing Digital
  'contato@dyggital.com.br': { remover: "software em inglês, não é agência" }, // Dyggital Marketing
  'contato@heravisual.com.br': { remover: "decoração de eventos, não é agência" }, // Hera Visual Comunicação e Publicidade
  'contato@saggezza.com.br': { remover: "fluidos para usinagem, não é agência" }, // Saggezza Comunicação
  'estudiocreativelive@gmail.com': { remover: "produtora de transmissão ao vivo, fora do perfil" }, // Creative Live Marketing
  'hello@webby.design': { remover: "empresa do Reino Unido" }, // Webby Digital
  'snelson@smarketingstudio.com': { remover: "empresa estrangeira" }, // Agencia Smarketing
  'adm@galaxxia.com.br': { remover: "consultoria empresarial, não é agência" }, // Galaxxia
  'hello@orbis.agency': { remover: "agência do México" }, // Orbis
};

function aplicarPesquisa() {
  const { sh, col, linhas } = lerPlanilha();
  let projetos = 0;
  let removidas = 0;
  linhas.forEach((l) => {
    const p = PESQUISA[l.email.toLowerCase()];
    if (!p) return;
    if (p.projeto && !l.projeto) {
      sh.getRange(l.linha, col['Projeto deles'] + 1).setValue(p.projeto);
      projetos++;
    }
    if (p.remover && l.status === 'A enviar') {
      sh.getRange(l.linha, col['Status'] + 1).setValue('Sem interesse');
      if ('Observações' in col) sh.getRange(l.linha, col['Observações'] + 1).setValue(('Fora da lista: ' + p.remover + '. ' + l.obs).trim());
      removidas++;
    }
  });
  SpreadsheetApp.getUi().alert(`Pronto: ${projetos} projetos preenchidos e ${removidas} empresas tiradas da fila (Status "Sem interesse").`);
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
