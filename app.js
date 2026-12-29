'use strict';
/* ===== utilidades ===== */
const $ = (s) => document.querySelector(s), app = $('#app');
const h = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const guarda = { ler(k) { try { return JSON.parse(localStorage.getItem('gastos.' + k)); } catch { return null; } }, por(k, v) { try { v == null ? localStorage.removeItem('gastos.' + k) : localStorage.setItem('gastos.' + k, JSON.stringify(v)); } catch { /* sem espaço */ } } };
const r2 = (n) => Math.round(n * 100) / 100, soma = (l, f) => r2(l.reduce((a, x) => a + (f(x) || 0), 0));
const rs = (n, cent) => { n = r2(n || 0); const c = cent ?? n % 1 !== 0; return (n < 0 ? '−' : '') + 'R$ ' + Math.abs(n).toLocaleString('pt-BR', { minimumFractionDigits: c ? 2 : 0, maximumFractionDigits: 2 }); };
const num = (s) => { s = String(s ?? '').replace(/[^\d,.-]/g, ''); if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.'); else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, ''); const n = Number(s); return isFinite(n) ? r2(n) : 0; };
const campo = (n) => n ? String(r2(n)).replace('.', ',') : '';
const p2 = (n) => String(n).padStart(2, '0'), iso = (d) => d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
const hoje = () => iso(new Date()), mesDe = (d) => d.slice(0, 7);
const somaMes = (m, n) => { const [a, b] = m.split('-').map(Number), d = new Date(a, b - 1 + n, 1); return d.getFullYear() + '-' + p2(d.getMonth() + 1); };
const difMes = (a, b) => { const x = a.split('-').map(Number), y = b.split('-').map(Number); return (y[0] - x[0]) * 12 + y[1] - x[1]; };
const NOMES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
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
const S = { d: guarda.ler('dados'), token: guarda.ler('token'), tela: 'inicio', mes: mesDe(hoje()), lado: 'meu', filtro: 'todos', f: {}, folha: null, L: null, nomes: null, quem: null, vis: 'meu' };
if (S.d?.versao !== 2) S.d = null;
const enderecoOk = (u) => /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(u) || (['localhost', '127.0.0.1'].includes(location.hostname) && u === location.origin + '/api');
const endereco = () => { const u = window.ENDERECO || guarda.ler('api') || ''; return enderecoOk(u) ? u : ''; };
async function chama(acao, corpo = {}) {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 30000);
  let r;
  try { r = await (await fetch(endereco(), { method: 'POST', body: JSON.stringify({ acao, token: S.token, ...corpo }), signal: ctl.signal })).json(); }
  catch { const e = new Error('Sem conexão com a planilha'); e.rede = true; throw e; } finally { clearTimeout(t); }
  if (!r.ok) { if (r.erro === 'sessao') { sairLocal(); throw new Error('Entre de novo para continuar'); } throw new Error(r.erro); }
  if (r.dados && r.dados.versao !== 2) throw new Error('Atualize o código da planilha');
  if (r.dados) { S.d = r.dados; guarda.por('dados', r.dados); }
  return r;
}
function sairLocal() { S.token = null; S.d = null; guarda.por('token', null); guarda.por('dados', null); S.tela = 'inicio'; S.folha = null; desenha(); }
let relogio;
function avisa(t, bt, acao) { clearTimeout(relogio); const a = $('#aviso'); a.innerHTML = `<div><span>${h(t)}</span>${bt ? `<button type="button">${h(bt)}</button>` : ''}</div>`; if (bt) a.querySelector('button').onclick = () => { a.innerHTML = ''; acao(); }; relogio = setTimeout(() => { a.innerHTML = ''; }, bt ? 6000 : 3500); }
let ocupado = false;
async function faz(acao, corpo, ok, depois) {
  if (ocupado) return; ocupado = true; document.body.style.cursor = 'progress';
  try { await chama(acao, corpo); depois && depois(); if (ok) avisa(ok); desenha(); } catch (e) { avisa(e.message); } finally { ocupado = false; document.body.style.cursor = ''; }
}
/* lançamentos feitos sem internet ficam na fila e sobem depois */
const fila = () => guarda.ler('fila') || [];
let subindo = false;
async function sobe() {
  if (subindo || !S.token || !endereco()) return; subindo = true;
  try { while (fila().length) { const itens = fila()[0]; try { await chama('salvar', { aba: 'Lancamentos', itens }); } catch (e) { if (e.rede || !S.token) break; avisa('Um lançamento não foi aceito: ' + e.message); } guarda.por('fila', fila().slice(1)); } } finally { subindo = false; }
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
const fixosDe = (i, m) => S.d.fixos.filter((f) => parcela(f, m) && f[PK[i]] > 0);
const devolve = (i, m) => fixosDe(i, m).filter((f) => f.devolveNome && f.devolveValor > 0);
const marca = (id) => S.d.marcas.find((x) => x.id === id);
function acerto(m) { let s = 0; const l = [];
  const poe = (nome, quem, pa, pb) => { const q = S.d.pessoas.findIndex((p) => p.nome === quem); if (q < 0) return; const v = q === 0 ? pb : pa; if (v > 0) { s += q === 0 ? v : -v; l.push({ nome, q, v }); } };
  doMes(m).filter((x) => !ehPres(x)).forEach((x) => poe(x.descricao || cat(x.categoria).nome, x.quem, x.pa, x.pb));
  S.d.fixos.filter((f) => parcela(f, m)).forEach((f) => poe(f.nome, f.quem, f.pa, f.pb));
  return { total: r2(Math.abs(s)), deve: s > 0 ? 1 : 0, lista: l }; }

/* ===== telas ===== */
const T = {};
const volta = (t, para) => `<header class="volta"><button type="button" class="redondo" data-a="ir" data-v="${para}" aria-label="Voltar">${ico('volta')}</button><h1>${h(t)}</h1></header>`;
const mesbar = () => `<div class="mesbar"><h1>${nomeMes(S.mes)}</h1><button type="button" data-a="mes" data-v="-1" aria-label="Mês anterior">‹</button><button type="button" data-a="mes" data-v="1" aria-label="Próximo mês">›</button></div>`;
const foto = (p) => /^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(p.foto) ? `<img src="${p.foto}" alt="">` : `<span class="letra" aria-hidden="true">${h(p.nome[0])}</span>`;
const seg = (ops, atual, a) => `<div class="seg">${ops.map(([v, t]) => `<button type="button" data-a="${a}" data-v="${h(v)}" aria-pressed="${v === atual}">${h(t)}</button>`).join('')}</div>`;

T.entrar = () => {
  if (!endereco()) return `<div class="entrar"><h1>Ligar à planilha</h1><p class="fraco">Cole o endereço que o Google mostrou na hora de implantar. Ele termina com /exec.</p><input data-i="api" inputmode="url" autocomplete="off" aria-label="Endereço da planilha" placeholder="https://script.google.com/..."><button type="button" class="btn" data-a="ligar">Continuar</button></div>`;
  if (!S.nomes) return `<div class="entrar"><h1>Abrindo...</h1><button type="button" class="btn leve" data-a="nomes">Tentar de novo</button><button type="button" class="btn nu" data-a="desligar">Trocar o endereço</button></div>`;
  const i = S.nomes.nomes.indexOf(S.quem), novo = i >= 0 && !S.nomes.prontos[i];
  return `<form class="entrar" data-s="entrar"><h1>Quem é você?</h1>${seg(S.nomes.nomes.map((n) => [n, n]), S.quem, 'quem')}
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
  <section class="card" style="padding:7px 16px">${lista.map(({ c, u, l }) => { const w = l ? u / l * 100 : 100, ruim = w >= 85 && u; return `<button type="button" class="cat" data-a="lancarCat" data-v="${h(c.id)}" aria-label="Lançar em ${h(c.nome)}"><span class="ico">${ico(c.icone)}</span><span><span style="display:block;font-size:17px;font-weight:500;margin-bottom:7px">${h(c.nome)}</span><span class="barra" style="display:block"><i style="width:${Math.min(100, w)}%;${ruim && l ? 'background:var(--alerta)' : ''}"></i></span></span><span class="dir"><span class="b" style="display:block">${l ? rs(Math.abs(l - u)) : rs(u)}</span><span class="fraco">${!l ? 'sem limite' : l - u < 0 ? 'a mais' : 'restam'}</span></span></button>`; }).join('') || `<p class="fraco" style="padding:14px 0">Nada por aqui ainda. Defina os limites no botão do topo.</p>`}</section>
  <div class="tresb"><button type="button" class="btn leve" data-a="ir" data-v="extrato">Extrato</button><button type="button" class="btn leve" data-a="ir" data-v="posso">Posso comprar?</button><button type="button" class="btn leve" data-a="ir" data-v="acerto">Acerto do mês</button></div>`;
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
  const ms = S.d.metas.filter((m) => m.ativa !== 'não'), a = ms[0], pc = (m) => m.alvo ? Math.min(100, Math.round(m.guardado / m.alvo * 100)) : 0;
  return `<header class="topo"><h1>Metas</h1><button type="button" class="mini" style="border-radius:99px;background:#1f1f22" data-a="editaMeta" data-v="">+ Nova</button></header>
  ${a ? `<section class="meta"><i style="height:${pc(a)}%"></i><div><button type="button" class="linha b" style="font-size:17px" data-a="editaMeta" data-v="${h(a.id)}"><span>${h(a.nome)}</span><span>${pc(a)}%</span></button><div><div class="grande" style="font-size:52px">${rs(a.guardado)}</div><div style="margin:5px 0 15px">${a.guardado >= a.alvo ? 'Meta batida!' : 'faltam ' + rs(a.alvo - a.guardado) + ' de ' + rs(a.alvo)}</div><div class="tres">${[20, 50, 100].map((v) => `<button type="button" data-a="guardar" data-v="${h(a.id)}|${v}">+ ${v}</button>`).join('')}</div></div></div></section>` : '<section class="card"><p class="fraco">Crie a primeira meta de vocês.</p></section>'}
  ${ms.slice(1).map((m) => `<button type="button" class="card" style="text-align:left" data-a="editaMeta" data-v="${h(m.id)}"><span class="linha"><span class="b" style="font-size:18px">${h(m.nome)}</span><span class="fraco">${h(m.dono === 'casal' ? 'dos dois' : m.dono === S.d.eu ? 'só minha' : 'de ' + m.dono)}</span></span><span class="barra" style="display:block;height:9px;margin:13px 0 9px"><i style="width:${pc(m)}%"></i></span><span class="linha"><span>${rs(m.guardado)} de ${rs(m.alvo)}</span><span class="fraco">${m.guardado >= m.alvo ? 'batida!' : pc(m) + '%'}</span></span></button>`).join('')}`;
};

/* --- painel --- */
const barras = (l, cor) => { const mx = Math.max(1, ...l.map((x) => x.v)); return l.map((x) => `<div style="padding:7px 0"><div class="linha"><span>${h(x.n)}</span><span class="b">${rs(x.v)}</span></div><div class="barra" style="margin-top:6px;height:8px"><i style="width:${x.v / mx * 100}%;background:${cor}"></i></div></div>`).join(''); };
const colunas = (l, cor) => { const mx = Math.max(1, ...l.map((x) => x.v)); return `<div class="semana" style="grid-template-columns:repeat(${l.length},1fr)">${l.map((x) => `<div><span>${x.v ? Math.round(x.v).toLocaleString('pt-BR') : ''}</span><i style="height:${Math.max(4, x.v / mx * 74)}px;background:${x.on ? cor : x.v ? '#6b6b72' : '#2a2a2e'}"></i><span class="fraco" style="font-size:14px">${x.n}</span></div>`).join('')}</div>`; };
const liq = (i, f) => r2(Math.max(0, f[PK[i]] - (f.devolveNome ? f.devolveValor : 0)));
const COM = { fixos: '#4a78d6', gastos: '#d0567c', parcelas: '#b8862f' };
function faltam(i, m) {
  const l = S.d.fixos.filter((f) => f.ativa !== 'não' && f.parcelas && f[PK[i]] > 0).map((f) => { const n = Math.max(1, difMes(f.inicio, m) + 1), q = f.parcelas - n + 1; return { nome: f.nome, q, t: f.parcelas, v: f[PK[i]], fim: somaMes(f.inicio, f.parcelas - 1), dev: f.devolveNome ? f.devolveNome + ' devolve ' + rs(f.devolveValor) : '', liq: liq(i, f), ini: f.inicio }; });
  const g = {}; todos().filter((x) => x.grupo && !ehPres(x) && x[PK[i]] > 0).forEach((x) => (g[x.grupo] ||= []).push(x));
  Object.values(g).forEach((x) => { const r = x.filter((y) => y.mes >= m); if (r.length) { const ms = x.map((y) => y.mes).sort(); l.push({ nome: (x[0].descricao || cat(x[0].categoria).nome).replace(/ \(\d+\/\d+\)$/, ''), q: r.length, t: x.length, v: r[0][PK[i]], fim: ms.at(-1), dev: '', liq: r[0][PK[i]], ini: ms[0] }); } });
  return l.filter((x) => x.q > 0).sort((a, b) => b.q * b.v - a.q * a.v);
}
T.painel = () => `<header class="topo">${mesbar()}</header>${seg([['meu', 'Só meu'], ['casal', 'Do casal']], S.vis, 'vis')}${S.vis === 'meu' ? painelMeu() : painelCasal()}`;
function painelMeu() {
  const i = eu(), m = S.mes, p = S.d.pessoas[i], renda = ganha(p), fx = fixosDe(i, m), cont = soma(fx.filter((f) => !f.parcelas), (f) => liq(i, f)), par = soma(fx.filter((f) => f.parcelas), (f) => liq(i, f));
  const pres = soma(doMes(m).filter((l) => ehPres(l) && l.quem === S.d.eu), (l) => l.valor), g = r2(gasto(i, m) + parteCasal(i, m) + pres), livre = r2(renda - cont - par - g), tot = Math.max(renda, cont + par + g) || 1;
  const partes = [['Fixos', cont, COM.fixos], ['Gastos', g, COM.gastos], ['Parcelas', par, COM.parcelas], ['Livre', Math.max(0, livre), '#55555b']];
  const porCat = {}; doMes(m).forEach((l) => { const v = ehPres(l) ? (l.quem === S.d.eu ? l.valor : 0) : l[PK[i]]; if (v) porCat[l.categoria] = r2((porCat[l.categoria] || 0) + v); });
  const top = fx.map((f) => ({ n: f.nome, v: liq(i, f) })).concat(Object.keys(porCat).map((k) => ({ n: cat(k).nome, v: porCat[k] }))).filter((x) => x.v > 0).sort((a, b) => b.v - a.v).slice(0, 6);
  const f = faltam(i, m), mesesP = Array.from({ length: 7 }, (_, k) => { const x = somaMes(m, k); return { n: NOMES[Number(x.slice(5)) - 1].slice(0, 3).toLowerCase(), on: !k, v: soma(f.filter((y) => y.ini <= x && y.fim >= x), (y) => y.liq) }; });
  const fim = f.map((x) => x.fim).sort()[0], saem = f.filter((x) => x.fim === fim), pend = devolve(i, m).filter((x) => !marca('rec:' + x.id + ':' + m)), cheia = cats().filter((c) => c[LK[i]]).map((c) => ({ c, w: soma(meus(i, m).filter((l) => l.categoria === c.id), (l) => l[PK[i]]) / c[LK[i]] })).sort((a, b) => b.w - a.w)[0];
  const dicas = [renda && cont + par > renda * .6 ? `Fixos e parcelas levam ${Math.round((cont + par) / renda * 100)}% da sua renda.` : '', cheia && cheia.w >= .85 ? `${cheia.c.nome} já usou ${Math.round(cheia.w * 100)}% do limite.` : '', fim ? `Em ${nomeMes(somaMes(fim, 1)).toLowerCase()}, ${saem.length > 1 ? saem.length + ' parcelas saem' : saem[0].nome + ' sai'} e ${saem.length > 1 ? 'liberam' : 'libera'} ${rs(soma(saem, (x) => x.liq), true)} por mês.` : '', pend.length ? `Falta receber ${rs(soma(pend, (x) => x.devolveValor), true)}.` : ''].filter(Boolean);
  return `<button type="button" class="card linha" style="text-align:left" data-a="ir" data-v="renda"><span><span class="fraco" style="display:block">Meu salário e renda fixa</span><span class="b" style="font-size:24px">${renda ? rs(renda) : 'Colocar meu salário'}</span></span><span class="mini" style="display:grid;place-items:center">Mudar</span></button>
  <section class="card"><div class="fraco">${livre < 0 ? 'Neste mês faltam' : 'Depois de tudo, sobram'}</div><div class="grande" style="font-size:52px;${livre < 0 ? 'color:var(--alerta)' : ''}">${rs(Math.abs(livre))}</div>
  <div class="fluxo" role="img" aria-label="${partes.map(([n, v]) => n + ' ' + rs(v)).join(', ')}">${partes.filter((x) => x[1] > 0).map(([n, v, c]) => `<i style="flex:${v / tot} 1 0;background:${c}"></i>`).join('')}</div>${partes.map(([n, v, c]) => `<div class="linha" style="min-height:34px"><span><i class="ponto" style="background:${c}"></i>${n}</span><span><span class="fraco">${renda ? Math.round(v / renda * 100) + '%' : ''}</span> <b>${rs(v)}</b></span></div>`).join('')}</section>
  ${dicas.length ? `<section class="card"><h2 style="margin-bottom:4px">Para ficar de olho</h2>${dicas.map((d) => `<p style="padding:7px 0">${h(d)}</p>`).join('')}</section>` : ''}
  <section class="card"><h2 style="margin-bottom:5px">Meus maiores gastos</h2>${top.length ? barras(top, COM.gastos) : '<p class="fraco">Nada neste mês.</p>'}</section>
  <section class="card"><div class="linha"><h2>Parcelas que faltam</h2><span class="b">${rs(soma(f, (x) => x.q * x.v))}</span></div>${f.length ? `<p class="fraco">Quanto elas pesam por mês</p>${colunas(mesesP, COM.parcelas)}<div style="margin-top:10px">${f.map((x) => `<div style="padding:9px 0;border-top:1px solid #242427"><div class="linha"><span>${h(x.nome)}</span><b style="flex:none">${rs(r2(x.q * x.v))}</b></div><div class="linha fraco"><span>${x.q === 1 ? 'última' : 'faltam ' + x.q + ' de ' + x.t}, ${rs(x.v, true)}${x.dev ? ', ' + h(x.dev) : ''}</span><span style="flex:none">até ${NOMES[Number(x.fim.slice(5)) - 1].slice(0, 3).toLowerCase()}/${x.fim.slice(2, 4)}</span></div></div>`).join('')}</div>` : '<p class="fraco">Você não tem parcelas em aberto.</p>'}</section>
  <section class="card">${semana(i)}</section>`;
}
function semana(i) { const dt = new Date(), k0 = (dt.getDay() + 6) % 7, l = Array.from({ length: 7 }, (_, k) => { const d = iso(new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() - k0 + k)); return { n: 'STQQSSD'[k], on: d === hoje(), v: soma(todos().filter((x) => x.tipo === 'meu' && !x.grupo && x.data === d), (x) => x[PK[i]]) }; }); return `<div class="linha"><h2>Esta semana</h2><span class="fraco">${rs(soma(l, (x) => x.v))}</span></div>${colunas(l, COM.gastos)}`; }
function painelCasal() {
  const m = S.mes, i = eu(), P = S.d.pessoas, G = P.map(ganha), casa = daCasa(m), cs = PK.map((k) => soma(casa, (f) => f[k])), ct = cs[0] + cs[1], a = pctRenda();
  const fixos = P.map((p, k) => k === i ? soma(fixosDe(k, m), (f) => f[PK[k]]) : S.d.fixosOutro[m] || 0), gs = P.map((p, k) => r2(gasto(k, m) + parteCasal(k, m))), dev = P.map((p, k) => soma(devolve(k, m), (f) => f.devolveValor));
  const lin = (t, v) => `<tr><th scope="row">${t}</th>${v.map((x) => `<td>${x}</td>`).join('')}</tr>`;
  return `<section class="card"><div class="fraco">Nossa renda por mês</div><div class="grande" style="font-size:50px">${G.includes(null) ? '•••••' : rs(G[0] + G[1])}</div>${a !== null ? `<div class="fluxo">${[a, 100 - a].map((v, k) => `<i style="flex:${v} 1 0;background:${COR(P[k].cor, k)}"></i>`).join('')}</div>` : ''}<div class="dois" style="margin-top:12px">${P.map((p, k) => `<${k === i ? 'button type="button" data-a="ir" data-v="renda"' : 'div'} style="background:${COR(p.cor, k)};border-radius:18px;padding:12px 14px;color:#fff;text-align:left"><span style="display:block">${h(p.nome)}</span><b style="font-size:21px">${G[k] === null ? 'Fechado' : G[k] ? rs(G[k]) : 'Colocar salário'}</b>${a !== null ? `<span style="display:block;font-size:15px">${k ? 100 - a : a}% da renda</span>` : ''}</${k === i ? 'button' : 'div'}>`).join('')}</div></section>
  <section class="card"><h2 style="margin-bottom:6px">Cada um no mês</h2><table><thead><tr><td></td>${P.map((p) => `<th scope="col">${h(p.nome)}</th>`).join('')}</tr></thead><tbody>${lin('Renda', G.map((v) => v === null ? 'fechado' : rs(v)))}${lin('Contas da casa', cs.map((v) => rs(v)))}${lin('Outros fixos e parcelas', fixos.map((v, k) => rs(r2(v - cs[k]))))}${lin('Gastos', gs.map((v) => rs(v)))}${dev.some((x) => x) ? lin('Recebe de volta', dev.map((v) => v ? rs(v) : '')) : ''}${lin('<b>Sobra</b>', G.map((v, k) => v === null ? 'fechado' : `<b${v - fixos[k] - gs[k] + dev[k] < 0 ? ' style="color:var(--alerta)"' : ''}>${rs(Math.round(v - fixos[k] - gs[k] + dev[k]))}</b>`))}</tbody></table></section>
  <section class="card"><div class="linha"><h2>Contas da casa</h2><b>${rs(ct)}</b></div>${casa.length ? `<div class="fluxo">${cs.map((v, k) => v ? `<i style="flex:${v} 1 0;background:${COR(P[k].cor, k)}"></i>` : '').join('')}</div><p class="fraco">Hoje: ${P.map((p, k) => h(p.nome) + ' ' + Math.round(cs[k] / ct * 100) + '%').join(', ')}.${a !== null ? ` Pela renda, seria ${h(P[0].nome)} ${rs(Math.round(ct * a / 100))} e ${h(P[1].nome)} ${rs(ct - Math.round(ct * a / 100))}.` : ''}</p><div style="margin-top:7px">${casa.map((f) => `<button type="button" class="item" data-a="editaFixo" data-v="${h(f.id)}"><span>${h(f.nome)}<span class="fraco" style="display:block">${P.map((p, k) => f[PK[k]] ? h(p.nome) + ' ' + rs(f[PK[k]]) : '').filter(Boolean).join(', ')}</span></span><b style="flex:none">${rs(r2(f.pa + f.pb))}</b></button>`).join('')}</div>` : '<p class="fraco">Marque um fixo como "Conta da casa" para aparecer aqui.</p>'}</section>
  <button type="button" class="btn leve" style="font-size:16px" data-a="perfil" data-v="${1 - i}">Ver a página de ${h(P[1 - i].nome)}</button><button type="button" class="btn leve" style="font-size:16px" data-a="ir" data-v="visao">Mudar o que ${h(P[1 - i].nome)} vê de mim</button>`;
}

