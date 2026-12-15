DC.register('Main', (function () {
var ACCENT = '#4A6BFF', CREAM = '#FFFFFF', SLATE = '#9AA6D6';
var COPY = {
  en: {
    status: 'Open to remote · Contractor', photoTag: 'Vitória, ES · Remote', navWork: 'Work', navLearn: 'Start here', navJourney: 'Journey', navAgent: 'My agent', navCta: 'Get in touch', langLabel: 'Language',
    eyebrow: '10 years in operations · Now AI',
    h1a: 'I still lead a team.', h1b: 'Some of them are AI agents.',
    lede: '10 years leading 24/7 operations at Mercado Livre, Cainiao and Autoglass taught me that every team needs a clear role, rules and feedback. Now I give AI agents the same, and keep people in the loop.',
    ctaWork: 'See it in action', navMap: 'Map', mapEyebrow: 'See it in action', hookMap: 'This map powers HostMind. See how it works', hookWork: 'Want to build something like this? Start here', panelTitle: 'How I implement', live: 'HostMind · live', panelNote: 'The same cycle behind every project on this page.',
    workEyebrow: 'Behind the map', workTitle: 'Two projects, real numbers', workLede: 'An AI agent in production with a person in the loop, and a data pipeline that cut losses. Pick one.',
    inProd: 'In production', hmLede: 'AI guest-messaging agent for a U.S. vacation rental operation. It reuses the team\'s approved Quick Replies when they fit, answers the rest from the company\'s own rules, and hands the conversation to a person when it isn\'t sure.',
    hmFlow: 'How HostMind works · pick a message', chatTitle: 'guest messaging · airbnb', chatNote: 'illustrative', hmIn: 'Guest message', hmAgentTag: 'AI agent', hmOutTitle: 'Reply', hmPortA: 'Jev · RAG', hmPortB: 'skills', hmPortC: 'confidence · guardrail', hmInTag: 'Airbnb chat', hmHuman: 'I review and send. My fixes become new rules, and the day\'s questions go into the FAQ at night.', chatFoot: 'Names and details are illustrative. The company and its data are anonymized.',
    mapTitle: 'One map, three businesses', mapLede: 'The same interactive map with only the data swapped: travel time to the parks, sales by store, or SLA by region. Click the pins. Fictional data.',
    mapPowers: 'What this map powers', jevNote: 'Step highlighted in blue = AI confidence check. The flow only acts on its own when it is sure; otherwise a person decides.',
    problem: 'Problem.', lcProblem: 'More than 200 packages a day were being marked as missing when many were not, inflating losses and daily exposure.',
    myRole: 'My role.', lcRole: 'Designed and built the pipeline and rolled out the app to the operators.',
    moreGh: 'More projects on GitHub',
    learnEyebrow: 'Start here', learnTitle: 'AI, demystified', learnLede: 'A series of short LinkedIn posts for people who work in operations and want to start using AI. One idea per post, no jargon.',
    jEyebrow: 'Journey', jTitle: 'From operations to implementation', edu: 'Education and certificates', toolbox: 'Toolbox',
    aEyebrow: 'Ask my agent · under construction', aTitle: 'An agent that answers for me', aLede: 'I\'m building an agent that knows my background, my projects and how I work. Until it\'s ready, the quick commands below already answer.', aBot: 'Vinicius\'s agent', aBadge: 'under construction',
    cEyebrow: 'Contact', cTitle: 'Got a process that should run itself?', cLede: 'Available for projects and Corp-to-Corp contracts (U.S. company) or as a contractor in Brazil. Open to remote work.', cEmail: 'Send an email', footNote: 'English and Portuguese. Code on GitHub.'
  },
  pt: {
    status: 'Remoto · PJ', photoTag: 'Vitória, ES · Remoto', navWork: 'Projetos', navLearn: 'Comece por aqui', navJourney: 'Trajetória', navAgent: 'Meu agente', navCta: 'Fale comigo', langLabel: 'Idioma',
    eyebrow: '10 anos de operação · Agora IA',
    h1a: 'Continuo liderando um time.', h1b: 'Agora, parte dele são agentes de IA.',
    lede: '10 anos liderando operações 24/7 no Mercado Livre, na Cainiao e na Autoglass me ensinaram que todo time precisa de papel claro, regras e feedback. Agora dou o mesmo aos agentes de IA, e deixo uma pessoa de olho nas decisões.',
    ctaWork: 'Veja funcionando', navMap: 'Mapa', mapEyebrow: 'Veja funcionando', hookMap: 'Este mapa alimenta o HostMind. Veja como funciona', hookWork: 'Quer construir algo assim? Comece por aqui', panelTitle: 'Como eu implemento', live: 'HostMind · no ar', panelNote: 'O mesmo ciclo por trás de cada projeto desta página.',
    workEyebrow: 'Por trás do mapa', workTitle: 'Dois projetos, números reais', workLede: 'Um agente de IA em produção, com uma pessoa acompanhando, e um pipeline de dados que cortou perdas. Escolha um.',
    inProd: 'Em produção', hmLede: 'Agente de IA que responde hóspedes de uma operação de aluguel por temporada nos EUA. Reaproveita as respostas rápidas aprovadas pelo time quando servem, responde o resto com as regras da própria empresa e passa a conversa para uma pessoa quando não tem certeza.',
    hmFlow: 'Como o HostMind funciona · escolha uma mensagem', chatTitle: 'mensagens de hóspedes · airbnb', chatNote: 'ilustrativo', hmIn: 'Mensagem do hóspede', hmAgentTag: 'agente de IA', hmOutTitle: 'Resposta', hmPortA: 'Jev · RAG', hmPortB: 'skills', hmPortC: 'confiança · guardrail', hmInTag: 'chat do Airbnb', hmHuman: 'Eu reviso e envio. Minhas correções viram regras novas, e as perguntas do dia entram no FAQ à noite.', chatFoot: 'Nomes e detalhes são ilustrativos. A empresa e os dados estão anonimizados.',
    mapTitle: 'Um mapa, três negócios', mapLede: 'O mesmo mapa interativo, trocando só os dados: tempo até os parques, vendas por loja ou SLA por região. Clique nos pinos. Dados fictícios.',
    mapPowers: 'O que este mapa alimenta', jevNote: 'Etapa em azul = checagem de confiança da IA. O fluxo só age sozinho quando tem certeza; senão, uma pessoa decide.',
    problem: 'Problema.', lcProblem: 'Mais de 200 pacotes por dia eram marcados como extraviados sem estarem, inflando as perdas e a exposição diária.',
    myRole: 'Meu papel.', lcRole: 'Desenhei e construí o pipeline e implantei o app com os operadores.',
    moreGh: 'Mais projetos no GitHub',
    learnEyebrow: 'Comece por aqui', learnTitle: 'IA sem mistério', learnLede: 'Uma série de posts curtos no LinkedIn para quem trabalha com operação e quer começar a usar IA. Uma ideia por post, sem jargão.',
    jEyebrow: 'Trajetória', jTitle: 'Da operação à implementação', edu: 'Formação e certificados', toolbox: 'Ferramentas',
    aEyebrow: 'Pergunte ao meu agente · em construção', aTitle: 'Um agente que responde por mim', aLede: 'Estou montando um agente que conhece minha trajetória, meus projetos e como eu trabalho. Enquanto ele não fica pronto, os comandos rápidos abaixo já respondem.', aBot: 'Agente do Vinicius', aBadge: 'em construção',
    cEyebrow: 'Contato', cTitle: 'Tem um processo que deveria rodar sozinho?', cLede: 'Disponível para projetos e contratos Corp-to-Corp (empresa nos EUA) ou como PJ no Brasil. Aberto a trabalho remoto.', cEmail: 'Mandar um e-mail', footNote: 'Português e inglês. Código no GitHub.'
  }
};
var CMDS = [
  { id: 'summary', label: '/summary', en: 'Vinicius is an AI implementation engineer: he builds RAG agents, AI automations and the evals that keep them reliable, taking processes from mapping to production, backed by 10 years in last-mile operations at Mercado Livre, Cainiao (Alibaba Group) and Autoglass.', pt: 'Vinicius é engenheiro de implementação de IA: constrói agentes com RAG, automações com IA e as evals que mantêm tudo confiável, levando processos do mapeamento à produção, com 10 anos de operações de last-mile no Mercado Livre, na Cainiao (Alibaba Group) e na Autoglass.' },
  { id: 'projects', label: '/projects', en: 'The highlights are HostMind, an agent that answers guests and knows when to hand off to a human; an interactive map that feeds automations; and LostCheck, which cut misclassified packages by 90%.', pt: 'Os destaques são o HostMind, agente que responde hóspedes e sabe quando passar para uma pessoa; um mapa interativo que alimenta automações; e o LostCheck, que cortou em 90% os pacotes marcados errado.' },
  { id: 'stack', label: '/stack', en: 'n8n, LangChain, RAG, LLMs and Claude Code for AI automation; SQL, Python, BigQuery and Looker Studio for data; APIs and XML/CT-e for integrations; Playwright and LLM evals for testing; Jira, Scrum and UAT for delivery.', pt: 'n8n, LangChain, RAG, LLMs e Claude Code para automação com IA; SQL, Python, BigQuery e Looker Studio para dados; APIs e XML/CT-e para integrações; Playwright e LLM evals para testes; Jira, Scrum e UAT para entrega.' },
  { id: 'how', label: '/how-he-implements', en: 'Discovery workshops first, then process mapping and requirements. He builds, runs UAT with real users, trains the team and stays through go-live. If a simpler solution delivers the same value, he proposes that first.', pt: 'Primeiro workshops de discovery, depois mapeamento do processo e requisitos. Ele constrói, roda UAT com usuários reais, treina o time e acompanha o go-live. Se uma solução mais simples entrega o mesmo valor, ele propõe essa primeiro.' },
  { id: 'hire', label: '/hire', en: 'He works as a contractor through Corp-to-Corp via his U.S. company, or as a contractor in Brazil, fully remote. The best way to reach him is the email at the bottom of the page.', pt: 'Ele trabalha como contractor via Corp-to-Corp pela empresa dele nos EUA, ou como PJ no Brasil, 100% remoto. O melhor contato é o e-mail no fim da página.' }
];
class Component extends DCLogic {
  constructor(props) {
    super(props);
    var lang = 'en';
    try { var saved = window.localStorage.getItem('vg-lang'); if (saved === 'pt' || saved === 'en') lang = saved; else if ((navigator.language || '').toLowerCase().indexOf('pt') === 0) lang = 'pt'; } catch (e) {}
    this.state = { lang: lang, work: 'hm', tab: 'hosp', cmd: 'summary', job: 0, hmCase: 'room', lcCase: 'mis' };
  }
  setLang(l) { try { window.localStorage.setItem('vg-lang', l); } catch (e) {} this.setState({ lang: l }); }
  renderVals() {
    var self = this, pt = this.state.lang === 'pt';
    try { document.documentElement.lang = pt ? 'pt-BR' : 'en'; } catch (e) {}
    var L = function (en, p) { return pt ? p : en; };
    var c = pt ? COPY.pt : COPY.en;
    var pill = function (on) { return 'min-height:36px;min-width:40px;padding:0 10px;border:0;border-radius:999px;font-family:JetBrains Mono,monospace;font-size:13px;cursor:pointer;' + (on ? 'background:' + ACCENT + ';color:#050818;' : 'background:transparent;color:' + SLATE + ';'); };
    var tagStyle = function (kind) {
      var m = kind === 'ai' ? 'background:' + ACCENT + ';color:#050818;' : kind === 'data' ? 'background:transparent;color:' + CREAM + ';border:1px solid #2546F5;' : 'background:#232C5E;color:#E8ECFF;';
      return "font-family:'JetBrains Mono',monospace;font-size:12px;border-radius:999px;padding:3px 9px;white-space:nowrap;" + m;
    };
    var stepBox = function (hi) { return 'display:flex;align-items:flex-start;gap:12px;border-radius:14px;padding:12px 14px;background:#050818;border:1px solid ' + (hi ? ACCENT : '#232C5E'); };
    var tagName = function (kind) { return kind === 'ai' ? L('AI', 'IA') : kind === 'data' ? L('Data', 'Dados') : L('Automation', 'Automação'); };

    var WORKS = [
      { id: 'hm', num: '01', name: 'HostMind', where: L('Hospitality', 'Hospitalidade'), sub: L('AI agent answering guests, with a person in the loop', 'Agente de IA que responde hóspedes, com uma pessoa no circuito'), kpi: L('300+ hours freed / month', '300+ horas livres / mês') },
      { id: 'lc', num: '02', name: 'LostCheck', where: 'Cainiao', sub: L('Pipeline that finds packages wrongly marked as missing', 'Pipeline que acha pacotes marcados errado como extraviados'), kpi: L('−90% misclassified', '−90% classificados errado') }
    ];
    var works = WORKS.map(function (w) {
      var on = self.state.work === w.id;
      return Object.assign({}, w, { on: on ? 'true' : 'false', pick: function () { self.setState({ work: w.id }); },
        style: 'display:flex;flex-direction:column;gap:8px;text-align:left;cursor:pointer;font:inherit;border-radius:18px;padding:18px;' + (on ? 'background:#16207A;border:1.5px solid ' + ACCENT + ';' : 'background:#0C1233;border:1.5px solid #232C5E;') });
    });

    var TABS = [
      { id: 'hosp', label: L('Hospitality', 'Hospitalidade'), live: true, title: L('Answering "how far is the park?"', 'Respondendo "quão longe fica o parque?"'),
        nodes: L(['Guest asks how far the parks are', 'Finds the guest\'s home on the map', 'Pulls the drive time to each park', 'Checks the reply before it goes out', 'Sends the times to the guest'], ['Hóspede pergunta a distância dos parques', 'Acha a casa do hóspede no mapa', 'Puxa o tempo de carro até cada parque', 'Confere a resposta antes de enviar', 'Envia os tempos para o hóspede']), jevAt: 3 },
      { id: 'sales', label: L('Sales', 'Vendas'), title: L('Discount approval', 'Aprovação de desconto'),
        nodes: L(['Sales rep requests a discount', 'Rule: up to [X]% auto-approved', 'Assesses the justification', 'Approve, ask a manager or deny', 'Logs it in the CRM'], ['Vendedor pede um desconto', 'Regra: até [X]% aprova sozinho', 'Avalia a justificativa', 'Aprova, chama o gestor ou nega', 'Registra no CRM']), jevAt: 2 },
      { id: 'ops', label: L('Operations', 'Operações'), title: L('Pulling a package off a route', 'Tirando um pacote da rota'),
        nodes: L(['Package is added to a route', 'Calculates km and detour minutes', 'Rule: over [X] km or 30+ min off route', 'Assesses the delivery context', 'Back to the warehouse or stays on route'], ['Pacote entra numa rota', 'Calcula km e minutos de desvio', 'Regra: mais de [X] km ou 30+ min fora', 'Avalia o contexto da entrega', 'Volta ao armazém ou segue na rota']), jevAt: 3 }
    ];
    var curTab = TABS.filter(function (t) { return t.id === self.state.tab; })[0];
    var tabs = TABS.map(function (t) {
      var on = t.id === self.state.tab;
      return { label: t.label, on: on ? 'true' : 'false', pick: function () { self.setState({ tab: t.id }); },
        style: 'min-height:40px;padding:0 16px;border-radius:999px;font-family:Inter,sans-serif;font-size:14px;font-weight:500;cursor:pointer;' + (on ? 'background:' + ACCENT + ';color:#050818;border:1px solid ' + ACCENT + ';' : 'background:transparent;color:#E8ECFF;border:1px solid #2546F5;') };
    });
    var flow = { title: curTab.title, status: curTab.live ? L('● Live in HostMind', '● No ar no HostMind') : L('Example flow', 'Fluxo de exemplo'),
      statusStyle: "font-family:'JetBrains Mono',monospace;font-size:12px;border-radius:999px;padding:3px 10px;" + (curTab.live ? 'background:' + ACCENT + ';color:#050818' : 'border:1px solid #2546F5;color:#E8ECFF'),
      nodes: curTab.nodes.map(function (n, i) { var j = curTab.jevAt === i; return { num: String(i + 1), label: n, more: i < curTab.nodes.length - 1,
        box: 'display:flex;align-items:center;gap:8px;border-radius:12px;padding:9px 12px;background:#050818;border:1px solid ' + (j ? ACCENT : '#232C5E') }; }) };

    // HostMind drawn as an n8n-style canvas: message -> agent -> reply, with what the agent is wired to underneath.
    var HM_CASES = [
      { id: 'wifi', label: L('Wifi password', 'Senha do wifi'),
        msg: L('Hi! What\'s the wifi password?', 'Oi! Qual é a senha do wifi?'),
        reply: L('Hi Sarah! The wifi network and password are on the card by the TV and in your check-in instructions. Enjoy your stay!', 'Oi, Sarah! A rede e a senha do wifi estão no cartão ao lado da TV e nas instruções de check-in. Aproveite a estadia!'),
        meta: L('Jev: Quick Reply fits · accuracy 97%', 'Jev: resposta rápida serve · assertividade 97%'), stop: false, on: ['faq', 'conf'] },
      { id: 'room', label: L('Game room', 'Game room'),
        msg: L('Does the house have a game room?', 'A casa tem game room?'),
        reply: L('Yes! The home has a game room on the ground floor. You\'ll find the details in your check-in instructions.', 'Sim! A casa tem game room no térreo. Os detalhes estão nas instruções de check-in.'),
        meta: L('Jev: no Quick Reply → RAG · homes base · 94%', 'Jev: sem resposta rápida → RAG · base de casas · 94%'), stop: false, on: ['rag', 'conf'] },
      { id: 'visit', label: L('Resort visitor', 'Visita no resort'),
        msg: L('Can my cousin visit us at the resort for the day?', 'Meu primo pode visitar a gente no resort durante o dia?'),
        reply: L('Day visitors are welcome. The resort asks for their name at the gate in advance, so send it to us and we\'ll register it.', 'Visitas de um dia são bem-vindas. O resort pede o nome na portaria com antecedência, então manda pra gente que fazemos o cadastro.'),
        meta: L('Jev: no Quick Reply → RAG · resort rules · 52 → reviewed → 78%', 'Jev: sem resposta rápida → RAG · regras do resort · 52 → revisada → 78%'), stop: false, on: ['rag', 'conf'] },
      { id: 'pool', label: L('Pool heater broken', 'Aquecedor quebrado'),
        msg: L('The pool heater isn\'t working and we paid for it.', 'O aquecedor da piscina não está funcionando, e nós pagamos por ele.'),
        reply: L('FOR VINICIUS: paid pool heat not working, possible refund. Open a maintenance job and approve compensation.', 'PARA VINICIUS: aquecedor pago com defeito, possível reembolso. Abrir job de manutenção e aprovar compensação.'),
        meta: L('Jev: no Quick Reply → skills: maintenance + compensation · guardrail', 'Jev: sem resposta rápida → skills: manutenção + compensação · guardrail'), stop: true, on: ['skills', 'guard'] }
    ];
    var hmCur = HM_CASES.filter(function (x) { return x.id === self.state.hmCase; })[0] || HM_CASES[1];
    var HM_NODES = [
      { id: 'faq', icon: 'JEV', name: 'Jev', sub: L('approved Quick Replies', 'respostas rápidas aprovadas'), text: L('Checks if a reply the team already approved fits. Fits: uses it as is. Doesn\'t: goes on to RAG or a skill.', 'Vê se uma resposta que o time já aprovou serve. Serve: usa como está. Não serve: segue pro RAG ou pra uma skill.') },
      { id: 'rag', icon: 'RAG', name: 'RAG', sub: L('company rules', 'regras da empresa'), text: L('Finds the right rule for that home or resort, with the source.', 'Acha a regra certa daquela casa ou resort, com a fonte.') },
      { id: 'skills', icon: 'SKL', name: 'Skills', sub: L('step by step', 'passo a passo'), text: L('Maintenance, lost and found, compensation.', 'Manutenção, achados e perdidos, compensação.') },
      { id: 'conf', icon: '%', name: L('Confidence', 'Confiança'), sub: L('score + self-check', 'nota + revisão'), text: L('Starts at 100 and loses points without a source. Below 60, it reviews itself.', 'Começa em 100 e perde pontos sem fonte. Abaixo de 60, revisa a própria resposta.') },
      { id: 'guard', icon: '!', name: 'Guardrail', sub: L('goes to me', 'vai pra mim'), text: L('Needs approval, sources disagree or a legal threat: it stops and calls me.', 'Precisa de aprovação, fontes se contradizem ou ameaça legal: para e me chama.') }
    ];
    var hmNodes = HM_NODES.map(function (n) {
      var on = hmCur.on.indexOf(n.id) >= 0, warn = on && n.id === 'guard';
      var checked = !on && n.id === 'faq'; // Jev always looks first, even when no Quick Reply fits
      var col = warn ? '#F0997B' : ACCENT;
      return { icon: n.icon, name: n.name, sub: n.sub, text: n.text,
        box: 'position:relative;display:flex;flex-direction:column;gap:6px;border-radius:16px;padding:14px;transition:opacity .2s,border-color .2s;' + (on ? 'background:#16207A;border:1.5px solid ' + col + ';opacity:1;' : checked ? 'background:#0C1233;border:1.5px dashed ' + ACCENT + ';opacity:0.85;' : 'background:#050818;border:1.5px solid #232C5E;opacity:0.5;'),
        iconStyle: "align-self:flex-start;font-family:'JetBrains Mono',monospace;font-size:11px;font-weight:500;border-radius:8px;padding:3px 7px;" + (on ? 'background:' + col + ';color:#050818;' : 'background:#232C5E;color:#E8ECFF;'),
        stub: 'hm-stub' + (on || checked ? (warn ? ' hm-warn' : ' hm-on') : '') };
    });
    var hmCases = HM_CASES.map(function (x) { var on = x.id === hmCur.id; return { label: x.label, pick: function () { self.setState({ hmCase: x.id }); }, pressed: on ? 'true' : 'false',
      style: 'min-height:40px;padding:0 14px;border-radius:999px;font-family:Inter,sans-serif;font-size:14px;cursor:pointer;' + (on ? 'background:' + ACCENT + ';color:#050818;border:1px solid ' + ACCENT + ';font-weight:600;' : 'background:transparent;color:#E8ECFF;border:1px solid #2546F5;') }; });
    var hmOut = { msg: hmCur.msg, reply: hmCur.reply, meta: hmCur.meta,
      outLabel: hmCur.stop ? L('stopped · goes to me', 'parou · vai pra mim') : L('ready for my review', 'pronta para eu revisar'),
      outStyle: "align-self:flex-start;font-family:'JetBrains Mono',monospace;font-size:12px;border-radius:999px;padding:3px 10px;" + (hmCur.stop ? 'background:#F0997B;color:#050818;' : 'background:' + ACCENT + ';color:#050818;'),
      replyBox: 'border-radius:12px;padding:10px 12px;font-size:14px;line-height:1.45;' + (hmCur.stop ? 'background:#FBE3DA;color:#5A2516;' : 'background:#FFFFFF;color:#050818;'),
      agentRules: L('classify the question · fetch the right source · follow the style guide · if unsure, call me', 'classifica a pergunta · busca a fonte certa · segue o guia de estilo · sem certeza, me chama') };

    var lcSteps = [
      { kind: 'data', title: L('Daily pipeline', 'Pipeline diário'), text: L('Python and SQL with raw, clean and reporting layers.', 'Python e SQL com camadas bruta, tratada e de relatório.') },
      { kind: 'auto', title: L('Flag exceptions', 'Marca as exceções'), text: L('Rules separate real losses from packages misclassified as missing.', 'Regras separam perda real de pacote marcado errado como extraviado.') },
      { kind: 'auto', title: L('Investigation app', 'App de investigação'), text: L('An AppSheet app turns the flags into a daily queue for 10 operators.', 'Um app no AppSheet transforma os alertas numa fila diária para 10 operadores.') }
    ].map(function (s, i) { return Object.assign({}, s, { num: String(i + 1), tag: tagName(s.kind), tagStyle: tagStyle(s.kind), box: stepBox(false) }); });

    // LostCheck drawn like HostMind: missing flag -> pipeline -> verdict, with the layers it runs through underneath.
    var LC_CASES = [
      { id: 'mis', label: L('Wrongly flagged', 'Marcado errado'),
        input: L('PKG 4471 · no scan for 48h → flagged as missing', 'PCT 4471 · sem bipe há 48h → marcado como extraviado'),
        verdict: L('Scanned at the hub this morning. Back on a route, no loss and no operator time.', 'Bipado no hub hoje cedo. Volta pra rota, sem perda e sem tempo de operador.'),
        meta: L('rule: later scan found → cleared', 'regra: bipe posterior encontrado → liberado'), loss: false, on: ['raw', 'clean', 'rules'] },
      { id: 'loss', label: L('Real loss', 'Perda real'),
        input: L('PKG 5218 · no scan for 5 days → flagged as missing', 'PCT 5218 · sem bipe há 5 dias → marcado como extraviado'),
        verdict: L('No later scan in any layer. Goes to the daily queue for an operator to investigate.', 'Nenhum bipe depois em nenhuma camada. Vai pra fila do dia para um operador investigar.'),
        meta: L('rule: no scan anywhere → investigate', 'regra: sem bipe em lugar nenhum → investigar'), loss: true, on: ['rules', 'queue', 'ops'] }
    ];
    var lcCur = LC_CASES.filter(function (x) { return x.id === self.state.lcCase; })[0] || LC_CASES[0];
    var LC_NODES = [
      { id: 'raw', icon: 'RAW', name: L('Raw layer', 'Camada bruta'), sub: 'Python · SQL', text: L('Every scan of the day, exactly as it arrives.', 'Todo bipe do dia, do jeito que chega.') },
      { id: 'clean', icon: 'CLN', name: L('Clean layer', 'Camada tratada'), sub: 'SQL', text: L('One row per package, duplicates and noise removed.', 'Uma linha por pacote, sem duplicado nem ruído.') },
      { id: 'rules', icon: 'RUL', name: L('Exception rules', 'Regras de exceção'), sub: L('the filter', 'o filtro'), text: L('Separate a real loss from a package wrongly flagged as missing.', 'Separam perda real de pacote marcado errado como extraviado.') },
      { id: 'queue', icon: 'APP', name: L('Daily queue', 'Fila do dia'), sub: 'AppSheet', text: L('Only what needs a person, as one list each morning.', 'Só o que precisa de uma pessoa, numa lista por manhã.') },
      { id: 'ops', icon: 'OPS', name: L('10 operators', '10 operadores'), sub: L('person in the loop', 'pessoa no circuito'), text: L('Investigate and close each case in the app.', 'Investigam e fecham cada caso no app.') }
    ];
    var lcNodes = LC_NODES.map(function (n) {
      var on = lcCur.on.indexOf(n.id) >= 0, warn = on && lcCur.loss && n.id === 'ops';
      var checked = !on && (n.id === 'raw' || n.id === 'clean'); // every flag goes through the data layers first
      var col = warn ? '#F0997B' : ACCENT;
      return { icon: n.icon, name: n.name, sub: n.sub, text: n.text,
        box: 'position:relative;display:flex;flex-direction:column;gap:6px;border-radius:16px;padding:14px;transition:opacity .2s,border-color .2s;' + (on ? 'background:#16207A;border:1.5px solid ' + col + ';opacity:1;' : checked ? 'background:#0C1233;border:1.5px dashed ' + ACCENT + ';opacity:0.85;' : 'background:#050818;border:1.5px solid #232C5E;opacity:0.5;'),
        iconStyle: "align-self:flex-start;font-family:'JetBrains Mono',monospace;font-size:11px;font-weight:500;border-radius:8px;padding:3px 7px;" + (on ? 'background:' + col + ';color:#050818;' : 'background:#232C5E;color:#E8ECFF;'),
        stub: 'hm-stub' + (on || checked ? (warn ? ' hm-warn' : ' hm-on') : '') };
    });
    var lcCases = LC_CASES.map(function (x) { var on = x.id === lcCur.id; return { label: x.label, pick: function () { self.setState({ lcCase: x.id }); }, pressed: on ? 'true' : 'false',
      style: 'min-height:40px;padding:0 14px;border-radius:999px;font-family:Inter,sans-serif;font-size:14px;cursor:pointer;' + (on ? 'background:' + ACCENT + ';color:#050818;border:1px solid ' + ACCENT + ';font-weight:600;' : 'background:transparent;color:#E8ECFF;border:1px solid #2546F5;') }; });
    var lcOut = { input: lcCur.input, verdict: lcCur.verdict, meta: lcCur.meta,
      flow: L('How a missing flag goes through LostCheck', 'Como um alerta de extravio passa pelo LostCheck'),
      inTitle: L('Missing flag', 'Alerta de extravio'), inTag: L('daily scan', 'bipe diário'),
      agentTag: L('daily pipeline', 'pipeline diário'),
      agentRules: L('raw → clean → report · runs every morning · flags only real exceptions', 'bruta → tratada → relatório · roda toda manhã · só marca exceção de verdade'),
      portA: 'Python · SQL', portB: L('rules', 'regras'), portC: 'AppSheet',
      outTitle: L('Verdict', 'Veredito'),
      outLabel: lcCur.loss ? L('to the investigation queue', 'vai pra fila de investigação') : L('cleared automatically', 'liberado sozinho'),
      outStyle: "align-self:flex-start;font-family:'JetBrains Mono',monospace;font-size:12px;border-radius:999px;padding:3px 10px;" + (lcCur.loss ? 'background:#F0997B;color:#050818;' : 'background:' + ACCENT + ';color:#050818;'),
      verdictBox: 'border-radius:12px;padding:10px 12px;font-size:14px;line-height:1.45;' + (lcCur.loss ? 'background:#FBE3DA;color:#5A2516;' : 'background:#FFFFFF;color:#050818;') };

    var postStyle = function (soon) { return 'display:flex;flex-direction:column;gap:14px;text-decoration:none;border-radius:20px;padding:20px;min-height:360px;box-sizing:border-box;' + (soon ? 'background:#050818;border:1.5px dashed #2546F5;opacity:0.62;' : 'background:#0C1233;border:1.5px solid #232C5E;'); };
    var LI = 'https://www.linkedin.com/in/viniciusgavaa';
    var posts = [
      { num: 'POST 01', tag: L('live', 'no ar'), href: 'https://www.linkedin.com/feed/update/urn:li:activity:7525218036639866880/', title: L('One map, endless possibilities.', 'Um mapa, infinitas possibilidades.'), text: L('Why drawing a process makes it obvious, and how one map turned into an AI agent and a whole new process.', 'Por que desenhar um processo deixa tudo mais claro, e como um mapa virou um agente de IA e um processo novo.'), art: '● Magic Kingdom   12 min\n● Epcot            9 min\n● Universal       21 min\n✈ MCO             24 min', soon: false },
      { num: 'POST 02', tag: L('live', 'no ar'), href: 'https://lnkd.in/p/g_waVHsS', title: L('An army of AI agents? It\'s a bunch of folders.', 'Um exército de agentes de IA? É um monte de pastas.'), text: L('Each agent is a folder with four text files: context, instructions, rules and examples. That\'s your first agent.', 'Cada agente é uma pasta com quatro arquivos de texto: contexto, instruções, regras e exemplos. Pronto, seu primeiro agente.'), art: 'agentes/\n└ coordenador/\n   ├ contexto.md\n   ├ instrucoes.md\n   ├ regras.md\n   └ exemplos.md', soon: false },
      { num: 'POST 03', tag: L('live', 'no ar'), href: 'https://lnkd.in/p/ePKwiQYC', title: L('The veteran knows how. The skill teaches the agent.', 'O veterano sabe resolver. A skill ensina o agente.'), text: L('Take what lives in one person\'s head and write it once, so every agent does it the same way. Then test it against real cases.', 'Tirar da cabeça de uma pessoa o que só ela sabe e escrever uma vez, pra todo agente fazer do mesmo jeito. Depois, testar com casos reais.'), art: 'skills/\n└ entrega-cep-restrito/\n   ├ SKILL.md\n   │  nome · quando usar\n   │  passo a passo\n   └ tabela-ceps.xlsx', soon: false },
      { num: 'POST 04', tag: L('live', 'no ar'), href: 'https://www.linkedin.com/feed/update/urn:li:activity:7533534150411272192/', title: L('The parts of an agent. And where RAG fits.', 'As peças de um agente. E onde fica o RAG.'), text: L('A skill knows the steps, but without the right rule the agent guesses. RAG is a search in the right knowledge base before answering.', 'A skill sabe o passo a passo, mas sem a regra certa o agente chuta. RAG é uma busca na base certa antes de responder.'), art: 'cliente: entrega sábado?\n└ busca nas regras\n   └ item 4.2\n      sáb 8h às 12h ✓', soon: false },
      { num: 'POST 05', tag: L('live', 'no ar'), href: 'https://www.linkedin.com/feed/update/urn:li:activity:7535746122338713600/', title: L('The post I wish I had read when I started.', 'O post que eu gostaria de ter lido quando comecei.'), text: L('Three AI promises you see in the feed every day, a roadmap to start without panicking, and the question that comes first: AI or just automation?', 'Três promessas de IA que aparecem todo dia no feed, um roadmap pra começar sem surtar e a pergunta que vem antes: IA ou só automação?'), art: '1 pedir bem (prompt)\n2 instruções no projeto\n3 app no computador\n$ quer ir além? _', soon: false },
      { num: 'POST 06', tag: L('live', 'no ar'), href: 'https://lnkd.in/p/e8aPdasG', title: L('Have you written the "MD" of your process?', 'Você já fez o "MD" do seu processo?'), text: L('Your agent reads a file before it starts. Your process needs one too: people, models and tools change, the documented base stays.', 'Seu agente lê um arquivo antes de começar. O seu processo também precisa de um: pessoa, modelo e ferramenta mudam, a base documentada fica.'), art: 'processo.md\n├ passo a passo\n├ regras\n├ exceções\n└ dono ✓', soon: false }
    ].map(function (p) { return Object.assign({}, p, { style: postStyle(p.soon), artOp: '1', ctaColor: p.soon ? SLATE : ACCENT, cta: p.soon ? L('Follow on LinkedIn to get it ↗', 'Me siga no LinkedIn para receber ↗') : L('Read on LinkedIn ↗', 'Ler no LinkedIn ↗') }); });

    var JOBS = [
      { when: L('Aug 2026 – Present', 'ago 2026 – atual'), company: 'Master Vacation Homes', logo: 'assets/master-vacation-homes.png', logoBg: '#0A0A0A', logoFit: 'cover', role: L('AI Implementation Engineer (Remote U.S.)', 'Engenheiro de Implementação de IA (remoto, EUA)'), text: L('I run AI and automation for guest operations, from mapping the process to putting it live: a RAG agent that answers guests and knows when to hand off to the team, and a lost-and-found process rebuilt on n8n.', 'Cuido da IA e da automação da operação de hóspedes, do mapeamento do processo até colocar no ar: um agente com RAG que responde hóspedes e sabe quando passar a conversa pro time, e o processo de achados e perdidos refeito no n8n.') },
      { when: L('Jan 2025 – Aug 2026', 'jan 2025 – ago 2026'), company: 'Social Solutions', logo: 'assets/social-solutions.png', logoBg: '#FFFFFF', logoFit: 'cover', role: L('Implementation Consultant (Remote)', 'Consultor de Implementação (remoto)'), text: L('Led the implementation of a municipal e-learning platform serving 200,000+ citizens, as Product Owner from discovery to delivery: 50+ requirements, 40+ user stories, 100% validated in UAT and 14 sprints delivered on schedule.', 'Liderei a implementação de uma plataforma de ensino municipal para mais de 200 mil cidadãos, como Product Owner do discovery à entrega: 50+ requisitos, 40+ histórias de usuário, 100% validadas em UAT e 14 sprints entregues no prazo.') },
      { when: L('Aug 2024 – Jul 2025', 'ago 2024 – jul 2025'), company: 'Cainiao (Alibaba Group)', logo: 'assets/cainiao.svg', logoBg: '#0A6CFF', logoFit: 'cover', role: L('Implementation Specialist (Remote U.S.)', 'Especialista de Implementação (remoto, EUA)'), text: L('Implemented a new U.S. last-mile operation from scratch. A Python and SQL pipeline cut packages misclassified as missing by 90%, and the KPI routines supported 67% volume growth, from 3,000 to 5,000 parcels a day.', 'Implantei do zero uma operação de last-mile nos EUA. Um pipeline em Python e SQL cortou em 90% os pacotes marcados errado como extraviados, e as rotinas de KPI sustentaram 67% de crescimento, de 3 mil para 5 mil pacotes por dia.') },
      { when: L('Jan 2022 – Jun 2024', 'jan 2022 – jun 2024'), company: 'Mercado Livre', logo: 'assets/mercado-livre.svg', logoBg: '#FFE600', logoFit: 'contain', role: L('Regional Transportation Coordinator', 'Coordenador Regional de Transportes'), text: L('Led a 24/7 operation with 40,000+ parcels a day, 8 distribution centers and a 25-person team, and opened 7+ new operations. A dimensional model in BigQuery drove ~US$1.6M in annual savings.', 'Liderei uma operação 24/7 com mais de 40 mil pacotes por dia, 8 centros de distribuição e 25 pessoas, e abri mais de 7 operações novas. Um modelo dimensional no BigQuery gerou cerca de US$1,6M de economia por ano.') },
      { when: L('Dec 2018 – Dec 2021', 'dez 2018 – dez 2021'), company: 'Autoglass', logo: 'assets/autoglass.png', logoBg: '#FFFFFF', logoFit: 'contain', role: L('Regional Transportation Manager', 'Gerente Regional de Transportes'), text: L('National operation with 5,000+ deliveries a day. Owned two TMS implementations end to end: carrier XML integration errors down 99%, freight cut from 7.8% to 5.8% of revenue.', 'Operação nacional com mais de 5 mil entregas por dia. Conduzi duas implantações de TMS de ponta a ponta: erros de integração de XML com transportadoras caíram 99% e o frete caiu de 7,8% para 5,8% da receita.') }
    ];
    var jobs = JOBS.map(function (j, i) {
      var open = self.state.job === i;
      return Object.assign({}, j, { isOpen: open, open: open ? 'true' : 'false', icon: open ? '−' : '+', pick: function () { self.setState({ job: open ? -1 : i }); },
        style: 'display:flex;align-items:flex-start;gap:16px;width:100%;text-align:left;font:inherit;color:inherit;cursor:pointer;background:' + (open ? '#0C1233' : 'transparent') + ';border:0;border-bottom:1px solid #232C5E;border-radius:' + (open ? '14px' : '0') + ';padding:16px 14px' });
    });

    var cur = CMDS.filter(function (x) { return x.id === self.state.cmd; })[0];
    return {
      c: c, isEn: !pt,
      enOn: pt ? 'false' : 'true', ptOn: pt ? 'true' : 'false', enStyle: pill(!pt), ptStyle: pill(pt),
      setEn: function () { self.setLang('en'); }, setPt: function () { self.setLang('pt'); },
      pipe: [
        { n: '01', title: L('Map the process', 'Mapear o processo'), text: L('Discovery with the people who run it', 'Discovery com quem faz o processo'), tag: L('discovery', 'discovery'), dot: CREAM },
        { n: '02', title: L('Automate the rules', 'Automatizar as regras'), text: L('Fixed steps in n8n, easy to audit', 'Passos fixos no n8n, fáceis de auditar'), tag: 'n8n', dot: CREAM },
        { n: '03', title: L('Add AI where it decides', 'Pôr IA onde ela decide'), text: L('RAG and a confidence check', 'RAG e checagem de confiança'), tag: 'RAG · LLM', dot: ACCENT },
        { n: '04', title: L('Go live with the team', 'Entrar no ar com o time'), text: L('UAT, training and iteration', 'UAT, treinamento e ajustes'), tag: 'go-live', dot: CREAM }
      ],
      stats: [
        { v: 'US$3M+', l: L('in annual savings from logistics projects I led', 'de economia anual em projetos de logística que liderei') },
        { v: '7+', l: L('new operations launched at Mercado Livre and Cainiao', 'operações novas abertas no Mercado Livre e na Cainiao') },
        { v: L('40,000+', '40 mil+'), l: L('parcels a day in the largest operation I led', 'pacotes por dia na maior operação que liderei') },
        { v: '300+', l: L('team hours freed per month by HostMind', 'horas do time liberadas por mês com o HostMind') }
      ],
      works: works, isHm: this.state.work === 'hm', isMap: this.state.work === 'map', isLc: this.state.work === 'lc',
      hmMetrics: [
        { v: '1,200+', l: L('guest chats answered per day', 'conversas respondidas por dia') },
        { v: '300+', l: L('team hours freed per month', 'horas do time liberadas por mês') },
        { v: '12', l: L('people on the guest team supported', 'pessoas do time apoiadas') },
        { v: '7', l: L('n8n workflows in production', 'workflows n8n em produção') }
      ],
      hmNodes: hmNodes, hmCases: hmCases, hm: hmOut,
      tabs: tabs, flow: flow, isHosp: this.state.tab === 'hosp', isSales: this.state.tab === 'sales', isOps: this.state.tab === 'ops',
      lcSteps: lcSteps, lcNodes: lcNodes, lcCases: lcCases, lc: lcOut,
      lcResults: [
        { v: '−90%', l: L('misclassified packages (200+ to under 20 a day)', 'pacotes marcados errado (de 200+ para menos de 20 por dia)') },
        { v: '−22%', l: L('losses', 'perdas') },
        { v: 'US$3,600+', l: L('less daily exposure', 'a menos de exposição por dia') }
      ],
      posts: posts, jobs: jobs,
      edu: [
        { y: '2026', t: 'Proficient AI Engineer', s: L('Ed Donner · track in progress, 4 of 5 done', 'Ed Donner · trilha em andamento, 4 de 5 concluídos'), items: [
          { i: '✓', c: ACCENT, n: 'AI Engineer Core Track', d: 'LLM Engineering, RAG, QLoRA, Agents' },
          { i: '✓', c: ACCENT, n: 'AI Builder with n8n', d: L('Agents and voice agents', 'Agentes e agentes de voz') },
          { i: '✓', c: ACCENT, n: 'AI Leadership', d: L('Commercial value with AI', 'Valor comercial com IA') },
          { i: '✓', c: ACCENT, n: 'AI Engineer Agentic Track', d: L('Agent architectures, frameworks and MCP', 'Arquiteturas de agentes, frameworks e MCP') },
          { i: '○', c: SLATE, n: 'AI Engineer MLOps Track', d: L('Vercel, AWS, GCP, Azure, LangFlow · to complete', 'Vercel, AWS, GCP, Azure, LangFlow · a concluir') }
        ] },
        { y: '2022', t: L('Postgraduate in Logistics and Supply Chain Management Engineering', 'Pós-graduação em Engenharia de Gestão Logística e Supply Chain'), s: 'PUCPR', items: [] },
        { y: '2018', t: L('B.Sc. in Civil Engineering', 'Bacharelado em Engenharia Civil'), s: L('Vila Velha University', 'Universidade Vila Velha'), items: [] },
        { y: '2016', t: L('Technologist in Logistics', 'Tecnólogo em Logística'), s: 'IFES', items: [] }
      ],
      skills: ['n8n', 'LangChain', 'RAG', 'LLMs', 'Prompt engineering', 'Claude Code', 'APIs', 'Python', 'SQL', 'BigQuery', 'Looker Studio', 'Power BI', L('Discovery workshops', 'Workshops de discovery'), L('Process mapping', 'Mapeamento de processos'), 'UAT', 'Go-live', 'Jira', 'Scrum', 'TMS · ERP · WMS', 'Lean Six Sigma Green Belt'],
      roadmap: [
        { icon: '✓', color: ACCENT, t: L('Knowledge base with my background and projects', 'Base de conhecimento com minha trajetória e projetos') },
        { icon: '✓', color: ACCENT, t: L('Quick commands', 'Comandos rápidos') },
        { icon: '◐', color: CREAM, t: L('Free-form chat with RAG · in progress', 'Chat livre com RAG · em andamento') },
        { icon: '○', color: SLATE, t: L('/skill.md for other agents to read · coming soon', '/skill.md para outros agentes lerem · em breve') }
      ],
      askText: cur.label, answerText: pt ? cur.pt : cur.en,
      cmds: CMDS.map(function (x) { var on = x.id === self.state.cmd; return { label: x.label, pick: function () { self.setState({ cmd: x.id }); },
        style: 'min-height:40px;padding:0 14px;border-radius:999px;font-family:JetBrains Mono,monospace;font-size:13px;cursor:pointer;' + (on ? 'background:' + ACCENT + ';color:#050818;border:1px solid ' + ACCENT + ';' : 'background:transparent;color:#E8ECFF;border:1px solid #2546F5;') }; })
    };
  }
}
return Component;
})());

