'use strict';
/* ===== utilidades ===== */
const $ = (s) => document.querySelector(s), app = $('#app');
const h = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const guarda = { ler(k) { try { return JSON.parse(localStorage.getItem('gastos.' + k)); } catch { return null; } }, por(k, v) { try { v == null ? localStorage.removeItem('gastos.' + k) : localStorage.setItem('gastos.' + k, JSON.stringify(v)); } catch { /* sem espaço */ } } };
const r2 = (n) => Math.round(n * 100) / 100, soma = (l, f) => r2(l.reduce((a, x) => a + (f(x) || 0), 0));
const rs = (n, cent) => { n = r2(n || 0); const c = cent ?? n % 1 !== 0; return (n < 0 ? '−' : '') + 'R$ ' + Math.abs(n).toLocaleString('pt-BR', { minimumFractionDigits: c ? 2 : 0, maximumFractionDigits: 2 }); };
const rs0 = (n) => rs(Math.round(n || 0));
const num = (s) => { s = String(s ?? '').replace(/[^\d,.-]/g, ''); if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.'); else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, ''); const n = Number(s); return isFinite(n) ? r2(n) : 0; };
const campo = (n) => n ? String(r2(n)).replace('.', ',') : '';
const p2 = (n) => String(n).padStart(2, '0'), iso = (d) => d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
const hoje = () => iso(new Date()), mesDe = (d) => d.slice(0, 7);
const somaMes = (m, n) => { const [a, b] = m.split('-').map(Number), d = new Date(a, b - 1 + n, 1); return d.getFullYear() + '-' + p2(d.getMonth() + 1); };
const difMes = (a, b) => { const x = a.split('-').map(Number), y = b.split('-').map(Number); return (y[0] - x[0]) * 12 + y[1] - x[1]; };
const NOMES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const mesMin = (m) => NOMES[Number(m.slice(5)) - 1].toLowerCase();
const nomeMes = (m) => NOMES[Number(m.slice(5)) - 1] + (m.slice(0, 4) === hoje().slice(0, 4) ? '' : ' ' + m.slice(0, 4));
const novoId = () => Date.now().toString(36) + '-' + Array.from(crypto.getRandomValues(new Uint8Array(5)), (b) => p2(b.toString(16))).join('');
const COR = (c, i) => /^#[0-9a-f]{6}$/i.test(c || '') ? c : ['#7d1836', '#1d3063'][i];
const CORES = [['Bordô', '#7d1836'], ['Azul', '#1d3063'], ['Roxo', '#4a2a6b'], ['Petróleo', '#14505a'], ['Grafite', '#3b3b41']];
const IC = {
  carro: 'M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2M9 17h6M5 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0M15 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
  talher: 'M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7',
  musica: 'M9 18V5l12-2v13M3 18a3 3 0 1 0 6 0 3 3 0 1 0-6 0M15 16a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
  sacola: 'M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4ZM3 6h18M16 10a4 4 0 0 1-8 0',
  camisa: 'M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z',
  saude: 'M12 5v14M5 12h14M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z',
  carrinho: 'M2 2h2l2.7 12.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L22 7H5.1M7 21a1 1 0 1 0 2 0 1 1 0 1 0-2 0M18 21a1 1 0 1 0 2 0 1 1 0 1 0-2 0',
  pata: 'M9 4a2 2 0 1 0 4 0 2 2 0 1 0-4 0M16 8a2 2 0 1 0 4 0 2 2 0 1 0-4 0M18 16a2 2 0 1 0 4 0 2 2 0 1 0-4 0M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z',
  bomba: 'M3 22h12M4 9h10M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0V9.8a2 2 0 0 0-.6-1.4L18 5',
  casa: 'M3 10a2 2 0 0 1 .7-1.5l7-6a2 2 0 0 1 2.6 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 21v-8h6v8',
  presente: 'M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z',
  livro: 'M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20',
  tela: 'M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 21h8M12 17v4',
  cafe: 'M17 8h1a4 4 0 1 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4ZM6 2v2M10 2v2M14 2v2',
  viagem: 'M12 21s7-5.7 7-11a7 7 0 1 0-14 0c0 5.300 7 11 7 11zM9.500 10a2.500 2.500 0 1 0 5 0 2.500 2.500 0 1 0-5 0',
  pontos: 'M4 12h.01M12 12h.01M20 12h.01',
  mais: 'M12 4v16M4 12h16', x: 'M5 5l14 14M19 5 5 19', volta: 'M15 5l-7 7 7 7', ajuste: 'M4 7h9M19 7h1M4 17h1M11 17h9M13 7a3 3 0 1 0 6 0 3 3 0 1 0-6 0M5 17a3 3 0 1 0 6 0 3 3 0 1 0-6 0', seta: 'M9 6l6 6-6 6'
};
const ico = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n] || IC.pontos}"></path></svg>`;
const DECOR = ['mais', 'x', 'volta', 'ajuste', 'seta'];

/* ===== estado e ligação com a planilha ===== */
const S = { d: guarda.ler('dados'), token: guarda.ler('token'), tela: 'inicio', mes: mesDe(hoje()), lado: 'meu', filtro: 'todos', f: {}, folha: null, L: null, nomes: null, quem: null, vis: 'meu', abre: {}, res: null, q: null };
if (S.d?.versao !== 2) S.d = null;
let srv = S.d && JSON.stringify(S.d), pend = 0, rev = 0; // srv: última versão confirmada pela planilha
const enderecoOk = (u) => /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(u) || (['localhost', '127.0.0.1'].includes(location.hostname) && u === location.origin + '/api');
const endereco = () => { const u = window.ENDERECO || guarda.ler('api') || ''; return enderecoOk(u) ? u : ''; };
async function chama(acao, corpo = {}, meu = 0) {
  const rv = rev;
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 30000);
  let r;
  try { r = await (await fetch(endereco(), { method: 'POST', body: JSON.stringify({ acao, token: S.token, ...corpo }), signal: ctl.signal })).json(); }
  catch { const e = new Error('Sem conexão com a planilha'); e.rede = true; throw e; } finally { clearTimeout(t); }
  if (!r.ok) { if (r.erro === 'sessao') { sairLocal(); throw new Error('Entre de novo para continuar'); } throw new Error(r.erro); }
  if (r.dados && r.dados.versao !== 2) throw new Error('Atualize o código da planilha');
  if (r.dados && (acao === 'entrar' || S.token)) { srv = JSON.stringify(r.dados); if (acao === 'entrar' || !S.d || (rv === rev && pend === meu)) S.d = r.dados; guarda.por('dados', r.dados); }
  return r;
}
function sairLocal() { S.token = null; S.d = null; srv = null; guarda.por('token', null); guarda.por('dados', null); S.tela = 'inicio'; S.folha = null; desenha(); }
let relogio;
function avisa(t, bt, acao) { clearTimeout(relogio); const a = $('#aviso'); a.innerHTML = `<div><span>${h(t)}</span>${bt ? `<button type="button">${h(bt)}</button>` : ''}</div>`; if (bt) a.querySelector('button').onclick = () => { a.innerHTML = ''; acao(); }; relogio = setTimeout(() => { a.innerHTML = ''; }, bt ? 6000 : 3500); }
let ocupado = false, corrente = Promise.resolve();
const LISTA = { Lancamentos: 'lancamentos', Categorias: 'categorias', Fixos: 'fixos', Metas: 'metas', Marcas: 'marcas' };
function aplica(acao, c) {
  const k = LISTA[c.aba], p = S.d.pessoas[eu()];
  if (acao === 'salvar') c.itens.forEach((o) => { const n = c.aba === 'Marcas' ? { ...o, quem: S.d.eu } : { ...o }; if (n.tipo === 'presente') { n.pa = 0; n.pb = 0; } const j = S.d[k].findIndex((x) => x.id === o.id); if (j < 0) S.d[k].push(n); else S.d[k][j] = n; });
  if (acao === 'apagar') S.d[k] = S.d[k].filter((x) => !c.ids.includes(x.id));
  if (acao === 'liberar') { const o = S.d.lancamentos.find((x) => x.id === c.id); o.tipo = 'presente liberado'; o[PK[eu()]] = o.valor; }
  if (acao === 'pessoa') { const { ver, cor, foto: f, ...renda } = c.pessoa; if (ver) { p.ver = { ...ver }; p.decidiu = true; } if (cor) p.cor = cor; if (f !== undefined) p.foto = f; Object.assign(p.renda, renda); }
}
/* muda a tela na hora e manda para a planilha em seguida; se não der certo, volta como estava */
function faz(acao, corpo, ok, depois, desfaz) {
  rev++; pend++; aplica(acao, corpo); S.folha = null; depois && depois(); if (ok) avisa(ok, desfaz && 'Desfazer', desfaz); desenha();
  corrente = corrente.then(async () => {
    try { if (S.token) await chama(acao, corpo, 1); }
    catch (e) { if (S.token) { S.d = JSON.parse(srv); avisa(e.rede ? 'Sem internet, a mudança não foi salva' : e.message); desenha(); } }
    finally { pend--; if (!pend && S.token && !S.folha && S.tela !== 'lancar' && !document.activeElement?.matches('input,select')) desenha(); }
  });
  return corrente;
}
/* lançamentos feitos sem internet ficam na fila e sobem depois */
const fila = () => guarda.ler('fila') || [];
let subindo = false;
async function sobe() {
  if (subindo || !S.token || !endereco()) return; subindo = true;
  try { while (fila().length) { const itens = fila()[0]; try { await chama('salvar', { aba: 'Lancamentos', itens }); aplica('salvar', { aba: 'Lancamentos', itens }); } catch (e) { if (e.rede || !S.token) break; avisa('Um lançamento não foi aceito: ' + e.message); } guarda.por('fila', fila().slice(1)); } } finally { subindo = false; }
}
async function atualiza(quieto) { if (!S.token || !endereco()) return; try { await sobe(); if (S.token) { await chama('dados'); if (!S.folha && S.tela !== 'lancar' && !document.activeElement?.matches('input,select')) desenha(); } } catch (e) { if (!quieto) avisa(e.message); } }

/* ===== contas ===== */
const eu = () => S.d.pessoas.findIndex((p) => p.nome === S.d.eu), PK = ['pa', 'pb'], LK = ['limA', 'limB'];
const nomeOutro = () => S.d.pessoas[1 - eu()].nome;
const todos = () => S.d.lancamentos.concat(fila().flat().filter((x) => !S.d.lancamentos.some((y) => y.id === x.id)));
const ehPres = (l) => l.tipo.startsWith('presente');
const doMes = (m) => todos().filter((l) => l.mes === m);
const cat = (id) => S.d.categorias.find((c) => c.id === id) || { id, nome: 'Outros', icone: 'pontos' };
const cats = () => S.d.categorias.filter((c) => c.ativa !== 'não').sort((a, b) => a.ordem - b.ordem);
const meus = (i, m) => doMes(m).filter((l) => l.tipo === 'meu' && l[PK[i]] > 0);
const casal = (m) => doMes(m).filter((l) => l.tipo === 'casal');
const gasto = (i, m) => i === eu() ? soma(meus(i, m), (l) => l[PK[i]]) : soma(Object.values(S.d.resumoOutro[m] || {}), (v) => v);
const limite = (i) => i === eu() ? soma(cats(), (c) => c[LK[i]]) : S.d.limites[i];
const parteCasal = (i, m) => soma(casal(m), (l) => l[PK[i]]), ganha = (p) => p.renda ? r2(p.renda.sal + p.renda.fixo) : null;
const daCasa = (m) => S.d.fixos.filter((f) => f.tipo === 'casa' && parcela(f, m));
const pctRenda = () => { const g = S.d.pessoas.map(ganha); return g[0] === null || g[1] === null || !(g[0] + g[1]) ? null : Math.round(g[0] / (g[0] + g[1]) * 100); };
const pct = (i, m) => { const t = limite(i); return t ? Math.round(gasto(i, m) / t * 100) : null; };
const parcela = (f, m) => { if (f.ativa === 'não') return 0; const n = difMes(f.inicio, m) + 1; return n >= 1 && (!f.parcelas || n <= f.parcelas) ? n : 0; };
const mesCasa = (m) => [0, 1, 2, 3].map((k) => somaMes(m, k)).find((x) => daCasa(x).length) || m;
const fixosDe = (i, m) => S.d.fixos.filter((f) => parcela(f, m) && f[PK[i]] > 0);
const devolve = (i, m) => fixosDe(i, m).filter((f) => f.devolveNome && f.devolveValor > 0);
const movs = (id) => S.d.marcas.filter((x) => x.id.startsWith('mov:' + id + ':') || x.id.startsWith('rec:mov:' + id + ':')).sort((a, b) => b.id.split(':').pop().localeCompare(a.id.split(':').pop()));
const saldo = (m) => r2(m.guardado + soma(movs(m.id), (x) => x.valor)), reservas = () => S.d.metas.filter((m) => m.ativa !== 'não');
const marca = (id) => S.d.marcas.find((x) => x.id === id);
function acerto(m) { let s = 0; const l = [];
  const poe = (nome, quem, pa, pb) => { const q = S.d.pessoas.findIndex((p) => p.nome === quem); if (q < 0) return; const v = q === 0 ? pb : pa; if (v > 0) { s += q === 0 ? v : -v; l.push({ nome, q, v }); } };
  doMes(m).filter((x) => !ehPres(x)).forEach((x) => poe(x.descricao || cat(x.categoria).nome, x.quem, x.pa, x.pb));
  S.d.fixos.filter((f) => parcela(f, m)).forEach((f) => poe(f.nome, f.quem, f.pa, f.pb));
  return { total: r2(Math.abs(s)), deve: s > 0 ? 1 : 0, lista: l }; }