/* --- página do outro: só o que ele abriu --- */
T.perfil = () => {
  const i = 1 - eu(), p = S.d.pessoas[i], m = S.mes, v = p.ver, res = S.d.resumoOutro[m] || {}, fx = fixosDe(i, m).sort((a, b) => b[PK[i]] - a[PK[i]]), ks = Object.keys(res).filter((k) => k).sort((a, b) => res[b] - res[a]);
  return `<section class="capa" style="background:${COR(p.cor, i)}"><button type="button" class="redondo" style="position:absolute;top:16px;left:16px;z-index:1;background:#09090a" data-a="ir" data-v="inicio" aria-label="Voltar">${ico('volta')}</button>${foto(p)}<div class="pe"><h1>${h(p.nome)}</h1><div class="dir">${pct(i, m) === null ? 'sem limite' : pct(i, m) + '% do limite'}<br><b>${rs(gasto(i, m))} gastos</b></div></div></section><div class="topo">${mesbar()}</div>
  ${p.renda ? `<section class="card linha"><h2>Renda fixa</h2><b>${rs(ganha(p))}</b></section>` : ''}
  <section class="card"><div class="linha"><h2>Gastos</h2><b>${rs(gasto(i, m))}</b></div>${ks.length ? barras(ks.map((k) => ({ n: cat(k).nome, v: res[k] })), COM.gastos) : `<p class="fraco">${v.gastos === 'total' ? h(p.nome) + ' mostra só o total.' : 'Nenhum gasto neste mês.'}</p>`}${v.gastos === 'aberto' && ks.length ? `<button type="button" class="item" data-a="extratoDele"><span>Ver cada compra</span><span class="fraco">›</span></button>` : ''}</section>
  <section class="card"><div class="linha"><h2>Fixos e parcelas</h2><b>${rs(S.d.fixosOutro[m] || 0)}</b></div>${v.fixos === 'aberto' ? fx.map((f) => `<div class="item"><span>${h(f.nome)} <span class="fraco">${f.parcelas ? parcela(f, m) + ' de ' + f.parcelas : ''}</span></span><span class="b">${rs(f[PK[i]], true)}</span></div>`).join('') : `<p class="fraco">${h(p.nome)} mostra só o total.</p>`}</section>`;
};