DC.register('MapHospitality', (function () {
const I = {
  castle: 'M3 21h18M5 21v-12l2 -2l2 2v3h6v-3l2 -2l2 2v12M10 21v-4a2 2 0 0 1 4 0v4M5 9v-4M19 9v-4M12 12v-7l3 1.5l-3 1.5',
  globe: 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0 -18M3.6 9h16.8M3.6 15h16.8M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18',
  film: 'M4 6h16v12h-16zM4 10h16M8 6l-2 4M13 6l-2 4M18 6l-2 4',
  tree: 'M12 21v-6M12 15a6 6 0 1 0 0 -12a6 6 0 0 0 0 12M9 18h6',
  planet: 'M12 7a5 5 0 1 0 0 10a5 5 0 0 0 0 -10M2.5 17c1.5 2 8 -1 12.5 -4s7.5 -6.5 6 -8.5',
  palm: 'M12 21v-9M12 12c-1.5 -3 -5 -4 -8 -3M12 12c1.5 -3 5 -4 8 -3M12 12c-2 -1 -4.5 -0.5 -6 1.5M12 12c2 -1 4.5 -0.5 6 1.5M8 21h8',
  ticket: 'M15 5v2M15 11v2M15 17v2M5 5h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-3a2 2 0 0 0 0 -4v-3a2 2 0 0 1 2 -2',
  plane: 'M16 10h4a2 2 0 0 1 0 4h-4l-4 7h-3l2 -7h-4l-2 2h-3l2 -4l-2 -4h3l2 2h4l-2 -7h3z'
};
const PROPS = [
  { name: 'Disney Springs', sub: 'Lake Buena Vista · shopping and dining hub', x: 516, y: 333, hub: true },
  { name: 'Palm Grove Villas', area: 'Kissimmee', x: 590, y: 455, pets: 'No', ev: 'Yes' },
  { name: 'Cypress Landing', area: 'Celebration', x: 470, y: 478, pets: 'Yes', ev: 'Yes' },
  { name: 'Lakeview Reserve', area: 'Kissimmee', x: 650, y: 495, pets: 'Yes', ev: 'No' },
  { name: 'Citrus Ridge', area: 'Four Corners', x: 290, y: 470, pets: 'No', ev: 'No' },
  { name: 'Sunrise Point', area: 'Kissimmee', x: 520, y: 545, pets: 'Yes', ev: 'Yes' },
  { name: 'Magnolia Bend', area: 'Davenport', x: 330, y: 575, pets: 'No', ev: 'Yes' },
  { name: 'Harbor Oaks', area: 'Kissimmee', x: 670, y: 415, pets: 'Yes', ev: 'No' },
  { name: 'Bayside Commons', area: 'Kissimmee', x: 610, y: 590, pets: 'No', ev: 'No' }
];
PROPS.forEach((p) => { if (!p.hub) { p.sub = p.area + ' · Pets: ' + p.pets + ' · EV: ' + p.ev; } });
const DEST = [
  { name: 'Magic Kingdom', short: 'Magic Kingdom', x: 390, y: 210, kind: 'park', icon: I.castle, side: 'above' },
  { name: 'Epcot', short: 'Epcot', x: 456, y: 320, kind: 'park', icon: I.globe, side: 'left' },
  { name: 'Hollywood Studios', short: 'Hollywood St.', x: 433, y: 366, kind: 'park', icon: I.film, side: 'below' },
  { name: 'Animal Kingdom', short: 'Animal Kingdom', x: 373, y: 371, kind: 'park', icon: I.tree, side: 'left' },
  { name: 'Universal Studios', short: 'Universal', x: 645, y: 62, kind: 'park', icon: I.ticket, side: 'right' },
  { name: 'Islands of Adventure', short: 'Islands of Adv.', x: 585, y: 92, kind: 'park', icon: I.palm, side: 'left' },
  { name: 'Epic Universe', short: 'Epic Universe', x: 668, y: 150, kind: 'park', icon: I.planet, side: 'right' },
  { name: 'MCO Airport', short: 'MCO', x: 940, y: 180, kind: 'air', icon: I.plane, side: 'below' }
];
const curve = (x1, y1, x2, y2, bend) => {
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
  const cx = (x1 + x2) / 2 - dy / len * len * bend, cy = (y1 + y2) / 2 + dx / len * len * bend;
  return 'M' + x1 + ' ' + y1 + ' Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + x2 + ' ' + y2;
};
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { sel: 0, q: '' };
  }
  renderVals() {
    const sel = this.state.sel;
    const P = PROPS[sel];
    const mins = (p, d) => Math.round(Math.hypot(d.x - p.x, d.y - p.y) * 0.055) + 5;
    const routes = DEST.map((d, i) => ({
      d: curve(P.x, P.y, d.x, d.y, d.kind === 'air' ? -0.12 : (i % 2 ? 0.14 : -0.1)),
      color: d.kind === 'air' ? '#FFFFFF' : '#C7D2FF',
      dash: d.kind === 'air' ? '7 7' : 'none'
    }));
    const dests = DEST.map((d) => {
      const s = d.side;
      return Object.assign({}, d, {
        left: (d.x / 10) + '%', top: (d.y / 6.4) + '%', min: mins(P, d),
        lx: s === 'right' ? '48px' : (s === 'left' ? 'auto' : '50%'),
        rx: s === 'left' ? '48px' : 'auto',
        ty: s === 'above' ? '0' : (s === 'below' ? '46px' : '50%'),
        tf: (s === 'right' || s === 'left') ? 'translateY(-50%)' : (s === 'above' ? 'translate(-50%, -100%) translateY(-6px)' : 'translateX(-50%)'),
        ta: s === 'left' ? 'right' : (s === 'right' ? 'left' : 'center')
      });
    });
    const pins = PROPS.map((p, i) => ({
      name: p.name, left: (p.x / 10) + '%', top: (p.y / 6.4) + '%',
      size: i === sel ? '16px' : (p.hub ? '14px' : '11px'),
      fill: i === sel ? '#FFFFFF' : (p.hub ? '#C7D2FF' : '#4A6BFF'),
      glow: i === sel ? '0 0 0 4px rgba(74,107,255,0.45), 0 0 18px rgba(74,107,255,0.6)' : '0 0 8px rgba(74,107,255,0.5)',
      pick: () => this.setState({ sel: i, q: '' })
    }));
    const q = (this.state.q || '').toLowerCase();
    const matches = q ? PROPS.map((p, i) => ({ name: p.name, area: p.hub ? 'Lake Buena Vista' : p.area, pick: () => this.setState({ sel: i, q: '' }) }))
      .filter((p) => p.name.toLowerCase().indexOf(q) !== -1).slice(0, 4) : [];
    const homes = PROPS.filter((p) => !p.hub);
    const avg = (fn) => Math.round(homes.reduce((s, p) => s + fn(p), 0) / homes.length);
    const kpis = [
      { value: String(homes.length), label: 'vacation homes in this demo' },
      { value: String(homes.filter((p) => p.pets === 'Yes').length), label: 'pet-friendly homes' },
      { value: String(avg((p) => mins(p, DEST[0]))), label: 'avg minutes to Magic Kingdom' },
      { value: String(avg((p) => mins(p, DEST[7]))), label: 'avg minutes to the airport' }
    ];
    return {
      sel: P, selPin: { left: (P.x / 10) + '%', top: (P.y / 6.4) + '%' },
      routes: routes, dests: dests, pins: pins, matches: matches, kpis: kpis, q: this.state.q,
      onSearch: (e) => this.setState({ q: e.target.value })
    };
  }
}
return Component;
})());