/* ===== telas ===== */
const T = {}, Fo = {};
const volta = (t, para) => `<header class="volta"><button type="button" class="redondo" data-a="ir" data-v="${para}" aria-label="Voltar">${ico('volta')}</button><h1>${h(t)}</h1></header>`;
const mesbar = () => `<div class="mesbar"><h1>${nomeMes(S.mes)}</h1><button type="button" data-a="mes" data-v="-1" aria-label="Mês anterior">‹</button><button type="button" data-a="mes" data-v="1" aria-label="Próximo mês">›</button></div>`;
const foto = (p) => /^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(p.foto) ? `<img src="${p.foto}" alt="">` : `<img src="avatar-${S.d.pessoas.indexOf(p) ? 'bryan' : 'debora'}.png" alt="">`;
const mais = (k, l, n = 5) => l.slice(0, S.abre[k] ? 999 : n).join('') + (l.length > n ? `<button type="button" class="vertudo" data-a="abre" data-v="${k}">${S.abre[k] ? 'Ver menos' : 'Ver todos (' + l.length + ')'}</button>` : '');
const lin = (n, v, a = '', dv = '', sub = '') => `<${a ? `button type="button" data-a="${a}" data-v="${h(dv)}"` : 'div'} class="item"><span>${h(n)}${sub ? `<span class="sub">${h(sub)}</span>` : ''}</span><span class="val">${v}</span></${a ? 'button' : 'div'}>`;
const avisoMes = () => { const x = mesCasa(S.mes); return x !== S.mes && daCasa(x).length ? `<section class="card nota"><p>As contas da casa começam em ${mesMin(x)}. Por isso ${mesMin(S.mes)} ainda está incompleto.</p><button type="button" class="mini" data-a="irMes" data-v="${x}">Ver ${mesMin(x)}</button></section>` : ''; };
const seg = (ops, atual, a) => `<div class="seg">${ops.map(([v, t]) => `<button type="button" data-a="${a}" data-v="${h(v)}" aria-pressed="${v === atual}">${h(t)}</button>`).join('')}</div>`;

T.entrar = () => {
  if (!endereco()) return `<div class="entrar"><h1>Ligar à planilha</h1><p class="fraco">Cole o endereço que o Google mostrou na hora de implantar. Ele termina com /exec.</p><input data-i="api" inputmode="url" autocomplete="off" aria-label="Endereço da planilha" placeholder="https://script.google.com/..."><button type="button" class="btn" data-a="ligar">Continuar</button></div>`;
  if (!S.nomes) return `<div class="entrar"><h1>Abrindo...</h1><button type="button" class="btn leve" data-a="nomes">Tentar de novo</button><button type="button" class="btn nu" data-a="desligar">Trocar o endereço</button></div>`;
  const i = S.nomes.nomes.indexOf(S.quem), novo = i >= 0 && !S.nomes.prontos[i];
  return `<form class="entrar" data-s="entrar"><div><p class="fraco" style="margin-bottom:6px">Los Pollos Hermanos</p><h1>Quem é você?</h1></div>${seg(S.nomes.nomes.map((n) => [n, n]), S.quem, 'quem')}
  ${S.quem ? `${novo ? `<label>Código do casal<input data-i="codigo" autocomplete="off" autocapitalize="characters" value="${h(S.f.codigo)}"></label><p class="fraco">Está na aba "Comece aqui" da planilha.</p>` : ''}<label>${novo ? 'Crie sua senha' : 'Senha'}<input type="password" data-i="senha" autocomplete="${novo ? 'new-password' : 'current-password'}"></label><button class="btn">${novo ? 'Criar e entrar' : 'Entrar'}</button>` : ''}</form>`;
};

T.inicio = () => {
  const i = eu(), m = S.mes, P = S.d.pessoas.map((p, k) => pct(k, m)), tem = doMes(m).some((l) => l.tipo === 'meu');
  const frente = tem && P[0] !== null && P[1] !== null && P[0] !== P[1] ? (P[0] < P[1] ? 0 : 1) : -1, meu = S.lado === 'meu';
  const usado = (c) => meu ? soma(meus(i, m).filter((l) => l.categoria === c.id), (l) => l[PK[i]]) : soma(casal(m).filter((l) => l.categoria === c.id), (l) => l.valor);
  const lim = (c) => meu ? c[LK[i]] : c.limC, lista = cats().map((c) => ({ c, u: usado(c), l: lim(c) })).filter((x) => x.u || x.l);
  const tu = meu ? gasto(i, m) : soma(casal(m), (l) => l.valor), tl = meu ? limite(i) : soma(cats(), (c) => c.limC), nf = fila().length;
  return `<header class="topo">${mesbar()}<button type="button" class="redondo" data-a="ir" data-v="categorias" aria-label="Categorias e limites">${ico('ajuste')}</button></header>
  ${nf ? `<button type="button" class="card linha" data-a="subir"><span>${nf} lançamento${nf > 1 ? 's' : ''} esperando internet</span><span class="b">Enviar</span></button>` : ''}
  <section class="duelo" aria-label="Placar do mês">${S.d.pessoas.map((p, k) => `<button type="button" data-a="perfil" data-v="${k}" style="background:${COR(p.cor, k)}">${k === frente ? '<span class="selo">Na frente</span>' : ''}${foto(p)}<span class="pe"><span class="linha"><span class="b" style="font-size:17px">${h(p.nome)}</span><span class="b" style="font-size:${P[k] === null ? 14 : 25}px">${P[k] === null ? 'sem limite' : P[k] + '%'}</span></span><span class="barra" style="display:block"><i style="width:${Math.min(100, P[k] || 0)}%"></i></span></span></button>`).join('')}</section>
  ${seg([['meu', 'Meus gastos'], ['casal', 'Do casal']], S.lado, 'lado')}
  <section style="padding:0 4px"><div class="fraco">${tl - tu < 0 ? 'Passou do limite' : 'Livre para gastar'}</div><div class="linha" style="align-items:baseline"><div class="grande"${tl - tu < 0 ? ' style="color:var(--alerta)"' : ''}>${rs(Math.abs(Math.trunc(tl - tu)))}</div><div class="fraco">de ${rs(tl)}</div></div></section>
  <section class="card" style="padding:8px 18px">${lista.length ? `<p class="fraco" style="padding:9px 0 3px">${meu ? 'Quanto resta em cada uma' : 'Quanto resta para vocês dois'}</p>` : ''}${lista.map(({ c, u, l }) => { const w = l ? u / l * 100 : 0; return `<button type="button" class="cat limpa" data-a="lancarCat" data-v="${h(c.id)}" aria-label="Lançar em ${h(c.nome)}">${ico(c.icone)}<span>${h(c.nome)}</span><span class="val"${l && u > l ? ' style="color:var(--alerta)"' : ''}>${l ? rs0(l - u) : '<span class="fraco">gastou</span> ' + rs0(u)}</span>${u && l ? `<span class="barra"><i style="width:${Math.min(100, w)}%;${w >= 85 ? 'background:var(--alerta)' : ''}"></i></span>` : ''}</button>`; }).join('') || `<p class="fraco" style="padding:14px 0">Nada por aqui ainda. Defina os limites no botão do topo.</p>`}</section>
  <div class="tresb"><button type="button" class="btn leve" data-a="ir" data-v="extrato">Extrato</button><button type="button" class="btn leve" data-a="simular" data-v="dividir">Simular</button><button type="button" class="btn leve" data-a="ir" data-v="acerto">Acerto</button></div>`;
};

T.extrato = () => {
  const i = eu(), l = doMes(S.mes).filter((x) => S.filtro === 'todos' || (S.filtro === 'dele' ? (x.tipo === 'meu' ? x[PK[1 - i]] > 0 : ehPres(x) && x.quem !== S.d.eu) : S.filtro === 'meu' ? (x.tipo === 'meu' ? x[PK[i]] > 0 : ehPres(x) && x.quem === S.d.eu) : x.tipo === 'casal')).sort((a, b) => (b.data + b.criado).localeCompare(a.data + a.criado));
  let dia = '', o = ''; const D = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
  l.forEach((x) => { if (x.data !== dia) { if (dia) o += '</section>'; dia = x.data; const [a, b, c] = dia.split('-').map(Number); o += `<section class="card" style="padding:12px 18px 5px"><h2 class="fraco" style="font-weight:500">${dia === hoje() ? 'Hoje' : D[new Date(a, b - 1, c).getDay()] + ', ' + c + '/' + p2(b)}</h2>`; }
    const c = cat(x.categoria); o += `<button type="button" class="cat" data-a="abrir" data-v="${h(x.id)}"><span class="ico">${ico(ehPres(x) ? 'presente' : c.icone)}</span><span><span style="display:block;font-weight:500">${h(x.oculto ? 'Presente' : x.descricao || c.nome)}</span><span class="fraco">${h(ehPres(x) ? 'de ' + x.quem : x.tipo === 'casal' ? 'dividido, pagou ' + x.quem : c.nome + ', ' + (x.pa > 0 ? S.d.pessoas[0].nome : S.d.pessoas[1].nome))}</span></span><span class="b">${x.oculto ? '•••••' : rs(x.valor, true)}</span></button>`; });
  return `${volta('Extrato', 'inicio')}<div class="topo">${mesbar()}</div>${seg([['todos', 'Tudo'], ['meu', 'Meus'], ['dele', h(nomeOutro())], ['casal', 'Do casal']], S.filtro, 'filtro')}${o ? o + '</section>' : '<section class="card"><p class="fraco">Nenhum lançamento neste mês.</p></section>'}`;
};

