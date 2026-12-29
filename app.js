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
  certo: 'M20 6L9 17l-5-5', gear: 'M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2zM9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0', lapis: 'M21.17 6.81a1 1 0 0 0-3.99-3.98L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5zM15 5l4 4', olho: 'M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
  mais: 'M12 4v16M4 12h16', x: 'M5 5l14 14M19 5 5 19', volta: 'M15 5l-7 7 7 7', ajuste: 'M4 7h9M19 7h1M4 17h1M11 17h9M13 7a3 3 0 1 0 6 0 3 3 0 1 0-6 0M5 17a3 3 0 1 0 6 0 3 3 0 1 0-6 0', seta: 'M9 6l6 6-6 6'
};
const ico = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n] || IC.pontos}"></path></svg>`;
const DECOR = ['mais', 'x', 'volta', 'ajuste', 'seta'];

/* ===== estado e ligação com a planilha ===== */
const S = { d: guarda.ler('dados'), token: guarda.ler('token'), tela: 'inicio', mes: mesDe(hoje()), lado: 'meu', filtro: 'todos', f: {}, folha: null, L: null, nomes: null, quem: null, aba: 'resumo', auto: true, abre: {}, res: null, q: null, c: null, lim: 0, mp: null, al: null, de: 'inicio' };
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
  rev++; pend++; aplica(acao, corpo); if (corpo.aba === 'Fixos') S.c = null; S.folha = null; depois && depois(); if (ok) avisa(ok, desfaz && 'Desfazer', desfaz); desenha();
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
const todos = () => S.d.lancamentos.concat(fila().flat().filter((x) => !S.d.lancamentos.some((y) => y.id === x.id))).filter((x) => x.tipo !== 'adiantamento');
const ehPres = (l) => l.tipo.startsWith('presente');
const doMes = (m) => todos().filter((l) => l.mes === m);
const cat = (id) => S.d.categorias.find((c) => c.id === id) || { id, nome: 'Outros', icone: 'pontos' };
const cats = () => S.d.categorias.filter((c) => c.ativa !== 'não').sort((a, b) => a.ordem - b.ordem);
const meus = (i, m) => doMes(m).filter((l) => l.tipo === 'meu' && l[PK[i]] > 0);
const casal = (m) => doMes(m).filter((l) => l.tipo === 'casal');
const ganha = (p) => p.renda ? r2(p.renda.sal + p.renda.fixo) : null;
const daCasa = (m) => S.d.fixos.filter((f) => f.tipo === 'casa' && parcela(f, m));
const pctRendaX = () => { const g = S.d.pessoas.map(ganha); return g[0] && g[1] ? g[0] / (g[0] + g[1]) * 100 : null; };
const pctRenda = () => { const g = S.d.pessoas.map(ganha); return g[0] === null || g[1] === null || !(g[0] + g[1]) ? null : Math.round(g[0] / (g[0] + g[1]) * 100); };
const parcela = (f, m) => { if (f.ativa === 'não') return 0; const n = difMes(f.inicio, m) + 1; return n >= 1 && (!f.parcelas || n <= f.parcelas) ? n : 0; };
const mesCasa = (m) => [0, 1, 2, 3].map((k) => somaMes(m, k)).find((x) => daCasa(x).length) || m;
const fixosDe = (i, m) => S.d.fixos.filter((f) => parcela(f, m) && f[PK[i]] > 0);
const devolve = (i, m) => fixosDe(i, m).filter((f) => f.devolveNome && f.devolveValor > 0);
const movs = (id) => S.d.marcas.filter((x) => x.id.startsWith('mov:' + id + ':') || x.id.startsWith('rec:mov:' + id + ':')).sort((a, b) => b.id.split(':').pop().localeCompare(a.id.split(':').pop()));
const saldo = (m) => r2(m.guardado + soma(movs(m.id), (x) => x.valor)), reservas = () => S.d.metas.filter((m) => m.ativa !== 'não');
const marca = (id) => S.d.marcas.find((x) => x.id === id);
/* vale-alimentação: todo gasto de mercado sai dele; o que passar é dividido na proporção combinada */
const VALE = 'mercado', va = (k) => marca('cfg:va' + k)?.valor ?? (S.d.pessoas[k].renda?.va || 0), extra = (k) => marca('cfg:ex' + k)?.valor ?? [100, 200][k];
const noVale = (m) => doMes(m).filter((l) => !ehPres(l) && l.categoria === VALE);
function vale(m) { const v = [va(0), va(1)], x = [extra(0), extra(1)], g = soma(noVale(m), (l) => l.valor), t = r2(v[0] + v[1]), a = r2(Math.max(0, g - t)), s = x[0] + x[1], p = r2(a * (s ? x[0] / s : .5)); return { v, x, g, t, a, partes: [p, r2(a - p)] }; }
const mercadoX = (i, m) => { const v = vale(m); return m >= mesDe(hoje()) ? Math.max(v.partes[i], v.x[i]) : v.partes[i]; };
const doDia = (i, m) => doMes(m).filter((l) => ehPres(l) || l.categoria !== VALE).map((l) => ({ l, v: ehPres(l) ? (l.quem === S.d.pessoas[i].nome && !l.oculto ? l.valor : 0) : l[PK[i]] })).filter((x) => x.v > 0);
const liq = (i, f) => r2(Math.max(0, f[PK[i]] - (f.devolveNome ? f.devolveValor : 0)));
/* tudo que é da pessoa no mês, sem a parte que é de terceiros */
function conta(i, m) {
  const f = fixosDe(i, m), t = (l) => soma(l, (x) => liq(i, x)), casa = t(f.filter((x) => x.tipo === 'casa')), fixos = t(f.filter((x) => x.tipo !== 'casa' && !x.parcelas)), parc = t(f.filter((x) => x.tipo !== 'casa' && x.parcelas)), dia = soma(doDia(i, m), (x) => x.v), merc = mercadoX(i, m), renda = ganha(S.d.pessoas[i]) || 0;
  return { casa, fixos, parc, merc, dia, renda, sobra: r2(renda - casa - fixos - parc - merc - dia) };
}
function acerto(m) { let s = 0; const l = [];
  const poe = (nome, quem, pa, pb) => { const q = S.d.pessoas.findIndex((p) => p.nome === quem); if (q < 0) return; const v = q === 0 ? pb : pa; if (v > 0) { s += q === 0 ? v : -v; l.push({ nome, q, v }); } };
  doMes(m).filter((x) => !ehPres(x) && x.categoria !== VALE).forEach((x) => poe(x.descricao || cat(x.categoria).nome, x.quem, x.pa, x.pb));
  S.d.fixos.filter((f) => parcela(f, m)).forEach((f) => poe(f.nome, f.quem, f.pa, f.pb));
  return { total: r2(Math.abs(s)), deve: s > 0 ? 1 : 0, lista: l }; }

/* ===== telas ===== */
const T = {}, Fo = {};
const gear = () => `<button type="button" class="redondo" data-a="ir" data-v="ajustes" aria-label="Configurações">${ico('gear')}</button>`;
const volta = (t, para) => `<header class="volta"><button type="button" class="redondo" data-a="ir" data-v="${para}" aria-label="Voltar">${ico('volta')}</button><h1>${h(t)}</h1>${S.tela === 'ajustes' ? '<span></span>' : gear()}</header>`;
const mesbar = () => `<div class="mesbar"><h1>${nomeMes(S.mes)}</h1><button type="button" data-a="mes" data-v="-1" aria-label="Mês anterior">‹</button><button type="button" data-a="mes" data-v="1" aria-label="Próximo mês">›</button></div>`;
const foto = (p) => /^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(p.foto) ? `<img src="${p.foto}" alt="">` : `<img src="avatar-${S.d.pessoas.indexOf(p) ? 'bryan' : 'debora'}.png" alt="">`;
const mais = (k, l, n = 5) => l.slice(0, S.abre[k] ? 999 : n).join('') + (l.length > n ? `<button type="button" class="vertudo" data-a="abre" data-v="${k}">${S.abre[k] ? 'Ver menos' : 'Ver todos (' + l.length + ')'}</button>` : '');
const lin = (n, v, a = '', dv = '', sub = '') => `<${a ? `button type="button" data-a="${a}" data-v="${h(dv)}"` : 'div'} class="item"><span>${h(n)}${sub ? `<span class="sub">${h(sub)}</span>` : ''}</span><span class="val">${v}</span></${a ? 'button' : 'div'}>`;
const avisoMes = () => { const x = mesCasa(S.mes); return S.auto && S.mes !== mesDe(hoje()) ? `<p class="fraco" style="padding:0 4px">Mostrando ${mesMin(S.mes)}, que é quando as contas da casa começam.</p>` : x !== S.mes && daCasa(x).length ? `<p class="fraco" style="padding:0 4px">As contas da casa só começam em ${mesMin(x)}.</p>` : ''; };
const seg = (ops, atual, a) => `<div class="seg">${ops.map(([v, t]) => `<button type="button" data-a="${a}" data-v="${h(v)}" aria-pressed="${v === atual}">${h(t)}</button>`).join('')}</div>`;

T.entrar = () => {
  if (!endereco()) return `<div class="entrar"><h1>Ligar à planilha</h1><p class="fraco">Cole o endereço que o Google mostrou na hora de implantar. Ele termina com /exec.</p><input data-i="api" inputmode="url" autocomplete="off" aria-label="Endereço da planilha" placeholder="https://script.google.com/..."><button type="button" class="btn" data-a="ligar">Continuar</button></div>`;
  if (!S.nomes) return `<div class="entrar"><h1>Abrindo...</h1><button type="button" class="btn leve" data-a="nomes">Tentar de novo</button><button type="button" class="btn nu" data-a="desligar">Trocar o endereço</button></div>`;
  const i = S.nomes.nomes.indexOf(S.quem), novo = i >= 0 && !S.nomes.prontos[i];
  return `<form class="entrar" data-s="entrar"><div><p class="fraco" style="margin-bottom:6px">Lavanderia</p><h1>Quem é você?</h1></div>${seg(S.nomes.nomes.map((n) => [n, n]), S.quem, 'quem')}
  ${S.quem ? `${novo ? `<label>Código do casal<input data-i="codigo" autocomplete="off" autocapitalize="characters" value="${h(S.f.codigo)}"></label><p class="fraco">Está na aba "Comece aqui" da planilha.</p>` : ''}<label>${novo ? 'Crie sua senha' : 'Senha'}<input type="password" data-i="senha" autocomplete="${novo ? 'new-password' : 'current-password'}"></label>${novo ? '<p class="fraco">Aqui vocês dois veem os gastos um do outro. Só o valor dos presentes fica escondido.</p>' : ''}<button class="btn">${novo ? 'Criar e entrar' : 'Entrar'}</button>` : ''}</form>`;
};

const linhaL = (x) => { const c = cat(x.categoria), P = S.d.pessoas; return `<button type="button" class="cat" data-a="abrir" data-v="${h(x.id)}"><span class="ico">${ico(ehPres(x) ? 'presente' : c.icone)}</span><span><span style="display:block;font-weight:500">${h(x.oculto ? 'Presente' : x.descricao || c.nome)}</span><span class="fraco">${h(ehPres(x) ? 'de ' + x.quem : x.categoria === VALE ? 'no vale' : x.tipo === 'casal' ? 'dividido' : 'só ' + (x.pa > 0 ? P[0].nome : P[1].nome))}</span></span><span class="val">${x.oculto ? '•••••' : rs(x.valor, true)}</span></button>`; };
const recentes = (l) => [...l].sort((a, b) => (b.data + b.criado).localeCompare(a.data + a.criado));
const barraLim = (k, m) => { const l = comLim(k), t = soma(l, (c) => c[LK[k]]), g = soma(l, (c) => gastoCat(k, m, c.id)); return `<span class="barra" style="display:block;height:8px"><i style="width:${t ? Math.min(100, g / t * 100) : 0}%"></i></span><span style="display:block;font-size:14px;margin-top:5px">${t ? `Limites: ${Math.round(g).toLocaleString('pt-BR')} de ${Math.round(t).toLocaleString('pt-BR')}` : k === eu() ? 'Colocar limites' : 'sem limites'}</span>`; };
T.inicio = () => {
  const m = S.mes, P = S.d.pessoas, dia = [0, 1].map((k) => soma(doDia(k, m), (x) => x.v)), v = vale(m), l = recentes(doMes(m)), nf = fila().length, a = acerto(m), cs = daCasa(mesCasa(m));
  const peso = P.map((p, k) => ganha(p) ? dia[k] / ganha(p) : 0), frente = dia[0] && dia[1] && peso[0] !== peso[1] ? (peso[0] < peso[1] ? 0 : 1) : -1;
  const at = (n, sub, ac, dv) => `<button type="button" class="atalho" data-a="${ac}" data-v="${dv}"><b>${n}</b><span>${sub}</span></button>`;
  return `<header class="topo">${mesbar()}${gear()}</header>
  ${nf ? `<button type="button" class="card linha" data-a="subir"><span>${nf} lançamento${nf > 1 ? 's' : ''} esperando internet</span><span class="b">Enviar</span></button>` : ''}
  <section class="duelo" aria-label="Gastos do dia a dia de cada um">${P.map((p, k) => `<button type="button" data-a="limites" data-v="${k}" style="background:${COR(p.cor, k)}">${foto(p)}<span class="pe"><span style="display:block;font-size:16px">${h(p.nome)} gastou</span><span class="b" style="font-size:25px;letter-spacing:-.02em">${rs0(dia[k])}</span>${barraLim(k, m)}</span></button>`).join('')}</section>${frente >= 0 ? `<p class="fraco" style="text-align:center">${h(P[frente].nome)} está economizando mais, pela renda de cada um</p>` : ''}
  <button type="button" class="card" style="text-align:left" data-a="ir" data-v="vale"><span class="linha"><span class="b" style="font-size:18px">Vale-alimentação</span><span class="fraco">›</span></span><span class="barra" style="display:block;height:9px;margin:12px 0 9px"><i style="width:${v.t ? Math.min(100, v.g / v.t * 100) : 0}%;${v.a ? 'background:var(--alerta)' : ''}"></i></span><span class="fraco">${v.a ? `Passou ${rs0(v.a)} do vale` : `Usamos ${rs0(v.g)} de ${rs0(v.t)}`}</span></button>
  <div class="dois">${at('Contas da casa', rs0(soma(cs, (f) => f.pa + f.pb)) + ' por mês', 'ir', 'casa')}${at('Acerto', a.total ? h(P[a.deve].nome) + ' deve ' + rs0(a.total) : 'Ninguém deve nada', 'ir', 'acerto')}</div>
  <section class="card" style="padding:14px 18px 8px"><h2>Últimos gastos</h2>${l.slice(0, 5).map(linhaL).join('') || `<p class="fraco" style="padding:8px 0 12px">Nada lançado em ${mesMin(m)}. Toque no + quando gastar.</p>`}${l.length > 5 ? `<button type="button" class="vertudo" data-a="ir" data-v="extrato">Ver todos (${l.length})</button>` : ''}</section>
  <div class="dois">${at('Simular divisão', 'Quanto cada um pagaria', 'simular', 'dividir')}${at('Simular compra', 'Ver se cabe no mês', 'simular', 'comprar')}</div>
  <section class="tudo"><button type="button" class="olho" data-a="ir" data-v="adiantos">${ico('certo')}<span>Histórico de adiantamentos</span></button></section>`;
};

