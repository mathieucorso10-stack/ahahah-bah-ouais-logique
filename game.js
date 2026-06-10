/* ================================================================
   PUMPKIN BRAWL — game.js
   Moteur complet : IA, physique, progression, classement
================================================================ */

'use strict';

/* ────────────────────────────────────────────────────────────────
   DONNÉES BRAWLERS
──────────────────────────────────────────────────────────────── */
const BRAWLERS_DATA = [
  {
    id:'shelly', name:'Shelly', emoji:'🦊', rarity:'common', rarityLabel:'Commun',
    color:'#FF8C00', bgGrad:'linear-gradient(160deg,#1E0A00,#5C2A00)',
    baseHp:3200, baseAtk:720, baseSpd:3.4, range:290, projCount:3, spread:0.30,
    superDesc:'Mega tir de fusil à pompe (zone)', superEmoji:'💥',
    unlockCost:0
  },
  {
    id:'nita', name:'Nita', emoji:'🐻', rarity:'common', rarityLabel:'Commun',
    color:'#4169E1', bgGrad:'linear-gradient(160deg,#050A1E,#0D1E5C)',
    baseHp:3800, baseAtk:960, baseSpd:3.1, range:360, projCount:1, spread:0,
    superDesc:'Invoque un ours géant qui charge', superEmoji:'🐻',
    unlockCost:0
  },
  {
    id:'colt', name:'Colt', emoji:'🤠', rarity:'common', rarityLabel:'Commun',
    color:'#20B2AA', bgGrad:'linear-gradient(160deg,#001818,#003A38)',
    baseHp:2900, baseAtk:510, baseSpd:4.0, range:460, projCount:6, spread:0.07,
    superDesc:'Rafale de 12 balles longue portée', superEmoji:'🔫',
    unlockCost:0
  },
  {
    id:'bull', name:'Bull', emoji:'🐂', rarity:'rare', rarityLabel:'Rare',
    color:'#DC143C', bgGrad:'linear-gradient(160deg,#1A0005,#50000E)',
    baseHp:5500, baseAtk:1200, baseSpd:2.4, range:180, projCount:2, spread:0.45,
    superDesc:'Charge bulldozer infligeant 3x les dégâts', superEmoji:'🌪️',
    unlockCost:80
  },
  {
    id:'brock', name:'Brock', emoji:'🚀', rarity:'rare', rarityLabel:'Rare',
    color:'#FF4500', bgGrad:'linear-gradient(160deg,#1A0800,#5C1E00)',
    baseHp:2900, baseAtk:1300, baseSpd:3.2, range:520, projCount:1, spread:0.04,
    superDesc:'Pluie de 9 roquettes sur une zone', superEmoji:'🚀',
    unlockCost:80
  },
  {
    id:'poco', name:'Poco', emoji:'🎸', rarity:'rare', rarityLabel:'Rare',
    color:'#9932CC', bgGrad:'linear-gradient(160deg,#0F001E,#2E0057)',
    baseHp:3800, baseAtk:740, baseSpd:3.1, range:330, projCount:1, spread:0.28,
    superDesc:'Onde de soin qui soigne 2000 HP', superEmoji:'💚',
    unlockCost:80
  },
  {
    id:'rosa', name:'Rosa', emoji:'🌿', rarity:'epic', rarityLabel:'Épique',
    color:'#228B22', bgGrad:'linear-gradient(160deg,#001E00,#005700)',
    baseHp:6000, baseAtk:660, baseSpd:2.7, range:170, projCount:1, spread:0.2,
    superDesc:'Bouclier de vignes -70% dégâts pendant 5s', superEmoji:'🛡️',
    unlockCost:150
  },
  {
    id:'jessie', name:'Jessie', emoji:'⚡', rarity:'epic', rarityLabel:'Épique',
    color:'#DAA520', bgGrad:'linear-gradient(160deg,#1E1400,#5C3E00)',
    baseHp:3400, baseAtk:900, baseSpd:3.2, range:390, projCount:1, spread:0.02,
    superDesc:'Déploie la tourelle Scrappy qui tire automatiquement', superEmoji:'🤖',
    unlockCost:150
  },
  {
    id:'dynamike', name:'Dynamike', emoji:'💣', rarity:'epic', rarityLabel:'Épique',
    color:'#FF6347', bgGrad:'linear-gradient(160deg,#1E0500,#5C1200)',
    baseHp:2500, baseAtk:1500, baseSpd:3.7, range:420, projCount:2, spread:0.18,
    superDesc:'Lance une super dynamite XXL sur une zone', superEmoji:'💥',
    unlockCost:150
  },
  {
    id:'spike', name:'Spike', emoji:'🌵', rarity:'legendary', rarityLabel:'Légendaire',
    color:'#2E8B57', bgGrad:'linear-gradient(160deg,#001A08,#004D1A)',
    baseHp:2900, baseAtk:980, baseSpd:2.9, range:390, projCount:6, spread:0.62,
    superDesc:'Champ de cactus explosif qui ralentit les ennemis', superEmoji:'🌵',
    unlockCost:500
  },
  {
    id:'crow', name:'Crow', emoji:'🐦‍⬛', rarity:'legendary', rarityLabel:'Légendaire',
    color:'#4B0082', bgGrad:'linear-gradient(160deg,#08001A,#1A004D)',
    baseHp:2500, baseAtk:550, baseSpd:5.2, range:450, projCount:3, spread:0.14,
    superDesc:'Bond en avant + 6 plumes empoisonnées', superEmoji:'🖤',
    unlockCost:500
  },
  {
    id:'leon', name:'Léon', emoji:'🦎', rarity:'legendary', rarityLabel:'Légendaire',
    color:'#00CED1', bgGrad:'linear-gradient(160deg,#001A1A,#004D4D)',
    baseHp:3300, baseAtk:780, baseSpd:4.6, range:270, projCount:4, spread:0.33,
    superDesc:'Invisibilité totale pendant 7 secondes !', superEmoji:'👁️',
    unlockCost:500
  },
];

/* ────────────────────────────────────────────────────────────────
   CONSTANTES
──────────────────────────────────────────────────────────────── */
const TILE  = 48;
const MAP_W = 25;
const MAP_H = 20;

// Récompenses par classement (citrouilles / pièces)
const REWARDS = {
  pumpkins: [8, 5, 4, 3, 2, 0, 0, 0, 0, 0],
  coins:    [80,60,50,40,30,22,18,15,12,10],
};

const UPGRADE_COSTS = [50,100,200,350,550,850,1300,2000];