/* --- quem vê o quê --- */
const VER0 = { renda: 'aberto', fixos: 'aberto', gastos: 'aberto' };
T.visao = () => {
  const p = S.d.pessoas[eu()], o = h(nomeOutro()), v = S.f.ver ||= { ...(p.decidiu ? p.ver : VER0) };
  const q = (k, t, ops) => `<section class="card"><h2 style="margin-bottom:10px">${t}</h2>${seg(ops.map(([a, b]) => [a, b]), v[k], 'ver_' + k)}<p class="fraco" style="margin-top:9px">${ops.find((x) => x[0] === v[k])[2]}</p></section>`;
  return `${p.decidiu ? volta('O que ' + nomeOutro() + ' vê', 'eu') : `<h1 style="margin-top:12px">Aqui um vê o outro</h1><p class="fraco">Já deixei tudo aberto entre vocês. Se quiser guardar algo, mude aqui, agora ou depois.</p>`}
  ${q('renda', 'Minha renda', [['aberto', 'Mostrar'], ['fechado', 'Esconder', o + ' não vê seu salário nem quanto sobra.']].map((x) => x[2] ? x : [...x, o + ' vê seu salário, vale e bônus.']))}
  ${q('fixos', 'Meus fixos e parcelas', [['aberto', 'Mostrar', o + ' vê cada um. Os marcados como discretos aparecem só como "Gasto pessoal".'], ['total', 'Só o total', o + ' vê quanto somam, sem saber quais são.']])}
  ${q('gastos', 'Meus gastos do dia a dia', [['aberto', 'Tudo', o + ' vê cada compra, com nome e data.'], ['categoria', 'Categoria', o + ' vê, por exemplo, Uber R$ 64, sem cada corrida.'], ['total', 'Só o total', o + ' vê um número só no mês.']])}
  <section class="card"><h2>Sempre aparece para os dois</h2><p class="fraco" style="margin-top:5px">Contas da casa, gastos divididos, metas do casal e a porcentagem do limite. Valor de presente nunca aparece antes de você liberar.</p></section><button type="button" class="btn" data-a="salvaVer">Salvar</button>`;
};