/* --- limites, com barra de vida e bronca --- */
const BRONCA = {
  uber: ['Tem um Gol na garagem, criatura.', 'Suas pernas quebraram?', 'Mais uma corrida dessas e você volta a pé.', 'Acabou o Uber, @chefe@', 'Agora é a pé, de Gol ou de carona. Escolhe.'],
  ifood: ['De novo? Tem comida em casa.', 'Larga esse celular', 'Tem arroz, tem ovo, tem fogão. Usa.', 'Chega de iFood!', 'O próximo jantar é boleto grelhado.'],
  role: ['O rolê vai até tarde, o salário não.', 'Vai pra casa', 'Seu próximo rolê é no sofá, com as cachorras.', 'Acabou a festa', 'Não tem mais dinheiro nem para a água do show.'],
  compras: ['Você não precisa disso. Eu vi.', 'Fecha essa aba', 'Agora. Tira do carrinho e finge que nada aconteceu.', 'Devolve!', 'Nem abre a caixa. Passou do limite e você sabe.'],
  roupas: ['Você só tem dois pés.', 'Já tem roupa', 'Abre o guarda-roupa. Olha. Pronto, resolvido.', 'Vai repetir roupa', 'Até o mês que vem. E vai ficar @lindo@.'],
  farmacia: ['Remédio pode. Skincare a gente conversa.', 'Quase no limite', 'Se for remédio, compra. Se for creme, larga.', 'Passou do limite', 'Saúde vem primeiro. Mas o quinto protetor labial não.']
};
const bronca = (id) => { const f = S.d.eu === 'Debora', n = cat(id).nome; return (BRONCA[id] || ['Tô de olho nesse gasto.', 'Segura essa mão', n + ' já está quase no limite.', 'Acabou!', 'O limite de ' + n + ' já era. Só mês que vem.']).map((x) => x.replace('@chefe@', f ? 'madame' : 'chefe').replace('@lindo@', f ? 'linda' : 'lindo')); };
const gastoCat = (i, m, id) => soma(doDia(i, m).filter((x) => x.l.categoria === id), (x) => x.v);
const comLim = (i) => cats().filter((c) => c[LK[i]] > 0 && c.id !== VALE && c.id !== 'presente');
const corV = (p) => p > 1 ? '#f0557c' : p >= .75 ? '#e6ac3e' : '#f5f5f4';
const vida = (p, g) => { const n = g ? Math.max(1, Math.min(14, Math.floor(p * 14))) : 0; return `<span class="vida" aria-hidden="true">${Array.from({ length: 14 }, (_, k) => `<i${k < n ? ` style="background:${corV(p)}"` : ''}></i>`).join('')}</span>`; };
T.limites = () => {
  const i = S.lim, meu = i === eu(), m = S.mes, l = comLim(i), g = l.map((c) => gastoCat(i, m, c.id));
  return `${volta(meu ? 'Meus limites' : 'Limites de ' + S.d.pessoas[i].nome, 'inicio')}<div class="topo">${mesbar()}</div>
  ${l.length ? `<section class="card" style="padding:4px 18px">${l.map((c, k) => { const p = g[k] / c[LK[i]], b = bronca(c.id); return `<div class="lim"><b>${h(c.nome)}</b><div class="fraco"><span style="color:${corV(p)};font-weight:600">${rs0(g[k])}</span> de ${rs0(c[LK[i]])}</div><div class="limL">${vida(p, g[k])}${meu ? `<button type="button" class="mini lap" data-a="editaLim" data-v="${h(c.id)}" aria-label="Editar limite de ${h(c.nome)}">${ico('lapis')}</button>` : ''}</div>${p >= .75 ? `<p style="color:${corV(p)}">${p > 1 ? 'Passou ' + rs0(g[k] - c[LK[i]]) + '. ' : ''}${meu ? h(p > 1 ? b[4] : p >= .9 ? b[2] : b[0]) : ''}</p>` : ''}</div>`; }).join('')}</section><p class="fraco" style="text-align:center">No total, ${rs0(soma(g, (x) => x))} de ${rs0(soma(l, (c) => c[LK[i]]))}</p>` : `<section class="card"><p class="fraco">${meu ? 'Escolha uma categoria e quanto quer gastar nela por mês.' : h(S.d.pessoas[i].nome) + ' ainda não colocou limites.'}</p></section>`}
  ${meu ? '<button type="button" class="btn leve" data-a="novoLim">+ Limite</button>' : ''}`;
};
Fo.lim = (id) => { const c = cat(id), at = c[LK[eu()]]; return `<form data-s="lim"><div class="form"><h2>${h(c.nome)}</h2><label>Quanto posso gastar por mês<input class="gr" data-i="l_v" inputmode="decimal" placeholder="0" autocomplete="off" value="${h(S.f.l_v)}"></label><p class="fraco">Em ${mesMin(S.mes)} já foram ${rs0(gastoCat(eu(), S.mes, id))}.</p><button class="btn">Salvar</button>${at ? '<button type="button" class="btn nu" data-a="tiraLim">Tirar este limite</button>' : ''}</div></form>`; };
Fo.escLim = () => { const l = cats().filter((c) => !c[LK[eu()]] && c.id !== VALE && c.id !== 'presente'); return `<h2>Limite para qual categoria?</h2>${l.length ? `<div class="chips">${l.map((c) => `<button type="button" data-a="editaLim" data-v="${h(c.id)}">${h(c.nome)}</button>`).join('')}</div>` : '<p class="fraco">Todas já têm limite.</p>'}<button type="button" class="btn leve" data-a="editaCat" data-v="">Criar categoria</button>`; };
const telaBronca = () => { const { id, k, g, l } = S.al, b = bronca(id), fim = k === 2; return `<div class="bronca${fim ? ' fim' : ''}" role="alertdialog" aria-label="Aviso de limite"><div class="linha b"><span>${h(cat(id).nome)}</span><span>${rs0(g)} de ${rs0(l)}</span></div><div><h1>${h(b[fim ? 3 : 1])}</h1><p>${h(b[fim ? 4 : 2])}</p></div><div><div class="treme">${foto(S.d.pessoas[eu()])}</div><button type="button" class="btn" data-a="fechaAl">${fim ? 'Tá bom, parei' : 'Entendi, vou parar'}</button><button type="button" class="btn nu" data-a="fechaAl">${fim ? 'Me deixa em paz' : 'Só mais unzinho'}</button></div></div>`; };

T.extrato = () => {
  const i = eu(), l = doMes(S.mes).filter((x) => S.filtro === 'todos' || (S.filtro === 'dele' ? (x.tipo === 'meu' ? x[PK[1 - i]] > 0 : ehPres(x) && x.quem !== S.d.eu) : S.filtro === 'meu' ? (x.tipo === 'meu' ? x[PK[i]] > 0 : ehPres(x) && x.quem === S.d.eu) : x.tipo === 'casal')).sort((a, b) => (b.data + b.criado).localeCompare(a.data + a.criado));
  let dia = '', o = ''; const D = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
  l.forEach((x) => { if (x.data !== dia) { if (dia) o += '</section>'; dia = x.data; const [a, b, c] = dia.split('-').map(Number); o += `<section class="card" style="padding:12px 18px 5px"><h2 class="fraco" style="font-weight:500">${dia === hoje() ? 'Hoje' : D[new Date(a, b - 1, c).getDay()] + ', ' + c + '/' + p2(b)}</h2>`; }
    o += linhaL(x); });
  return `${volta('Todos os gastos', 'inicio')}<div class="topo">${mesbar()}</div>${seg([['todos', 'Tudo'], ['meu', 'Meus'], ['dele', h(nomeOutro())], ['casal', 'Do casal']], S.filtro, 'filtro')}${o ? o + '</section>' : '<section class="card"><p class="fraco">Nenhum lançamento neste mês.</p></section>'}`;
};

/* --- lançar --- */
const novoL = (o = {}) => ({ c: 0, cat: '', div: false, r: 5000, painel: 'num', desc: '', data: hoje(), n: 1, quem: S.d.eu, ...o });
const centMeu = () => Math.round(S.L.c * S.L.r / 10000);
T.lancar = () => {
  const L = S.L, c = L.cat && cat(L.cat), meu = centMeu(), dele = L.c - meu, pr = L.cat === 'presente', mc = L.cat === VALE, P = S.d.pessoas, i = eu(), o = 1 - i, dv = L.div && !mc;
  const vl = mc && vale(mesDe(L.data)), jaV = mc && L.id ? (todos().find((x) => x.id === L.id)?.valor || 0) : 0, resta = mc ? r2(vl.t - vl.g + jaV - L.c / 100) : 0;
  const msg = !L.c ? 'Digite o valor' : pr ? h(P[o].nome) + ' só vai ver que tem um presente' : mc ? (resta >= 0 ? `Sai do vale. Vão restar ${rs0(resta)}` : `Passa ${rs0(-resta)} do vale`) : dv ? 'Dividido com ' + h(P[o].nome) : L.n > 1 ? `${L.n}x de ${rs(L.c / 100 / L.n, true)}` : 'Só seu';
  let corpo = '';
  if (L.painel === 'num') { const rep = L.c || L.id ? [] : repetidos(); corpo = `${rep.length ? `<div><div class="fraco" style="margin-bottom:7px">Repetir</div><div class="chips">${rep.map((x, k) => `<button type="button" data-a="repetirRapido" data-v="${k}">${h(x.descricao || cat(x.categoria).nome)} <b>${rs(x.valor)}</b></button>`).join('')}</div></div>` : ''}<div class="teclas">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '00', '0', '←'].map((t) => `<button type="button" data-a="tecla" data-v="${t}"${t === '←' ? ' aria-label="Apagar"' : ''}>${t}</button>`).join('')}</div>`; }
  if (L.painel === 'cat') corpo = `<div class="chips">${cats().filter((x) => x.id !== 'presente').map((x) => `<button type="button" data-a="escolheCat" data-v="${h(x.id)}" aria-pressed="${x.id === L.cat}">${h(x.nome)}</button>`).join('')}</div><button type="button" class="btn leve" data-a="editaCat" data-v="">+ Criar categoria</button><div style="flex:1"></div>`;
  if (L.painel === 'det') corpo = `<label>Descrição<input data-l="desc" maxlength="80" value="${h(L.desc)}" placeholder="Opcional"></label><div class="dois"><label>Data<input type="date" data-l="data" value="${h(L.data)}"></label>${L.id || pr ? '' : `<label>Parcelas<select data-l="n">${Array.from({ length: 24 }, (_, k) => `<option value="${k + 1}"${L.n === k + 1 ? ' selected' : ''}>${k ? k + 1 + 'x' : 'À vista'}</option>`).join('')}</select></label>`}</div>${pr || mc ? '' : `<div><div class="fraco" style="margin-bottom:6px">Quem pagou</div>${seg(P.map((p) => [p.nome, p.nome]), L.quem, 'pagou')}</div>`}<div style="flex:1"></div>`;
  return `<header class="volta"><button type="button" class="redondo" data-a="fecharL" aria-label="Fechar">${ico('x')}</button><h1>${L.id ? 'Editar gasto' : 'Novo gasto'}</h1></header>
  <button type="button" data-a="painel" data-v="num" style="text-align:center;padding:2px 0"><span class="grande num" style="display:block${L.c > 999999 ? ';font-size:46px' : ''}">${rs(L.c / 100, true)}</span><span class="fraco" style="display:block;font-size:16px;margin-top:5px">${msg}</span></button>
  <div class="dois"><button type="button" class="btn claro linha" style="padding:0 15px;font-size:16px;display:flex" data-a="painel" data-v="cat"><span>${h(c ? c.nome : 'Categoria')}</span><span aria-hidden="true">⌄</span></button><button type="button" class="btn linha" style="padding:0 15px;font-size:16px;display:flex;background:${dv ? COR(P[i].cor, i) : '#1f1f22'}" data-a="dividir"${pr || mc ? ' disabled' : ''}><span>${mc ? 'No vale' : dv ? 'Dividido' : 'Dividir'}</span><span aria-hidden="true">${dv ? '✕' : ''}</span></button></div>
  ${dv ? `<div class="fino"><div class="linha"><button type="button" data-a="digitar">Você <b id="pm">${rs(meu / 100, true)}</b> <span class="fraco" id="qm">${pcs(L.r)}</span></button><span><span class="fraco" id="qo">${pcs(10000 - L.r)}</span> <b id="po">${rs(dele / 100, true)}</b> ${h(P[o].nome)}</span></div>${L.dig ? `<input data-i="minha" data-a2="minha" inputmode="decimal" aria-label="Minha parte em reais" value="${h(S.f.minha)}" placeholder="Minha parte: ${campo(meu / 100)}">` : `<input type="range" data-range min="0" max="100" step="5" value="${Math.round(L.r / 100)}" aria-label="Minha parte em porcentagem" style="--p:${L.r / 100}%;--a:${COR(P[i].cor, i)};--b:${COR(P[o].cor, o)}">`}</div>` : ''}
  <button type="button" class="fraco" style="min-height:36px" data-a="painel" data-v="det">${h((L.data === hoje() ? 'Hoje' : L.data.slice(8) + '/' + L.data.slice(5, 7)) + ', ' + (L.n > 1 ? L.n + 'x' : 'à vista') + (pr || mc ? '' : ', pagou ' + L.quem) + (L.desc ? ', ' + L.desc : ''))} <b style="color:var(--tinta)">Mudar</b></button>
  ${L.painel === 'det' || mc ? '' : `<button type="button" class="esconde" data-a="esconde" role="switch" aria-checked="${pr}"><span class="chave${pr ? ' sim' : ''}"><i></i></span>É presente, esconder o valor de ${h(P[o].nome)}</button>`}
  ${corpo}<button type="button" class="btn" style="min-height:62px" data-a="${L.painel === 'num' || (L.c && L.cat) ? 'salvarL' : 'painel'}" data-v="num"${L.painel === 'num' && !L.c ? ' disabled' : ''}>${L.painel === 'num' || (L.c && L.cat) ? (!L.cat && L.c ? 'Escolher categoria' : L.id ? 'Salvar' : 'Lançar') : 'Pronto'}</button>`;
};
const pcs = (v) => (v / 100).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + '%';
function pintaParte() { const L = S.L, m = centMeu(), t = { pm: rs(m / 100, true), po: rs((L.c - m) / 100, true), qm: pcs(L.r), qo: pcs(10000 - L.r) }; Object.keys(t).forEach((k) => { $('#' + k).textContent = t[k]; }); const e = $('[data-range]'); if (e) e.style.setProperty('--p', L.r / 100 + '%'); }
function repetidos() { const v = {}; todos().filter((l) => !ehPres(l) && !l.grupo && l.quem === S.d.eu).sort((a, b) => b.criado.localeCompare(a.criado)).slice(0, 80).forEach((l) => { const k = [l.categoria, l.descricao, l.valor, l.tipo].join('|'); (v[k] ||= { l, n: 0 }).n++; }); return Object.values(v).sort((a, b) => b.n - a.n).slice(0, 4).map((x) => x.l); }
const deLanc = (l, id) => novoL({ c: Math.round(l.valor * 100), cat: l.categoria, desc: l.descricao, quem: l.quem, div: l[PK[eu()]] < l.valor && !ehPres(l), r: ehPres(l) || !l.valor ? 10000 : l[PK[eu()]] / l.valor * 10000, ...(id ? { id: l.id, data: l.data, grupo: l.grupo, criado: l.criado, mesFixo: l.grupo ? l.mes : null } : {}) });