const MAP_TEMPLATE = [
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1],
  [1,0,3,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,3,0,1],
  [1,0,3,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,3,0,1],
  [1,0,0,1,0,0,0,0,0,3,3,0,0,0,3,3,0,0,0,0,0,1,0,0,1],
  [1,0,0,0,0,0,2,2,0,3,3,0,0,0,3,3,0,0,2,2,0,0,0,0,1],
  [1,0,0,0,0,0,2,2,0,0,0,0,1,0,0,0,0,0,2,2,0,0,0,0,1],
  [1,0,0,0,0,0,0,0,0,0,1,1,0,1,1,0,0,0,0,0,0,0,0,0,1],
  [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  [1,0,0,0,1,0,0,0,0,0,3,3,0,3,3,0,0,0,0,0,1,0,0,0,1],
  [1,1,0,0,1,0,0,0,0,3,3,0,0,0,3,3,0,0,0,0,1,0,0,1,1],
  [1,0,0,0,1,0,0,0,0,3,3,0,0,0,3,3,0,0,0,0,1,0,0,0,1],
  [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  [1,0,0,0,0,0,0,0,0,0,1,1,0,1,1,0,0,0,0,0,0,0,0,0,1],
  [1,0,0,0,0,0,2,2,0,0,0,0,1,0,0,0,0,0,2,2,0,0,0,0,1],
  [1,0,0,0,0,0,2,2,0,3,3,0,0,0,3,3,0,0,2,2,0,0,0,0,1],
  [1,0,0,1,0,0,0,0,0,3,3,0,0,0,3,3,0,0,0,0,0,1,0,0,1],
  [1,0,3,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,3,0,1],
  [1,0,3,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,3,0,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
];

const SPAWNS = [
  {tx:2,ty:2},{tx:22,ty:2},{tx:2,ty:17},{tx:22,ty:17},
  {tx:12,ty:1},{tx:1,ty:9},{tx:23,ty:9},{tx:12,ty:18},
  {tx:5,ty:5},{tx:19,ty:5},{tx:5,ty:14},{tx:19,ty:14},
];

const BOT_NAMES = [
  'DragonBot','WolfAI','BotKing99','IceMachine','FireBot',
  'NightBot','ZeroGhost','MegaBrawl','ShadowAI','TurboBot',
];

/* ────────────────────────────────────────────────────────────────
   SAUVEGARDE
──────────────────────────────────────────────────────────────── */
function defaultSave() {
  return {
    name:    'BrawlerXZ',
    avatar:  '🦊',
    pumpkins: 0,
    coins:   150,
    games:   0,
    unlocked: ['shelly','nita','colt'],
    levels:  { shelly:1, nita:1, colt:1 },
    leaderboard: [],  // vide au départ
  };
}

let SAVE = JSON.parse(localStorage.getItem('pb_save_v3') || 'null') || defaultSave();
function persist() { localStorage.setItem('pb_save_v3', JSON.stringify(SAVE)); }

/* ────────────────────────────────────────────────────────────────
   NAVIGATION
──────────────────────────────────────────────────────────────── */
const SCREENS = ['screen-intro','screen-lobby','screen-modes',
                 'screen-brawler','screen-game','screen-result',
                 'screen-ranking','screen-collection'];

function showScreen(id) {
  SCREENS.forEach(s => {
    const el = document.getElementById(s);
    if(el) el.classList.remove('active');
  });
  const target = document.getElementById(id);
  if(target) target.classList.add('active');
}

/* ────────────────────────────────────────────────────────────────
   TOAST
──────────────────────────────────────────────────────────────── */
let _toastTimer = null;
function toast(text, icon='🎃') {
  document.getElementById('toastIcon').textContent = icon;
  document.getElementById('toastText').textContent = text;
  const t = document.getElementById('toast');
  t.classList.add('show');
  if(_toastTimer) clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}

/* ────────────────────────────────────────────────────────────────
   INTRO / PSEUDO
──────────────────────────────────────────────────────────────── */
const AVATARS = ['🦊','🐺','🦁','🐯','🐻','🦅','🐉','🦂','🦊','👑','🌟','🔥'];

let chosenAvatar = SAVE.avatar;

function initIntro() {
  buildBgParticles('bgParticles');
  buildBgParticles('bgParticles2');

  const row = document.getElementById('avatarRow');
  row.innerHTML = '';
  AVATARS.forEach(av => {
    const div = document.createElement('div');
    div.className = 'avatar-opt' + (av === chosenAvatar ? ' selected' : '');
    div.textContent = av;
    div.onclick = () => {
      chosenAvatar = av;
      row.querySelectorAll('.avatar-opt').forEach(d => d.classList.remove('selected'));
      div.classList.add('selected');
    };
    row.appendChild(div);
  });

  const inp = document.getElementById('pseudoInput');
  inp.value = SAVE.name !== 'BrawlerXZ' ? SAVE.name : '';
  inp.addEventListener('keydown', e => { if(e.key==='Enter') goToLobby(); });
}

function goToIntro() { showScreen('screen-intro'); }

function goToLobby() {
  const inp = document.getElementById('pseudoInput');
  const name = inp.value.trim() || 'BrawlerXZ';
  SAVE.name   = name;
  SAVE.avatar = chosenAvatar;
  persist();
  refreshLobbyUI();
  showScreen('screen-lobby');
}

/* ────────────────────────────────────────────────────────────────
   LOBBY
──────────────────────────────────────────────────────────────── */
function refreshLobbyUI() {
  document.getElementById('lobbyAvatar').textContent    = SAVE.avatar;
  document.getElementById('lobbyName').textContent      = SAVE.name;
  document.getElementById('lobbyPumpkins').textContent  = SAVE.pumpkins;
  document.getElementById('lobbyCoins').textContent     = SAVE.coins;
  const lvl = Math.floor(SAVE.pumpkins / 20) + 1;
  document.getElementById('lobbyLevel').textContent = levelTitle(lvl) + ' • LVL ' + lvl;
}

function levelTitle(lvl) {
  const t = ['ROOKIE','AMATEUR','COMPÉTITEUR','EXPERT','MAÎTRE','LÉGENDE'];
  return t[Math.min(lvl-1, t.length-1)];
}

function lobbyNav(tab, el) {
  // update active tab
  el.parentElement.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');

  if(tab === 'collection') { buildCollection(); showScreen('screen-collection'); }
  else if(tab === 'ranking')  { buildRanking();    showScreen('screen-ranking'); }
  else { showScreen('screen-lobby'); }
}

function goHome() {
  refreshLobbyUI();
  showScreen('screen-lobby');
}

/* ────────────────────────────────────────────────────────────────
   MODE SELECT
──────────────────────────────────────────────────────────────── */
let selectedMode  = 'showdown';
let selectedBrawlerId = 'shelly';

function goToModes() { showScreen('screen-modes'); }

function selectMode(mode) {
  selectedMode = mode;
  const titles = { showdown:'💀 SHOWDOWN', brawl:'🔥 FREE BRAWL', gems:'💎 GEM GRAB', ball:'⚽ BRAWL BALL' };
  document.getElementById('bselModeTitle').textContent = titles[mode];
  buildBrawlerSelect();
  showScreen('screen-brawler');
}

/* ────────────────────────────────────────────────────────────────
   SELECT BRAWLER
──────────────────────────────────────────────────────────────── */
function buildBrawlerSelect() {
  const grid = document.getElementById('bselGrid');
  grid.innerHTML = '';

  // auto-select first unlocked
  if(!SAVE.unlocked.includes(selectedBrawlerId)) {
    selectedBrawlerId = SAVE.unlocked[0];
  }

  BRAWLERS_DATA.forEach(b => {
    const unlocked = SAVE.unlocked.includes(b.id);
    const lvl      = SAVE.levels[b.id] || 1;
    const card     = document.createElement('div');
    card.className = `bsel-card ${b.rarity} ${unlocked ? '' : 'locked'}`;
    card.style.background = b.bgGrad;

    if(unlocked) {
      card.innerHTML = `
        <div class="bsel-lvl-badge">Nv${lvl}</div>
        <div class="bsel-emoji">${b.emoji}</div>
        <div class="bsel-name">${b.name}</div>
        <div class="bsel-rarity ${b.rarity}">${b.rarityLabel}</div>
        <div class="bsel-stats">
          <span class="bsel-hp">❤️${fmtStat(b.baseHp,lvl)}</span>
          <span class="bsel-atk">⚔️${fmtStat(b.baseAtk,lvl)}</span>
        </div>
      `;
      card.onclick = () => chooseBrawler(b.id);
    } else {
      card.innerHTML = `
        <div class="bsel-emoji">${b.emoji}</div>
        <div class="bsel-name">${b.name}</div>
        <div class="bsel-rarity ${b.rarity}">${b.rarityLabel}</div>
        <div class="bsel-lock-overlay">
          <span>🔒</span>
          <span class="bsel-lock-cost">🪙 ${b.unlockCost}</span>
        </div>
      `;
      card.onclick = () => tryUnlock(b);
    }

    grid.appendChild(card);
  });

  chooseBrawler(selectedBrawlerId, false);
}

function fmtStat(base, lvl) {
  return Math.round(base * (1 + (lvl-1)*0.2));
}

function chooseBrawler(id, animate=true) {
  selectedBrawlerId = id;
  document.querySelectorAll('.bsel-card').forEach((c,i) => {
    c.classList.toggle('selected', BRAWLERS_DATA[i]?.id === id);
  });
  updateBselInfo(id);
}

function updateBselInfo(id) {
  const b   = BRAWLERS_DATA.find(x => x.id === id);
  if(!b) return;
  const lvl = SAVE.levels[id] || 1;
  const hp  = fmtStat(b.baseHp,  lvl);
  const atk = fmtStat(b.baseAtk, lvl);

  document.getElementById('bselPortrait').textContent  = b.emoji;
  document.getElementById('bselPortrait').style.background = b.bgGrad;
  document.getElementById('bselName').textContent      = b.name + ' · Nv' + lvl;
  document.getElementById('bselSuper').textContent     = b.superEmoji + ' ' + b.superDesc;
  document.getElementById('bselBarHp').style.width     = Math.min(hp/7000*100,100)+'%';
  document.getElementById('bselValHp').textContent     = hp;
  document.getElementById('bselBarAtk').style.width    = Math.min(atk/1800*100,100)+'%';
  document.getElementById('bselValAtk').textContent    = atk;
}

function tryUnlock(b) {
  if(SAVE.coins < b.unlockCost) {
    toast(`Pas assez de pièces ! (${b.unlockCost} 🪙 nécessaires)`, '❌');
    return;
  }
  SAVE.coins -= b.unlockCost;
  SAVE.unlocked.push(b.id);
  SAVE.levels[b.id] = 1;
  persist();
  toast(`🎉 ${b.emoji} ${b.name} débloqué !`, '🎉');
  buildBrawlerSelect();
  chooseBrawler(b.id);
}

/* ────────────────────────────────────────────────────────────────
   COLLECTION (hors-jeu)
──────────────────────────────────────────────────────────────── */
function buildCollection() {
  const grid = document.getElementById('collectionGrid');
  grid.innerHTML = '';

  BRAWLERS_DATA.forEach((b,i) => {
    const unlocked = SAVE.unlocked.includes(b.id);
    const lvl = SAVE.levels[b.id] || 1;
    const card = document.createElement('div');
    card.className = `coll-card ${b.rarity} ${unlocked ? '':'locked'}`;
    card.style.background = b.bgGrad;
    card.style.animationDelay = (i*0.05)+'s';

    if(unlocked) {
      card.innerHTML = `
        <div class="coll-lvl-badge">Nv${lvl}</div>
        <div class="coll-emoji">${b.emoji}</div>
        <div class="coll-name">${b.name}</div>
        <div class="coll-rarity ${b.rarity}" style="font-size:0.6rem;text-transform:uppercase;letter-spacing:1px;margin-top:2px;">${b.rarityLabel}</div>
      `;
      card.onclick = () => openModal(b.id);
    } else {
      card.innerHTML = `
        <div class="coll-emoji">${b.emoji}</div>
        <div class="coll-name">${b.name}</div>
        <div class="coll-unlock-cost">🔒 ${b.unlockCost} 🪙</div>
        <div class="coll-lock-icon">🔒</div>
      `;
      card.onclick = () => tryUnlock(b);
    }
    grid.appendChild(card);
  });
}

/* ────────────────────────────────────────────────────────────────
   MODAL BRAWLER
──────────────────────────────────────────────────────────────── */
let modalBrawlerId = null;

function openModal(id) {
  modalBrawlerId = id;
  const b   = BRAWLERS_DATA.find(x => x.id === id);
  const lvl = SAVE.levels[id] || 1;
  const hp  = fmtStat(b.baseHp,  lvl);
  const atk = fmtStat(b.baseAtk, lvl);
  const spd = b.baseSpd;

  document.getElementById('modalPortrait').textContent = b.emoji;
  document.getElementById('modalPortrait').style.background = b.bgGrad;
  document.getElementById('modalName').textContent = b.name;

  const rColors = { common:'#4CAF50', rare:'#4488FF', epic:'#AA44FF', legendary:'#FFD700' };
  const rc = document.getElementById('modalRarityChip');
  rc.textContent = b.rarityLabel;
  rc.style.background = rColors[b.rarity]+'22';
  rc.style.border = `1.5px solid ${rColors[b.rarity]}55`;
  rc.style.color = rColors[b.rarity];

  document.getElementById('modalLvl').textContent  = '⭐ Niveau ' + lvl;
  document.getElementById('modalSuper').textContent = b.superEmoji + ' ' + b.superDesc;

  document.getElementById('mBarHp').style.width  = Math.min(hp/7000*100,100)+'%';
  document.getElementById('mValHp').textContent  = hp;
  document.getElementById('mBarAtk').style.width = Math.min(atk/1800*100,100)+'%';
  document.getElementById('mValAtk').textContent = atk;
  document.getElementById('mBarSpd').style.width = Math.min(spd/6*100,100)+'%';
  document.getElementById('mValSpd').textContent = spd.toFixed(1);

  const cost = UPGRADE_COSTS[Math.min(lvl-1, UPGRADE_COSTS.length-1)];
  if(lvl >= 9) {
    document.getElementById('modalUpgradeTitle').textContent = '🏅 NIVEAU MAXIMUM';
    document.getElementById('modalUpgradeBtn').disabled = true;
    document.getElementById('modalUpgradeBtn').textContent = 'MAX';
  } else {
    document.getElementById('modalUpgradeTitle').textContent = `Améliorer → Nv${lvl+1}  (🪙 ${cost})`;
    document.getElementById('modalUpgradeBtn').disabled = false;
    document.getElementById('modalUpgradeBtn').textContent = '▲ UP';
  }

  document.getElementById('modalBrawler').classList.add('open');
}

function closeModal() {
  document.getElementById('modalBrawler').classList.remove('open');
}

function doUpgrade() {
  if(!modalBrawlerId) return;
  const lvl  = SAVE.levels[modalBrawlerId] || 1;
  if(lvl >= 9) return;
  const cost = UPGRADE_COSTS[Math.min(lvl-1, UPGRADE_COSTS.length-1)];
  if(SAVE.coins < cost) { toast(`Pas assez de pièces ! (${cost} 🪙)`, '❌'); return; }
  SAVE.coins -= cost;
  SAVE.levels[modalBrawlerId] = lvl + 1;
  persist();
  const b = BRAWLERS_DATA.find(x => x.id === modalBrawlerId);
  toast(`⬆️ ${b.name} est maintenant niveau ${lvl+1} !`, '⬆️');
  openModal(modalBrawlerId);
}

/* ────────────────────────────────────────────────────────────────
   CLASSEMENT
──────────────────────────────────────────────────────────────── */
function buildRanking() {
  const list = document.getElementById('rankList');
  list.innerHTML = '';

  // Construire tableau : joueur + IA simulée
  const entries = [
    ...SAVE.leaderboard,
    { name: SAVE.name, avatar: SAVE.avatar, pumpkins: SAVE.pumpkins, isMe: true },
  ];

  // Dédupliquer (si le joueur est déjà dans leaderboard)
  const seen = new Set();
  const unique = [];
  entries.forEach(e => {
    const k = e.isMe ? '__me__' : e.name;
    if(!seen.has(k)) { seen.add(k); unique.push(e); }
  });

  const sorted = unique.sort((a,b) => b.pumpkins - a.pumpkins);

  if(sorted.length === 0) {
    list.innerHTML = '<div style="text-align:center;color:var(--text-muted);padding:40px 0;font-size:0.9rem;">Jouez votre première partie pour apparaître dans le classement !</div>';
    return;
  }

  sorted.forEach((p,i) => {
    const rank = i+1;
    const item = document.createElement('div');
    const rankClass = rank===1?'gold':rank===2?'silver':rank===3?'bronze':p.isMe?'me':'';
    item.className = `rank-item ${rankClass}`;
    item.style.animationDelay = (i*0.06)+'s';

    let posHtml;
    if(rank===1) posHtml = `<span class="rank-pos g">🥇</span>`;
    else if(rank===2) posHtml = `<span class="rank-pos s">🥈</span>`;
    else if(rank===3) posHtml = `<span class="rank-pos b">🥉</span>`;
    else posHtml = `<span class="rank-pos">#${rank}</span>`;

    item.innerHTML = `
      ${posHtml}
      <span class="rank-avatar">${p.avatar || '👤'}</span>
      <div class="rank-info">
        <div class="rank-name">${p.name}${p.isMe ? '<span class="me-badge">TOI</span>':''}</div>
        <div class="rank-pts">🎃 ${p.pumpkins} citrouilles</div>
      </div>
    `;
    list.appendChild(item);
  });
}

/* ────────────────────────────────────────────────────────────────
   PARTICULES DE FOND
──────────────────────────────────────────────────────────────── */
function buildBgParticles(containerId) {
  const container = document.getElementById(containerId);
  if(!container) return;
  container.innerHTML = '';
  const colors = ['#FF6A00','#7C4DFF','#FF2D55','#00E5FF','#FFD700'];
  for(let i=0;i<18;i++) {
    const bp = document.createElement('div');
    bp.className = 'bp';
    const size = 8 + Math.random()*20;
    bp.style.cssText = `
      left:${Math.random()*100}%;
      width:${size}px; height:${size}px;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      animation-duration:${10+Math.random()*20}s;
      animation-delay:${-Math.random()*25}s;
    `;
    container.appendChild(bp);
  }
}

/* ────────────────────────────────────────────────────────────────
   MOTEUR DE JEU
──────────────────────────────────────────────────────────────── */
const canvas = document.getElementById('gameCanvas');
const ctx    = canvas.getContext('2d');

let G = null; // état du jeu courant
let raf = null;

function launchGame() {
  if(!selectedBrawlerId) { toast('Choisis un brawler !','❌'); return; }
  SAVE.games++;
  persist();
  showScreen('screen-game');
  startGameEngine();
}

function startGameEngine() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;

  const bd  = BRAWLERS_DATA.find(b => b.id === selectedBrawlerId);
  const lvl = SAVE.levels[selectedBrawlerId] || 1;
  const mul = 1 + (lvl-1)*0.2;

  const totalP = { showdown:10, brawl:8, gems:6, ball:6 }[selectedMode] || 8;

  // Joueur
  const pSpawn = SPAWNS[0];
  const player = makeEntity({
    id:'__player__', name:SAVE.name, emoji:bd.emoji,
    brawlerId:bd.id, isPlayer:true,
    x:(pSpawn.tx+0.5)*TILE, y:(pSpawn.ty+0.5)*TILE,
    maxHp: Math.round(bd.baseHp*mul), hp: Math.round(bd.baseHp*mul),
    atk: Math.round(bd.baseAtk*mul),
    spd: bd.baseSpd * TILE * 0.055,
    range:bd.range, projCount:bd.projCount, spread:bd.spread,
    color:bd.color, bgGrad:bd.bgGrad,
    ammoRegen:1.7,
  });

  // Bots
  const bots = [];
  const usedSpawns = new Set([0]);
  for(let i=1;i<totalP;i++) {
    let si;
    do { si = Math.floor(Math.random()*SPAWNS.length); } while(usedSpawns.has(si));
    usedSpawns.add(si);
    const sp = SPAWNS[si];
    const rb  = BRAWLERS_DATA[Math.floor(Math.random()*BRAWLERS_DATA.length)];
    const rlvl = Math.max(1, 1+Math.floor(Math.random()*3));
    const rmul = 1+(rlvl-1)*0.2;
    bots.push(makeEntity({
      id:'bot_'+i, name:BOT_NAMES[i-1]||'Bot'+i, emoji:rb.emoji,
      brawlerId:rb.id, isPlayer:false,
      x:(sp.tx+0.5)*TILE, y:(sp.ty+0.5)*TILE,
      maxHp: Math.round(rb.baseHp*rmul), hp: Math.round(rb.baseHp*rmul),
      atk: Math.round(rb.baseAtk*rmul),
      spd: rb.baseSpd*TILE*0.055,
      range:rb.range, projCount:rb.projCount, spread:rb.spread,
      color:rb.color, bgGrad:rb.bgGrad,
      ammoRegen:2.0+Math.random()*0.5,
      atkCdMax:0.85+Math.random()*0.4,
    }));
  }

  G = {
    player, bots,
    projectiles: [],
    particles:   [],
    dmgNums:     [],
    gems:        [],
    cam: {x:0,y:0},
    time: 120,
    kills: 0,
    over: false,
    totalP,
    selectedMode,
    // Gems mode
    gemCount: 0,
    gemTarget: 10,
  };

  // Gems sur la map
  if(selectedMode === 'gems') spawnGems(6);

  joystickInit();
  updateHUDFull();
  document.getElementById('playerTag').textContent = SAVE.avatar + ' ' + SAVE.name;

  if(raf) cancelAnimationFrame(raf);
  let lt = null;
  function loop(ts) {
    if(lt===null) lt=ts;
    const dt = Math.min((ts-lt)/1000, 0.1);
    lt=ts;
    gameUpdate(dt);
    gameRender();
    if(!G.over) raf = requestAnimationFrame(loop);
  }
  raf = requestAnimationFrame(loop);
}

function makeEntity(cfg) {
  return {
    id:      cfg.id,
    name:    cfg.name,
    emoji:   cfg.emoji,
    brawlerId: cfg.brawlerId,
    isPlayer: cfg.isPlayer,
    x:cfg.x, y:cfg.y,
    maxHp:cfg.maxHp, hp:cfg.hp,
    atk:cfg.atk, spd:cfg.spd,
    range:cfg.range, projCount:cfg.projCount, spread:cfg.spread,
    color:cfg.color||'#FF8800', bgGrad:cfg.bgGrad||'',
    ammo:3, maxAmmo:3, ammoTimer:0, ammoRegen:cfg.ammoRegen||1.8,
    superCharge:0, superMax:10,
    atkCd:0, atkCdMax:cfg.atkCdMax||0.55,
    invTimer:0,
    alive:true, kills:0,
    facing:Math.random()*Math.PI*2,
    radius:20,
    // Bot AI state
    aiState:'roam', aiTimer:0, aiAngle:Math.random()*Math.PI*2, aiMoveTimer:0,
    // Gems collected
    gems:0,
    // super active
    superActive:false, superTimer:0,
  };
}

/* ── Tiles ── */
function tileAt(tx,ty) {
  if(tx<0||ty<0||tx>=MAP_W||ty>=MAP_H) return 1;
  return MAP_TEMPLATE[ty][tx];
}
function isSolid(tx,ty) { const t=tileAt(tx,ty); return t===1||t===2; }
function isBush(tx,ty)  { return tileAt(tx,ty)===3; }

function moveEntity(e, dx, dy) {
  const r=e.radius-3;
  function blocked(nx,ny) {
    for(let cx=nx-r;cx<=nx+r;cx+=r*2) {
      for(let cy=ny-r;cy<=ny+r;cy+=r*2) {
        if(isSolid(Math.floor(cx/TILE),Math.floor(cy/TILE))) return true;
      }
    }
    return false;
  }
  if(!blocked(e.x+dx,e.y)) e.x+=dx;
  if(!blocked(e.x,e.y+dy)) e.y+=dy;
}

/* ── Spawn projectiles ── */
function shootProj(shooter, angle, dmgMult=1) {
  const n=shooter.projCount;
  const angles=[];
  if(n===1) { angles.push(angle); }
  else { for(let i=0;i<n;i++) angles.push(angle+shooter.spread*(i/(n-1)-0.5)); }

  angles.forEach(a => {
    G.projectiles.push({
      x:shooter.x+Math.cos(a)*28, y:shooter.y+Math.sin(a)*28,
      vx:Math.cos(a)*400, vy:Math.sin(a)*400,
      dmg: Math.round(shooter.atk*dmgMult),
      owner:shooter.id, isPlayerShot:shooter.isPlayer,
      range:shooter.range, traveled:0,
      color:shooter.color, radius:6, alive:true,
    });
  });
  // Flash
  spawnParticles(shooter.x,shooter.y,shooter.color,5);
}

function spawnParticles(x,y,color,count,spdMult=1) {
  for(let i=0;i<count;i++) {
    const a=Math.random()*Math.PI*2;
    const s=(100+Math.random()*220)*spdMult;
    G.particles.push({
      x,y, vx:Math.cos(a)*s, vy:Math.sin(a)*s,
      life:0.35+Math.random()*0.35, maxLife:0.7,
      color, size:3+Math.random()*7,
    });
  }
}

function spawnDmgNum(x,y,dmg,color) {
  G.dmgNums.push({ x,y,dmg,color:color||'#FF4444',life:1.2,maxLife:1.2,vy:-55 });
}

/* ── Gems ── */
function spawnGems(count) {
  for(let i=0;i<count;i++) {
    let tx,ty;
    do {
      tx=2+Math.floor(Math.random()*(MAP_W-4));
      ty=2+Math.floor(Math.random()*(MAP_H-4));
    } while(isSolid(tx,ty));
    G.gems.push({x:(tx+0.5)*TILE,y:(ty+0.5)*TILE,alive:true});
  }
}

/* ── UPDATE ── */
function gameUpdate(dt) {
  const { player, bots } = G;
  G.time -= dt;
  if(G.time <= 0 && !G.over) { G.time=0; endGame(); return; }

  const all = [player,...bots];
  const alive = all.filter(e=>e.alive);

  /* ── Player movement ── */
  if(player.alive) {
    if(joyPower>0.05) {
      const dx=Math.cos(joyAngle)*player.spd*joyPower*dt*60;
      const dy=Math.sin(joyAngle)*player.spd*joyPower*dt*60;
      moveEntity(player,dx,dy);
      player.facing=joyAngle;
    }
    tickAmmo(player,dt);
    if(player.atkCd>0) player.atkCd-=dt;
    if(player.invTimer>0) player.invTimer-=dt;
    if(player.superActive) { player.superTimer-=dt; if(player.superTimer<=0) player.superActive=false; }
  }

  /* ── Bots ── */
  bots.forEach(bot => {
    if(!bot.alive) return;
    tickAmmo(bot,dt);
    if(bot.atkCd>0) bot.atkCd-=dt;
    if(bot.invTimer>0) bot.invTimer-=dt;

    // AI
    const enemies=alive.filter(e=>e.id!==bot.id);
    if(enemies.length===0) return;

    let nearest=null, nd=Infinity;
    enemies.forEach(e=>{
      const d=Math.hypot(e.x-bot.x,e.y-bot.y);
      if(d<nd){nd=d;nearest=e;}
    });

    bot.aiTimer-=dt;
    if(bot.aiTimer<=0) {
      bot.aiState = Math.random()<0.75?'chase':'roam';
      bot.aiTimer = 1+Math.random()*1.5;
    }
    bot.aiMoveTimer-=dt;
    if(bot.aiMoveTimer<=0) {
      bot.aiAngle=Math.random()*Math.PI*2;
      bot.aiMoveTimer=0.4+Math.random()*0.8;
    }

    let moveAngle = bot.aiAngle;
    if(bot.aiState==='chase' && nearest) {
      moveAngle = Math.atan2(nearest.y-bot.y,nearest.x-bot.x)+(Math.random()-0.5)*0.6;
    }
    moveEntity(bot,Math.cos(moveAngle)*bot.spd*dt*60,Math.sin(moveAngle)*bot.spd*dt*60);
    bot.facing=moveAngle;

    // Bot shoot
    if(nearest && nd<=bot.range+40 && bot.atkCd<=0 && bot.ammo>0) {
      const a=Math.atan2(nearest.y-bot.y,nearest.x-bot.x);
      shootProj(bot,a);
      bot.ammo--;
      bot.atkCd=bot.atkCdMax;
    }
  });

  /* ── Projectiles ── */
  for(let i=G.projectiles.length-1;i>=0;i--) {
    const p=G.projectiles[i];
    if(!p.alive){G.projectiles.splice(i,1);continue;}
    p.x+=p.vx*dt; p.y+=p.vy*dt;
    p.traveled+=Math.sqrt(p.vx**2+p.vy**2)*dt;

    // Wall
    if(isSolid(Math.floor(p.x/TILE),Math.floor(p.y/TILE))) {
      spawnParticles(p.x,p.y,p.color,4);
      G.projectiles.splice(i,1); continue;
    }
    // Range
    if(p.traveled>p.range){G.projectiles.splice(i,1);continue;}
    // Hit entity
    let hit=false;
    for(const e of all) {
      if(!e.alive||e.id===p.owner||e.invTimer>0) continue;
      if(e.superActive) continue; // invincible si super actif
      if(Math.hypot(e.x-p.x,e.y-p.y)<e.radius+p.radius) {
        e.hp-=p.dmg;
        e.invTimer=0.12;
        spawnParticles(p.x,p.y,p.color,10);
        spawnDmgNum(e.x,e.y-e.radius,p.dmg,p.color);
        // Super charge joueur
        if(p.isPlayerShot && player.alive) {
          player.superCharge=Math.min(player.superMax,player.superCharge+1);
        }
        if(e.hp<=0) {
          e.hp=0; e.alive=false;
          spawnParticles(e.x,e.y,e.color,22,1.3);
          const shooter=all.find(x=>x.id===p.owner);
          if(shooter) shooter.kills++;
          if(p.isPlayerShot) {
            G.kills++;
            player.superCharge=Math.min(player.superMax,player.superCharge+3);
            addKillFeed(player.name,'💀',e.name);
          } else {
            addKillFeed(shooter?.name||'Bot','⚔️',e.name);
          }
          // Drop gems
          if(e.gems>0 && G.selectedMode==='gems') {
            for(let g=0;g<e.gems;g++) {
              G.gems.push({x:e.x+(Math.random()-0.5)*60,y:e.y+(Math.random()-0.5)*60,alive:true});
            }
            e.gems=0;
          }
          if(!player.alive) { setTimeout(()=>endGame(),1800); }
          const aliveNow=all.filter(x=>x.alive).length;
          if(aliveNow<=1&&player.alive) { setTimeout(()=>endGame(),900); }
        }
        hit=true; break;
      }
    }
    if(hit){G.projectiles.splice(i,1);}
  }

  /* ── Gems collect ── */
  if(G.selectedMode==='gems' && player.alive) {
    G.gems.forEach(g=>{
      if(!g.alive) return;
      if(Math.hypot(player.x-g.x,player.y-g.y)<player.radius+14) {
        g.alive=false;
        player.gems++;
        G.gemCount=player.gems;
        toast(`💎 ${player.gems}/${G.gemTarget} gemmes !`,'💎');
        if(player.gems>=G.gemTarget) { endGame(); }
      }
    });
  }

  /* ── Particles ── */
  for(let i=G.particles.length-1;i>=0;i--) {
    const p=G.particles[i];
    p.x+=p.vx*dt; p.y+=p.vy*dt;
    p.vx*=0.90; p.vy*=0.90;
    p.life-=dt;
    if(p.life<=0) G.particles.splice(i,1);
  }
  for(let i=G.dmgNums.length-1;i>=0;i--) {
    const d=G.dmgNums[i];
    d.y+=d.vy*dt; d.life-=dt;
    if(d.life<=0) G.dmgNums.splice(i,1);
  }

  /* ── Camera ── */
  const TW=MAP_W*TILE, TH=MAP_H*TILE;
  const tx=player.alive?player.x:TW/2;
  const ty2=player.alive?player.y:TH/2;
  G.cam.x+=(tx-canvas.width/2-G.cam.x)*0.11;
  G.cam.y+=(ty2-canvas.height/2-G.cam.y)*0.11;
  G.cam.x=Math.max(0,Math.min(TW-canvas.width,G.cam.x));
  G.cam.y=Math.max(0,Math.min(TH-canvas.height,G.cam.y));

  updateHUDFull();
}

function tickAmmo(e,dt) {
  if(e.ammo<e.maxAmmo) {
    e.ammoTimer+=dt;
    if(e.ammoTimer>=e.ammoRegen) { e.ammo=Math.min(e.maxAmmo,e.ammo+1); e.ammoTimer=0; }
  }
}

/* ── RENDER ── */
function gameRender() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.save();
  ctx.translate(-G.cam.x,-G.cam.y);

  // Map
  for(let ty=0;ty<MAP_H;ty++) {
    for(let tx=0;tx<MAP_W;tx++) {
      const t=MAP_TEMPLATE[ty][tx];
      const px=tx*TILE, py=ty*TILE;
      switch(t) {
        case 0: // Herbe
          ctx.fillStyle='#3D7A2A';
          ctx.fillRect(px,py,TILE,TILE);
          ctx.strokeStyle='rgba(0,0,0,0.06)';
          ctx.lineWidth=0.5;
          ctx.strokeRect(px,py,TILE,TILE);
          // Brin d'herbe déco
          ctx.fillStyle='rgba(0,0,0,0.04)';
          ctx.fillRect(px+4,py+4,4,4);
          break;
        case 1: // Mur
          ctx.fillStyle='#4A3018';
          ctx.fillRect(px,py,TILE,TILE);
          ctx.fillStyle='#6B4A28';
          ctx.fillRect(px+2,py+2,TILE-4,TILE/3-2);
          ctx.fillStyle='rgba(0,0,0,0.3)';
          ctx.fillRect(px,py+TILE-4,TILE,4);
          break;
        case 2: // Eau
          ctx.fillStyle='#0A4A7C';
          ctx.fillRect(px,py,TILE,TILE);
          // Reflet
          ctx.fillStyle='rgba(100,200,255,0.18)';
          const woff=(Date.now()/1200)%1;
          ctx.fillRect(px+4, py+TILE*0.3+Math.sin((tx+ty+woff*6)*0.8)*4, TILE-8, 6);
          break;
        case 3: // Buisson
          ctx.fillStyle='#2A6020';
          ctx.fillRect(px,py,TILE,TILE);
          ctx.fillStyle='#449A38';
          ctx.beginPath();
          ctx.ellipse(px+TILE/2,py+TILE/2,TILE/2-4,TILE/2-6,0,0,Math.PI*2);
          ctx.fill();
          ctx.fillStyle='rgba(255,255,255,0.06)';
          ctx.beginPath();
          ctx.ellipse(px+TILE/2-4,py+TILE/2-4,8,5,0,0,Math.PI*2);
          ctx.fill();
          break;
      }
    }
  }

  // Gems
  if(G.gems) {
    G.gems.filter(g=>g.alive).forEach(g=>{
      ctx.save();
      ctx.translate(g.x,g.y);
      ctx.scale(1,1);
      ctx.font='22px serif';
      ctx.textAlign='center';
      ctx.textBaseline='middle';
      ctx.fillText('💎',0,Math.sin(Date.now()/400)*3);
      ctx.restore();
    });
  }

  // Entities
  const all=[G.player,...G.bots];
  all.forEach(e=>{
    if(!e.alive) return;
    const inBush=isBush(Math.floor(e.x/TILE),Math.floor(e.y/TILE));
    const isPlayerInBush=inBush && !e.isPlayer;
    if(isPlayerInBush) return; // bots cachés dans les buissons

    ctx.save();
    // Ombre
    ctx.fillStyle='rgba(0,0,0,0.28)';
    ctx.beginPath();
    ctx.ellipse(e.x,e.y+e.radius-3,e.radius*0.75,e.radius*0.28,0,0,Math.PI*2);
    ctx.fill();

    // Corps
    if(e.superActive && !e.isPlayer) {
      ctx.globalAlpha=0.3;
    }
    ctx.fillStyle=e.color+'CC';
    ctx.beginPath();
    ctx.arc(e.x,e.y,e.radius,0,Math.PI*2);
    ctx.fill();

    // Bordure
    ctx.strokeStyle=e.isPlayer?'#FFD700':'rgba(255,255,255,0.35)';
    ctx.lineWidth=e.isPlayer?3:2;
    ctx.stroke();
    ctx.globalAlpha=1;

    // Emoji
    ctx.font=`${e.radius*1.5}px serif`;
    ctx.textAlign='center';
    ctx.textBaseline='middle';
    if(e.superActive&&e.isPlayer) {
      ctx.shadowColor='#B388FF';
      ctx.shadowBlur=20;
    }
    ctx.fillText(e.emoji,e.x,e.y+1);
    ctx.shadowBlur=0;

    // Barre de vie
    const bw=40, bh=6;
    const bx=e.x-bw/2, by=e.y-e.radius-14;
    ctx.fillStyle='rgba(0,0,0,0.55)';
    ctx.beginPath(); ctx.roundRect(bx,by,bw,bh,3); ctx.fill();
    const pct=Math.max(0,e.hp/e.maxHp);
    ctx.fillStyle=pct>0.5?'#00E676':pct>0.25?'#FFAB00':'#FF3D00';
    ctx.beginPath(); ctx.roundRect(bx,by,bw*pct,bh,3); ctx.fill();

    // Nom
    ctx.fillStyle=e.isPlayer?'#FFD700':'rgba(255,255,255,0.75)';
    ctx.font=`bold ${e.isPlayer?11:9}px Nunito,sans-serif`;
    ctx.textAlign='center'; ctx.textBaseline='bottom';
    const displayName=e.name.length>9?e.name.slice(0,8)+'…':e.name;
    ctx.fillText(displayName,e.x,by-2);

    // Badge gems
    if(G.selectedMode==='gems' && e.gems>0) {
      ctx.font='bold 10px Nunito,sans-serif';
      ctx.fillStyle='#00E5FF';
      ctx.textBaseline='middle';
      ctx.fillText('💎'+e.gems,e.x,e.y-e.radius-22);
    }

    ctx.restore();
  });

  // Projectiles
  G.projectiles.forEach(p=>{
    ctx.save();
    ctx.shadowColor=p.color;
    ctx.shadowBlur=12;
    ctx.fillStyle=p.color;
    ctx.beginPath(); ctx.arc(p.x,p.y,p.radius,0,Math.PI*2); ctx.fill();
    ctx.restore();
  });

  // Particles
  G.particles.forEach(p=>{
    const a=p.life/p.maxLife;
    ctx.globalAlpha=a*0.9;
    ctx.fillStyle=p.color;
    ctx.beginPath(); ctx.arc(p.x,p.y,p.size*Math.sqrt(a),0,Math.PI*2); ctx.fill();
  });
  ctx.globalAlpha=1;

  // Damage numbers
  G.dmgNums.forEach(d=>{
    const a=d.life/d.maxLife;
    ctx.globalAlpha=a;
    ctx.fillStyle=d.color;
    ctx.strokeStyle='rgba(0,0,0,0.6)';
    ctx.lineWidth=3;
    ctx.font=`bold 17px Nunito,sans-serif`;
    ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.strokeText('-'+Math.round(d.dmg),d.x,d.y);
    ctx.fillText('-'+Math.round(d.dmg),d.x,d.y);
  });
  ctx.globalAlpha=1;

  ctx.restore(); // fin camera transform
}