/* --- lançar --- */
const novoL = (o = {}) => ({ c: 0, cat: '', div: false, r: 5000, painel: 'num', desc: '', data: hoje(), n: 1, quem: S.d.eu, ...o });
const centMeu = () => Math.round(S.L.c * S.L.r / 10000);
T.lancar = () => {
  const L = S.L, c = L.cat && cat(L.cat), meu = centMeu(), dele = L.c - meu, pr = L.cat === 'presente', P = S.d.pessoas, i = eu(), o = 1 - i;
    const msg = !L.c ? 'Digite o valor' : pr ? h(P[o].nome) + ' só vai ver que tem um presente' : L.div ? 'Dividido com ' + h(P[o].nome) : L.n > 1 ? `${L.n}x de ${rs(L.c / 100 / L.n, true)}` : c && c[LK[i]] ? `Restam ${rs(c[LK[i]] - soma(meus(i, mesDe(L.data)).filter((x) => x.categoria === c.id && x.id !== L.id), (x) => x[PK[i]]))} em ${h(c.nome)}` : 'Só seu';
  let corpo = '';
  if (L.painel === 'num') { const rep = L.c || L.id ? [] : repetidos(); corpo = `${rep.length ? `<div><div class="fraco" style="margin-bottom:7px">Repetir</div><div class="chips">${rep.map((x, k) => `<button type="button" data-a="repetirRapido" data-v="${k}">${h(x.descricao || cat(x.categoria).nome)} <b>${rs(x.valor)}</b></button>`).join('')}</div></div>` : ''}<div class="teclas">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '00', '0', '←'].map((t) => `<button type="button" data-a="tecla" data-v="${t}"${t === '←' ? ' aria-label="Apagar"' : ''}>${t}</button>`).join('')}</div>`; }
  if (L.painel === 'cat') corpo = `<div class="chips">${cats().map((x) => `<button type="button" data-a="escolheCat" data-v="${h(x.id)}" aria-pressed="${x.id === L.cat}">${h(x.nome)}</button>`).join('')}</div><button type="button" class="btn leve" data-a="editaCat" data-v="">+ Criar categoria</button><div style="flex:1"></div>`;
  if (L.painel === 'det') corpo = `<label>Descrição<input data-l="desc" maxlength="80" value="${h(L.desc)}" placeholder="Opcional"></label><div class="dois"><label>Data<input type="date" data-l="data" value="${h(L.data)}"></label>${L.id || pr ? '' : `<label>Parcelas<select data-l="n">${Array.from({ length: 24 }, (_, k) => `<option value="${k + 1}"${L.n === k + 1 ? ' selected' : ''}>${k ? k + 1 + 'x' : 'À vista'}</option>`).join('')}</select></label>`}</div>${pr ? '' : `<div><div class="fraco" style="margin-bottom:6px">Quem pagou</div>${seg(P.map((p) => [p.nome, p.nome]), L.quem, 'pagou')}</div>`}<div style="flex:1"></div>`;
  return `<header class="volta"><button type="button" class="redondo" data-a="fecharL" aria-label="Fechar">${ico('x')}</button><h1>${L.id ? 'Editar gasto' : 'Novo gasto'}</h1></header>
  <button type="button" data-a="painel" data-v="num" style="text-align:center;padding:2px 0"><span class="grande num" style="display:block">${rs(L.c / 100, true)}</span><span class="fraco" style="display:block;font-size:16px;margin-top:5px">${msg}</span></button>
  <div class="dois"><button type="button" class="btn claro linha" style="padding:0 15px;font-size:16px;display:flex" data-a="painel" data-v="cat"><span>${h(c ? c.nome : 'Categoria')}</span><span aria-hidden="true">⌄</span></button><button type="button" class="btn linha" style="padding:0 15px;font-size:16px;display:flex;background:${L.div ? COR(P[i].cor, i) : '#1f1f22'}" data-a="dividir"${pr ? ' disabled' : ''}><span>${L.div ? 'Dividido' : 'Dividir'}</span><span aria-hidden="true">${L.div ? '✕' : ''}</span></button></div>
  ${L.div ? `<div class="fino"><div class="linha"><button type="button" data-a="digitar">Você <b id="pm">${rs(meu / 100, true)}</b> <span class="fraco" id="qm">${pcs(L.r)}</span></button><span><span class="fraco" id="qo">${pcs(10000 - L.r)}</span> <b id="po">${rs(dele / 100, true)}</b> ${h(P[o].nome)}</span></div>${L.dig ? `<input data-i="minha" data-a2="minha" inputmode="decimal" aria-label="Minha parte em reais" value="${h(S.f.minha)}" placeholder="Minha parte: ${campo(meu / 100)}">` : `<input type="range" data-range min="0" max="100" step="5" value="${Math.round(L.r / 100)}" aria-label="Minha parte em porcentagem" style="--p:${L.r / 100}%;--a:${COR(P[i].cor, i)};--b:${COR(P[o].cor, o)}">`}</div>` : ''}
  <button type="button" class="fraco" style="min-height:36px" data-a="painel" data-v="det">${h((L.data === hoje() ? 'Hoje' : L.data.slice(8) + '/' + L.data.slice(5, 7)) + ', ' + (L.n > 1 ? L.n + 'x' : 'à vista') + (pr ? '' : ', pagou ' + L.quem) + (L.desc ? ', ' + L.desc : ''))} <b style="color:var(--tinta)">Mudar</b></button>
  ${corpo}<button type="button" class="btn" style="min-height:62px" data-a="${L.painel === 'num' || (L.c && L.cat) ? 'salvarL' : 'painel'}" data-v="num"${L.painel === 'num' && !L.c ? ' disabled' : ''}>${L.painel === 'num' || (L.c && L.cat) ? (!L.cat && L.c ? 'Escolher categoria' : L.id ? 'Salvar' : 'Lançar') : 'Pronto'}</button>`;
};
const pcs = (v) => (v / 100).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + '%';
function pintaParte() { const L = S.L, m = centMeu(), t = { pm: rs(m / 100, true), po: rs((L.c - m) / 100, true), qm: pcs(L.r), qo: pcs(10000 - L.r) }; Object.keys(t).forEach((k) => { $('#' + k).textContent = t[k]; }); const e = $('[data-range]'); if (e) e.style.setProperty('--p', L.r / 100 + '%'); }
function repetidos() { const v = {}; todos().filter((l) => !ehPres(l) && !l.grupo && l.quem === S.d.eu).sort((a, b) => b.criado.localeCompare(a.criado)).slice(0, 80).forEach((l) => { const k = [l.categoria, l.descricao, l.valor, l.tipo].join('|'); (v[k] ||= { l, n: 0 }).n++; }); return Object.values(v).sort((a, b) => b.n - a.n).slice(0, 4).map((x) => x.l); }
const deLanc = (l, id) => novoL({ c: Math.round(l.valor * 100), cat: l.categoria, desc: l.descricao, quem: l.quem, div: l[PK[eu()]] < l.valor && !ehPres(l), r: ehPres(l) || !l.valor ? 10000 : l[PK[eu()]] / l.valor * 10000, ...(id ? { id: l.id, data: l.data, grupo: l.grupo, criado: l.criado, mesFixo: l.grupo ? l.mes : null } : {}) });

T.metas = () => {
  const l = reservas(), minha = l.filter((m) => m.dono !== 'casal'), nossa = l.filter((m) => m.dono === 'casal');
  const sec = (t, x, vazio, dono) => `<section class="card"><div class="linha"><h2>${t}</h2><span class="fraco">${x.length ? rs0(soma(x, saldo)) : ''}</span></div>${x.map((m) => { const g = saldo(m); return `<button type="button" class="reserva" data-a="abreRes" data-v="${h(m.id)}"><span class="linha"><span>${h(m.nome)}</span><b>${rs0(g)}</b></span>${m.alvo ? `<span class="barra"><i style="width:${Math.max(0, Math.min(100, g / m.alvo * 100))}%"></i></span><span class="fraco">${g >= m.alvo ? 'Chegou lá' : 'faltam ' + rs0(m.alvo - g)}</span>` : ''}</button>`; }).join('') || `<p class="fraco" style="margin:6px 0 12px">${vazio}</p>`}<button type="button" class="vertudo" data-a="editaMeta" data-v="|${dono}">+ Criar reserva</button></section>`;
  return `<header class="topo"><h1>Reservas</h1></header><section style="padding:0 4px"><div class="fraco">Guardado ao todo</div><div class="grande">${rs0(soma(l, saldo))}</div></section>
  ${sec('Dos dois', nossa, 'Dinheiro que vocês juntam para a casa, uma viagem, o carro.', 'casal')}${sec('Só minhas', minha, 'Seu dinheiro guardado. ' + h(nomeOutro()) + ' não vê no app.', 'meu')}`;
};
T.reserva = () => {
  const m = reservas().find((x) => x.id === S.res); if (!m) return T.metas(); const g = saldo(m), l = movs(m.id);
  return `<header class="volta"><button type="button" class="redondo" data-a="ir" data-v="metas" aria-label="Voltar">${ico('volta')}</button><h1>${h(m.nome)}</h1><button type="button" class="redondo" data-a="editaMeta" data-v="${h(m.id)}" aria-label="Editar reserva">${ico('ajuste')}</button></header>
  <section class="card"><div class="fraco">${m.dono === 'casal' ? 'Guardado por vocês' : 'Guardado por você'}</div><div class="grande" style="font-size:54px">${rs(g)}</div>${m.alvo ? `<div class="barra" style="height:9px;margin:14px 0 9px"><i style="width:${Math.max(0, Math.min(100, g / m.alvo * 100))}%"></i></div><p class="fraco">${g >= m.alvo ? 'Chegou nos ' + rs0(m.alvo) : 'Faltam ' + rs0(m.alvo - g) + ' para chegar em ' + rs0(m.alvo)}</p>` : ''}</section>
  <div class="dois"><button type="button" class="btn" data-a="mover" data-v="1">Guardar</button><button type="button" class="btn leve" data-a="mover" data-v="-1">Retirar</button></div>
  <section class="card"><h2 style="margin-bottom:4px">Histórico</h2>${mais('mov', l.map((x) => lin(x.valor < 0 ? 'Retirou' : 'Guardou', (x.valor < 0 ? '− ' : '+ ') + rs(Math.abs(x.valor)), 'tiraMov', x.id, (m.dono === 'casal' ? x.quem + ', ' : '') + x.data.slice(8) + '/' + x.data.slice(5, 7))), 8)}${m.guardado ? lin('Já tinha no começo', rs(m.guardado)) : ''}${!l.length && !m.guardado ? '<p class="fraco">Cada valor que entrar ou sair aparece aqui.</p>' : ''}</section>`;
};