T.metas = () => {
  const l = reservas(), minha = l.filter((m) => m.dono !== 'casal'), nossa = l.filter((m) => m.dono === 'casal');
  const sec = (t, x, vazio, dono) => `<section class="card"><div class="linha"><h2>${t}</h2><span class="fraco">${x.length ? rs0(soma(x, saldo)) : ''}</span></div>${x.map((m) => { const g = saldo(m); return `<button type="button" class="reserva" data-a="abreRes" data-v="${h(m.id)}"><span class="linha"><span>${h(m.nome)}</span><b>${rs0(g)}</b></span>${m.alvo ? `<span class="barra"><i style="width:${Math.max(0, Math.min(100, g / m.alvo * 100))}%"></i></span><span class="fraco">${g >= m.alvo ? 'Chegou lá' : 'faltam ' + rs0(m.alvo - g)}</span>` : ''}</button>`; }).join('') || `<p class="fraco" style="margin:6px 0 12px">${vazio}</p>`}<button type="button" class="vertudo" data-a="editaMeta" data-v="|${dono}">+ Criar reserva</button></section>`;
  return `<header class="topo"><h1>Reservas</h1>${gear()}</header><section style="padding:0 4px"><div class="fraco">Guardado ao todo</div><div class="grande">${rs0(soma(l, saldo))}</div></section>
  ${sec('Dos dois', nossa, 'Dinheiro que vocês juntam para a casa, uma viagem, o carro.', 'casal')}${sec('Só minhas', minha, 'Seu dinheiro guardado. ' + h(nomeOutro()) + ' não vê no app.', 'meu')}`;
};
T.reserva = () => {
  const m = reservas().find((x) => x.id === S.res); if (!m) return T.metas(); const g = saldo(m), l = movs(m.id);
  return `<header class="volta"><button type="button" class="redondo" data-a="ir" data-v="metas" aria-label="Voltar">${ico('volta')}</button><h1>${h(m.nome)}</h1>${gear()}</header>
  <section class="card"><div class="linha"><span class="fraco">${m.dono === 'casal' ? 'Guardado por vocês' : 'Guardado por você'}</span><button type="button" class="mini lap" data-a="editaMeta" data-v="${h(m.id)}" aria-label="Editar reserva">${ico('lapis')}</button></div><div class="grande" style="font-size:54px">${rs(g)}</div>${m.alvo ? `<div class="barra" style="height:9px;margin:14px 0 9px"><i style="width:${Math.max(0, Math.min(100, g / m.alvo * 100))}%"></i></div><p class="fraco">${g >= m.alvo ? 'Chegou nos ' + rs0(m.alvo) : 'Faltam ' + rs0(m.alvo - g) + ' para chegar em ' + rs0(m.alvo)}</p>` : ''}</section>
  <div class="dois"><button type="button" class="btn" data-a="mover" data-v="1">Guardar</button><button type="button" class="btn leve" data-a="mover" data-v="-1">Retirar</button></div>
  <section class="card"><h2 style="margin-bottom:4px">Histórico</h2>${mais('mov', l.map((x) => lin(x.valor < 0 ? 'Retirou' : 'Guardou', (x.valor < 0 ? '− ' : '+ ') + rs(Math.abs(x.valor)), 'tiraMov', x.id, (m.dono === 'casal' ? x.quem + ', ' : '') + x.data.slice(8) + '/' + x.data.slice(5, 7))), 8)}${m.guardado ? lin('Já tinha no começo', rs(m.guardado)) : ''}${!l.length && !m.guardado ? '<p class="fraco">Cada valor que entrar ou sair aparece aqui.</p>' : ''}</section>`;
};