/* ── HUD ── */
function updateHUDFull() {
  if(!G) return;
  const p=G.player;
  const pct=Math.max(0,p.hp/p.maxHp*100);
  document.getElementById('hudHpFill').style.width=pct+'%';
  document.getElementById('hudHpNum').textContent=
    Math.max(0,Math.round(p.hp))+' / '+p.maxHp;

  // Munitions
  const ammoRow=document.getElementById('hudAmmoRow');
  ammoRow.innerHTML='';
  for(let i=0;i<p.maxAmmo;i++) {
    const b=document.createElement('div');
    b.className='ammo-bullet'+(i>=p.ammo?' spent':'');
    ammoRow.appendChild(b);
  }

  // Timer
  const m=Math.floor(G.time/60), s=Math.floor(G.time%60);
  document.getElementById('hudTimer').textContent=`${m}:${String(s).padStart(2,'0')}`;

  // Vivants
  const aliveCount=[G.player,...G.bots].filter(e=>e.alive).length;
  document.getElementById('hudAlive').textContent=`👤 ${aliveCount} en vie`;

  // Kills
  document.getElementById('hudKills').textContent=G.kills;

  // Super
  const sp=p.superCharge/p.superMax*100;
  document.getElementById('hudSuperFill').style.width=sp+'%';
  document.getElementById('hudSuperVal').textContent=`${p.superCharge} / ${p.superMax}`;
  const superBtn=document.getElementById('btnSuper');
  if(p.superCharge>=p.superMax) superBtn.classList.add('ready');
  else superBtn.classList.remove('ready');
}