/* --- painel --- */
const barras = (l, cor) => { const mx = Math.max(1, ...l.map((x) => x.v)); return l.map((x) => `<div style="padding:7px 0"><div class="linha"><span>${h(x.n)}</span><span class="val">${rs0(x.v)}</span></div><div class="barra" style="margin-top:6px;height:8px"><i style="width:${x.v / mx * 100}%;background:${cor}"></i></div></div>`).join(''); };
const colunas = (l, cor) => { const mx = Math.max(1, ...l.map((x) => x.v)); return `<div class="semana" style="grid-template-columns:repeat(${l.length},1fr)">${l.map((x) => `<div><span>${x.v ? Math.round(x.v).toLocaleString('pt-BR') : ''}</span><i style="height:${Math.max(4, x.v / mx * 74)}px;background:${x.on ? cor : x.v ? '#6b6b72' : '#2a2a2e'}"></i><span class="fraco" style="font-size:14px">${x.n}</span></div>`).join('')}</div>`; };
const liq = (i, f) => r2(Math.max(0, f[PK[i]] - (f.devolveNome ? f.devolveValor : 0)));
const COM = { fixos: '#4a78d6', gastos: '#d0567c', parcelas: '#b8862f' };
function faltam(i, m) {
  const l = S.d.fixos.filter((f) => f.ativa !== 'não' && f.parcelas && f[PK[i]] > 0).map((f) => { const n = Math.max(1, difMes(f.inicio, m) + 1), q = f.parcelas - n + 1; return { nome: f.nome, q, t: f.parcelas, v: f[PK[i]], fim: somaMes(f.inicio, f.parcelas - 1), dev: f.devolveNome ? f.devolveNome + ' devolve ' + rs(f.devolveValor) : '', liq: liq(i, f), ini: f.inicio }; });
  const g = {}; todos().filter((x) => x.grupo && !ehPres(x) && x[PK[i]] > 0).forEach((x) => (g[x.grupo] ||= []).push(x));
  Object.values(g).forEach((x) => { const r = x.filter((y) => y.mes >= m); if (r.length) { const ms = x.map((y) => y.mes).sort(); l.push({ nome: (x[0].descricao || cat(x[0].categoria).nome).replace(/ \(\d+\/\d+\)$/, ''), q: r.length, t: x.length, v: r[0][PK[i]], fim: ms.at(-1), dev: '', liq: r[0][PK[i]], ini: ms[0] }); } });
  return l.filter((x) => x.q > 0).sort((a, b) => b.q * b.v - a.q * a.v);
}
const junta = (l) => { const g = {}; l.forEach((x) => { const k = x.nome.includes(': ') ? x.nome.split(': ')[0] : x.nome; (g[k] ||= []).push(x); }); return Object.entries(g).map(([nome, itens]) => ({ nome, itens })); };
T.painel = () => `<header class="topo">${mesbar()}</header>${seg([['meu', 'Só meu'], ['casal', 'Do casal']], S.vis, 'vis')}${avisoMes()}${S.vis === 'meu' ? painelMeu() : painelCasal()}`;
function painelMeu() {
  const i = eu(), m = S.mes, p = S.d.pessoas[i], renda = ganha(p), fx = fixosDe(i, m), cont = soma(fx.filter((f) => !f.parcelas), (f) => liq(i, f)), par = soma(fx.filter((f) => f.parcelas), (f) => liq(i, f));
  const pres = soma(doMes(m).filter((l) => ehPres(l) && l.quem === S.d.eu), (l) => l.valor), g = r2(gasto(i, m) + parteCasal(i, m) + pres), livre = r2(renda - cont - par - g);
  const partes = [['Fixos', cont, COM.fixos], ['Parcelas', par, COM.parcelas], ['Gastos do dia a dia', g, COM.gastos]];
  const porCat = {}; doMes(m).forEach((l) => { const v = ehPres(l) ? (l.quem === S.d.eu ? l.valor : 0) : l[PK[i]]; if (v) porCat[l.categoria] = r2((porCat[l.categoria] || 0) + v); });
  const top = junta(fx.map((f) => ({ nome: f.nome, v: liq(i, f) }))).map((x) => ({ n: x.nome, v: soma(x.itens, (y) => y.v) })).concat(Object.keys(porCat).map((k) => ({ n: cat(k).nome, v: porCat[k] }))).filter((x) => x.v > 0).sort((a, b) => b.v - a.v).slice(0, 5);
  const f = faltam(i, m), gr = junta(f).map((x) => ({ ...x, liq: soma(x.itens, (y) => y.liq), fim: x.itens.map((y) => y.fim).sort().at(-1) })).sort((a, b) => b.liq - a.liq);
  const mp = Array.from({ length: 6 }, (_, k) => { const x = somaMes(m, k); return { n: mesMin(x).slice(0, 3), on: !k, v: soma(f.filter((y) => y.ini <= x && y.fim >= x), (y) => y.liq) }; });
  const fim = f.map((x) => x.fim).sort()[0], saem = f.filter((x) => x.fim === fim), cheia = cats().filter((c) => c[LK[i]]).map((c) => ({ c, w: soma(meus(i, m).filter((l) => l.categoria === c.id), (l) => l[PK[i]]) / c[LK[i]] })).sort((a, b) => b.w - a.w)[0];
  const dicas = [cheia && cheia.w >= .85 ? `${cheia.c.nome} já usou ${Math.round(cheia.w * 100)}% do limite.` : '', fim ? `Em ${mesMin(somaMes(fim, 1))}, ${saem.length > 1 ? saem.length + ' parcelas acabam' : saem[0].nome + ' acaba'} e você ganha ${rs0(soma(saem, (x) => x.liq))} por mês.` : ''].filter(Boolean);
  return `<section class="card"><div class="fraco">${livre < 0 ? 'Faltam' : 'Sobram'} em ${mesMin(m)}</div><div class="grande" style="font-size:54px;${livre < 0 ? 'color:var(--alerta)' : ''}">${rs0(Math.abs(livre))}</div>
  <div class="fluxo" aria-hidden="true">${partes.filter((x) => x[1] > 0).map(([, v, c]) => `<i style="flex:${v} 1 0;background:${c}"></i>`).join('')}${livre > 0 ? `<i style="flex:${livre} 1 0;background:#46464c"></i>` : ''}</div>
  ${lin('Minha renda', renda ? rs0(renda) : 'Colocar', 'ir', 'renda')}${partes.map(([n, v, c]) => `<div class="item"><span><i class="ponto" style="background:${c}"></i>${n}</span><span class="val">${rs0(v)}</span></div>`).join('')}</section>
  ${dicas.length ? `<section class="card nota">${dicas.map((d) => `<p>${h(d)}</p>`).join('')}</section>` : ''}
  <section class="card"><h2 style="margin-bottom:5px">Onde mais vai seu dinheiro</h2>${top.length ? barras(top, COM.gastos) : '<p class="fraco">Nada neste mês.</p>'}</section>
  <section class="card"><h2>Parcelas</h2>${gr.length ? `<p class="fraco" style="margin-top:3px">Quanto você paga por mês, já sem o que te devolvem</p>${colunas(mp, COM.parcelas)}<div style="margin-top:14px">${mais('par', gr.map((x) => lin(x.nome, rs0(x.liq), 'verPar', x.nome, 'até ' + mesMin(x.fim))), 4)}</div>` : '<p class="fraco" style="margin-top:4px">Você não tem parcelas em aberto.</p>'}</section>`;
}
function painelCasal() {
  const m = S.mes, i = eu(), P = S.d.pessoas, G = P.map(ganha), mc = mesCasa(m), casa = daCasa(mc), cs = PK.map((k) => soma(casa, (f) => f[k])), ct = r2(cs[0] + cs[1]);
  const fx = P.map((p, k) => r2((k === i ? soma(fixosDe(k, m), (f) => f[PK[k]]) : S.d.fixosOutro[m] || 0) - soma(devolve(k, m), (f) => f.devolveValor))), gs = P.map((p, k) => r2(gasto(k, m) + parteCasal(k, m))), sb = G.map((v, k) => v === null ? null : r2(v - fx[k] - gs[k]));
  const tr = (t, v) => `<tr><th scope="row">${t}</th>${v.map((x) => `<td>${x === null ? 'fechado' : rs0(x)}</td>`).join('')}</tr>`;
  return `<section class="card"><div class="fraco">Sobra dos dois em ${mesMin(m)}</div><div class="grande" style="font-size:54px">${sb.includes(null) ? '•••••' : rs0(sb[0] + sb[1])}</div>
  <div class="dois" style="margin:15px 0 8px">${P.map((p, k) => `<div class="pessoa" style="background:${COR(p.cor, k)}"><span>${h(p.nome)}</span><b>${sb[k] === null ? 'Fechado' : rs0(sb[k])}</b></div>`).join('')}</div>
  <table><tbody>${tr('Renda', G)}${tr('Fixos e parcelas', fx)}${tr('Dia a dia', gs)}</tbody></table></section>
  <section class="card"><div class="linha"><h2>Contas da casa</h2><b>${casa.length ? rs0(ct) : ''}</b></div>${casa.length ? `${mc !== m ? `<p class="fraco">A partir de ${mesMin(mc)}</p>` : ''}<div class="fluxo" aria-hidden="true">${cs.map((v, k) => v ? `<i style="flex:${v} 1 0;background:${COR(P[k].cor, k)}"></i>` : '').join('')}</div><p class="fraco" style="margin-bottom:6px">${P.map((p, k) => h(p.nome) + ' paga ' + rs0(cs[k])).join(', ')}</p>${casa.sort((x, y) => y.pa + y.pb - x.pa - x.pb).map((f) => lin(f.nome, rs0(f.pa + f.pb), 'editaFixo', f.id)).join('')}` : '<p class="fraco" style="margin:5px 0">Aluguel, luz, internet: o que é dos dois todo mês.</p>'}<div class="dois" style="margin-top:12px"><button type="button" class="btn leve p" data-a="editaFixo" data-v="|casa">+ Conta</button><button type="button" class="btn leve p" data-a="simular" data-v="dividir">Simular divisão</button></div></section>
  <section class="card" style="padding:4px 18px">${lin('Página de ' + P[1 - i].nome, '›', 'perfil', 1 - i)}${lin('O que ' + P[1 - i].nome + ' vê de mim', '›', 'ir', 'visao')}</section>`;
}
Fo.par = (n) => { const i = eu(), l = faltam(i, S.mes).filter((x) => x.nome === n || x.nome.startsWith(n + ': ')); return `<div class="linha"><h2>${h(n)}</h2><button type="button" class="redondo" data-a="fecha" aria-label="Fechar">${ico('x')}</button></div>${l.map((x) => `<section class="card" style="background:#242427">${l.length > 1 ? `<h2 style="margin-bottom:4px">${h(x.nome.split(': ').slice(1).join(': '))}</h2>` : ''}${lin('Parcela', rs(x.v, true))}${lin('Faltam', x.q + ' de ' + x.t)}${lin('Total que falta', rs(r2(x.q * x.v), true))}${lin('Última', mesMin(x.fim) + ' de ' + x.fim.slice(0, 4))}${x.dev ? lin(x.dev.split(' devolve ')[0] + ' devolve', x.dev.split(' devolve ')[1] + ' por mês') : ''}</section>`).join('')}`; };

/* --- página do outro: só o que ele abriu --- */
T.perfil = () => {
  const i = 1 - eu(), p = S.d.pessoas[i], m = S.mes, v = p.ver, res = S.d.resumoOutro[m] || {}, fx = fixosDe(i, m).sort((a, b) => b[PK[i]] - a[PK[i]]), ks = Object.keys(res).filter((k) => k).sort((a, b) => res[b] - res[a]);
  return `<section class="capa" style="background:${COR(p.cor, i)}"><button type="button" class="redondo" style="position:absolute;top:16px;left:16px;z-index:1;background:#09090a" data-a="ir" data-v="inicio" aria-label="Voltar">${ico('volta')}</button>${foto(p)}<div class="pe"><h1>${h(p.nome)}</h1><div class="dir">${rs0(gasto(i, m))} gastos<br>${pct(i, m) === null ? 'sem limite' : pct(i, m) + '% do limite'}</div></div></section><div class="topo">${mesbar()}</div>
  ${p.renda ? `<section class="card linha"><h2>Renda fixa</h2><b>${rs(ganha(p))}</b></section>` : ''}
  <section class="card"><div class="linha"><h2>Gastos</h2><b>${rs(gasto(i, m))}</b></div>${ks.length ? barras(ks.map((k) => ({ n: cat(k).nome, v: res[k] })), COM.gastos) : `<p class="fraco">${v.gastos === 'total' ? h(p.nome) + ' mostra só o total.' : 'Nenhum gasto neste mês.'}</p>`}${v.gastos === 'aberto' && ks.length ? `<button type="button" class="item" data-a="extratoDele"><span>Ver cada compra</span><span class="fraco">›</span></button>` : ''}</section>
  <section class="card"><div class="linha"><h2>Fixos e parcelas</h2><b>${rs(S.d.fixosOutro[m] || 0)}</b></div>${v.fixos === 'aberto' ? mais('dele', fx.map((f) => lin(f.nome, rs0(f[PK[i]])))) : `<p class="fraco">${h(p.nome)} mostra só o total.</p>`}</section>`;
};

/* --- quem vê o quê --- */
const VER0 = { renda: 'aberto', fixos: 'aberto', gastos: 'aberto' };
T.visao = () => {
  const p = S.d.pessoas[eu()], o = h(nomeOutro()), v = S.f.ver ||= { ...(p.decidiu ? p.ver : VER0) };
  const q = (k, t, ops) => `<section class="card"><h2 style="margin-bottom:10px">${t}</h2>${seg(ops.map(([a, b]) => [a, b]), v[k], 'ver_' + k)}<p class="fraco" style="margin-top:9px">${ops.find((x) => x[0] === v[k])[2]}</p></section>`;
  return `${p.decidiu ? volta('O que ' + nomeOutro() + ' vê', 'eu') : `<h1 style="margin-top:12px">Aqui um vê o outro</h1><p class="fraco">Já deixei tudo aberto entre vocês. Se quiser guardar algo, mude aqui, agora ou depois.</p>`}
  ${q('renda', 'Minha renda', [['aberto', 'Mostrar'], ['fechado', 'Esconder', o + ' não vê seu salário nem quanto sobra.']].map((x) => x[2] ? x : [...x, o + ' vê seu salário, vale e bônus.']))}
  ${q('fixos', 'Meus fixos e parcelas', [['aberto', 'Mostrar', o + ' vê cada um. '], ['total', 'Só o total', o + ' vê quanto somam, sem saber quais são.']])}
  ${q('gastos', 'Meus gastos do dia a dia', [['aberto', 'Tudo', o + ' vê cada compra, com nome e data.'], ['categoria', 'Categoria', o + ' vê, por exemplo, Uber R$ 64, sem cada corrida.'], ['total', 'Só o total', o + ' vê um número só no mês.']])}
  <section class="card"><h2>Sempre aparece para os dois</h2><p class="fraco" style="margin-top:5px">Contas da casa, gastos divididos, metas do casal e a porcentagem do limite. Valor de presente nunca aparece antes de você liberar.</p></section><button type="button" class="btn" data-a="salvaVer">Salvar</button>`;
};