T.eu = () => {
  const i = eu(), p = S.d.pessoas[i], m = S.mes, cor = COR(p.cor, i), g = gasto(i, m), fx = fixosDe(i, m), dv = devolve(i, m), td = soma(dv, (f) => f.devolveValor), tf = soma(fx, (f) => f[PK[i]]), renda = ganha(p);
  return `<section class="capa" style="background:${cor}">${foto(p)}<div class="pe"><h1>${h(p.nome)}</h1><div class="dir">${pct(i, m) === null ? 'sem limite' : pct(i, m) + '% do limite'}<br><b>${rs(g)} gastos</b></div></div></section>
  <button type="button" class="card linha" style="text-align:left" data-a="ir" data-v="renda"><span><span class="fraco" style="display:block">Meu salário e renda fixa</span><span class="b" style="font-size:24px">${renda ? rs(renda) : 'Colocar meu salário'}</span></span><span class="mini" style="display:grid;place-items:center">Mudar</span></button>
  <div class="topo">${mesbar()}</div>
  ${dv.length ? `<section class="card"><div class="linha"><h2>A receber</h2><span class="fraco">${rs(td)}</span></div>${dv.map((f) => { const id = 'rec:' + f.id + ':' + m, ok = marca(id); return `<div class="item"><span><span style="display:block">${h(f.devolveNome)} <b>${rs(f.devolveValor)}</b></span><span class="fraco">${h(f.nome)}</span></span>${true ? `<button type="button" class="mini" data-a="recebi" data-v="${h(id)}|${f.devolveValor}" aria-pressed="${!!ok}" style="${ok ? 'background:#f5f5f4;color:#09090a' : ''}">${ok ? 'Recebido' : 'Recebi'}</button>` : ''}</div>`; }).join('')}${dv.some((f) => !marca('rec:' + f.id + ':' + m)) ? `<div class="chips" style="margin:8px 0 4px">${[...new Set(dv.filter((f) => !marca('rec:' + f.id + ':' + m)).map((f) => f.devolveNome))].map((n) => `<button type="button" data-a="cobrar" data-v="${h(n)}">Mensagem para ${h(n)}</button>`).join('')}</div>` : ''}</section>` : ''}
  <section class="card"><div class="linha" style="margin-bottom:4px"><h2>Fixos e parcelas</h2><span class="fraco">${rs(tf)}</span></div>${fx.sort((a, b) => b[PK[i]] - a[PK[i]]).map((f) => `<button type="button" class="item" data-a="editaFixo" data-v="${h(f.id)}"><span>${h(f.nome)} <span class="fraco">${f.parcelas ? parcela(f, m) + ' de ' + f.parcelas : ''}</span></span><span class="b">${rs(f[PK[i]], true)}</span></button>`).join('') || '<p class="fraco">Nada neste mês.</p>'}<button type="button" class="btn leve" style="margin:10px 0 2px;font-size:16px" data-a="editaFixo" data-v="">+ Fixo ou parcelado</button></section>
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
  return `${volta('Acerto do mês', 'inicio')}<div class="topo">${mesbar()}</div><section class="card" style="background:${COR(P[a.deve].cor, a.deve)}">${a.total ? `<div>${h(P[a.deve].nome)} ${ok && r2(ok.valor) === a.total ? 'pagou' : 'passa'} para ${h(P[1 - a.deve].nome)}</div><div class="grande" style="font-size:54px">${rs(a.total, true)}</div>` : '<div class="b" style="font-size:24px">Ninguém deve nada</div>'}</section>
  ${ok && r2(ok.valor) !== a.total ? `<p class="fraco" style="padding:0 4px">Vocês já acertaram ${rs(ok.valor, true)}, mas os lançamentos mudaram depois.</p>` : ''}
  <section class="card">${a.lista.map((x) => `<div class="item"><span>${h(x.nome)}<span class="fraco" style="display:block">pagou ${h(P[x.q].nome)}</span></span><span class="dir"><b>${rs(x.v, true)}</b><span class="fraco" style="display:block">de ${h(P[1 - x.q].nome)}</span></span></div>`).join('') || '<p class="fraco">Quando um pagar algo dividido, a conta aparece aqui.</p>'}</section>
  ${a.total ? `<button type="button" class="btn ${ok ? 'leve' : ''}" data-a="acertar">${ok && r2(ok.valor) === a.total ? 'Desmarcar acerto' : 'Marcar como acertado'}</button>` : ''}`;
};

T.posso = () => {
  const i = eu(), v = num(S.f.pv), n = Number(S.f.pn || 1), par = r2(v / n), r = S.d.pessoas[i].renda, renda = r.sal + r.fixo, m0 = mesDe(hoje()), lim = limite(i);
  const fut = Array.from({ length: Math.max(3, Math.min(n, 12)) }, (_, k) => { const m = somaMes(m0, k), resta = renda ? renda - soma(fixosDe(i, m), (f) => f[PK[i]]) + soma(devolve(i, m), (f) => f.devolveValor) : lim; return { m, teto: Math.min(lim, resta), v: r2(Math.min(lim, resta) - gasto(i, m) - (k < n ? par : 0)) }; });
  const ruim = fut.find((x) => x.v < 0);
  return `${volta('Posso comprar?', 'inicio')}<section class="card" style="display:flex;flex-direction:column;gap:13px"><label>Quanto custa<input data-i="pv" data-r inputmode="decimal" value="${h(S.f.pv)}" placeholder="0" style="font-size:26px;font-weight:600;height:60px"></label><label>Como vai pagar<select data-i="pn" data-r>${Array.from({ length: 12 }, (_, k) => `<option value="${k + 1}"${n === k + 1 ? ' selected' : ''}>${k ? k + 1 + 'x' : 'À vista'}</option>`).join('')}</select></label></section>
  ${v ? `<section class="card" style="background:${ruim ? '#7d1836' : '#1d3063'}"><div class="b" style="font-size:27px;line-height:1.15">${ruim ? 'Melhor esperar' : 'Pode comprar'}</div><p style="margin-top:7px">${n > 1 ? n + 'x de ' + rs(par, true) + '. ' : ''}${ruim ? 'Em ' + nomeMes(ruim.m).toLowerCase() + ' passaria ' + rs(-ruim.v) + ' do que você pode gastar.' : 'Ainda ficariam ' + rs(fut[0].v) + ' livres neste mês.'}</p></section>
  <section class="card"><h2>Quanto sobra para gastar</h2><p class="fraco" style="margin:4px 0 10px">Já com esta compra, seus fixos e parcelas.</p>${fut.map((x) => `<div style="padding:8px 0"><div class="linha"><span>${nomeMes(x.m)}</span><span class="b"${x.v < 0 ? ' style="color:var(--alerta)"' : ''}>${rs(x.v)}</span></div><div class="barra" style="margin-top:6px"><i style="width:${x.teto > 0 ? Math.max(0, Math.min(100, x.v / x.teto * 100)) : 0}%"></i></div></div>`).join('')}</section>` : ''}`;
};

/* ===== folhas (janelas) ===== */
const Fo = {};
const botoes = (id, apaga, txt = 'Salvar') => `<button class="btn">${txt}</button>${id ? `<button type="button" class="btn nu" data-a="${apaga}" data-v="${h(id)}">Apagar</button>` : ''}`;
Fo.lanc = (id) => { const l = todos().find((x) => x.id === id); if (!l) return ''; const c = cat(l.categoria), meuP = l.quem === S.d.eu, dele = l.tipo === 'meu' && !(l[PK[eu()]] > 0) && !meuP;
  return `<div class="linha"><h2>${h(l.oculto ? 'Presente' : l.descricao || c.nome)}</h2><button type="button" class="redondo" data-a="fecha" aria-label="Fechar">${ico('x')}</button></div>${l.oculto ? `<p class="fraco">${h(l.quem)} comprou um presente. O valor aparece quando for liberado.</p>` : `<div class="grande" style="font-size:46px">${rs(l.valor, true)}</div><p class="fraco">${h(c.nome)}, ${l.data.split('-').reverse().join('/')}, pagou ${h(l.quem)}${l.tipo === 'casal' ? `<br>${S.d.pessoas.map((p, k) => h(p.nome) + ' ' + rs(l[PK[k]], true)).join(', ')}` : ''}</p>${l.tipo === 'presente' && meuP ? `<button type="button" class="btn" data-a="liberar" data-v="${h(id)}">Já entreguei, mostrar valor</button>` : ''}${dele || (ehPres(l) && !meuP) ? '' : `${ehPres(l) ? '' : `<button type="button" class="btn" data-a="repetir" data-v="${h(id)}">Lançar de novo hoje</button>`}<div class="dois"><button type="button" class="btn leve" data-a="editaL" data-v="${h(id)}">Editar</button><button type="button" class="btn leve" data-a="apagaL" data-v="${h(id)}">Apagar</button></div>`}${l.grupo && !ehPres(l) ? `<button type="button" class="btn nu" data-a="apagaGrupo" data-v="${h(l.grupo)}">Apagar todas as parcelas</button>` : ''}`}`; };
Fo.cat = (id) => { const c = S.d.categorias.find((x) => x.id === id) || {}, f = S.f;
  return `<form data-s="cat"><div style="display:flex;flex-direction:column;gap:14px"><h2>${id ? 'Editar categoria' : 'Criar categoria'}</h2><label>Nome<input data-i="c_nome" maxlength="40" required value="${h(f.c_nome)}"></label><div><div class="fraco" style="margin-bottom:7px">Ícone</div><div class="chips">${Object.keys(IC).filter((k) => !DECOR.includes(k)).map((k) => `<button type="button" data-a="icone" data-v="${k}" aria-label="${k}" aria-pressed="${f.c_ico === k}" style="width:46px;padding:0;display:grid;place-items:center">${ico(k)}</button>`).join('')}</div></div>${id === 'presente' ? '' : `<div class="dois"><label>Meu limite<input data-i="c_meu" inputmode="decimal" placeholder="0" value="${h(f.c_meu)}"></label><label>Do casal<input data-i="c_cas" inputmode="decimal" placeholder="0" value="${h(f.c_cas)}"></label></div>`}<p class="fraco">Tem parcela ou repete todo mês, como "Gastos pai"? Use <button type="button" class="b" style="color:var(--tinta);text-decoration:underline" data-a="editaFixo" data-v="">Fixo ou parcelado</button>.</p>${botoes(id === 'presente' ? '' : c.id, 'apagaCat')}</div></form>`; };
Fo.meta = (id) => `<form data-s="meta"><div style="display:flex;flex-direction:column;gap:14px"><h2>${id ? 'Editar meta' : 'Nova meta'}</h2><label>Nome<input data-i="m_nome" maxlength="50" required value="${h(S.f.m_nome)}"></label><div class="dois"><label>Quanto quer juntar<input data-i="m_alvo" inputmode="decimal" required value="${h(S.f.m_alvo)}"></label><label>Já guardado<input data-i="m_tem" inputmode="decimal" placeholder="0" value="${h(S.f.m_tem)}"></label></div>${seg([['casal', 'Dos dois'], [S.d.eu, 'Só minha']], S.f.m_dono, 'dono')}${botoes(id, 'apagaMeta')}</div></form>`;
Fo.fixo = (id) => { const f = S.f, par = f.x_tipo === 'par', P = S.d.pessoas;
  return `<form data-s="fixo"><div style="display:flex;flex-direction:column;gap:14px"><h2>${id ? 'Editar' : 'Fixo ou parcelado'}</h2><label>Nome<input data-i="x_nome" maxlength="60" required value="${h(f.x_nome)}" placeholder="Ex.: Gastos pai"></label>${seg([['con', 'Todo mês'], ['par', 'Parcelado']], f.x_tipo, 'tipoFixo')}
  ${par ? `<div class="dois"><label>Parcela de ${nomeMes(S.mes).toLowerCase()}<input data-i="x_atual" inputmode="numeric" required value="${h(f.x_atual)}"></label><label>Total de parcelas<input data-i="x_total" inputmode="numeric" required value="${h(f.x_total)}"></label></div>` : ''}
  <div class="dois">${P.map((p, k) => `<label>Parte de ${h(p.nome)}<input data-i="x_p${k}" inputmode="decimal" placeholder="0" value="${h(f['x_p' + k])}"></label>`).join('')}</div>
  <label>Quem vê<select data-i="x_ver">${[['pessoal', 'Pessoal'], ['casa', 'Conta da casa, os dois veem'], ['discreto', 'Discreto, ' + nomeOutro() + ' não vê o nome']].map(([a, b]) => `<option value="${a}"${f.x_ver === a ? ' selected' : ''}>${h(b)}</option>`).join('')}</select></label>
  <label>Quem paga a conta<select data-i="x_quem"><option value="">Cada um paga sua parte</option>${P.map((p) => `<option${f.x_quem === p.nome ? ' selected' : ''}>${h(p.nome)}</option>`).join('')}</select></label>
  <div class="dois"><label>Alguém me devolve?<input data-i="x_dn" maxlength="30" placeholder="Ex.: Alice" value="${h(f.x_dn)}"></label><label>Quanto por mês<input data-i="x_dv" inputmode="decimal" placeholder="0" value="${h(f.x_dv)}"></label></div>${botoes(id, 'apagaFixo')}${id && !par ? `<button type="button" class="btn nu" data-a="encerraFixo" data-v="${h(id)}">Encerrar a partir deste mês</button>` : ''}</div></form>`; };
Fo.extra = () => `<form data-s="extra"><div style="display:flex;flex-direction:column;gap:14px"><h2>Entrada extra</h2><label>O que foi<input data-i="e_nome" maxlength="40" required placeholder="Ex.: Bônus"></label><label>Valor<input data-i="e_val" inputmode="decimal" required></label><button class="btn">Salvar</button></div></form>`;
Fo.sim = (o) => `<h2>${h(o.t)}</h2>${o.s ? `<p class="fraco">${h(o.s)}</p>` : ''}<button type="button" class="btn" data-a="simOk">${h(o.b)}</button><button type="button" class="btn nu" data-a="fecha">Cancelar</button>`;
const pergunta = (t, s, b, fn) => { S.folha = ['sim', { t, s, b, fn }]; desenha(); };

/* ===== desenho ===== */
let anterior = '';
function desenha() {
  const dentro = S.token && S.d, decide = dentro && !S.d.pessoas[eu()].decidiu, tela = decide ? 'visao' : dentro ? S.tela : 'entrar', solto = !dentro || decide || tela === 'lancar', y = scrollY;
  const at = document.activeElement?.dataset?.i, pos = at && document.activeElement.selectionStart;
  app.className = solto ? 'solto' : '';
  const atual = ['categorias', 'posso', 'acerto', 'extrato', 'perfil'].includes(tela) ? 'inicio' : ['renda', 'visao'].includes(tela) ? 'eu' : tela, aba = (t, n) => `<button type="button" data-a="ir" data-v="${t}"${atual === t && true ? ' aria-current="page"' : ''}>${n}</button>`;
  app.innerHTML = T[tela]() + (solto ? '' : `<nav><div>${aba('inicio', 'Início')}${aba('painel', 'Painel')}<button type="button" class="mais" data-a="lancar" aria-label="Lançar gasto">${ico('mais')}</button>${aba('metas', 'Metas')}${aba('eu', 'Eu')}</div></nav>`) + (dentro && S.folha ? `<div class="folha" data-a="fora"><div role="dialog" aria-modal="true">${Fo[S.folha[0]](S.folha[1])}</div></div>` : '');
  document.body.style.overflow = dentro && S.folha ? 'hidden' : '';
  if (tela === anterior) scrollTo(0, y); else scrollTo(0, 0); anterior = tela;
  if (at) { const e = app.querySelector(`[data-i="${at}"]`); if (e) { e.focus({ preventScroll: true }); try { if (e.type !== 'range') e.setSelectionRange(pos, pos); } catch { /* campo sem seleção */ } } }
}
const vai = (t) => { S.tela = t; S.folha = null; S.f = {}; desenha(); };

/* ===== ações ===== */
const A = {
  ir: (v) => vai(v), perfil: (v) => { if (Number(v) === eu()) { S.vis = 'meu'; vai('painel'); } else vai('perfil'); },
  mes: (v) => { S.mes = somaMes(S.mes, Number(v)); desenha(); }, lado: (v) => { S.lado = v; desenha(); }, filtro: (v) => { S.filtro = v; desenha(); },
  subir: async () => { await sobe(); fila().length ? avisa('Ainda sem internet') : avisa('Tudo enviado'); desenha(); },
  /* entrada */
  ligar: () => { const u = String(S.f.api || '').trim(); if (!enderecoOk(u)) return avisa('Confira o endereço: ele termina com /exec'); guarda.por('api', u); S.f = {}; A.nomes(); },
  desligar: () => { guarda.por('api', null); S.nomes = null; desenha(); },
  nomes: async () => { desenha(); try { S.nomes = await chama('nomes'); } catch (e) { avisa(e.message); } desenha(); },
  quem: (v) => { S.quem = v; S.f = {}; desenha(); },
  sair: () => pergunta('Sair do app neste aparelho?', fila().length ? 'Há lançamentos que ainda não foram enviados e eles serão perdidos.' : '', 'Sair', async () => { try { await chama('sair'); } catch { /* sai mesmo assim */ } guarda.por('fila', null); S.nomes = null; S.quem = null; sairLocal(); A.nomes(); }),
  /* lançar */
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
  editaMeta: (v) => { const m = S.d.metas.find((x) => x.id === v); S.f = m ? { m_nome: m.nome, m_alvo: campo(m.alvo), m_tem: campo(m.guardado), m_dono: m.dono } : { m_dono: 'casal' }; S.folha = ['meta', v]; desenha(); },
  dono: (v) => { S.f.m_dono = v; desenha(); }, guardar: (v) => { const [id, q] = v.split('|'), m = S.d.metas.find((x) => x.id === id), g = r2(m.guardado + Number(q)); faz('salvar', { aba: 'Metas', itens: [{ ...m, guardado: g }] }, g >= m.alvo ? 'Meta batida!' : 'Guardado'); },
  apagaMeta: (v) => pergunta('Apagar esta meta?', '', 'Apagar', () => faz('apagar', { aba: 'Metas', ids: [v] }, 'Apagada')),
  /* fixos */
  editaFixo: (v) => { const f = S.d.fixos.find((x) => x.id === v); S.f = f ? { x_nome: f.nome, x_tipo: f.parcelas ? 'par' : 'con', x_atual: f.parcelas ? difMes(f.inicio, S.mes) + 1 : 1, x_total: f.parcelas || '', x_p0: campo(f.pa), x_p1: campo(f.pb), x_quem: f.quem, x_dn: f.devolveNome, x_dv: campo(f.devolveValor), x_ver: f.tipo || 'pessoal' } : { x_tipo: 'con', x_atual: 1, x_ver: 'pessoal' }; S.folha = ['fixo', v]; desenha(); },
  tipoFixo: (v) => { S.f.x_tipo = v; desenha(); }, apagaFixo: (v) => pergunta('Apagar de todos os meses?', 'Para parar só daqui para a frente, use Encerrar.', 'Apagar', () => faz('apagar', { aba: 'Fixos', ids: [v] }, 'Apagado')),
  encerraFixo: (v) => { const f = S.d.fixos.find((x) => x.id === v), n = difMes(f.inicio, S.mes); n < 1 ? A.apagaFixo(v) : faz('salvar', { aba: 'Fixos', itens: [{ ...f, parcelas: n }] }, 'Encerrado', () => { S.folha = null; }); },
  recebi: (v) => { const k = v.lastIndexOf('|'), id = v.slice(0, k); marca(id) ? faz('apagar', { aba: 'Marcas', ids: [id] }) : faz('salvar', { aba: 'Marcas', itens: [{ id, valor: Number(v.slice(k + 1)), data: hoje() }] }, 'Recebido'); },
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
  meta: () => { const f = S.f, id = S.folha[1], a = num(f.m_alvo); if (!a) return avisa('Digite quanto quer juntar'); faz('salvar', { aba: 'Metas', itens: [{ id: id || novoId(), nome: f.m_nome, alvo: a, guardado: num(f.m_tem), dono: f.m_dono, ativa: 'sim' }] }, 'Salva', () => { S.folha = null; }); },
  fixo: () => { const f = S.f, id = S.folha[1], v = S.d.fixos.find((x) => x.id === id), par = f.x_tipo === 'par', at = parseInt(f.x_atual, 10), tot = parseInt(f.x_total, 10), pa = num(f.x_p0), pb = num(f.x_p1); if (!(pa + pb > 0)) return avisa('Digite o valor de pelo menos um'); if (par && !(at >= 1 && tot >= at && tot <= 480)) return avisa('Confira o número das parcelas'); if (f.x_dn && !num(f.x_dv)) return avisa('Digite quanto devolvem'); faz('salvar', { aba: 'Fixos', itens: [{ id: id || novoId(), nome: f.x_nome, pa, pb, quem: f.x_quem || '', inicio: par ? somaMes(S.mes, 1 - at) : v && !v.parcelas ? v.inicio : S.mes, parcelas: par ? tot : 0, devolveNome: f.x_dn || '', devolveValor: f.x_dn ? num(f.x_dv) : 0, ativa: 'sim', tipo: f.x_ver || 'pessoal' }] }, 'Salvo', () => { S.folha = null; if (S.tela === 'lancar') { S.tela = 'eu'; } }); }
};
document.addEventListener('click', (ev) => { const e = ev.target.closest('[data-a]'); if (e && A[e.dataset.a]) A[e.dataset.a](e.dataset.v, e, ev); });
document.addEventListener('submit', (ev) => { ev.preventDefault(); const f = ev.target.dataset.s; if (E[f]) E[f](); });
document.addEventListener('input', (ev) => { const e = ev.target, d = e.dataset; if (d.i) S.f[d.i] = e.value; if (d.l) { S.L[d.l] = d.l === 'n' ? Number(e.value) : e.value; } if (d.a2 === 'minha' && S.L.c) { S.L.r = Math.max(0, Math.min(S.L.c, Math.round(num(e.value) * 100))) / S.L.c * 10000; pintaParte(); } if ('range' in d) { S.L.r = Number(e.value) * 100; pintaParte(); } if ('r' in d) desenha(); });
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