/* ── Kill feed ── */
function addKillFeed(killer, icon, victim) {
  const kf=document.getElementById('killFeed');
  const msg=document.createElement('div');
  msg.className='kill-msg';
  msg.textContent=`${killer} ${icon} ${victim}`;
  kf.appendChild(msg);
  setTimeout(()=>msg.remove(),3500);
  if(kf.children.length>5) kf.removeChild(kf.firstChild);
}

/* ── Attaque joueur ── */
function triggerAttack() {
  if(!G||!G.player.alive) return;
  const p=G.player;
  if(p.ammo<=0||p.atkCd>0) return;

  // Viser le bot le plus proche dans la portée
  let angle=p.facing;
  const enemies=[...G.bots].filter(b=>b.alive);
  if(enemies.length>0) {
    let nearest=null,nd=Infinity;
    enemies.forEach(e=>{
      const d=Math.hypot(e.x-p.x,e.y-p.y);
      if(d<nd){nd=d;nearest=e;}
    });
    if(nearest&&nd<p.range+60) {
      angle=Math.atan2(nearest.y-p.y,nearest.x-p.x);
    }
  }

  shootProj(p,angle);
  p.ammo--;
  p.atkCd=p.atkCdMax;

  const btn=document.getElementById('btnAttack');
  btn.classList.add('on-cooldown');
  setTimeout(()=>btn.classList.remove('on-cooldown'),p.atkCdMax*1000);
}