/* --- painel --- */
const barras = (l, cor) => { const mx = Math.max(1, ...l.map((x) => x.v)); return l.map((x) => `<div style="padding:7px 0"><div class="linha"><span>${h(x.n)}</span><span class="val">${rs0(x.v)}</span></div><div class="barra" style="margin-top:6px;height:8px"><i style="width:${x.v / mx * 100}%;background:${cor}"></i></div></div>`).join(''); };
const colunas = (l, cor) => { const mx = Math.max(1, ...l.map((x) => x.v)); return `<div class="semana" style="grid-template-columns:repeat(${l.length},1fr)">${l.map((x) => `<div><span>${x.v ? Math.round(x.v).toLocaleString('pt-BR') : ''}</span><i style="height:${Math.max(4, x.v / mx * 74)}px;background:${x.on ? cor : x.v ? '#6b6b72' : '#2a2a2e'}"></i><span class="fraco" style="font-size:14px">${x.n}</span></div>`).join('')}</div>`; };
const COM = { casa: '#4a78d6', fixos: '#b8862f', parcelas: '#9068d0', mercado: '#12a0a8', gastos: '#d85a5a' };
function pizza(partes, resta, t1, t2) {
  const tot = soma(partes, (p) => p.v) + Math.max(0, resta) || 1; let o = 0;
  const arco = (v, c) => { const w = v / tot * 100, x = `<circle cx="60" cy="60" r="47" pathLength="100" stroke="${c}" stroke-dasharray="${Math.max(.4, w - .9)} 100" stroke-dashoffset="${-o}"></circle>`; o += w; return x; };
  return `<div class="pizza"><svg viewBox="0 0 120 120" role="img" aria-label="${h(partes.map((p) => p.n + ' ' + rs0(p.v)).join(', '))}"><g transform="rotate(-90 60 60)" fill="none" stroke-width="19">${partes.filter((p) => p.v > 0).map((p) => arco(p.v, p.c)).join('')}${resta > 0 ? arco(resta, '#3a3a40') : ''}</g></svg><div><span class="fraco">${t1}</span><b${resta < 0 ? ' style="color:var(--alerta)"' : ''}>${t2}</b></div></div>`;
}
function faltam(i, m) {
  const l = S.d.fixos.filter((f) => f.ativa !== 'não' && f.parcelas && f[PK[i]] > 0).map((f) => { const n = Math.max(1, difMes(f.inicio, m) + 1), q = f.parcelas - n + 1; return { id: f.id, nome: f.nome, q, t: f.parcelas, v: f[PK[i]], fim: somaMes(f.inicio, f.parcelas - 1), dev: f.devolveNome ? f.devolveNome + ' devolve ' + rs(f.devolveValor) : '', liq: liq(i, f), ini: f.inicio, casa: f.tipo === 'casa' }; });
  const g = {}; todos().filter((x) => x.grupo && !ehPres(x) && x[PK[i]] > 0).forEach((x) => (g[x.grupo] ||= []).push(x));
  Object.values(g).forEach((x) => { const r = x.filter((y) => y.mes >= m); if (r.length) { const ms = x.map((y) => y.mes).sort(); l.push({ id: 'g:' + x[0].grupo, nome: (x[0].descricao || cat(x[0].categoria).nome).replace(/ \(\d+\/\d+\)$/, ''), q: r.length, t: x.length, v: r[0][PK[i]], fim: ms.at(-1), dev: '', liq: r[0][PK[i]], ini: ms[0] }); } });
  return l.filter((x) => x.q > 0).sort((a, b) => b.q * b.v - a.q * a.v);
}
const junta = (l) => { const g = {}; l.forEach((x) => { const k = x.nome.includes(': ') ? x.nome.split(': ')[0] : x.nome; (g[k] ||= []).push(x); }); return Object.entries(g).map(([nome, itens]) => ({ nome, itens })); };
/* tudo o que a pessoa ainda deve nas parcelas dela, contando do mês mostrado */
function totalTudo(i) {
  const ab = S.abre.tot, bt = `<button type="button" class="olho" data-a="abre" data-v="tot" aria-expanded="${!!ab}">${ico('olho')}<span>${ab ? 'Esconder o total' : 'Ver o total de todas as parcelas'}</span></button>`; if (!ab) return `<section class="tudo">${bt}</section>`;
  const l = faltam(i, S.mes).filter((y) => !y.casa && y.liq > 0), tt = (x) => soma(x, (y) => y.q * y.liq);
  return `<section class="tudo">${bt}<div><span class="fraco">${i === eu() ? 'Você' : h(S.d.pessoas[i].nome)} ainda deve</span><div class="grande">${rs(tt(l), true)}</div>${junta(l).map((g) => ({ ...g, v: tt(g.itens), fim: g.itens.map((y) => y.fim).sort().at(-1) })).filter((g) => g.v >= 1).sort((a, b) => b.v - a.v).map((g) => lin(g.nome, rs(g.v, true), '', '', (g.itens.length > 1 ? g.itens.length + ' contas' : g.itens[0].q > 1 ? 'faltam ' + g.itens[0].q : 'falta 1') + ', até ' + mesMin(g.fim))).join('')}</div></section>`;
}
/* uma conta dividida em pedaços (quando a divisão mudou no meio) continua sendo uma só */
const cadeia = (f) => { const l = f.tipo === 'casa' ? S.d.fixos.filter((x) => x.ativa !== 'não' && x.tipo === 'casa' && x.nome === f.nome).sort((a, b) => a.inicio.localeCompare(b.inicio)) : [f], ult = l.at(-1); return ult && ult.parcelas ? { l, ult, ini: l[0].inicio, t: soma(l, (x) => x.parcelas) } : null; };
const nParc = (f, m) => { const c = cadeia(f); return c ? difMes(c.ini, m) + 1 + ' de ' + c.t : ''; };
/* adiantar: serve para conta parcelada (fixo ou da casa) e para compra parcelada lançada no app (g:grupo) */
const adDe = (id) => {
  const h0 = mesDe(hoje());
  if (id.startsWith('g:')) { const g = S.d.lancamentos.filter((x) => x.grupo === id.slice(2) && !ehPres(x) && x.mes > h0).sort((a, b) => a.mes.localeCompare(b.mes)), x = g[0]; return x && { g, nome: (x.descricao || cat(x.categoria).nome).replace(/ \(\d+\/\d+\)$/, ''), pa: x.pa, pb: x.pb, fim: g.at(-1).mes, max: g.length }; }
  const f = S.d.fixos.find((x) => x.id === id), c = f && cadeia(f); if (!c) return null;
  const u = c.ult, fim = somaMes(u.inicio, u.parcelas - 1), fut = u.inicio > h0, d = u.devolveNome ? u.devolveValor : 0, max = Math.max(0, difMes(fut ? u.inicio : h0, fim) + (fut ? 1 : 0));
  return { u, nome: u.nome, casa: u.tipo === 'casa', pa: u.pa > 0 ? r2(Math.max(0, u.pa - (u.pb > 0 ? 0 : d))) : 0, pb: u.pb > 0 ? r2(Math.max(0, u.pb - (u.pa > 0 ? 0 : d))) : 0, fim, max };
};
const adMax = (id) => adDe(id)?.max || 0;
/* histórico: uma linha por adiantamento, fora de qualquer mês, para nunca somar nos gastos */
const adiantos = () => S.d.lancamentos.filter((x) => x.tipo === 'adiantamento').map((x) => { const [nome, n, o, q, e, c] = x.descricao.split(' | '); return { x, nome, n: parseInt(n, 10) || 1, o, q, e: Number(String(e).replace(/[^\d.]/g, '')) || 0, casal: c === 'casal' }; }).sort((a, b) => b.x.criado.localeCompare(a.x.criado));
const ORIG = ['Bonificação', '13º', 'PLR'], nomeRes = (m) => /^reserva/i.test(m.nome) ? m.nome : 'Reserva ' + m.nome;
const origens = () => [...new Set([...ORIG, ...adiantos().map((a) => a.o).filter((o) => o !== 'Dinheiro do mês' && !/^reserva/i.test(o))])];
const chipAd = (a, v, t, at) => `<button type="button" data-a="${a}" data-v="${h(v)}" aria-pressed="${(at || '') === v}">${h(t)}</button>`;
const diaAd = (d) => Number(d.slice(8)) + ' de ' + mesMin(d.slice(0, 7)) + (d.slice(0, 4) !== hoje().slice(0, 4) ? ' de ' + d.slice(0, 4) : '');
const nPar = (n) => n + (n > 1 ? ' parcelas' : ' parcela');
T.adiantos = () => {
  const P = S.d.pessoas, k = S.ht ?? S.d.eu, l = adiantos().filter((a) => k === 'casal' ? a.casal : !a.casal && a.x.quem === k), e = soma(l, (a) => a.e);
  return `${volta('Adiantamentos', 'inicio')}<div class="abas tres" role="tablist">${[...P.map((p) => [p.nome, p.nome]), ['casal', 'Casal']].map(([v, t]) => `<button type="button" role="tab" data-a="abaAd" data-v="${h(v)}" aria-selected="${v === k}">${h(t)}</button>`).join('')}</div>
  ${l.length ? `<section class="card"><span class="fraco">Já ${k === 'casal' ? 'adiantaram' : 'adiantou'}</span><div class="grande ad">${rs(soma(l, (a) => a.x.valor), true)}</div>${e ? `<p class="fraco">${k === 'casal' ? 'Economizaram' : 'Economizou'} ${rs(e, true)} com desconto</p>` : ''}</section><section class="card" style="padding:4px 18px">${l.map((a) => lin(a.nome, rs(a.x.valor, true) + `<span class="sub">${diaAd(a.x.data)}</span>`, 'verAd', a.x.id, nPar(a.n) + ', ' + a.o)).join('')}</section>` : `<section class="card"><p class="fraco">Nenhum adiantamento ainda. ${k === 'casal' ? 'Para registrar o do carro, toque no número da parcela, no Painel.' : k === S.d.eu ? 'Para registrar, vá em Eu, Parcelas, Adiantei parcelas.' : ''}</p></section>`}`;
};
const podeDesf = (a) => (a.casal || a.x.quem === S.d.eu) && !a.x.grupo.startsWith('g:') && (a.o !== 'Reserva pessoal' || a.x.quem === S.d.eu) && S.d.fixos.some((f) => f.id === a.x.grupo);
Fo.verAd = (id) => { const a = adiantos().find((y) => y.x.id === id); if (!a) return ''; return `<h2>${h(a.nome)}</h2><div>${lin('Adiantou', nPar(a.n))}${lin('Pagou', rs(a.x.valor))}${a.e ? lin('Economizou', rs(a.e)) : ''}${lin('De onde saiu', h(a.o))}${a.casal && a.q !== 'Reserva' ? lin('Quem pagou', h(a.q)) : ''}${lin('Quando', diaAd(a.x.data))}</div>${podeDesf(a) ? `<button type="button" class="btn leve" data-a="desfAd" data-v="${h(id)}">Desfazer adiantamento</button>` : a.casal || a.x.quem === S.d.eu ? `<button type="button" class="btn nu" data-a="tiraAd" data-v="${h(id)}">Apagar do histórico</button>` : ''}`; };
Fo.qualAd = () => { const l = faltam(eu(), mesDe(hoje())).filter((x) => !x.casa && x.liq >= 1 && adMax(x.id) > 0).sort((a, b) => a.nome.localeCompare(b.nome)); return `<h2>Qual você adiantou?</h2>${l.length ? l.map((x) => lin(x.nome, rs0(x.liq) + `<span class="sub">até ${mesMin(x.fim)}</span>`, 'adianta', x.id, adMax(x.id) > 1 ? 'faltam ' + adMax(x.id) : 'falta 1')).join('') : '<p class="fraco">Nenhuma parcela para adiantar.</p>'}`; };
Fo.adianta = (id) => {
  const a = adDe(id), n = S.f.ad, t = r2(a.pa + a.pb), dois = a.pa > 0 && a.pb > 0, nm = (m) => mesMin(m) + ' de ' + m.slice(0, 4);
  return `<form data-s="adianta"><div class="form"><div><h2>Adiantar ${h(a.casa ? a.nome.toLowerCase() : a.nome)}</h2><p class="fraco">Depois deste mês ${a.max > 1 ? 'faltam ' + a.max + ' parcelas' : 'falta 1 parcela'} de ${rs(t, true)}. Total: ${rs(a.max * t, true)}.</p></div><div class="passo"><button type="button" data-a="adN" data-v="-1" aria-label="Menos uma">−</button><span><b>${n}</b> ${n > 1 ? 'parcelas' : 'parcela'}</span><button type="button" data-a="adN" data-v="1" aria-label="Mais uma">+</button></div><p class="card nota"><span>${n >= a.max ? '<b>Quitada.</b> Não sobra nenhuma depois deste mês.' : `Acaba em <b>${nm(somaMes(a.fim, -n))}</b>, e não mais em ${nm(a.fim)}.`}</span></p>
  <label>${a.casa ? 'Quanto pagaram' : 'Quanto pagou'}<input class="gr" data-i="ad_v" inputmode="decimal" placeholder="${campo(r2(n * t))}" value="${h(S.f.ad_v)}"></label><p class="fraco">Se teve desconto, digite o valor com desconto.</p>
  <div class="campo"><span>De onde saiu o dinheiro</span><div class="chips">${[['', 'Dinheiro do mês'], ...origens().map((o) => ['o:' + o, o]), ...reservas().map((m) => ['r:' + m.id, nomeRes(m)])].map(([v, t]) => chipAd('origem', v, t, S.f.ad_de)).join('')}<button type="button" data-a="origem" data-v="+" aria-pressed="${S.f.ad_de === '+'}" aria-label="Adicionar outro tipo">+</button></div>${S.f.ad_de === '+' ? `<input data-i="ad_o" maxlength="30" placeholder="Ex.: férias, venda, freela" autocomplete="off" value="${h(S.f.ad_o)}" aria-label="Nome do novo tipo">` : ''}<span class="fraco">${!S.f.ad_de ? 'Entra nos gastos de ' + mesMin(mesDe(hoje())) + '.' : S.f.ad_de.startsWith('r:') ? 'Sai do saldo da reserva, que tem ' + rs0(saldo(reservas().find((m) => 'r:' + m.id === S.f.ad_de))) + '.' : 'Dinheiro extra, não mexe nos gastos do mês.'}</span></div>
  ${dois && !String(S.f.ad_de).startsWith('r:') ? `<div class="campo"><span>Quem pagou</span><div class="chips">${[['', 'Os dois'], ...S.d.pessoas.map((p) => [p.nome, p.nome])].map(([v, t]) => chipAd('quemAd', v, t, S.f.ad_q)).join('')}</div></div>` : ''}<button class="btn">Adiantar</button>${a.casa ? `<button type="button" class="btn nu" data-a="quantasP" data-v="${h(id)}">Mudar o total de parcelas</button>` : ''}</div></form>`;
};
/* conta da casa que é parcela: quantas são no total */
const ehParc = (f) => f.parcelas > 0 || /parcela|financiamento/i.test(f.nome);
const pedacos = (id) => { const f = S.d.fixos.find((x) => x.id === id), l = S.d.fixos.filter((x) => x.ativa !== 'não' && x.tipo === 'casa' && x.nome === f.nome).sort((a, b) => a.inicio.localeCompare(b.inicio)); return { ini: l[0].inicio, ult: l.at(-1), antes: difMes(l[0].inicio, l.at(-1).inicio) }; };
Fo.quantasP = (id) => { const p = pedacos(id); return `<form data-s="quantasP"><div class="form"><h2>${h(p.ult.nome)}</h2><label>Quantas parcelas no total<input class="gr" data-i="qp" inputmode="numeric" autocomplete="off" value="${h(S.f.qp)}"></label><p class="fraco">A primeira é em ${mesMin(p.ini)} de ${p.ini.slice(0, 4)}.</p><button class="btn">Salvar</button></div></form>`; };
const ABAS = [['resumo', 'Resumo'], ['casa', 'Casa'], ['fixos', 'Fixos'], ['parcelas', 'Parcelas'], ['dia', 'Dia a dia'], ['terceiros', 'Terceiros']];
const topoC = (t, v, sub = '') => `<div class="linha"><h2>${t}</h2><b>${rs0(v)}</b></div>${sub ? `<p class="fraco" style="margin:3px 0 4px">${sub}</p>` : ''}`;
function visao(i) {
  const meu = i === eu(), m = S.mes, c = conta(i, m), p = S.d.pessoas[i], aba = !meu && S.aba === 'terceiros' ? 'resumo' : S.aba, fx = fixosDe(i, m).filter((f) => liq(i, f) > 0), ed = (f) => meu ? ['editaFixo', f.id] : ['', ''];
  const abas = `<div class="abas" role="tablist">${ABAS.filter((x) => meu || x[0] !== 'terceiros').map(([k, t]) => `<button type="button" role="tab" data-a="aba" data-v="${k}" aria-selected="${k === aba}">${t}</button>`).join('')}</div>`;
  const nada = (t) => `<p class="fraco" style="padding:8px 0">${t}</p>`;
  let o = '';
  if (aba === 'resumo') {
    const pt = [['casa', 'Casa', c.casa, COM.casa], ['fixos', 'Fixos pessoais', c.fixos, COM.fixos], ['parcelas', 'Parcelas', c.parc, COM.parcelas], ['vale', 'Mercado além do vale', c.merc, COM.mercado], ['dia', 'Dia a dia', c.dia, COM.gastos]];
    const porCat = {}; doDia(i, m).forEach((x) => { porCat[x.l.categoria] = r2((porCat[x.l.categoria] || 0) + x.v); });
    const top = junta(fx.map((f) => ({ nome: f.nome, v: liq(i, f) }))).map((x) => ({ n: x.nome, v: soma(x.itens, (y) => y.v) })).concat(Object.keys(porCat).map((k) => ({ n: cat(k).nome, v: porCat[k] })), [{ n: 'Mercado além do vale', v: c.merc }]).filter((x) => x.v > 0).sort((x, y) => y.v - x.v).slice(0, 5);
    o = `<section class="card">${pizza(pt.map(([, n, v, cor]) => ({ n, v, c: cor })), c.sobra, c.sobra < 0 ? 'Faltam' : 'Sobram', rs0(Math.abs(c.sobra)))}
    ${pt.map(([k, n, v, cor]) => `<button type="button" class="item" data-a="${k === 'vale' ? 'ir' : 'aba'}" data-v="${k}"><span><i class="ponto" style="background:${cor}"></i>${n}</span><span class="val"><span class="fraco" style="font-weight:400">${c.renda ? Math.round(v / c.renda * 100) + '%' : ''}</span> &nbsp;${rs0(v)}</span></button>`).join('')}${meu ? lin('Minha renda', c.renda ? rs0(c.renda) : 'Colocar', 'ir', 'renda') : `<div class="item"><span>Renda</span><span class="val">${rs0(c.renda)}</span></div>`}</section>
    <section class="card"><h2 style="margin-bottom:5px">Maiores gastos do mês</h2>${top.length ? barras(top, '#8d8d94') : nada('Nada neste mês.')}</section>`;
  }
  if (aba === 'casa') { const l = fx.filter((f) => f.tipo === 'casa').sort((a, b) => liq(i, b) - liq(i, a)); o = `<section class="card">${topoC(meu ? 'Minha parte da casa' : 'Parte de ' + h(p.nome), c.casa, 'Vem direto do que vocês combinaram nas contas da casa.')}${l.map((f) => lin(f.nome, rs0(liq(i, f)), '', '', 'de ' + rs0(f.pa + f.pb) + (nParc(f, m) ? ', ' + nParc(f, m) : ''))).join('') || nada('Nenhuma conta neste mês.')}</section><button type="button" class="btn leve" data-a="ir" data-v="casa">Mudar valores e divisão</button>`; }
  if (aba === 'fixos') { const l = fx.filter((f) => f.tipo !== 'casa' && !f.parcelas).sort((a, b) => liq(i, b) - liq(i, a)); o = `<section class="card">${topoC('Todo mês', c.fixos)}${l.map((f) => lin(f.nome, rs0(liq(i, f)), ...ed(f), f.devolveNome ? 'só ' + (meu ? 'a minha parte' : 'a parte de ' + p.nome) : '')).join('') || nada('Nenhum gasto fixo neste mês.')}</section>${meu ? '<button type="button" class="btn leve" data-a="editaFixo" data-v="">+ Gasto fixo</button>' : ''}`; }
  if (aba === 'parcelas') {
    const f = faltam(i, m).filter((x) => x.liq > 0 && !x.casa), noMes = (x) => f.filter((y) => y.ini <= x && y.fim >= x), ult = f.map((x) => x.fim).sort().at(-1) || m, qt = Math.min(8, Math.max(6, difMes(m, ult) + 1));
    const ms = Array.from({ length: qt }, (_, k) => { const x = somaMes(m, k); return { x, v: soma(noMes(x), (y) => y.liq) }; }), sel = ms.some((x) => x.x === S.mp) ? S.mp : m, mx = Math.max(1, ...ms.map((x) => x.v)), saem = f.filter((x) => x.fim === sel);
    const gr = junta(noMes(sel)).map((x) => ({ ...x, liq: soma(x.itens, (y) => y.liq), dev: x.itens.some((y) => y.dev), fim: x.itens.map((y) => y.fim).sort().at(-1) })).filter((x) => x.liq >= 1).sort((a, b) => b.liq - a.liq);
    o = `<section class="card">${topoC('Parcelas de ' + mesMin(sel), soma(noMes(sel), (y) => y.liq), soma(saem, (x) => x.liq) >= 1 ? `Depois de ${mesMin(sel)}, sobram mais ${rs0(soma(saem, (x) => x.liq))} por mês.` : '')}${f.length ? `<div class="meses" style="grid-template-columns:repeat(${qt},1fr)">${ms.map((x) => `<button type="button" data-a="mesPar" data-v="${x.x}" aria-pressed="${x.x === sel}" aria-label="Parcelas de ${mesMin(x.x)}, ${rs0(x.v)}"><span>${Math.round(x.v).toLocaleString('pt-BR')}</span><i style="height:${Math.max(4, x.v / mx * 88)}px"></i><span>${mesMin(x.x).slice(0, 3)}</span></button>`).join('')}</div>` : ''}${gr.map((x) => { const y = x.itens[0], q = x.itens.length > 1 ? x.itens.length + ' contas' : difMes(y.ini, sel) + 1 + ' de ' + y.t; return lin(x.nome, rs0(x.liq) + `<span class="sub">até ${mesMin(x.fim)}</span>`, meu ? 'verPar' : '', x.nome, q + (x.dev ? ', só a minha parte' : '')); }).join('') || nada('Nenhuma parcela neste mês.')}</section>
    ${totalTudo(i)}${meu ? `<button type="button" class="btn leve" data-a="editaFixo" data-v="|par">+ Parcela</button>${f.length ? `<section class="tudo"><button type="button" class="olho" data-a="qualAd">${ico('certo')}<span>Adiantei parcelas</span></button></section>` : ''}` : ''}`;
  }
  if (aba === 'dia') {
    const d = doDia(i, m), so = d.filter((x) => x.l.tipo !== 'casal'), dv = d.filter((x) => x.l.tipo === 'casal'), v = vale(m), g = (l) => { const k = {}; l.forEach((x) => { (k[x.l.categoria] ||= []).push(x); }); return Object.entries(k).map(([id, y]) => ({ id, v: soma(y, (z) => z.v), n: y.length })).sort((a, b) => b.v - a.v); };
    const bl = (t, l, vazio) => `<section class="card">${topoC(t, soma(l, (x) => x.v))}${g(l).map((x) => lin(cat(x.id).nome, rs0(x.v), 'verCat', x.id, x.n > 1 ? x.n + ' vezes' : '1 vez')).join('') || nada(vazio)}</section>`;
    o = bl(meu ? 'Só meus' : 'Só de ' + h(p.nome), so, 'Uber, iFood, rolê: o que for lançado aparece aqui.') + bl(meu ? 'Divididos, minha parte' : 'Divididos, parte de ' + h(p.nome), dv, 'Ração, gasolina, o que vocês dividirem.') + `<button type="button" class="card" style="text-align:left" data-a="ir" data-v="vale"><span class="linha"><span class="b" style="font-size:18px">Mercado além do vale</span><b>${rs0(c.merc)}</b></span><span class="fraco">${v.a ? 'Vocês já passaram ' + rs0(v.a) + ' juntos' : c.merc ? 'Previsto, ainda não passaram do vale' : 'Dentro do vale'} ›</span></button>`;
  }
  if (aba === 'terceiros') {
    const l = devolve(i, m), nm = [...new Set(l.map((f) => f.devolveNome))];
    o = `<p class="fraco" style="padding:0 4px">Passa no seu cartão, mas é outra pessoa que paga. Não entra nos seus gastos.</p>${nm.map((n) => { const x = l.filter((f) => f.devolveNome === n), ok = x.every((f) => marca('rec:' + f.id + ':' + m)); return `<section class="card">${topoC(h(n), soma(x, (f) => f.devolveValor))}${x.map((f) => lin(f.nome, rs0(f.devolveValor), 'editaFixo', f.id, f.parcelas ? parcela(f, m) + ' de ' + f.parcelas : 'todo mês')).join('')}<div class="dois" style="margin-top:12px"><button type="button" class="btn leve p" data-a="cobrar" data-v="${h(n)}">Mandar valores</button><button type="button" class="btn p ${ok ? 'claro' : 'leve'}" data-a="recebi" data-v="${h(n)}">${ok ? 'Pagou ' + mesMin(m) : 'Marcar que pagou'}</button></div></section>`; }).join('') || `<section class="card">${nada('Ninguém neste mês.')}</section>`}<button type="button" class="btn leve" data-a="editaFixo" data-v="|outra">+ Gasto de outra pessoa</button>`;
  }
  return `${abas}${avisoMes()}${o}`;
}
T.painel = () => {
  const m = S.mes, i = eu(), P = S.d.pessoas, C = [0, 1].map((k) => conta(k, m)), mc = mesCasa(m), casa = daCasa(mc), cs = PK.map((k) => soma(casa, (f) => f[k])), ct = r2(cs[0] + cs[1]);
  const tr = (t, k) => `<tr><th scope="row">${t}</th>${C.map((x) => `<td>${rs0(x[k])}</td>`).join('')}</tr>`;
  return `<header class="topo">${mesbar()}${gear()}</header>${avisoMes()}<section class="card"><div class="fraco">Sobra dos dois em ${mesMin(m)}</div><div class="grande" style="font-size:54px">${rs0(C[0].sobra + C[1].sobra)}</div>
  <div class="dois" style="margin:15px 0 8px">${P.map((p, k) => `<button type="button" class="pessoa" data-a="perfil" data-v="${k}" style="background:${COR(p.cor, k)}"><span>${h(p.nome)}</span><b>${rs0(C[k].sobra)}</b></button>`).join('')}</div>
  <table><tbody>${tr('Renda', 'renda')}${tr('Casa', 'casa')}${tr('Fixos pessoais', 'fixos')}${tr('Parcelas', 'parc')}${tr('Mercado além do vale', 'merc')}${tr('Dia a dia', 'dia')}</tbody></table></section>
  <section class="card"><div class="linha"><h2>Contas da casa</h2><b>${casa.length ? rs0(ct) : ''}</b></div>${casa.length ? `<div class="fluxo" aria-hidden="true">${cs.map((v, k) => v ? `<i style="flex:${v} 1 0;background:${COR(P[k].cor, k)}"></i>` : '').join('')}</div><p class="fraco" style="margin-bottom:6px">${P.map((p, k) => h(p.nome) + ' paga ' + rs0(cs[k])).join(', ')}</p>${casa.sort((x, y) => y.pa + y.pb - x.pa - x.pb).map((f) => { const q = f.pa && f.pb ? rs0(f.pa) + ' e ' + rs0(f.pb) : 'só ' + P[f.pa ? 0 : 1].nome; return ehParc(f) ? `<div class="item"><span>${h(f.nome)}<span class="sub">${h(q)}</span></span><span class="val">${rs0(f.pa + f.pb)}<button type="button" class="nparc" data-a="carro" data-v="${h(f.id)}" aria-label="Parcelas de ${h(f.nome)}: ${nParc(f, mc) || 'dizer quantas são'}">${nParc(f, mc) || 'quantas são?'}</button></span></div>` : lin(f.nome, rs0(f.pa + f.pb), 'ir', 'casa', q); }).join('')}` : '<p class="fraco" style="margin:5px 0">Aluguel, luz, internet: o que é dos dois todo mês.</p>'}<button type="button" class="btn p" style="margin-top:12px" data-a="ir" data-v="casa">Editar contas e divisão</button></section>`;
};
/* --- contas da casa: tudo editável numa tela só --- */
/* muda um gasto só daqui para a frente: fecha o antigo no mês anterior e abre outro a partir deste mês */
const daqui = (f, novo, m) => { const n = difMes(f.inicio, m); return [{ ...f, parcelas: n }, { ...novo, id: novoId(), inicio: m, parcelas: f.parcelas ? f.parcelas - n : 0 }]; };
Fo.quando = (o) => `<h2>Vale a partir de quando?</h2><p class="fraco">Escolhendo ${mesMin(o.m)}, os meses de antes ficam como estavam.</p><button type="button" class="btn" data-a="quando" data-v="daqui">A partir de ${mesMin(o.m)}</button><button type="button" class="btn leve" data-a="quando" data-v="tudo">Mudar todos os meses</button><button type="button" class="btn nu" data-a="fecha">Cancelar</button>`;
const rascunho = () => { if (!S.c) S.c = daCasa(mesCasa(S.mes)).sort((x, y) => y.pa + y.pb - x.pa - x.pb).map((f) => ({ id: f.id, nome: f.nome, v: campo(f.pa + f.pb), pc: f.pa + f.pb ? f.pa / (f.pa + f.pb) * 100 : 50 })); return S.c; };
const partesC = (x) => { const v = num(x.v), a = r2(v * x.pc / 100); return [a, r2(v - a)]; };
const totalC = () => { const P = S.d.pessoas, l = rascunho().map(partesC), t = [0, 1].map((k) => soma(l, (x) => x[k])), g = P.map(ganha); return `<div class="dois">${P.map((p, k) => `<div class="pessoa" style="background:${COR(p.cor, k)}"><span>${h(p.nome)}</span><b>${rs0(t[k])}</b><span>${g[k] ? Math.round(t[k] / g[k] * 100) + '% da renda' : ''}</span></div>`).join('')}</div>`; };
T.casa = () => {
  const P = S.d.pessoas, l = rascunho();
  return `${volta('Contas da casa', 'painel')}<div class="topo">${mesbar()}</div><div id="tc" class="gruda">${totalC()}</div><div class="linha" style="padding:0 4px"><span class="fraco">Dividir tudo</span><span style="display:flex;gap:7px"><button type="button" class="mini" data-a="tudoC" data-v="renda">Pela renda</button><button type="button" class="mini" data-a="tudoC" data-v="meio">Metade</button></span></div>
  ${l.map((x, k) => { const [a, b] = partesC(x); return `<section class="card conta"><div class="linha"><label for="cv${k}" class="b" style="font-size:18px;color:var(--tinta)">${h(x.nome)}</label><span class="rsv"><span class="fraco">R$</span><input id="cv${k}" data-cv="${k}" inputmode="decimal" value="${h(x.v)}"></span></div><input type="range" data-cs="${k}" min="0" max="100" step="5" value="${Math.round(x.pc)}" aria-label="Parte de ${h(P[0].nome)} em ${h(x.nome)}" style="--p:${x.pc}%;--a:${COR(P[0].cor, 0)};--b:${COR(P[1].cor, 1)}"><div class="linha"><span>${h(P[0].nome)} <b id="ca${k}">${rs(a)}</b></span><button type="button" class="fraco" data-a="editaFixo" data-v="${h(x.id)}" aria-label="Mais opções de ${h(x.nome)}">Mais</button><span><b id="cb${k}">${rs(b)}</b> ${h(P[1].nome)}</span></div></section>`; }).join('') || '<section class="card"><p class="fraco">Nenhuma conta ainda.</p></section>'}
  <button type="button" class="btn leve" data-a="editaFixo" data-v="|casa">+ Conta</button><button type="button" class="btn" data-a="salvaC">Salvar mudanças</button>`;
};
/* --- vale --- */
T.vale = () => {
  const m = S.mes, P = S.d.pessoas, v = vale(m), l = recentes(noVale(m));
  return `${volta('Vale-alimentação', 'inicio')}<div class="topo">${mesbar()}</div><section class="card"><div class="fraco">${v.a ? 'Passou do vale' : 'Ainda tem no vale'}</div><div class="grande" style="font-size:54px;${v.a ? 'color:var(--alerta)' : ''}">${rs0(v.a || v.t - v.g)}</div><div class="barra" style="height:9px;margin:14px 0 9px"><i style="width:${v.t ? Math.min(100, v.g / v.t * 100) : 0}%;${v.a ? 'background:var(--alerta)' : ''}"></i></div><p class="fraco">Mercado do mês: ${rs0(v.g)} de ${rs0(v.t)}</p>${v.a ? `<div class="dois" style="margin-top:14px">${P.map((p, k) => `<div class="pessoa" style="background:${COR(p.cor, k)}"><span>${h(p.nome)} põe</span><b>${rs0(v.partes[k])}</b></div>`).join('')}</div>` : ''}</section>
  <button type="button" class="btn" data-a="lancarCat" data-v="${VALE}">+ Lançar mercado</button>
  <section class="card" style="padding:14px 18px 8px"><h2>Compras de mercado</h2>${mais('vale', l.map(linhaL)) || '<p class="fraco" style="padding:8px 0">Nenhuma neste mês.</p>'}</section>
  <form data-s="vale" class="card form"><h2>Valores</h2><div class="dois">${P.map((p, k) => `<label>Vale de ${h(p.nome)}<input data-i="v_va${k}" inputmode="decimal" placeholder="0" value="${h(S.f['v_va' + k] ?? campo(v.v[k]))}"></label>`).join('')}</div><div><p class="fraco" style="margin-bottom:8px">Quanto cada um costuma pôr quando passa do vale? Esse valor já sai da sobra de cada um todo mês. Se passar mais, o app conta o valor real, nessa mesma proporção.</p><div class="dois">${P.map((p, k) => `<label>${h(p.nome)}<input data-i="v_ex${k}" inputmode="decimal" placeholder="0" value="${h(S.f['v_ex' + k] ?? campo(v.x[k]))}"></label>`).join('')}</div></div><button class="btn leve">Salvar valores</button></form>`;
};
Fo.catl = (id) => `<div class="linha"><h2>${h(cat(id).nome)}</h2><button type="button" class="redondo" data-a="fecha" aria-label="Fechar">${ico('x')}</button></div><div>${recentes(doDia(S.tela === 'perfil' ? 1 - eu() : eu(), S.mes).filter((x) => x.l.categoria === id).map((x) => x.l)).map(linhaL).join('')}</div>`;
Fo.par = (n) => { const i = eu(), l = faltam(i, S.mes).filter((x) => x.liq > 0).filter((x) => x.nome === n || x.nome.startsWith(n + ': ')); return `<div class="linha"><h2>${h(n)}</h2><button type="button" class="redondo" data-a="fecha" aria-label="Fechar">${ico('x')}</button></div>${l.map((x) => `<section class="card" style="background:#242427">${l.length > 1 ? `<h2 style="margin-bottom:4px">${h(x.nome.split(': ').slice(1).join(': '))}</h2>` : ''}${lin('Parcela', rs(x.v, true))}${lin('Faltam', x.q + ' de ' + x.t)}${lin('Total que falta', rs(r2(x.q * x.v), true))}${lin('Última', mesMin(x.fim) + ' de ' + x.fim.slice(0, 4))}${x.dev ? lin('Parte de ' + x.dev.split(' devolve ')[0], x.dev.split(' devolve ')[1]) + lin('Minha parte', rs(x.liq, true)) : ''}</section>`).join('')}`; };