T.eu = () => {
  const i = eu(), p = S.d.pessoas[i], m = S.mes, cor = COR(p.cor, i), g = gasto(i, m), fx = fixosDe(i, m), dv = devolve(i, m), renda = ganha(p);
  return `<section class="capa" style="background:${cor}">${foto(p)}<div class="pe"><h1>${h(p.nome)}</h1><div class="dir">${rs0(g)} gastos<br>${pct(i, m) === null ? 'sem limite' : pct(i, m) + '% do limite'}</div></div></section>
  <button type="button" class="card linha" style="text-align:left" data-a="ir" data-v="renda"><span><span class="fraco" style="display:block">Meu salário e renda fixa</span><span class="b" style="font-size:24px">${renda ? rs(renda) : 'Colocar meu salário'}</span></span><span class="mini" style="display:grid;place-items:center">Mudar</span></button>
  <div class="topo">${mesbar()}</div>${avisoMes()}
  ${dv.length ? `<section class="card"><h2 style="margin-bottom:4px">A receber</h2>${[...new Set(dv.map((f) => f.devolveNome))].map((n) => { const l = dv.filter((f) => f.devolveNome === n), ok = l.every((f) => marca('rec:' + f.id + ':' + m)); return `<div class="item"><span>${h(n)}<span class="sub">${rs0(soma(l, (f) => f.devolveValor))}${ok ? ', recebido' : ''}</span></span><span style="display:flex;gap:7px">${ok ? '' : `<button type="button" class="mini nu" data-a="cobrar" data-v="${h(n)}">Cobrar</button>`}<button type="button" class="mini" data-a="recebi" data-v="${h(n)}">${ok ? 'Desfazer' : 'Recebi'}</button></span></div>`; }).join('')}</section>` : ''}
  ${[['Todo mês', fx.filter((f) => !f.parcelas), 'con'], ['Parcelas', fx.filter((f) => f.parcelas), 'eupar']].map(([t, l, k]) => `<section class="card"><div class="linha" style="margin-bottom:4px"><h2>${t}</h2><span class="fraco">${rs0(soma(l, (f) => f[PK[i]]))}</span></div>${mais(k, l.sort((a, b) => b[PK[i]] - a[PK[i]]).map((f) => lin(f.nome, rs0(f[PK[i]]), 'editaFixo', f.id, f.parcelas ? parcela(f, m) + ' de ' + f.parcelas : ''))) || '<p class="fraco">Nada neste mês.</p>'}</section>`).join('')}
  <button type="button" class="btn leve" data-a="editaFixo" data-v="">+ Gasto fixo ou parcelado</button>
  ${true ? `<section class="card"><h2>Personalizar</h2><div class="linha" style="min-height:58px;flex-wrap:wrap"><span>Minha cor</span><div class="cores">${CORES.map(([n, c]) => `<button type="button" data-a="cor" data-v="${c}" aria-label="${n}" aria-pressed="${c === cor}"><i style="background:${c}"></i></button>`).join('')}</div></div><button type="button" class="item" data-a="foto"><span>Minha foto</span><span class="fraco">Trocar ›</span></button><button type="button" class="item" data-a="ir" data-v="visao"><span>O que ${h(nomeOutro())} vê</span><span class="fraco">Escolher ›</span></button><button type="button" class="item" data-a="ir" data-v="categorias"><span>Categorias e limites</span><span class="fraco">${cats().length} ›</span></button><button type="button" class="item" data-a="convite"><span>Convidar ${h(nomeOutro())}</span><span class="fraco">Copiar link ›</span></button><button type="button" class="item" data-a="sair"><span>Sair</span><span class="fraco">›</span></button></section>` : ''}`;
};

T.categorias = () => `${volta('Categorias e limites', 'inicio')}<p class="fraco" style="padding:0 4px">Gasto só seu conta no seu limite. Gasto dividido conta no limite do casal.</p><section class="card" style="padding:6px 16px">${cats().map((c) => `<button type="button" class="cat" data-a="editaCat" data-v="${h(c.id)}"><span class="ico">${ico(c.icone)}</span><span><span style="display:block;font-weight:500">${h(c.nome)}</span><span class="fraco">${c.id === 'presente' ? 'valor oculto para ' + h(nomeOutro()) : [c[LK[eu()]] ? 'meu ' + rs(c[LK[eu()]]) : '', c.limC ? 'casal ' + rs(c.limC) : ''].filter(Boolean).join(', ') || 'sem limite'}</span></span><span class="fraco">›</span></button>`).join('')}</section><button type="button" class="btn" data-a="editaCat" data-v="">+ Criar categoria</button>`;

T.renda = () => {
  const p = S.d.pessoas[eu()], r = p.renda;
  return `${volta('Renda', 'eu')}<p class="fraco" style="padding:0 4px">Coloque o que cai todo mês. Bônus vai separado, embaixo.</p>
  <form data-s="renda" class="card" style="display:flex;flex-direction:column;gap:13px">${[['sal', 'Salário líquido, o que cai na conta'], ['fixo', 'Outra renda fixa'], ['va', 'Vale-alimentação, só para mercado']].map(([k, n]) => `<label>${n}<input data-i="r_${k}" inputmode="decimal" value="${h(S.f['r_' + k] ?? campo(r[k]))}" placeholder="0"></label>`).join('')}<button class="btn">Salvar</button></form>
  <section class="card" style="background:#3a0c1b"><div class="linha"><h2>Bônus e extras</h2><span class="b">${rs(soma(r.extras, (x) => x.valor))}</span></div><p style="font-size:15px;color:#ecd3da;margin:5px 0 9px">Só entra quando cair. Não aumenta seu limite do mês.</p>${r.extras.map((x, k) => `<div class="item" style="border-color:#5f1a30"><span>${h(x.nome)}</span><span class="linha"><b>${rs(x.valor)}</b><button type="button" data-a="tiraExtra" data-v="${k}" aria-label="Apagar ${h(x.nome)}" style="width:44px;height:44px">✕</button></span></div>`).join('')}<button type="button" class="btn claro" style="margin-top:8px;font-size:16px" data-a="novoExtra">+ Registrar entrada extra</button></section>
  <button type="button" class="item" style="padding:0 4px" data-a="ir" data-v="visao"><span>${h(nomeOutro())} ${p.ver.renda === 'aberto' ? 'vê' : 'não vê'} sua renda</span><span class="fraco">Mudar ›</span></button>`;
};

T.acerto = () => {
  const a = acerto(S.mes), P = S.d.pessoas, id = 'acerto:' + S.mes, ok = marca(id);
  return `${volta('Acerto do mês', 'inicio')}<p class="fraco" style="padding:0 4px">Quando um paga sozinho algo que era dos dois, aqui aparece quanto o outro passa.</p><div class="topo">${mesbar()}</div><section class="card" style="background:${COR(P[a.deve].cor, a.deve)}">${a.total ? `<div>${h(P[a.deve].nome)} ${ok && r2(ok.valor) === a.total ? 'pagou' : 'passa'} para ${h(P[1 - a.deve].nome)}</div><div class="grande" style="font-size:54px">${rs(a.total, true)}</div>` : '<div class="b" style="font-size:24px">Ninguém deve nada</div>'}</section>
  ${ok && r2(ok.valor) !== a.total ? `<p class="fraco" style="padding:0 4px">Vocês já acertaram ${rs(ok.valor, true)}, mas os lançamentos mudaram depois.</p>` : ''}
  <section class="card">${a.lista.map((x) => `<div class="item"><span>${h(x.nome)}<span class="fraco" style="display:block">pagou ${h(P[x.q].nome)}</span></span><span class="dir"><b>${rs(x.v, true)}</b><span class="fraco" style="display:block">de ${h(P[1 - x.q].nome)}</span></span></div>`).join('') || '<p class="fraco">Quando um pagar algo dividido, a conta aparece aqui.</p>'}</section>
  ${a.total ? `<button type="button" class="btn ${ok ? 'leve' : ''}" data-a="acertar">${ok && r2(ok.valor) === a.total ? 'Desmarcar acerto' : 'Marcar como acertado'}</button>` : ''}`;
};