/* ── Super joueur ── */
function triggerSuper() {
  if(!G||!G.player.alive) return;
  const p=G.player;
  if(p.superCharge<p.superMax) { toast(`Super pas prête ! (${p.superCharge}/${p.superMax})`,'🔮'); return; }

  p.superCharge=0;
  const bd=BRAWLERS_DATA.find(b=>b.id===p.brawlerId);

  // Différentes supers selon le brawler
  if(bd.id==='leon') {
    p.superActive=true; p.superTimer=7; toast('👁️ INVISIBILITÉ ! 7 secondes !','👁️');
  } else if(bd.id==='poco') {
    p.hp=Math.min(p.maxHp,p.hp+2000); toast('💚 Soin de 2000 PV !','💚');
  } else {
    // Super générique : rafale circulaire
    for(let i=0;i<10;i++) {
      const a=(i/10)*Math.PI*2;
      G.projectiles.push({
        x:p.x+Math.cos(a)*30, y:p.y+Math.sin(a)*30,
        vx:Math.cos(a)*380, vy:Math.sin(a)*380,
        dmg:Math.round(p.atk*1.8),
        owner:p.id, isPlayerShot:true,
        range:p.range*1.3, traveled:0,
        color:p.color, radius:7, alive:true,
      });
    }
    spawnParticles(p.x,p.y,p.color,30,1.5);
    toast('💥 SUPER ACTIVÉE !','💥');
  }
  updateHUDFull();
}