T.perfil = () => { const i = 1 - eu(), p = S.d.pessoas[i]; return `${volta(p.nome, 'inicio')}<div class="topo">${mesbar()}</div>${visao(i)}`; };
T.eu = () => { const i = eu(), p = S.d.pessoas[i]; return `<header class="euTopo"><span class="rosto" style="background:${COR(p.cor, i)}">${foto(p)}</span><h1>${h(p.nome)}</h1>${gear()}</header><div class="topo">${mesbar()}</div>${visao(i)}`; };
T.ajustes = () => {
  const i = eu(), p = S.d.pessoas[i], cor = COR(p.cor, i);
  return `${volta('Configurações', S.de)}<section class="card" style="padding:6px 18px">${lin('Minha renda', ganha(p) ? rs0(ganha(p)) : 'Colocar', 'ir', 'renda')}${lin('Vale-alimentação', rs0(va(i)), 'ir', 'vale')}${lin('Contas da casa', '›', 'ir', 'casa')}${lin('Categorias', '›', 'ir', 'categorias')}</section>
  <section class="card" style="padding:6px 18px"><div class="linha" style="min-height:58px;flex-wrap:wrap"><span>Minha cor</span><div class="cores">${CORES.map(([n, c]) => `<button type="button" data-a="cor" data-v="${c}" aria-label="${n}" aria-pressed="${c === cor}"><i style="background:${c}"></i></button>`).join('')}</div></div>${lin('Trocar minha foto', '›', 'foto')}</section>
  <section class="card" style="padding:6px 18px">${lin('Mandar o link para ' + nomeOutro(), '›', 'convite')}${lin('Sair', '›', 'sair')}</section>`;
};

T.categorias = () => `${volta('Categorias', 'ajustes')}<p class="fraco" style="padding:0 4px">Toque para mudar o nome ou o ícone. Os limites ficam no seu card do Início.</p><section class="card" style="padding:6px 16px">${cats().map((c) => `<button type="button" class="cat" data-a="editaCat" data-v="${h(c.id)}"><span class="ico">${ico(c.icone)}</span><span><span style="display:block;font-weight:500">${h(c.nome)}</span><span class="fraco">${c.id === 'presente' ? 'valor oculto para ' + h(nomeOutro()) : c.id === VALE ? 'sai do vale' : c[LK[eu()]] ? 'limite de ' + rs0(c[LK[eu()]]) : ''}</span></span><span class="fraco">›</span></button>`).join('')}</section><button type="button" class="btn" data-a="editaCat" data-v="">+ Criar categoria</button>`;