T.simular = () => {
  const q = S.q, P = S.d.pessoas, div = q.modo === 'dividir';
  return `${volta('Simular', 'inicio')}${seg([['dividir', 'Dividir contas'], ['comprar', 'Comprar algo']], q.modo, 'simular')}
  ${div ? `<p class="fraco" style="padding:0 4px">Teste quanto cada um pagaria. É só uma conta, não muda nada no app.</p>
  <section class="card form"><div class="dois">${P.map((p, k) => `<label>Renda de ${h(p.nome)}<input data-q="g${k}" inputmode="decimal" placeholder="0" value="${h(q['g' + k])}"></label>`).join('')}</div><label>Total das contas da casa<input class="gr" data-q="t" inputmode="decimal" placeholder="0" value="${h(q.t)}"></label>${daCasa(mesCasa(S.mes)).length ? `<p class="fraco">Inclui ${h(daCasa(mesCasa(S.mes)).map((f) => f.nome.toLowerCase()).join(', '))}.</p>` : ''}</section>
  ${seg([['renda', 'Pela renda'], ['meio', 'Metade'], ['livre', 'Escolher']], q.div, 'qdiv')}
  ${q.div === 'livre' ? `<input type="range" data-q="pc" min="0" max="100" step="1" value="${q.pc}" aria-label="Parte de ${h(P[0].nome)} em porcentagem" style="--p:${q.pc}%;--a:${COR(P[0].cor, 0)};--b:${COR(P[1].cor, 1)}">` : ''}`
  : `<p class="fraco" style="padding:0 4px">Pensando em comprar algo? Digite o preço e veja se cabe no seu mês, já contando seus fixos, parcelas e limite.</p>
  <section class="card form"><label>Quanto custa<input class="gr" data-q="v" inputmode="decimal" value="${h(q.v)}" placeholder="0"></label><label>Como vai pagar<select data-q="n">${Array.from({ length: 12 }, (_, k) => `<option value="${k + 1}"${Number(q.n) === k + 1 ? ' selected' : ''}>${k ? k + 1 + 'x' : 'À vista'}</option>`).join('')}</select></label></section>`}
  <div id="res">${resSim()}</div>`;
};
function resSim() { return S.q.modo === 'dividir' ? resDividir() : resComprar(); }
function resDividir() {
  const q = S.q, P = S.d.pessoas, g = [num(q.g0), num(q.g1)], t = num(q.t), pc = q.div === 'meio' ? 50 : q.div === 'livre' ? Number(q.pc) : g[0] + g[1] ? g[0] / (g[0] + g[1]) * 100 : 50, a = r2(t * pc / 100), v = [a, r2(t - a)], mc = mesCasa(S.mes), c = daCasa(mc), hj = PK.map((k) => soma(c, (f) => f[k]));
  const pes = P.map((p, k) => r2((k === eu() ? soma(fixosDe(k, mc), (f) => f[PK[k]]) : S.d.fixosOutro[mc] || 0) - hj[k] - soma(devolve(k, mc).filter((f) => f.tipo !== 'casa'), (f) => f.devolveValor)));
  if (!t) return '<p class="fraco" style="padding:0 4px">Digite o total das contas para ver a divisão.</p>';
  if (q.div === 'renda' && !(g[0] + g[1])) return '<p class="fraco" style="padding:0 4px">Digite a renda dos dois para dividir por ela.</p>';
  return `<div class="dois">${P.map((p, k) => `<section class="pessoa gde" style="background:${COR(p.cor, k)}"><span>${h(p.nome)} paga</span><b>${rs0(v[k])}</b><span>${Math.round(k ? 100 - pc : pc)}% das contas</span></section>`).join('')}</div>
  <section class="card" style="margin-top:14px"><table><thead><tr><td></td>${P.map((p) => `<th scope="col">${h(p.nome)}</th>`).join('')}</tr></thead><tbody>${[['Renda', g], ['Paga da casa', v], ['Fixos e parcelas pessoais', pes], ['<b>Sobra</b>', g.map((x, k) => x - v[k] - pes[k])]].map(([t2, l], n) => `<tr><th scope="row">${t2}</th>${l.map((x) => `<td>${n === 3 ? `<b${x < 0 ? ' style="color:var(--alerta)"' : ''}>${rs0(x)}</b>` : rs0(x)}</td>`).join('')}</tr>`).join('')}</tbody></table><p class="fraco" style="margin-top:8px">Valores de ${mesMin(mc)}, antes dos gastos do dia a dia.${hj[0] + hj[1] ? ` Hoje, da casa, ${h(P[0].nome)} paga ${rs0(hj[0])} e ${h(P[1].nome)} paga ${rs0(hj[1])}.` : ''}</p></section>`;
}
function resComprar() {
  const i = eu(), v = num(S.q.v), n = Number(S.q.n || 1), par = r2(v / n), r = S.d.pessoas[i].renda, renda = r.sal + r.fixo, m0 = mesDe(hoje()), lim = limite(i); if (!v) return '';
  const fut = Array.from({ length: Math.max(3, n) }, (_, k) => { const m = somaMes(m0, k), resta = renda ? renda - soma(fixosDe(i, m), (f) => f[PK[i]]) + soma(devolve(i, m), (f) => f.devolveValor) : lim, teto = lim ? Math.min(lim, resta) : resta; return { m, v: r2(teto - gasto(i, m) - (k < n ? par : 0)) }; }), ruim = fut.find((x) => x.v < 0);
  return `<section class="card" style="background:${ruim ? '#7d1836' : '#1d3063'}"><div class="b" style="font-size:27px;line-height:1.15">${ruim ? 'Melhor esperar' : 'Cabe no mês'}</div><p style="margin-top:7px">${n > 1 ? n + 'x de ' + rs(par, true) + '. ' : ''}${ruim ? 'Em ' + mesMin(ruim.m) + ' faltariam ' + rs0(-ruim.v) + '.' : 'Ainda sobram ' + rs0(fut[0].v) + ' para gastar em ' + mesMin(m0) + '.'}</p></section>
  <section class="card" style="margin-top:14px"><h2 style="margin-bottom:4px">O que sobra para gastar</h2>${fut.slice(0, 6).map((x) => `<div class="item"><span>${nomeMes(x.m)}</span><span class="val"${x.v < 0 ? ' style="color:var(--alerta)"' : ''}>${rs0(x.v)}</span></div>`).join('')}</section>`;
}

/* ===== folhas (janelas) ===== */
const botoes = (id, apaga, txt = 'Salvar') => `<button class="btn">${txt}</button>${id ? `<button type="button" class="btn nu" data-a="${apaga}" data-v="${h(id)}">Apagar</button>` : ''}`;
Fo.lanc = (id) => { const l = todos().find((x) => x.id === id); if (!l) return ''; const c = cat(l.categoria), meuP = l.quem === S.d.eu, dele = l.tipo === 'meu' && !(l[PK[eu()]] > 0) && !meuP;
  return `<div class="linha"><h2>${h(l.oculto ? 'Presente' : l.descricao || c.nome)}</h2><button type="button" class="redondo" data-a="fecha" aria-label="Fechar">${ico('x')}</button></div>${l.oculto ? `<p class="fraco">${h(l.quem)} comprou um presente. O valor aparece quando for liberado.</p>` : `<div class="grande" style="font-size:46px">${rs(l.valor, true)}</div><p class="fraco">${h(c.nome)}, ${l.data.split('-').reverse().join('/')}, pagou ${h(l.quem)}${l.tipo === 'casal' ? `<br>${S.d.pessoas.map((p, k) => h(p.nome) + ' ' + rs(l[PK[k]], true)).join(', ')}` : ''}</p>${l.tipo === 'presente' && meuP ? `<button type="button" class="btn" data-a="liberar" data-v="${h(id)}">Já entreguei, mostrar valor</button>` : ''}${dele || (ehPres(l) && !meuP) ? '' : `${ehPres(l) ? '' : `<button type="button" class="btn" data-a="repetir" data-v="${h(id)}">Lançar de novo hoje</button>`}<div class="dois"><button type="button" class="btn leve" data-a="editaL" data-v="${h(id)}">Editar</button><button type="button" class="btn leve" data-a="apagaL" data-v="${h(id)}">Apagar</button></div>`}${l.grupo && !ehPres(l) ? `<button type="button" class="btn nu" data-a="apagaGrupo" data-v="${h(l.grupo)}">Apagar todas as parcelas</button>` : ''}`}`; };
Fo.cat = (id) => { const c = S.d.categorias.find((x) => x.id === id) || {}, f = S.f;
  return `<form data-s="cat"><div class="form"><h2>${id ? 'Editar categoria' : 'Criar categoria'}</h2><label>Nome<input data-i="c_nome" maxlength="40" required value="${h(f.c_nome)}"></label><div><div class="fraco" style="margin-bottom:7px">Ícone</div><div class="chips">${Object.keys(IC).filter((k) => !DECOR.includes(k)).map((k) => `<button type="button" data-a="icone" data-v="${k}" aria-label="${k}" aria-pressed="${f.c_ico === k}" style="width:46px;padding:0;display:grid;place-items:center">${ico(k)}</button>`).join('')}</div></div>${id === 'presente' ? '' : `<div class="dois"><label>Meu limite<input data-i="c_meu" inputmode="decimal" placeholder="0" value="${h(f.c_meu)}"></label><label>Do casal<input data-i="c_cas" inputmode="decimal" placeholder="0" value="${h(f.c_cas)}"></label></div>`}<p class="fraco">Tem parcela ou repete todo mês, como "Gastos pai"? Use <button type="button" class="b" style="color:var(--tinta);text-decoration:underline" data-a="editaFixo" data-v="">Gasto fixo</button>.</p>${botoes(id === 'presente' ? '' : c.id, 'apagaCat')}</div></form>`; };
Fo.meta = (id) => `<form data-s="meta"><div class="form"><h2>${id ? 'Editar reserva' : 'Nova reserva'}</h2><label>Nome<input data-i="m_nome" maxlength="50" required value="${h(S.f.m_nome)}" placeholder="Ex.: Viagem"></label>${id ? '' : `${seg([['casal', 'Dos dois'], [S.d.eu, 'Só minha']], S.f.m_dono, 'dono')}<label>Quanto já tem guardado<input data-i="m_tem" inputmode="decimal" placeholder="0" value="${h(S.f.m_tem)}"></label>`}<label>Quero chegar em (opcional)<input data-i="m_alvo" inputmode="decimal" placeholder="Sem meta" value="${h(S.f.m_alvo)}"></label>${botoes(id, 'apagaMeta')}</div></form>`;
Fo.mover = (s) => { const m = reservas().find((x) => x.id === S.res); return `<form data-s="mover"><div class="form"><h2>${s > 0 ? 'Guardar em' : 'Retirar de'} ${h(m.nome)}</h2><label>Quanto<input class="gr" data-i="mv" inputmode="decimal" placeholder="0" autocomplete="off" value="${h(S.f.mv)}"></label><p class="fraco">Tem ${rs(saldo(m))} guardado.</p><button class="btn">${s > 0 ? 'Guardar' : 'Retirar'}</button></div></form>`; };
const parteFixo = () => { const v = num(S.f.x_v), a = r2(v * S.f.x_pc / 100); return [a, r2(v - a)]; };
Fo.fixo = (id) => { const f = S.f, par = f.x_tipo === 'par', P = S.d.pessoas, i = eu(), o = 1 - i, [a, b] = parteFixo(), dois = f.x_de === 'dois';
  return `<form data-s="fixo"><div class="form"><h2>${id ? 'Editar gasto' : 'Gasto fixo ou parcelado'}</h2><label>O que é<input data-i="x_nome" maxlength="60" required value="${h(f.x_nome)}" placeholder="Ex.: Academia"></label>${seg([['con', 'Todo mês'], ['par', 'Parcelado']], f.x_tipo, 'tipoFixo')}
  <label>${par ? 'Valor de cada parcela' : 'Valor por mês'}<input class="gr" data-i="x_v" data-fx inputmode="decimal" placeholder="0" value="${h(f.x_v)}"></label>
  ${par ? `<div class="frase"><span>Em ${mesMin(S.mes)} é a parcela</span><input data-i="x_atual" inputmode="numeric" aria-label="Número da parcela" value="${h(f.x_atual)}"><span>de</span><input data-i="x_total" inputmode="numeric" aria-label="Total de parcelas" value="${h(f.x_total)}"></div>` : ''}
  ${seg([['meu', 'Só meu'], ['dois', 'Dos dois']], f.x_de, 'deFixo')}
  ${dois ? `<div class="fino"><div class="linha"><button type="button" data-a="fxDigita">Você <b id="fa">${rs(a, true)}</b></button><span><b id="fb">${rs(b, true)}</b> ${h(P[o].nome)}</span></div>${f.x_dig ? `<input data-i="x_minha" data-fxm inputmode="decimal" aria-label="Minha parte em reais" placeholder="Minha parte: ${campo(a)}" value="${h(f.x_minha)}">` : `<input type="range" data-fxr min="0" max="100" step="5" value="${Math.round(f.x_pc)}" aria-label="Minha parte em porcentagem" style="--p:${f.x_pc}%;--a:${COR(P[i].cor, i)};--b:${COR(P[o].cor, o)}">`}</div>` : ''}
  ${f.x_mais ? `${dois ? `<label>Quem paga o boleto<select data-i="x_quem"><option value="">Cada um paga sua parte</option>${P.map((p) => `<option${f.x_quem === p.nome ? ' selected' : ''}>${h(p.nome)}</option>`).join('')}</select></label>` : ''}<div class="dois"><label>Quem me devolve<input data-i="x_dn" maxlength="30" placeholder="Ex.: Pai" value="${h(f.x_dn)}"></label><label>Quanto por mês<input data-i="x_dv" inputmode="decimal" placeholder="0" value="${h(f.x_dv)}"></label></div>` : `<button type="button" class="vertudo" data-a="maisFixo">Alguém te devolve uma parte?</button>`}
  ${botoes(id, 'apagaFixo')}${id && !par ? `<button type="button" class="btn nu" data-a="encerraFixo" data-v="${h(id)}">Parar a partir de ${mesMin(S.mes)}</button>` : ''}</div></form>`; };
Fo.extra = () => `<form data-s="extra"><div style="display:flex;flex-direction:column;gap:14px"><h2>Entrada extra</h2><label>O que foi<input data-i="e_nome" maxlength="40" required placeholder="Ex.: Bônus"></label><label>Valor<input data-i="e_val" inputmode="decimal" required></label><button class="btn">Salvar</button></div></form>`;
Fo.sim = (o) => `<h2>${h(o.t)}</h2>${o.s ? `<p class="fraco">${h(o.s)}</p>` : ''}<button type="button" class="btn" data-a="simOk">${h(o.b)}</button><button type="button" class="btn nu" data-a="fecha">Cancelar</button>`;
const pergunta = (t, s, b, fn) => { S.folha = ['sim', { t, s, b, fn }]; desenha(); };