DC.register('MapSales', (function () {
const WH = { x: 420, y: 265 };
const STORES = [
  { name: 'Lower Manhattan', x: 835, y: 120, sales: 412, orders: 5900, units: 9800, cat: 'Electronics', growth: 8, side: 'right' },
  { name: 'Jersey City', x: 630, y: 120, sales: 268, orders: 4300, units: 7100, cat: 'Home', growth: 5, side: 'left' },
  { name: 'Hoboken', x: 680, y: 40, sales: 154, orders: 2500, units: 3900, cat: 'Grocery', growth: 3, side: 'left' },
  { name: 'Brooklyn Heights', x: 865, y: 260, sales: 301, orders: 4600, units: 7400, cat: 'Apparel', growth: 11, side: 'right' },
  { name: 'Sunset Park', x: 800, y: 400, sales: 188, orders: 3400, units: 6200, cat: 'Home', growth: -2, side: 'left' },
  { name: 'Bayonne', x: 420, y: 400, sales: 97, orders: 1900, units: 3300, cat: 'Grocery', growth: 1, side: 'right' },
  { name: 'St. George', x: 520, y: 565, sales: 122, orders: 2200, units: 3600, cat: 'Electronics', growth: 4, side: 'right' },
  { name: 'Newark', x: 380, y: 120, sales: 236, orders: 4100, units: 6600, cat: 'Apparel', growth: 6, side: 'right' }
];
const money = (k) => k >= 1000 ? '$' + (k / 1000).toFixed(2) + 'M' : '$' + k + 'k';
const num = (n) => n >= 1000 ? (n / 1000).toFixed(1) + 'k' : String(n);
const curve = (x1, y1, x2, y2, bend) => {
  const dx = x2 - x1, dy = y2 - y1;
  const cx = (x1 + x2) / 2 - dy * bend, cy = (y1 + y2) / 2 + dx * bend;
  return 'M' + x1 + ' ' + y1 + ' Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + x2 + ' ' + y2;
};
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { sel: 0 };
  }
  renderVals() {
    const sel = this.state.sel;
    const S = STORES[sel];
    const max = Math.max.apply(null, STORES.map((s) => s.sales));
    const routes = STORES.map((s, i) => {
      const w = 1.5 + 5 * s.sales / max;
      return {
        d: curve(WH.x, WH.y, s.x, s.y, i % 2 ? 0.12 : -0.12),
        w: w.toFixed(1), glowW: (w * 3).toFixed(1),
        op: i === sel ? '1' : '0.55'
      };
    });
    const pins = STORES.map((s, i) => ({
      name: s.name, salesLabel: money(s.sales),
      left: (s.x / 10) + '%', top: (s.y / 6.4) + '%',
      bg: i === sel ? '#4D7BFF' : '#0A0E1C', fg: i === sel ? '#070A16' : '#8FA8FF',
      glow: i === sel ? '0 0 0 5px rgba(77,123,255,0.25), 0 0 26px #4D7BFF' : '0 0 16px rgba(77,123,255,0.5)',
      lx: s.side === 'right' ? '46px' : 'auto', rx: s.side === 'left' ? '46px' : 'auto',
      ta: s.side === 'left' ? 'right' : 'left',
      pick: () => this.setState({ sel: i })
    }));
    const top = STORES.map((s, i) => ({
      name: s.name, sales: s.sales, salesLabel: money(s.sales),
      bar: Math.round(100 * s.sales / max) + '%',
      rowBg: i === sel ? '#0C1233' : 'transparent',
      pick: () => this.setState({ sel: i })
    })).sort((a, b) => b.sales - a.sales).slice(0, 3);
    const tSales = STORES.reduce((a, s) => a + s.sales, 0);
    const tOrders = STORES.reduce((a, s) => a + s.orders, 0);
    const tUnits = STORES.reduce((a, s) => a + s.units, 0);
    const kpis = [
      { value: money(tSales), label: 'sales this month' },
      { value: num(tOrders), label: 'orders' },
      { value: '$' + Math.round(tSales * 1000 / tOrders), label: 'average ticket' },
      { value: num(tUnits), label: 'units shipped' }
    ];
    const dist = Math.round(Math.hypot(S.x - WH.x, S.y - WH.y) / 40 * 10) / 10;
    const cardRows = [
      { label: 'Sales', value: money(S.sales) },
      { label: 'Average ticket', value: '$' + Math.round(S.sales * 1000 / S.orders) },
      { label: 'Units', value: num(S.units) },
      { label: 'Top category', value: S.cat }
    ];
    return {
      wh: { left: (WH.x / 10) + '%', top: (WH.y / 6.4) + '%' },
      sel: {
        name: S.name, dist: dist,
        growth: (S.growth > 0 ? '+' : '') + S.growth + '%',
        growthColor: S.growth >= 0 ? '#C7D2FF' : '#F0997B'
      },
      routes: routes, pins: pins, top: top, kpis: kpis, cardRows: cardRows
    };
  }
}
return Component;
})());