T.renda = () => {
  const r = S.d.pessoas[eu()].renda;
  return `${volta('Renda', 'eu')}<p class="fraco" style="padding:0 4px">Coloque o que cai todo mês. Bônus vai separado, embaixo.</p>
  <form data-s="renda" class="card" style="display:flex;flex-direction:column;gap:13px">${[['sal', 'Salário líquido, o que cai na conta'], ['fixo', 'Outra renda fixa']].map(([k, n]) => `<label>${n}<input data-i="r_${k}" inputmode="decimal" value="${h(S.f['r_' + k] ?? campo(r[k]))}" placeholder="0"></label>`).join('')}<button class="btn">Salvar</button></form>
  <section class="card" style="background:#3a0c1b"><div class="linha"><h2>Bônus e extras</h2><span class="b">${rs(soma(r.extras, (x) => x.valor))}</span></div><p style="font-size:15px;color:#ecd3da;margin:5px 0 9px">Só entra quando cair. Não conta na sua renda do mês.</p>${r.extras.map((x, k) => `<div class="item" style="border-color:#5f1a30"><span>${h(x.nome)}</span><span class="linha"><b>${rs(x.valor)}</b><button type="button" data-a="tiraExtra" data-v="${k}" aria-label="Apagar ${h(x.nome)}" style="width:44px;height:44px">✕</button></span></div>`).join('')}<button type="button" class="btn claro" style="margin-top:8px;font-size:16px" data-a="novoExtra">+ Registrar entrada extra</button></section>`;
};

T.acerto = () => {
  const a = acerto(S.mes), P = S.d.pessoas, id = 'acerto:' + S.mes, ok = marca(id);
  return `${volta('Acerto do mês', 'inicio')}<p class="fraco" style="padding:0 4px">Quando um paga sozinho algo que era dos dois, aqui aparece quanto o outro passa. Mercado fica de fora, porque sai do vale.</p><div class="topo">${mesbar()}</div><section class="card" style="background:${COR(P[a.deve].cor, a.deve)}">${a.total ? `<div>${h(P[a.deve].nome)} ${ok && r2(ok.valor) === a.total ? 'pagou' : 'passa'} para ${h(P[1 - a.deve].nome)}</div><div class="grande" style="font-size:54px">${rs(a.total, true)}</div>` : '<div class="b" style="font-size:24px">Ninguém deve nada</div>'}</section>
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
  : `<p class="fraco" style="padding:0 4px">Pensando em comprar algo? Digite o preço e veja se cabe no seu mês, já contando casa, fixos, parcelas e mercado.</p>
  <section class="card form"><label>Quanto custa<input class="gr" data-q="v" inputmode="decimal" value="${h(q.v)}" placeholder="0"></label><label>Como vai pagar<select data-q="n">${Array.from({ length: 12 }, (_, k) => `<option value="${k + 1}"${Number(q.n) === k + 1 ? ' selected' : ''}>${k ? k + 1 + 'x' : 'À vista'}</option>`).join('')}</select></label></section>`}
  <div id="res">${resSim()}</div>`;
};
function resSim() { return S.q.modo === 'dividir' ? resDividir() : resComprar(); }
function resDividir() {
  const q = S.q, P = S.d.pessoas, g = [num(q.g0), num(q.g1)], t = num(q.t), pc = q.div === 'meio' ? 50 : q.div === 'livre' ? Number(q.pc) : g[0] + g[1] ? g[0] / (g[0] + g[1]) * 100 : 50, a = r2(t * pc / 100), v = [a, r2(t - a)], mc = mesCasa(S.mes), c = daCasa(mc), hj = PK.map((k) => soma(c, (f) => f[k]));
  const pes = [0, 1].map((k) => { const x = conta(k, mc); return r2(x.fixos + x.parc + x.merc); });
  if (!t) return '<p class="fraco" style="padding:0 4px">Digite o total das contas para ver a divisão.</p>';
  if (q.div === 'renda' && !(g[0] + g[1])) return '<p class="fraco" style="padding:0 4px">Digite a renda dos dois para dividir por ela.</p>';
  return `<div class="dois">${P.map((p, k) => `<section class="pessoa gde" style="background:${COR(p.cor, k)}"><span>${h(p.nome)} paga</span><b>${rs0(v[k])}</b><span>${Math.round(k ? 100 - pc : pc)}% das contas</span></section>`).join('')}</div>
  <section class="card" style="margin-top:14px"><table><thead><tr><td></td>${P.map((p) => `<th scope="col">${h(p.nome)}</th>`).join('')}</tr></thead><tbody>${[['Renda', g], ['Paga da casa', v], ['Fixos, parcelas e mercado extra', pes], ['<b>Sobra</b>', g.map((x, k) => x - v[k] - pes[k])]].map(([t2, l], n) => `<tr><th scope="row">${t2}</th>${l.map((x) => `<td>${n === 3 ? `<b${x < 0 ? ' style="color:var(--alerta)"' : ''}>${rs0(x)}</b>` : rs0(x)}</td>`).join('')}</tr>`).join('')}</tbody></table><p class="fraco" style="margin-top:8px">Valores de ${mesMin(mc)}, antes dos gastos do dia a dia.${hj[0] + hj[1] ? ` Hoje, da casa, ${h(P[0].nome)} paga ${rs0(hj[0])} e ${h(P[1].nome)} paga ${rs0(hj[1])}.` : ''}</p></section>${c.length ? '<button type="button" class="btn leve" style="margin-top:14px" data-a="usarDiv">Usar esta divisão nas contas</button>' : ''}`;
}
function resComprar() {
  const i = eu(), v = num(S.q.v), n = Number(S.q.n || 1), par = r2(v / n), m0 = mesDe(hoje()); if (!v) return '';
  const fut = Array.from({ length: Math.max(3, n) }, (_, k) => { const m = somaMes(m0, k); return { m, v: r2(conta(i, m).sobra - (k < n ? par : 0)) }; }), ruim = fut.find((x) => x.v < 0);
  return `<section class="card" style="background:${ruim ? '#7d1836' : '#1d3063'}"><div class="b" style="font-size:27px;line-height:1.15">${ruim ? 'Melhor esperar' : 'Cabe no mês'}</div><p style="margin-top:7px">${n > 1 ? n + 'x de ' + rs(par, true) + '. ' : ''}${ruim ? 'Em ' + mesMin(ruim.m) + ' faltariam ' + rs0(-ruim.v) + '.' : 'O mês mais apertado é ' + mesMin([...fut].sort((a, b) => a.v - b.v)[0].m) + ', com ' + rs0(Math.min(...fut.map((x) => x.v))) + ' de sobra.'}</p></section>
  <section class="card" style="margin-top:14px"><h2 style="margin-bottom:4px">Quanto sobraria</h2>${fut.slice(0, 6).map((x) => `<div class="item"><span>${nomeMes(x.m)}</span><span class="val"${x.v < 0 ? ' style="color:var(--alerta)"' : ''}>${rs0(x.v)}</span></div>`).join('')}</section>`;
}

/* ===== folhas (janelas) ===== */
const botoes = (id, apaga, txt = 'Salvar') => `<button class="btn">${txt}</button>${id ? `<button type="button" class="btn nu" data-a="${apaga}" data-v="${h(id)}">Apagar</button>` : ''}`;
Fo.lanc = (id) => { const l = todos().find((x) => x.id === id); if (!l) return ''; const c = cat(l.categoria), meuP = l.quem === S.d.eu, dele = l.tipo === 'meu' && !(l[PK[eu()]] > 0) && !meuP;
  return `<div class="linha"><h2>${h(l.oculto ? 'Presente' : l.descricao || c.nome)}</h2><button type="button" class="redondo" data-a="fecha" aria-label="Fechar">${ico('x')}</button></div>${l.oculto ? `<p class="fraco">${h(l.quem)} comprou um presente. O valor aparece quando for liberado.</p>` : `<div class="grande" style="font-size:46px">${rs(l.valor, true)}</div><p class="fraco">${h(c.nome)}, ${l.data.split('-').reverse().join('/')}, pagou ${h(l.quem)}${l.tipo === 'casal' ? `<br>${S.d.pessoas.map((p, k) => h(p.nome) + ' ' + rs(l[PK[k]], true)).join(', ')}` : ''}</p>${l.tipo === 'presente' && meuP ? `<button type="button" class="btn" data-a="liberar" data-v="${h(id)}">Já entreguei, mostrar valor</button>` : ''}${dele || (ehPres(l) && !meuP) ? '' : `${ehPres(l) ? '' : `<button type="button" class="btn" data-a="repetir" data-v="${h(id)}">Lançar de novo hoje</button>`}<div class="dois"><button type="button" class="btn leve" data-a="editaL" data-v="${h(id)}">Editar</button><button type="button" class="btn leve" data-a="apagaL" data-v="${h(id)}">Apagar</button></div>`}${l.grupo && !ehPres(l) ? `<button type="button" class="btn nu" data-a="apagaGrupo" data-v="${h(l.grupo)}">Apagar todas as parcelas</button>` : ''}`}`; };
Fo.cat = (id) => { const c = S.d.categorias.find((x) => x.id === id) || {}, f = S.f;
  return `<form data-s="cat"><div class="form"><h2>${id ? 'Editar categoria' : 'Criar categoria'}</h2><label>Nome<input data-i="c_nome" maxlength="40" required value="${h(f.c_nome)}"></label><div><div class="fraco" style="margin-bottom:7px">Ícone</div><div class="chips">${Object.keys(IC).filter((k) => !DECOR.includes(k)).map((k) => `<button type="button" data-a="icone" data-v="${k}" aria-label="${k}" aria-pressed="${f.c_ico === k}" style="width:46px;padding:0;display:grid;place-items:center">${ico(k)}</button>`).join('')}</div></div>${id === 'presente' ? '' : `<label>Meu limite por mês (opcional)<input data-i="c_meu" inputmode="decimal" placeholder="Sem limite" value="${h(f.c_meu)}"></label>`}<p class="fraco">Tem parcela ou repete todo mês, como "Gastos pai"? Use <button type="button" class="b" style="color:var(--tinta);text-decoration:underline" data-a="editaFixo" data-v="">Gasto fixo</button>.</p>${botoes(id === 'presente' ? '' : c.id, 'apagaCat')}</div></form>`; };
Fo.meta = (id) => `<form data-s="meta"><div class="form"><h2>${id ? 'Editar reserva' : 'Nova reserva'}</h2><label>Nome<input data-i="m_nome" maxlength="50" required value="${h(S.f.m_nome)}" placeholder="Ex.: Viagem"></label>${id ? '' : `${seg([['casal', 'Dos dois'], [S.d.eu, 'Só minha']], S.f.m_dono, 'dono')}<label>Quanto já tem guardado<input data-i="m_tem" inputmode="decimal" placeholder="0" value="${h(S.f.m_tem)}"></label>`}<label>Quero chegar em (opcional)<input data-i="m_alvo" inputmode="decimal" placeholder="Sem meta" value="${h(S.f.m_alvo)}"></label>${botoes(id, 'apagaMeta')}</div></form>`;
Fo.mover = (s) => { const m = reservas().find((x) => x.id === S.res); return `<form data-s="mover"><div class="form"><h2>${s > 0 ? 'Guardar em' : 'Retirar de'} ${h(m.nome)}</h2><label>Quanto<input class="gr" data-i="mv" inputmode="decimal" placeholder="0" autocomplete="off" value="${h(S.f.mv)}"></label><p class="fraco">Tem ${rs(saldo(m))} guardado.</p><button class="btn">${s > 0 ? 'Guardar' : 'Retirar'}</button></div></form>`; };
const parteFixo = () => { const v = num(S.f.x_v), a = r2(v * S.f.x_pc / 100); return [a, r2(v - a)]; };
Fo.fixo = (id) => { const f = S.f, par = f.x_tipo === 'par', P = S.d.pessoas, i = eu(), o = 1 - i, [a, b] = parteFixo(), dois = f.x_de === 'dois';
  return `<form data-s="fixo"><div class="form"><h2>${id ? 'Editar gasto' : 'Gasto fixo ou parcelado'}</h2><label>O que é<input data-i="x_nome" maxlength="60" required value="${h(f.x_nome)}" placeholder="Ex.: Academia"></label>${seg([['con', 'Todo mês'], ['par', 'Parcelado']], f.x_tipo, 'tipoFixo')}
  <label>${par ? 'Valor de cada parcela' : 'Valor por mês'}<input class="gr" data-i="x_v" data-fx inputmode="decimal" placeholder="0" value="${h(f.x_v)}"></label>
  ${par && f.x_cad ? `<p class="fraco">Parcela ${h(f.x_cad)}</p>` : par ? `<div class="frase"><span>Em ${mesMin(S.mes)} é a parcela</span><input data-i="x_atual" inputmode="numeric" aria-label="Número da parcela" value="${h(f.x_atual)}"><span>de</span><input data-i="x_total" inputmode="numeric" aria-label="Total de parcelas" value="${h(f.x_total)}"></div>` : ''}
  <div><div class="fraco" style="margin-bottom:6px">De quem é</div>${seg([['meu', 'Meu'], ['dois', 'Da casa'], ['outra', 'Terceiros']], f.x_de, 'deFixo')}</div>
  ${dois ? `<div class="fino"><div class="linha"><button type="button" data-a="fxDigita">Você <b id="fa">${rs(a, true)}</b></button><span><b id="fb">${rs(b, true)}</b> ${h(P[o].nome)}</span></div>${f.x_dig ? `<input data-i="x_minha" data-fxm inputmode="decimal" aria-label="Minha parte em reais" placeholder="Minha parte: ${campo(a)}" value="${h(f.x_minha)}">` : `<input type="range" data-fxr min="0" max="100" step="5" value="${Math.round(f.x_pc)}" aria-label="Minha parte em porcentagem" style="--p:${f.x_pc}%;--a:${COR(P[i].cor, i)};--b:${COR(P[o].cor, o)}">`}</div>` : ''}
  ${f.x_de === 'outra' ? `<div class="dois"><label>Nome<input data-i="x_dn" maxlength="30" placeholder="Ex.: Pai" value="${h(f.x_dn)}"></label><label>Quanto é dessa pessoa<input data-i="x_dv" inputmode="decimal" placeholder="Tudo" value="${h(f.x_dv)}"></label></div><p class="fraco">Se ela paga só uma parte, o resto entra nos seus gastos.</p>` : ''}
  ${dois ? (f.x_mais ? `<label>Quem paga o boleto<select data-i="x_quem"><option value="">Cada um paga sua parte</option>${P.map((p) => `<option${f.x_quem === p.nome ? ' selected' : ''}>${h(p.nome)}</option>`).join('')}</select></label>` : '<button type="button" class="vertudo" data-a="maisFixo">Um de nós paga o boleto inteiro?</button>') : ''}
  ${botoes(id, 'apagaFixo')}${id && par && adMax(id) > 0 ? `<button type="button" class="btn leve" data-a="adianta" data-v="${h(id)}">Adiantar parcelas</button>` : ''}${id && !par ? `<button type="button" class="btn nu" data-a="encerraFixo" data-v="${h(id)}">Parar a partir de ${mesMin(S.mes)}</button>` : ''}</div></form>`; };