/* ===== desenho ===== */
const PAI = { categorias: 'inicio', simular: 'inicio', acerto: 'inicio', extrato: 'inicio', perfil: 'inicio', renda: 'eu', visao: 'eu', reserva: 'metas' };
let anterior = '', folhaAnt = '';
function desenha() {
  const dentro = S.token && S.d, decide = dentro && !S.d.pessoas[eu()].decidiu, tela = decide ? 'visao' : dentro ? S.tela : 'entrar', solto = !dentro || decide || tela === 'lancar', y = scrollY;
  const at = document.activeElement?.dataset?.i, pos = at && document.activeElement.selectionStart;
  app.className = solto ? 'solto' : '';
  const atual = PAI[tela] || tela, aba = (t, n) => `<button type="button" data-a="ir" data-v="${t}"${atual === t ? ' aria-current="page"' : ''}>${n}</button>`;
  app.innerHTML = T[tela]() + (solto ? '' : `<nav><div>${aba('inicio', 'Início')}${aba('painel', 'Painel')}<button type="button" class="mais" data-a="lancar" aria-label="Lançar gasto">${ico('mais')}</button>${aba('metas', 'Reservas')}${aba('eu', 'Eu')}</div></nav>`) + (dentro && S.folha ? `<div class="folha${folhaAnt === S.folha[0] ? '' : ' abre'}" data-a="fora"><div role="dialog" aria-modal="true">${Fo[S.folha[0]](S.folha[1])}</div></div>` : '');
  document.body.style.overflow = dentro && S.folha ? 'hidden' : '';
  if (tela === anterior) scrollTo(0, y); else { scrollTo(0, 0); app.classList.add('troca'); } anterior = tela; folhaAnt = dentro && S.folha ? S.folha[0] : '';
  if (dentro && (S.folha || (tela !== 'inicio' && !decide)) && !history.state?.g) history.pushState({ g: 1 }, '');
  if (at) { const e = app.querySelector(`[data-i="${at}"]`); if (e) { e.focus({ preventScroll: true }); try { if (e.type !== 'range') e.setSelectionRange(pos, pos); } catch { /* campo sem seleção */ } } }
}
const vai = (t) => { S.tela = t; S.folha = null; S.f = {}; desenha(); };

/* ===== ações ===== */
const A = {
  ir: (v) => vai(v), perfil: (v) => { if (Number(v) === eu()) { S.vis = 'meu'; vai('painel'); } else vai('perfil'); },
  abre: (v) => { S.abre[v] = !S.abre[v]; desenha(); }, irMes: (v) => { S.mes = v; desenha(); }, verPar: (v) => { S.folha = ['par', v]; desenha(); },
  mes: (v) => { S.mes = somaMes(S.mes, Number(v)); desenha(); }, lado: (v) => { S.lado = v; desenha(); }, filtro: (v) => { S.filtro = v; desenha(); },
  subir: async () => { await sobe(); fila().length ? avisa('Ainda sem internet') : avisa('Tudo enviado'); desenha(); },
  /* entrada */
  ligar: () => { const u = String(S.f.api || '').trim(); if (!enderecoOk(u)) return avisa('Confira o endereço: ele termina com /exec'); guarda.por('api', u); S.f = {}; A.nomes(); },
  desligar: () => { guarda.por('api', null); S.nomes = null; desenha(); },
  nomes: async () => { desenha(); try { S.nomes = await chama('nomes'); } catch (e) { avisa(e.message); } desenha(); },
  quem: (v) => { S.quem = v; S.f = {}; desenha(); },
  sair: () => pergunta('Sair do app neste aparelho?', fila().length ? 'Há lançamentos que ainda não foram enviados e eles serão perdidos.' : '', 'Sair', async () => { try { await chama('sair'); } catch { /* sai mesmo assim */ } guarda.por('fila', null); S.nomes = null; S.quem = null; sairLocal(); A.nomes(); }),
  /* lançar */
  simular: (v) => { const G = S.d.pessoas.map(ganha); S.q = { ...(S.q && S.tela === 'simular' ? S.q : { g0: campo(G[0]), g1: campo(G[1]), t: campo(soma(daCasa(mesCasa(S.mes)), (f) => f.pa + f.pb)), div: 'renda', pc: pctRenda() ?? 50, v: '', n: 1 }), modo: v }; if (S.tela === 'simular') desenha(); else vai('simular'); }, qdiv: (v) => { S.q.div = v; desenha(); },
  lancar: () => { $('#aviso').innerHTML = ''; S.L = novoL(); vai('lancar'); }, lancarCat: (v) => { $('#aviso').innerHTML = ''; S.L = novoL({ cat: v, div: S.lado === 'casal' && v !== 'presente' }); vai('lancar'); },
  fecharL: () => { vai(S.L.id ? 'extrato' : 'inicio'); }, painel: (v) => { S.L.painel = S.L.painel === v ? 'num' : v; desenha(); },
  tecla: (t) => { const L = S.L; L.c = t === '←' ? Math.floor(L.c / 10) : Math.min(9999999, Number(String(L.c) + t)); desenha(); },
  escolheCat: (v) => { S.L.cat = v; if (v === 'presente') { S.L.div = false; S.L.n = 1; S.L.quem = S.d.eu; } S.L.painel = 'num'; desenha(); },
  dividir: () => { const L = S.L; L.div = !L.div; L.r = 5000; L.dig = false; S.f.minha = ''; desenha(); },
  digitar: () => { S.L.dig = !S.L.dig; S.f.minha = ''; desenha(); if (S.L.dig) $('[data-i=minha]').focus(); },
  pagou: (v) => { S.L.quem = v; desenha(); }, repetirRapido: (k) => { S.L = deLanc(repetidos()[k]); desenha(); },
  salvarL: async () => {
    const L = S.L; if (!L.c) return avisa('Digite o valor'); if (!L.cat) { L.painel = 'cat'; return desenha(); }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(L.data)) return avisa('Confira a data');
    const i = eu(), pr = L.cat === 'presente', meuC = pr ? 0 : L.div ? centMeu() : L.c, n = pr || L.id ? 1 : L.n, g = L.grupo || (n > 1 ? novoId() : ''), ag = new Date().toISOString(), itens = [];
    const fatia = (t, k) => Math.floor(t / n) + (k < t % n ? 1 : 0);
    for (let k = 0; k < n; k++) { const tot = fatia(L.c, k), m = Math.min(tot, fatia(meuC, k)), o = tot - m; itens.push({ id: L.id || novoId(), data: L.data, mes: L.mesFixo || somaMes(mesDe(L.data), k), valor: tot / 100, descricao: n > 1 ? (L.desc || cat(L.cat).nome) + ` (${k + 1}/${n})` : L.desc, categoria: L.cat, quem: L.quem, [PK[i]]: m / 100, [PK[1 - i]]: o / 100, tipo: pr ? 'presente' : m && o ? 'casal' : 'meu', grupo: g, criado: L.criado || ag }); }
    if (L.id) return faz('salvar', { aba: 'Lancamentos', itens }, 'Salvo', () => vai('extrato'));
    guarda.por('fila', fila().concat([itens])); S.mes = mesDe(L.data); vai('inicio'); const nome = cat(L.cat).nome;
    avisa(`Lançado em ${nome}`, 'Desfazer', async () => { const ids = itens.map((x) => x.id); while (subindo) await new Promise((r) => setTimeout(r, 150)); const f = fila(), q = f.filter((x) => x[0].id !== ids[0]); if (q.length !== f.length) { guarda.por('fila', q); desenha(); } else faz('apagar', { aba: 'Lancamentos', ids }, 'Desfeito'); });
    await sobe(); if (S.tela !== 'lancar' && !S.folha) desenha();
  },
  /* extrato */
  abrir: (v) => { S.folha = ['lanc', v]; desenha(); }, fecha: () => { S.folha = null; desenha(); }, fora: (v, e, ev) => { if (ev.target === e) A.fecha(); }, simOk: () => { const f = S.folha[1].fn; S.folha = null; desenha(); f(); },
  repetir: (v) => { S.L = deLanc(todos().find((x) => x.id === v)); vai('lancar'); }, editaL: (v) => { if (!S.d.lancamentos.some((x) => x.id === v)) return avisa('Espere enviar para a planilha'); S.L = deLanc(todos().find((x) => x.id === v), true); vai('lancar'); },
  apagaL: (v) => { const f = fila(), q = f.map((g) => g.filter((x) => x.id !== v)).filter((g) => g.length); pergunta('Apagar este gasto?', '', 'Apagar', () => { if (JSON.stringify(q) !== JSON.stringify(f)) guarda.por('fila', q); S.d.lancamentos.some((x) => x.id === v) ? faz('apagar', { aba: 'Lancamentos', ids: [v] }, 'Apagado') : desenha(); }); },
  apagaGrupo: (v) => pergunta('Apagar todas as parcelas?', '', 'Apagar todas', () => faz('apagar', { aba: 'Lancamentos', ids: S.d.lancamentos.filter((x) => x.grupo === v).map((x) => x.id) }, 'Apagadas')),
  liberar: (v) => pergunta('Mostrar o valor do presente?', nomeOutro() + ' vai ver o valor no app e na planilha.', 'Mostrar', () => faz('liberar', { id: v }, 'Valor liberado')),
  /* categorias */
  editaCat: (v) => { const c = S.d.categorias.find((x) => x.id === v); S.f = c ? { c_nome: c.nome, c_ico: c.icone, c_meu: campo(c[LK[eu()]]), c_cas: campo(c.limC) } : { c_ico: 'pontos' }; S.folha = ['cat', v]; desenha(); },
  icone: (v) => { S.f.c_ico = v; desenha(); },
  apagaCat: (v) => { const c = S.d.categorias.find((x) => x.id === v); pergunta('Apagar ' + c.nome + '?', 'Os gastos já lançados continuam no extrato.', 'Apagar', () => faz('salvar', { aba: 'Categorias', itens: [{ ...c, ativa: 'não' }] }, 'Apagada')); },
  /* metas */
  abreRes: (v) => { S.res = v; vai('reserva'); },
  editaMeta: (v) => { const [id, dono] = v.split('|'), m = S.d.metas.find((x) => x.id === id); S.f = m ? { m_nome: m.nome, m_alvo: campo(m.alvo) } : { m_dono: dono === 'meu' ? S.d.eu : 'casal' }; S.folha = ['meta', id]; desenha(); },
  dono: (v) => { S.f.m_dono = v; desenha(); },
  mover: (v) => { S.f = {}; S.folha = ['mover', Number(v)]; desenha(); $('[data-i=mv]').focus(); },
  tiraMov: (v) => pergunta('Desfazer este registro?', 'O valor da reserva volta como era antes.', 'Desfazer', () => faz('apagar', { aba: 'Marcas', ids: [v] }, 'Desfeito')),
  apagaMeta: (v) => pergunta('Apagar esta reserva?', 'O histórico dela também some.', 'Apagar', () => { const ids = movs(v).map((x) => x.id); if (ids.length) faz('apagar', { aba: 'Marcas', ids }); faz('apagar', { aba: 'Metas', ids: [v] }, 'Apagada', () => { S.tela = 'metas'; }); }),
  /* fixos */
  editaFixo: (v) => { const [id, de] = v.split('|'), f = S.d.fixos.find((x) => x.id === id), i = eu(), t = f ? r2(f.pa + f.pb) : 0; if (f && f.tipo !== 'casa' && !(f[PK[i]] > 0)) return;
    S.f = f ? { x_nome: f.nome, x_tipo: f.parcelas ? 'par' : 'con', x_atual: f.parcelas ? Math.max(1, difMes(f.inicio, S.mes) + 1) : 1, x_total: f.parcelas || '', x_v: campo(t), x_pc: t ? f[PK[i]] / t * 100 : 50, x_de: f.tipo === 'casa' || f[PK[i]] < t ? 'dois' : 'meu', x_quem: f.quem, x_dn: f.devolveNome, x_dv: campo(f.devolveValor), x_mais: !!(f.devolveNome || f.quem) } : { x_tipo: 'con', x_atual: 1, x_pc: 50, x_de: de === 'casa' ? 'dois' : 'meu' }; S.folha = ['fixo', id]; desenha(); },
  deFixo: (v) => { S.f.x_de = v; if (v === 'dois' && S.f.x_pc >= 100) S.f.x_pc = 50; desenha(); }, maisFixo: () => { S.f.x_mais = true; desenha(); }, fxDigita: () => { S.f.x_dig = !S.f.x_dig; S.f.x_minha = ''; desenha(); if (S.f.x_dig) $('[data-fxm]').focus(); },
  tipoFixo: (v) => { S.f.x_tipo = v; desenha(); }, apagaFixo: (v) => pergunta('Apagar de todos os meses?', 'Para parar só daqui para a frente, use Parar.', 'Apagar', () => faz('apagar', { aba: 'Fixos', ids: [v] }, 'Apagado')),
  encerraFixo: (v) => { const f = S.d.fixos.find((x) => x.id === v), n = difMes(f.inicio, S.mes); n < 1 ? A.apagaFixo(v) : faz('salvar', { aba: 'Fixos', itens: [{ ...f, parcelas: n }] }, 'Encerrado', () => { S.folha = null; }); },
  recebi: (n) => { const m = S.mes, l = devolve(eu(), m).filter((f) => f.devolveNome === n), id = (f) => 'rec:' + f.id + ':' + m; l.every((f) => marca(id(f))) ? faz('apagar', { aba: 'Marcas', ids: l.map(id) }, 'Desfeito') : faz('salvar', { aba: 'Marcas', itens: l.map((f) => ({ id: id(f), valor: f.devolveValor, data: hoje() })) }, 'Recebido'); },
  cobrar: (n) => { const l = devolve(eu(), S.mes).filter((f) => f.devolveNome === n && !marca('rec:' + f.id + ':' + S.mes)); manda(`Oi! Passando a sua parte de ${nomeMes(S.mes).toLowerCase()}: ${rs(soma(l, (f) => f.devolveValor), true)}.\n` + l.map((f) => `${f.nome}: ${rs(f.devolveValor, true)}`).join('\n')); },
  acertar: () => { const a = acerto(S.mes), id = 'acerto:' + S.mes, ok = marca(id); ok && r2(ok.valor) === a.total ? faz('apagar', { aba: 'Marcas', ids: [id] }) : faz('salvar', { aba: 'Marcas', itens: [{ id, valor: a.total, data: hoje() }] }, 'Acertado'); },
  /* pessoa */
  cor: (v) => faz('pessoa', { pessoa: { cor: v } }), vis: (v) => { S.vis = v; desenha(); }, ver_renda: (v) => { S.f.ver.renda = v; desenha(); }, ver_fixos: (v) => { S.f.ver.fixos = v; desenha(); }, ver_gastos: (v) => { S.f.ver.gastos = v; desenha(); },
  extratoDele: () => { S.filtro = 'dele'; vai('extrato'); },
  salvaVer: () => { const n = !S.d.pessoas[eu()].decidiu; faz('pessoa', { pessoa: { ver: S.f.ver } }, 'Salvo', () => { S.f = {}; S.tela = n ? 'inicio' : 'eu'; }); },
  novoExtra: () => { S.f = {}; S.folha = ['extra']; desenha(); }, tiraExtra: (k) => { const x = S.d.pessoas[eu()].renda.extras; pergunta('Apagar ' + x[k].nome + '?', '', 'Apagar', () => faz('pessoa', { pessoa: { extras: x.filter((_, j) => j !== Number(k)) } })); },
  convite: () => manda(location.origin + location.pathname + '#api=' + encodeURIComponent(endereco())),
  foto: () => { const e = document.createElement('input'); e.type = 'file'; e.accept = 'image/*'; e.onchange = async () => { if (!e.files[0]) return; try { const f = await reduz(e.files[0]); faz('pessoa', { pessoa: { foto: f } }, 'Foto trocada'); } catch { avisa('Não consegui abrir essa imagem'); } }; e.click(); }
};
async function manda(t) { try { if (navigator.share) await navigator.share({ text: t }); else { await navigator.clipboard.writeText(t); avisa('Copiado'); } } catch (e) { if (e.name !== 'AbortError') avisa('Não consegui copiar'); } }
async function reduz(arq) { const u = URL.createObjectURL(arq), im = new Image(); im.src = u; await im.decode(); let k = Math.min(1, 320 / Math.max(im.width, im.height)); for (let q = .85; q > .3; q -= .12) { const c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); let d = c.toDataURL('image/webp', q); if (!d.startsWith('data:image/webp')) d = c.toDataURL('image/jpeg', q); if (d.length < 47000) { URL.revokeObjectURL(u); return d; } k *= .85; } throw new Error(); }