DC.register('MapOperations', (function () {
const HUB = { x: 459, y: 455 };
const REGIONS = [
  { name: 'Manaus', x: 295, y: 152, del: 180, otif: 84, lead: 4.2, cost: 9.8, side: 'right' },
  { name: 'Belém', x: 439, y: 127, del: 260, otif: 89, lead: 3.1, cost: 7.4, side: 'right' },
  { name: 'Fortaleza', x: 564, y: 161, del: 410, otif: 92, lead: 2.6, cost: 6.1, side: 'right' },
  { name: 'Recife', x: 600, y: 226, del: 520, otif: 94, lead: 2.2, cost: 5.6, side: 'right' },
  { name: 'Salvador', x: 564, y: 300, del: 610, otif: 93, lead: 2.0, cost: 5.2, side: 'right' },
  { name: 'Brasília', x: 446, y: 342, del: 480, otif: 96, lead: 1.4, cost: 4.3, side: 'left' },
  { name: 'Belo Horizonte', x: 496, y: 404, del: 890, otif: 97, lead: 1.1, cost: 3.6, side: 'left' },
  { name: 'Vitória', x: 541, y: 410, del: 340, otif: 95, lead: 1.3, cost: 4.1, side: 'right' },
  { name: 'Rio de Janeiro', x: 505, y: 449, del: 1420, otif: 95, lead: 0.9, cost: 3.4, side: 'right' },
  { name: 'Curitiba', x: 429, y: 495, del: 760, otif: 97, lead: 1.0, cost: 3.5, side: 'left' },
  { name: 'Porto Alegre', x: 405, y: 560, del: 690, otif: 91, lead: 1.6, cost: 4.6, side: 'right' }
];
HUB.x += 120;
REGIONS.forEach((r) => { r.x += 120; });
const OK = 93;
const fmt = (n) => n >= 1000 ? (n / 1000).toFixed(1) + 'k' : String(n);
const curve = (x1, y1, x2, y2, bend) => {
  const dx = x2 - x1, dy = y2 - y1;
  const cx = (x1 + x2) / 2 - dy * bend, cy = (y1 + y2) / 2 + dx * bend;
  return 'M' + x1 + ' ' + y1 + ' Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + x2 + ' ' + y2;
};
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { sel: 0 };
  }
  renderVals() {
    const sel = this.state.sel;
    const R = REGIONS[sel];
    const colorOf = (r) => r.otif >= OK ? '#F2F4FA' : '#FFC857';
    const routes = REGIONS.map((r, i) => {
      const ok = r.otif >= OK;
      return {
        d: curve(HUB.x, HUB.y, r.x, r.y, i % 2 ? 0.15 : -0.15),
        color: colorOf(r), w: i === sel ? '3' : '1.6',
        dash: ok ? 'none' : '6 6'
      };
    });
    const pins = REGIONS.map((r, i) => ({
      name: r.name, otif: r.otif, color: colorOf(r),
      fill: i === sel ? colorOf(r) : '#04061A',
      left: (r.x / 10) + '%', top: (r.y / 6.4) + '%',
      size: i === sel ? '18px' : '12px',
      lx: r.side === 'right' ? '34px' : 'auto', rx: r.side === 'left' ? '34px' : 'auto',
      ta: r.side === 'left' ? 'right' : 'left',
      pick: () => this.setState({ sel: i })
    }));
    const tDel = REGIONS.reduce((a, r) => a + r.del, 0);
    const wOtif = REGIONS.reduce((a, r) => a + r.otif * r.del, 0) / tDel;
    const wCost = REGIONS.reduce((a, r) => a + r.cost * r.del, 0) / tDel;
    const risk = REGIONS.filter((r) => r.otif < OK).length;
    const kpis = [
      { value: fmt(tDel), label: 'deliveries per day', color: '#F2F4FA' },
      { value: wOtif.toFixed(1) + '%', label: 'network OTIF', color: '#F2F4FA' },
      { value: 'R$' + wCost.toFixed(2), label: 'avg cost per delivery', color: '#F2F4FA' },
      { value: String(risk), label: 'regions at risk', color: '#FFC857' }
    ];
    const ok = R.otif >= OK;
    const km = Math.round(Math.hypot(R.x - HUB.x, R.y - HUB.y) * 9.5 / 10) * 10;
    const cardRows = [
      { label: 'OTIF', value: R.otif + '%' },
      { label: 'Deliveries/day', value: fmt(R.del) },
      { label: 'Lead time', value: R.lead.toFixed(1) + ' days' },
      { label: 'Cost/delivery', value: 'R$' + R.cost.toFixed(2) }
    ];
    return {
      hub: { left: (HUB.x / 10) + '%', top: (HUB.y / 6.4) + '%' },
      hubStats: { throughput: fmt(tDel) },
      sel: {
        name: R.name, km: km, color: colorOf(R),
        glow: ok ? 'rgba(242,244,250,0.25)' : 'rgba(255,200,87,0.28)',
        status: ok ? 'On track' : 'At risk'
      },
      routes: routes, pins: pins, kpis: kpis, cardRows: cardRows
    };
  }
}
return Component;
})());

DC.mount('Main', document.getElementById('app'));