/* ── Fin de partie ── */
function endGame() {
  if(!G||G.over) return;
  G.over=true;
  if(raf) cancelAnimationFrame(raf);

  const all=[G.player,...G.bots];
  const sorted=[...all].sort((a,b)=>{
    if(a.alive&&!b.alive) return -1;
    if(!a.alive&&b.alive) return 1;
    return b.kills-a.kills||b.hp-a.hp;
  });
  const rank=sorted.findIndex(e=>e.id==='__player__')+1;
  const total=G.totalP;

  const pumpkins=rank<=REWARDS.pumpkins.length?REWARDS.pumpkins[rank-1]:0;
  const coins=REWARDS.coins[Math.min(rank-1,REWARDS.coins.length-1)];

  SAVE.pumpkins+=pumpkins;
  SAVE.coins+=coins;
  persist();

  // Ajouter au leaderboard si pas déjà présent
  const existingEntry=SAVE.leaderboard.find(x=>x.isMe);
  if(existingEntry) {
    existingEntry.pumpkins=SAVE.pumpkins;
    existingEntry.name=SAVE.name;
    existingEntry.avatar=SAVE.avatar;
  } else {
    SAVE.leaderboard.push({ name:SAVE.name, avatar:SAVE.avatar, pumpkins:SAVE.pumpkins, isMe:true });
  }
  persist();

  // Affichage résultat
  const win=rank===1;
  const top3=rank<=3;

  document.getElementById('resultRankBadge').textContent=`#${rank} sur ${total}`;
  document.getElementById('resultEmoji').textContent=win?'🏆':top3?'🎖️':'💀';
  const titleEl=document.getElementById('resultTitle');
  if(win)  { titleEl.textContent='VICTOIRE !'; titleEl.className='result-big-title win'; }
  else if(top3) { titleEl.textContent='PODIUM !';   titleEl.className='result-big-title top3'; }
  else          { titleEl.textContent='ÉLIMINÉ';    titleEl.className='result-big-title lose'; }

  document.getElementById('resCardPumpkins').textContent='+'+pumpkins;
  document.getElementById('resCardCoins').textContent='+'+coins;
  document.getElementById('resCardKills').textContent=G.kills;

  if(win) launchConfetti();

  showScreen('screen-result');
}