Fo.extra = () => `<form data-s="extra"><div style="display:flex;flex-direction:column;gap:14px"><h2>Entrada extra</h2><label>O que foi<input data-i="e_nome" maxlength="40" required placeholder="Ex.: Bônus"></label><label>Valor<input data-i="e_val" inputmode="decimal" required></label><button class="btn">Salvar</button></div></form>`;
Fo.sim = (o) => `<h2>${h(o.t)}</h2>${o.s ? `<p class="fraco">${h(o.s)}</p>` : ''}<button type="button" class="btn" data-a="simOk">${h(o.b)}</button><button type="button" class="btn nu" data-a="fecha">Cancelar</button>`;
const pergunta = (t, s, b, fn) => { S.folha = ['sim', { t, s, b, fn }]; desenha(); };

/* ===== desenho ===== */
const PAI = { adiantos: 'inicio', limites: 'inicio', ajustes: 'eu', categorias: 'eu', casa: 'painel', vale: 'inicio', simular: 'inicio', acerto: 'inicio', extrato: 'inicio', perfil: 'inicio', renda: 'eu', reserva: 'metas' };
let anterior = '', folhaAnt = '';
function desenha() {
  const dentro = S.token && S.d, tela = dentro ? S.tela : 'entrar', solto = !dentro || tela === 'lancar', y = scrollY, ax = $('.abas')?.scrollLeft || 0;
  const at = document.activeElement?.dataset?.i, pos = at && document.activeElement.selectionStart;
  app.className = solto ? 'solto' : '';
  const atual = PAI[tela] || tela, aba = (t, n) => `<button type="button" data-a="ir" data-v="${t}"${atual === t ? ' aria-current="page"' : ''}>${n}</button>`;
  app.innerHTML = T[tela]() + (solto ? '' : `<nav><div>${aba('inicio', 'Início')}${aba('painel', 'Painel')}<button type="button" class="mais" data-a="lancar" aria-label="Lançar gasto">${ico('mais')}</button>${aba('metas', 'Reservas')}${aba('eu', 'Eu')}</div></nav>`) + (dentro && S.folha ? `<div class="folha${folhaAnt === S.folha[0] ? '' : ' abre'}" data-a="fora"><div role="dialog" aria-modal="true">${Fo[S.folha[0]](S.folha[1])}</div></div>` : '') + (dentro && S.al ? telaBronca() : '');
  const ab = $('.abas [aria-selected=true]'); if (ab) { const c = ab.parentElement; c.scrollLeft = ax; const f = ab.offsetLeft - c.offsetLeft; if (f < c.scrollLeft + 20 || f + ab.offsetWidth > c.scrollLeft + c.clientWidth - 20) c.scrollLeft = f - 60; }
  document.body.style.overflow = dentro && (S.folha || S.al) ? 'hidden' : '';
  if (tela === anterior) scrollTo(0, y); else { scrollTo(0, 0); app.classList.add('troca'); } anterior = tela; folhaAnt = dentro && S.folha ? S.folha[0] : '';
  if (dentro && (S.folha || S.al || tela !== 'inicio') && !history.state?.g) history.pushState({ g: 1 }, '');
  if (at) { const e = app.querySelector(`[data-i="${at}"]`); if (e) { e.focus({ preventScroll: true }); try { if (e.type !== 'range') e.setSelectionRange(pos, pos); } catch { /* campo sem seleção */ } } }
}
const vai = (t) => { if (S.auto) { const h0 = mesDe(hoje()); if (['painel', 'eu', 'perfil'].includes(t)) S.mes = mesCasa(h0); else if (['inicio', 'extrato', 'acerto', 'vale'].includes(t)) S.mes = h0; } if (t === 'ajustes' && !['renda', 'categorias', 'ajustes'].includes(S.tela)) S.de = S.tela === 'lancar' ? 'inicio' : S.tela; S.mp = null; if (t === 'casa') { S.c = null; S.mes = mesCasa(S.mes); } S.tela = t; S.folha = null; S.f = {}; desenha(); };