/* ===== formulários ===== */
const E = {
  entrar: async () => { if (!S.f.senha) return avisa('Digite a senha'); if (ocupado) return; ocupado = true; try { const r = await chama('entrar', { quem: S.quem, senha: S.f.senha, codigo: S.f.codigo }); S.token = r.token; guarda.por('token', r.token); S.f = {}; S.tela = 'inicio'; desenha(); abreAtalho(); } catch (e) { avisa(e.message); } finally { ocupado = false; } },
  renda: () => { const r = S.d.pessoas[eu()].renda, v = (k) => S.f['r_' + k] === undefined ? r[k] : num(S.f['r_' + k]); faz('pessoa', { pessoa: { sal: v('sal'), fixo: v('fixo'), va: v('va') } }, 'Renda salva', () => { S.f = {}; }); },
  extra: () => { const v = num(S.f.e_val); if (!v) return avisa('Digite o valor'); faz('pessoa', { pessoa: { extras: S.d.pessoas[eu()].renda.extras.concat({ nome: S.f.e_nome, valor: v, data: hoje() }) } }, 'Registrado', () => { S.folha = null; }); },
  cat: () => { const f = S.f, id = S.folha[1], c = S.d.categorias.find((x) => x.id === id) || { id: novoId(), limA: 0, limB: 0, ordem: 100 + S.d.categorias.length, ativa: 'sim' }, i = eu(); if (!String(f.c_nome || '').trim()) return avisa('Dê um nome'); faz('salvar', { aba: 'Categorias', itens: [{ ...c, nome: f.c_nome.trim(), icone: f.c_ico, [LK[i]]: num(f.c_meu), limC: num(f.c_cas) }] }, 'Salva', () => { S.folha = null; if (S.tela === 'lancar') { S.L.cat = c.id; S.L.painel = 'num'; } }); },
  meta: () => { const f = S.f, id = S.folha[1], v = S.d.metas.find((x) => x.id === id); if (!String(f.m_nome || '').trim()) return avisa('Dê um nome'); const o = v ? { ...v, nome: f.m_nome.trim(), alvo: num(f.m_alvo) } : { id: novoId(), nome: f.m_nome.trim(), alvo: num(f.m_alvo), guardado: num(f.m_tem), dono: f.m_dono, ativa: 'sim' }; faz('salvar', { aba: 'Metas', itens: [o] }, v ? 'Salvo' : 'Reserva criada', () => { S.f = {}; }); },
  mover: () => { const s = S.folha[1], m = reservas().find((x) => x.id === S.res), v = num(S.f.mv); if (!(v > 0)) return avisa('Digite o valor'); if (s < 0 && v > saldo(m)) return avisa('Só tem ' + rs(saldo(m)) + ' guardado'); const id = (m.dono === 'casal' ? 'mov:' : 'rec:mov:') + m.id + ':' + novoId(); faz('salvar', { aba: 'Marcas', itens: [{ id, valor: r2(s * v), data: hoje() }] }, (s > 0 ? 'Guardou ' : 'Retirou ') + rs(v), () => { S.f = {}; }, () => faz('apagar', { aba: 'Marcas', ids: [id] }, 'Desfeito')); },
  fixo: () => { const f = S.f, id = S.folha[1], v = S.d.fixos.find((x) => x.id === id), par = f.x_tipo === 'par', at = parseInt(f.x_atual, 10), tot = parseInt(f.x_total, 10), i = eu(), t = num(f.x_v), dois = f.x_de === 'dois', [a, b] = dois ? parteFixo() : [t, 0]; if (!(t > 0)) return avisa('Digite o valor'); if (par && !(at >= 1 && tot >= at && tot <= 480)) return avisa('Confira o número das parcelas'); if (f.x_dn && !num(f.x_dv)) return avisa('Digite quanto devolvem');
    faz('salvar', { aba: 'Fixos', itens: [{ id: id || novoId(), nome: f.x_nome.trim(), [PK[i]]: a, [PK[1 - i]]: b, quem: dois ? f.x_quem || '' : '', inicio: par ? somaMes(S.mes, 1 - at) : v && !v.parcelas ? v.inicio : S.mes, parcelas: par ? tot : 0, devolveNome: f.x_dn || '', devolveValor: f.x_dn ? num(f.x_dv) : 0, ativa: 'sim', tipo: dois ? 'casa' : v && v.tipo === 'discreto' ? 'discreto' : 'pessoal' }] }, 'Salvo', () => { S.f = {}; if (S.tela === 'lancar') S.tela = 'eu'; }); }
};
document.addEventListener('click', (ev) => { const e = ev.target.closest('[data-a]'); if (e && A[e.dataset.a]) A[e.dataset.a](e.dataset.v, e, ev); });
document.addEventListener('submit', (ev) => { ev.preventDefault(); const f = ev.target.dataset.s; if (E[f]) E[f](); });
document.addEventListener('input', (ev) => { const e = ev.target, d = e.dataset; if (d.i) S.f[d.i] = e.value; if (d.l) { S.L[d.l] = d.l === 'n' ? Number(e.value) : e.value; } if (d.a2 === 'minha' && S.L.c) { S.L.r = Math.max(0, Math.min(S.L.c, Math.round(num(e.value) * 100))) / S.L.c * 10000; pintaParte(); } if ('range' in d) { S.L.r = Number(e.value) * 100; pintaParte(); } if ('r' in d) desenha();
  if (d.q) { S.q[d.q] = e.value; if (d.q === 'pc') e.style.setProperty('--p', e.value + '%'); $('#res').innerHTML = resSim(); }
  if ('fxr' in d) { S.f.x_pc = Number(e.value); e.style.setProperty('--p', e.value + '%'); } if ('fxm' in d && num(S.f.x_v)) S.f.x_pc = Math.max(0, Math.min(100, num(e.value) / num(S.f.x_v) * 100));
  if (('fxr' in d || 'fxm' in d || 'fx' in d) && $('#fa')) { const [a, b] = parteFixo(); $('#fa').textContent = rs(a, true); $('#fb').textContent = rs(b, true); } });
addEventListener('popstate', () => { if (!S.token || !S.d) return; if (S.folha) A.fecha(); else if (S.tela !== 'inicio') vai(S.tela === 'lancar' ? 'inicio' : PAI[S.tela] || 'inicio'); });
document.addEventListener('change', (ev) => { const d = ev.target.dataset; if (d.l === 'n' || d.l === 'data') desenha(); });
document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && S.folha) A.fecha(); else if (S.tela === 'lancar' && S.L?.painel === 'num' && !S.folha && !ev.target.matches('input,select')) { if (/^\d$/.test(ev.key)) A.tecla(ev.key); if (ev.key === 'Backspace') A.tecla('←'); } });
document.addEventListener('visibilitychange', () => { if (!document.hidden) atualiza(true); });
addEventListener('online', () => atualiza(true));

function abreAtalho() { if (location.hash === '#lancar' && S.token && S.d) { history.replaceState(null, '', location.pathname); A.lancar(); } }
(function inicia() {
  const m = /^#api=(.+)$/.exec(location.hash);
  if (m) { let u = ''; try { u = decodeURIComponent(m[1]); } catch { /* link quebrado */ } if (enderecoOk(u) && !endereco()) guarda.por('api', u); history.replaceState(null, '', location.pathname); }
  desenha(); if (S.token && S.d) { abreAtalho(); atualiza(true); } else if (S.token && endereco()) chama('dados').then(desenha, (e) => { avisa(e.message); if (S.token) desenha(); else A.nomes(); }); else if (endereco()) A.nomes();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