function replayGame() {
  showScreen('screen-brawler');
  buildBrawlerSelect();
}

/* ── Confettis victoire ── */
function launchConfetti() {
  const colors=['#FF6A00','#FFD700','#FF2D55','#00E5FF','#7C4DFF','#00E676'];
  for(let i=0;i<80;i++) {
    const c=document.createElement('div');
    c.className='confetti-particle';
    const size=6+Math.random()*10;
    c.style.cssText=`
      left:${Math.random()*100}vw;
      top:-20px;
      width:${size}px; height:${size*0.6}px;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      animation-duration:${1.5+Math.random()*2.5}s;
      animation-delay:${Math.random()*1.5}s;
    `;
    document.body.appendChild(c);
    setTimeout(()=>c.remove(),4500);
  }
}

/* ────────────────────────────────────────────────────────────────
   JOYSTICK
──────────────────────────────────────────────────────────────── */
let joyAngle=0, joyPower=0;

function joystickInit() {
  const base=document.getElementById('joystickBase');
  const knob=document.getElementById('joystickKnob');
  const MAX_R=38;
  let active=false;

  function applyMove(cx,cy) {
    const r=base.getBoundingClientRect();
    const ox=cx-r.left-r.width/2;
    const oy=cy-r.top-r.height/2;
    const dist=Math.sqrt(ox*ox+oy*oy);
    const cl=Math.min(dist,MAX_R);
    joyAngle=Math.atan2(oy,ox);
    joyPower=cl/MAX_R;
    knob.style.transform=`translate(calc(-50% + ${Math.cos(joyAngle)*cl}px), calc(-50% + ${Math.sin(joyAngle)*cl}px))`;
  }
  function reset() {
    active=false; joyPower=0;
    knob.style.transform='translate(-50%,-50%)';
  }

  base.addEventListener('touchstart',e=>{e.preventDefault();active=true;applyMove(e.touches[0].clientX,e.touches[0].clientY);},{passive:false});
  base.addEventListener('touchmove', e=>{e.preventDefault();if(active)applyMove(e.touches[0].clientX,e.touches[0].clientY);},{passive:false});
  base.addEventListener('touchend',  e=>{e.preventDefault();reset();},{passive:false});

  let md=false;
  base.addEventListener('mousedown',e=>{md=true;applyMove(e.clientX,e.clientY);});
  window.addEventListener('mousemove',e=>{if(md)applyMove(e.clientX,e.clientY);});
  window.addEventListener('mouseup',()=>{if(md){md=false;reset();}});

  // Clavier
  const keys={};
  window.addEventListener('keydown',e=>{
    keys[e.code]=true;
    updateKeyJoy();
    if(e.code==='Space') { e.preventDefault(); triggerAttack(); }
    if(e.code==='KeyE')  { triggerSuper(); }
  });
  window.addEventListener('keyup',e=>{keys[e.code]=false;updateKeyJoy();});

  function updateKeyJoy() {
    let dx=0,dy=0;
    if(keys['ArrowLeft'] ||keys['KeyA']) dx=-1;
    if(keys['ArrowRight']||keys['KeyD']) dx=1;
    if(keys['ArrowUp']   ||keys['KeyW']) dy=-1;
    if(keys['ArrowDown'] ||keys['KeyS']) dy=1;
    if(dx===0&&dy===0) { reset(); return; }
    const len=Math.sqrt(dx*dx+dy*dy);
    joyAngle=Math.atan2(dy/len,dx/len);
    joyPower=1;
    knob.style.transform=`translate(calc(-50% + ${Math.cos(joyAngle)*MAX_R}px), calc(-50% + ${Math.sin(joyAngle)*MAX_R}px))`;
  }
}

/* ────────────────────────────────────────────────────────────────
   REDIMENSIONNEMENT
──────────────────────────────────────────────────────────────── */
window.addEventListener('resize',()=>{
  if(G&&!G.over) { canvas.width=window.innerWidth; canvas.height=window.innerHeight; }
});

/* ────────────────────────────────────────────────────────────────
   BOOT
──────────────────────────────────────────────────────────────── */
initIntro();