/* ===== ações ===== */
const A = {
  ir: (v) => vai(v), aba: (v) => { S.aba = v; desenha(); }, verCat: (v) => { S.folha = ['catl', v]; desenha(); }, perfil: (v) => { S.aba = 'resumo'; vai(Number(v) === eu() ? 'eu' : 'perfil'); },
  limites: (v) => { S.lim = Number(v); vai('limites'); }, fechaAl: () => { S.al = null; desenha(); }, novoLim: () => { S.folha = ['escLim']; desenha(); },
  editaLim: (v) => { S.f = { l_v: campo(cat(v)[LK[eu()]]) }; S.folha = ['lim', v]; desenha(); $('[data-i=l_v]').focus(); }, tiraLim: () => A.gravaLim(0),
  gravaLim: (n) => faz('salvar', { aba: 'Categorias', itens: [{ ...S.d.categorias.find((x) => x.id === S.folha[1]), [LK[eu()]]: n }] }, n ? 'Limite salvo' : 'Limite tirado', () => { S.f = {}; }),
  mesPar: (v) => { S.mp = v; desenha(); },
  abaAd: (v) => { S.ht = v; desenha(); }, verAd: (v) => { S.folha = ['verAd', v]; desenha(); }, quemAd: (v) => { S.f.ad_q = v; desenha(); },
  origem: (v) => { S.f.ad_de = v; desenha(); if (v === '+') $('[data-i=ad_o]').focus(); },
  tiraAd: (v) => pergunta('Apagar do histórico?', 'As parcelas não voltam.', 'Apagar', () => faz('apagar', { aba: 'Lancamentos', ids: [v] }, 'Apagado')),
  desfAd: (v) => pergunta('Desfazer este adiantamento?', 'As parcelas voltam para o fim e o dinheiro volta para onde saiu.', 'Desfazer', () => {
    const a = adiantos().find((y) => y.x.id === v), r = v.slice(2), f = S.d.fixos.find((y) => y.id === a.x.grupo), u = f.ativa === 'não' ? f : cadeia(f)?.ult || f, mv = S.d.marcas.filter((y) => y.id.endsWith(':' + r)).map((y) => y.id);
    if (mv.length) faz('apagar', { aba: 'Marcas', ids: mv });
    faz('salvar', { aba: 'Fixos', itens: [f.ativa === 'não' ? { ...f, ativa: 'sim' } : { ...u, parcelas: u.parcelas + a.n }] });
    faz('apagar', { aba: 'Lancamentos', ids: S.d.lancamentos.filter((y) => y.id === v || y.id === 'la' + r + 'a' || y.id === 'la' + r + 'b').map((y) => y.id) }, 'Desfeito');
  }),
  qualAd: () => { S.folha = ['qualAd']; desenha(); }, carro: (v) => adMax(v) > 0 ? A.adianta(v) : A.quantasP(v),
  quantasP: (v) => { const p = pedacos(v); S.f = { qp: p.ult.parcelas ? String(p.antes + p.ult.parcelas) : '' }; S.folha = ['quantasP', v]; desenha(); },
  adianta: (v) => { S.f = { ad: 1 }; S.folha = ['adianta', v]; desenha(); }, adN: (v) => { S.f.ad = Math.max(1, Math.min(adMax(S.folha[1]), S.f.ad + Number(v))); desenha(); },
  abre: (v) => { S.abre[v] = !S.abre[v]; desenha(); }, verPar: (v) => { S.folha = ['par', v]; desenha(); },
  quando: (v) => { S.folha[1].fn(v === 'daqui'); },
  mes: (v) => { S.auto = false; S.c = null; S.mes = somaMes(S.mes, Number(v)); desenha(); }, filtro: (v) => { S.filtro = v; desenha(); },
  subir: async () => { await sobe(); fila().length ? avisa('Ainda sem internet') : avisa('Tudo enviado'); desenha(); },
  /* entrada */
  ligar: () => { const u = String(S.f.api || '').trim(); if (!enderecoOk(u)) return avisa('Confira o endereço: ele termina com /exec'); guarda.por('api', u); S.f = {}; A.nomes(); },
  desligar: () => { guarda.por('api', null); S.nomes = null; desenha(); },
  nomes: async () => { desenha(); try { S.nomes = await chama('nomes'); } catch (e) { avisa(e.message); } desenha(); },
  quem: (v) => { S.quem = v; S.f = {}; desenha(); },
  sair: () => pergunta('Sair do app neste aparelho?', fila().length ? 'Há lançamentos que ainda não foram enviados e eles serão perdidos.' : '', 'Sair', async () => { try { await chama('sair'); } catch { /* sai mesmo assim */ } guarda.por('fila', null); S.nomes = null; S.quem = null; sairLocal(); A.nomes(); }),
  /* lançar */
  simular: (v) => { const G = S.d.pessoas.map(ganha); S.q = { ...(S.q && S.tela === 'simular' ? S.q : { g0: campo(G[0]), g1: campo(G[1]), t: campo(soma(daCasa(mesCasa(S.mes)), (f) => f.pa + f.pb)), div: 'renda', pc: pctRenda() ?? 50, v: '', n: 1 }), modo: v }; if (S.tela === 'simular') desenha(); else vai('simular'); }, qdiv: (v) => { S.q.div = v; desenha(); },
  lancar: () => { $('#aviso').innerHTML = ''; S.L = novoL(); vai('lancar'); }, lancarCat: (v) => { $('#aviso').innerHTML = ''; S.L = novoL({ cat: v, div: false }); vai('lancar'); },
  fecharL: () => { vai(S.L.id ? 'extrato' : 'inicio'); }, painel: (v) => { S.L.painel = S.L.painel === v ? 'num' : v; desenha(); },
  tecla: (t) => { const L = S.L; L.c = t === '←' ? Math.floor(L.c / 10) : Math.min(9999999, Number(String(L.c) + t)); desenha(); },
  esconde: () => { const L = S.L; if (L.cat === 'presente') { L.cat = L.cat0 || ''; } else { L.cat0 = L.cat; A.escolheCat('presente'); } desenha(); },
  escolheCat: (v) => { S.L.cat = v; if (v === 'presente') { S.L.div = false; S.L.n = 1; S.L.quem = S.d.eu; } S.L.painel = 'num'; desenha(); },
  dividir: () => { const L = S.L; L.div = !L.div; L.r = 5000; L.dig = false; S.f.minha = ''; desenha(); },
  digitar: () => { S.L.dig = !S.L.dig; S.f.minha = ''; desenha(); if (S.L.dig) $('[data-i=minha]').focus(); },
  pagou: (v) => { S.L.quem = v; desenha(); }, repetirRapido: (k) => { S.L = deLanc(repetidos()[k]); desenha(); },
  salvarL: async () => {
    const L = S.L; if (!L.c) return avisa('Digite o valor'); if (!L.cat) { L.painel = 'cat'; return desenha(); }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(L.data)) return avisa('Confira a data');
    if (L.cat === VALE) { L.div = true; L.r = 5000; }
    const i = eu(), pr = L.cat === 'presente', meuC = pr ? 0 : L.div ? centMeu() : L.c, n = pr || L.id ? 1 : L.n, g = L.grupo || (n > 1 ? novoId() : ''), ag = new Date().toISOString(), itens = [];
    const fatia = (t, k) => Math.floor(t / n) + (k < t % n ? 1 : 0);
    for (let k = 0; k < n; k++) { const tot = fatia(L.c, k), m = Math.min(tot, fatia(meuC, k)), o = tot - m; itens.push({ id: L.id || novoId(), data: L.data, mes: L.mesFixo || somaMes(mesDe(L.data), k), valor: tot / 100, descricao: n > 1 ? (L.desc || cat(L.cat).nome) + ` (${k + 1}/${n})` : L.desc, categoria: L.cat, quem: L.quem, [PK[i]]: m / 100, [PK[1 - i]]: o / 100, tipo: pr ? 'presente' : m && o ? 'casal' : 'meu', grupo: g, criado: L.criado || ag }); }
    if (L.id) return faz('salvar', { aba: 'Lancamentos', itens }, 'Salvo', () => vai('extrato'));
    const lm = cat(L.cat)[LK[i]], antes = gastoCat(i, itens[0].mes, L.cat);
    guarda.por('fila', fila().concat([itens])); S.mes = mesDe(L.data); if (S.mes !== mesDe(hoje())) S.auto = false; vai('inicio'); const nome = cat(L.cat).nome, ts = gastoCat(i, itens[0].mes, L.cat);
    if (lm && L.cat !== VALE && !pr && ts > antes) { const k = ts > lm ? 2 : ts >= lm * .9 && antes < lm * .9 ? 1 : 0; if (k) { S.al = { id: L.cat, k, g: ts, l: lm }; desenha(); } }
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
    S.f = f ? { x_nome: f.nome, x_tipo: f.parcelas ? 'par' : 'con', x_atual: f.parcelas ? Math.max(1, difMes(f.inicio, S.mes) + 1) : 1, x_total: f.parcelas || '', x_v: campo(t), x_pc: t ? f[PK[i]] / t * 100 : 50, x_de: f.tipo === 'casa' || f[PK[i]] < t ? 'dois' : f.devolveNome ? 'outra' : 'meu', x_quem: f.quem, x_dn: f.devolveNome, x_dv: campo(f.devolveValor), x_mais: !!f.quem, x_cad: (cadeia(f)?.l.length || 1) > 1 ? nParc(f, S.mes) : '' } : { x_tipo: de === 'par' ? 'par' : 'con', x_atual: 1, x_pc: 50, x_de: de === 'casa' ? 'dois' : de === 'outra' ? 'outra' : 'meu' }; S.folha = ['fixo', id]; desenha(); },
  deFixo: (v) => { S.f.x_de = v; if (v === 'dois' && S.f.x_pc >= 100) S.f.x_pc = 50; desenha(); }, maisFixo: () => { S.f.x_mais = true; desenha(); }, fxDigita: () => { S.f.x_dig = !S.f.x_dig; S.f.x_minha = ''; desenha(); if (S.f.x_dig) $('[data-fxm]').focus(); },
  tipoFixo: (v) => { S.f.x_tipo = v; desenha(); }, apagaFixo: (v) => pergunta('Apagar de todos os meses?', 'Para parar só daqui para a frente, use Parar.', 'Apagar', () => { const f = S.d.fixos.find((x) => x.id === v), l = f.tipo === 'casa' ? S.d.fixos.filter((x) => x.tipo === 'casa' && x.nome === f.nome).map((x) => x.id) : [v]; faz('apagar', { aba: 'Fixos', ids: l }, 'Apagado'); }),
  encerraFixo: (v) => { const f = S.d.fixos.find((x) => x.id === v), n = difMes(f.inicio, S.mes); n < 1 ? A.apagaFixo(v) : faz('salvar', { aba: 'Fixos', itens: [{ ...f, parcelas: n }] }, 'Encerrado', () => { S.folha = null; }); },
  recebi: (n) => { const m = S.mes, l = devolve(eu(), m).filter((f) => f.devolveNome === n), id = (f) => 'rec:' + f.id + ':' + m; l.every((f) => marca(id(f))) ? faz('apagar', { aba: 'Marcas', ids: l.map(id) }, 'Desfeito') : faz('salvar', { aba: 'Marcas', itens: l.map((f) => ({ id: id(f), valor: f.devolveValor, data: hoje() })) }, 'Recebido'); },
  cobrar: (n) => { const l = devolve(eu(), S.mes).filter((f) => f.devolveNome === n && !marca('rec:' + f.id + ':' + S.mes)); manda(`Oi! Passando a sua parte de ${nomeMes(S.mes).toLowerCase()}: ${rs(soma(l, (f) => f.devolveValor), true)}.\n` + l.map((f) => `${f.nome}: ${rs(f.devolveValor, true)}`).join('\n')); },
  acertar: () => { const a = acerto(S.mes), id = 'acerto:' + S.mes, ok = marca(id); ok && r2(ok.valor) === a.total ? faz('apagar', { aba: 'Marcas', ids: [id] }) : faz('salvar', { aba: 'Marcas', itens: [{ id, valor: a.total, data: hoje() }] }, 'Acertado'); },
  /* pessoa */
  cor: (v) => faz('pessoa', { pessoa: { cor: v } }),
  tudoC: (v) => { const p = v === 'meio' ? 50 : pctRendaX(); if (p === null) return avisa('Falta a renda de um de vocês'); rascunho().forEach((x) => { x.pc = p; }); desenha(); },
  usarDiv: () => { const q = S.q, g = [num(q.g0), num(q.g1)], p = q.div === 'meio' ? 50 : q.div === 'livre' ? Number(q.pc) : g[0] / (g[0] + g[1]) * 100; vai('casa'); rascunho().forEach((x) => { x.pc = p; }); desenha(); avisa('Confira e toque em Salvar mudanças'); },
  salvaC: () => { const l = S.c.map((x) => { const f = S.d.fixos.find((y) => y.id === x.id), [pa, pb] = partesC(x); return { ...f, pa, pb }; }).filter((x) => { const f = S.d.fixos.find((y) => y.id === x.id); return f.pa !== x.pa || f.pb !== x.pb; }); if (l.some((x) => !(x.pa + x.pb > 0))) return avisa('Tem conta sem valor'); if (!l.length) return avisa('Nada mudou');
    const m = S.mes, ant = (x) => S.d.fixos.find((y) => y.id === x.id), salva = (d) => faz('salvar', { aba: 'Fixos', itens: l.flatMap((x) => d && ant(x).inicio < m ? daqui(ant(x), x, m) : [x]) }, d ? 'Vale a partir de ' + mesMin(m) : 'Contas salvas', () => { S.tela = 'painel'; });
    if (l.some((x) => ant(x).inicio < m)) { S.folha = ['quando', { m, fn: salva }]; desenha(); } else salva(false); },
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
  quantasP: () => { const p = pedacos(S.folha[1]), t = parseInt(S.f.qp, 10); if (!(t > p.antes && t <= 480)) return avisa('Confira o número de parcelas'); faz('salvar', { aba: 'Fixos', itens: [{ ...p.ult, parcelas: t - p.antes }] }, 'Salvo', () => { S.f = {}; }); },
  adianta: () => {
    const fid = S.folha[1], a = adDe(fid), n = S.f.ad, u = a.u, t = r2(a.pa + a.pb), v = num(S.f.ad_v) || r2(n * t), de = S.f.ad_de || '', m = reservas().find((x) => 'r:' + x.id === de), h0 = hoje(), P = S.d.pessoas, rid = novoId();
    if (n > a.max) return; if (m && v > saldo(m)) return avisa('Só tem ' + rs(saldo(m)) + ' nessa reserva');
    const lp = (x) => String(x).replace(/\s*\|\s*/g, ' ').trim(), novo = lp(S.f.ad_o || ''); if (de === '+' && !novo) return avisa('Dê um nome para o tipo');
    const dois = a.pa > 0 && a.pb > 0, casal = !!a.casa || dois, q = m ? '' : dois ? S.f.ad_q || '' : P[a.pa > 0 ? 0 : 1].nome, orig = m ? (m.dono === 'casal' ? nomeRes(m) : 'Reserva pessoal') : de === '+' ? novo : de ? de.slice(2) : 'Dinheiro do mês';
    const base = { data: h0, mes: mesDe(h0), grupo: '', criado: new Date().toISOString(), categoria: a.g ? a.g[0].categoria : a.casa && S.d.categorias.some((c) => c.id === 'casa') ? 'casa' : 'outros' }, ls = [];
    if (!de) { const pa = q ? (q === P[0].nome ? v : 0) : r2(v * a.pa / t), pb = r2(v - pa); [pa, pb].forEach((x, k) => { if (x > 0) ls.push({ ...base, id: 'la' + rid + 'ab'[k], descricao: 'Adiantou ' + n + 'x ' + a.nome, valor: x, quem: P[k].nome, pa: k ? 0 : x, pb: k ? x : 0, tipo: casal ? 'casal' : 'meu' }); }); }
    ls.push({ ...base, id: 'ad' + rid, mes: '2000-01', descricao: [u && u.tipo === 'discreto' ? 'Gasto pessoal' : lp(a.nome), n + 'x', orig, m ? 'Reserva' : q || 'Os dois', 'economizou ' + Math.max(0, r2(n * t - v)).toFixed(2), casal ? 'casal' : 'individual'].join(' | '), valor: v, quem: S.d.eu, pa: 0, pb: 0, tipo: 'adiantamento', grupo: fid });
    const mv = m && { id: (m.dono === 'casal' ? 'mov:' : 'rec:mov:') + m.id + ':' + rid, valor: -v, data: h0 }, fora = a.g ? a.g.slice(-n) : [];
    if (m) faz('salvar', { aba: 'Marcas', itens: [mv] }); faz('salvar', { aba: 'Lancamentos', itens: ls });
    const volta = () => { if (m) faz('apagar', { aba: 'Marcas', ids: [mv.id] }); faz('apagar', { aba: 'Lancamentos', ids: ls.map((x) => x.id) }); faz('salvar', a.g ? { aba: 'Lancamentos', itens: fora } : { aba: 'Fixos', itens: [u] }, 'Desfeito'); };
    const msg = n >= a.max ? 'Quitada' : 'Adiantou ' + n + (n > 1 ? ' parcelas' : ' parcela'), dep = () => { S.f = {}; };
    if (a.g) faz('apagar', { aba: 'Lancamentos', ids: fora.map((x) => x.id) }, msg, dep, volta);
    else faz('salvar', { aba: 'Fixos', itens: [n >= u.parcelas ? { ...u, ativa: 'não' } : { ...u, parcelas: u.parcelas - n }] }, msg, dep, volta);
  },
  lim: () => { const n = num(S.f.l_v); if (!(n > 0)) return avisa('Digite o valor'); A.gravaLim(n); },
  vale: () => { const v = vale(S.mes), n = (k, x) => S.f[k] === undefined ? x : num(S.f[k]); faz('salvar', { aba: 'Marcas', itens: [0, 1].flatMap((k) => [{ id: 'cfg:va' + k, valor: n('v_va' + k, v.v[k]), data: hoje() }, { id: 'cfg:ex' + k, valor: n('v_ex' + k, v.x[k]), data: hoje() }]) }, 'Valores salvos', () => { S.f = {}; }); },
  extra: () => { const v = num(S.f.e_val); if (!v) return avisa('Digite o valor'); faz('pessoa', { pessoa: { extras: S.d.pessoas[eu()].renda.extras.concat({ nome: S.f.e_nome, valor: v, data: hoje() }) } }, 'Registrado', () => { S.folha = null; }); },
  cat: () => { const f = S.f, id = S.folha[1], c = S.d.categorias.find((x) => x.id === id) || { id: novoId(), limA: 0, limB: 0, ordem: 100 + S.d.categorias.length, ativa: 'sim' }, i = eu(); if (!String(f.c_nome || '').trim()) return avisa('Dê um nome'); faz('salvar', { aba: 'Categorias', itens: [{ ...c, nome: f.c_nome.trim(), icone: f.c_ico, [LK[i]]: num(f.c_meu), limC: num(f.c_cas) }] }, 'Salva', () => { S.folha = null; if (S.tela === 'lancar') { S.L.cat = c.id; S.L.painel = 'num'; } }); },
  meta: () => { const f = S.f, id = S.folha[1], v = S.d.metas.find((x) => x.id === id); if (!String(f.m_nome || '').trim()) return avisa('Dê um nome'); const o = v ? { ...v, nome: f.m_nome.trim(), alvo: num(f.m_alvo) } : { id: novoId(), nome: f.m_nome.trim(), alvo: num(f.m_alvo), guardado: num(f.m_tem), dono: f.m_dono, ativa: 'sim' }; faz('salvar', { aba: 'Metas', itens: [o] }, v ? 'Salvo' : 'Reserva criada', () => { S.f = {}; }); },
  mover: () => { const s = S.folha[1], m = reservas().find((x) => x.id === S.res), v = num(S.f.mv); if (!(v > 0)) return avisa('Digite o valor'); if (s < 0 && v > saldo(m)) return avisa('Só tem ' + rs(saldo(m)) + ' guardado'); const id = (m.dono === 'casal' ? 'mov:' : 'rec:mov:') + m.id + ':' + novoId(); faz('salvar', { aba: 'Marcas', itens: [{ id, valor: r2(s * v), data: hoje() }] }, (s > 0 ? 'Guardou ' : 'Retirou ') + rs(v), () => { S.f = {}; }, () => faz('apagar', { aba: 'Marcas', ids: [id] }, 'Desfeito')); },
  fixo: () => { const f = S.f, id = S.folha[1], v = S.d.fixos.find((x) => x.id === id), par = f.x_tipo === 'par', at = parseInt(f.x_atual, 10), tot = parseInt(f.x_total, 10), i = eu(), t = num(f.x_v), dois = f.x_de === 'dois', [a, b] = dois ? parteFixo() : [t, 0]; if (!(t > 0)) return avisa('Digite o valor'); if (par && !(at >= 1 && tot >= at && tot <= 480)) return avisa('Confira o número das parcelas'); const outra = f.x_de === 'outra', dn = outra ? String(f.x_dn || '').trim() : dois && v ? v.devolveNome : '', dq = outra ? num(f.x_dv) || t : dois && v ? v.devolveValor : 0; if (outra && !dn) return avisa('Digite o nome da pessoa'); if (outra && dq > t) return avisa('A parte dela passou do valor total');
    const cad = v && f.x_cad, o = { id: id || novoId(), nome: f.x_nome.trim(), [PK[i]]: a, [PK[1 - i]]: b, quem: dois ? f.x_quem || '' : '', inicio: cad ? v.inicio : par ? somaMes(S.mes, 1 - at) : v && !v.parcelas ? v.inicio : S.mes, parcelas: cad ? v.parcelas : par ? tot : 0, devolveNome: dn, devolveValor: dq, ativa: 'sim', tipo: dois ? 'casa' : v && v.tipo === 'discreto' ? 'discreto' : 'pessoal' }, m = S.mes, dep = () => { S.f = {}; if (S.tela === 'lancar') S.tela = 'eu'; if (S.tela === 'eu') S.aba = par && S.aba === 'parcelas' ? 'parcelas' : dois ? 'casa' : outra ? 'terceiros' : par ? 'parcelas' : 'fixos'; }, irmaos = v && v.tipo === 'casa' && v.nome !== o.nome ? S.d.fixos.filter((x) => x.id !== v.id && x.tipo === 'casa' && x.nome === v.nome).map((x) => ({ ...x, nome: o.nome })) : [], salva = (d) => faz('salvar', { aba: 'Fixos', itens: [...irmaos, ...(d ? daqui({ ...v, nome: o.nome }, o, m) : [o])] }, d ? 'Vale a partir de ' + mesMin(m) : 'Salvo', dep);
    if (v && v.inicio < m && o.inicio === v.inicio && o.parcelas === v.parcelas && (!par || dois) && (v.pa !== o.pa || v.pb !== o.pb || v.devolveValor !== o.devolveValor)) { S.folha = ['quando', { m, fn: salva }]; desenha(); } else salva(false); }
};
document.addEventListener('click', (ev) => { const e = ev.target.closest('[data-a]'); if (e && A[e.dataset.a]) A[e.dataset.a](e.dataset.v, e, ev); });
document.addEventListener('submit', (ev) => { ev.preventDefault(); const f = ev.target.dataset.s; if (E[f]) E[f](); });
document.addEventListener('input', (ev) => { const e = ev.target, d = e.dataset; if (d.i) S.f[d.i] = e.value; if (d.l) { S.L[d.l] = d.l === 'n' ? Number(e.value) : e.value; } if (d.a2 === 'minha' && S.L.c) { S.L.r = Math.max(0, Math.min(S.L.c, Math.round(num(e.value) * 100))) / S.L.c * 10000; pintaParte(); } if ('range' in d) { S.L.r = Number(e.value) * 100; pintaParte(); } if ('r' in d) desenha();
  if (d.q) { S.q[d.q] = e.value; if (d.q === 'pc') e.style.setProperty('--p', e.value + '%'); $('#res').innerHTML = resSim(); }
  if (d.cv || d.cs) { const k = Number(d.cv ?? d.cs), x = S.c[k]; if (d.cv) x.v = e.value; else { x.pc = Number(e.value); e.style.setProperty('--p', e.value + '%'); } const [a, b] = partesC(x); $('#ca' + k).textContent = rs(a); $('#cb' + k).textContent = rs(b); $('#tc').innerHTML = totalC(); }
  if ('fxr' in d) { S.f.x_pc = Number(e.value); e.style.setProperty('--p', e.value + '%'); } if ('fxm' in d && num(S.f.x_v)) S.f.x_pc = Math.max(0, Math.min(100, num(e.value) / num(S.f.x_v) * 100));
  if (('fxr' in d || 'fxm' in d || 'fx' in d) && $('#fa')) { const [a, b] = parteFixo(); $('#fa').textContent = rs(a, true); $('#fb').textContent = rs(b, true); } });
addEventListener('popstate', () => { if (!S.token || !S.d) return; if (S.al) A.fechaAl(); else if (S.folha) A.fecha(); else if (S.tela !== 'inicio') vai(S.tela === 'lancar' ? 'inicio' : S.tela === 'ajustes' ? S.de : PAI[S.tela] || 'inicio'); });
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
