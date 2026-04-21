// BrightNest Services — Moteur de conversation

const CONV = {
  BROWSING: 'browsing',
  SERVICE_CHOSEN: 'service_chosen',
  COLLECT_NAME: 'collect_name',
  COLLECT_EMAIL: 'collect_email',
  COLLECT_PHONE: 'collect_phone',
  COLLECT_DATE: 'collect_date',
  CONFIRMED: 'confirmed',
};

let state = CONV.BROWSING;
let leadData = { service: null, name: null, email: null, phone: null, date: null };
let fallbackCount = 0;

document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('input');
  const sendBtn = document.getElementById('send-btn');

  setTimeout(() => {
    botMessage(
      'Bonjour ! 👋 Je suis l\'assistant **BrightNest Services**.\n\n' +
      'Je peux vous aider à trouver le service idéal et obtenir un **devis gratuit en 2 minutes**.\n\n' +
      'De quoi avez-vous besoin ?'
    );
    showServiceQuickReplies();
  }, 600);

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && input.value.trim()) {
      processInput(input.value.trim());
      input.value = '';
    }
  });

  sendBtn.addEventListener('click', () => {
    if (input.value.trim()) {
      processInput(input.value.trim());
      input.value = '';
    }
  });
});

function processInput(raw) {
  addUserMessage(raw);
  clearQuickReplies();
  const normalized = normalizeText(raw);

  switch (state) {
    case CONV.BROWSING:        return handleBrowsing(normalized, raw);
    case CONV.SERVICE_CHOSEN:  return handleServiceChosen(normalized, raw);
    case CONV.COLLECT_NAME:    return collectName(raw);
    case CONV.COLLECT_EMAIL:   return collectEmail(raw);
    case CONV.COLLECT_PHONE:   return collectPhone(raw);
    case CONV.COLLECT_DATE:    return collectDate(raw);
    case CONV.CONFIRMED:       return handlePostConfirm(normalized, raw);
  }
}

// --- State handlers ---

function handleBrowsing(text, raw) {
  if (GREETINGS_PATTERN.test(raw)) {
    botTypeThen('Bonjour ! 😊 Que puis-je faire pour vous aujourd\'hui ?', 900);
    setTimeout(showServiceQuickReplies, 1500);
    return;
  }

  if (THANKS_PATTERN.test(raw)) {
    botTypeThen('Avec plaisir ! 🌟 N\'hésitez pas si vous avez d\'autres questions.');
    return;
  }

  if (/devis|estim|gratuit/.test(text)) {
    startLeadCapture();
    return;
  }

  const faq = matchFAQ(raw);
  if (faq) {
    botTypeThen(FAQ_RESPONSES[faq]);
    if (faq === 'devis') {
      state = CONV.COLLECT_NAME;
    } else {
      setTimeout(() => showQuickReplies(['✅ Oui, je veux un devis gratuit', 'ℹ️ Voir les services']), 2800);
    }
    return;
  }

  const service = matchService(text);
  if (service) {
    leadData.service = service.id;
    state = CONV.SERVICE_CHOSEN;
    botTypeThen(
      `**${service.label}** — excellent choix ! 🌟\n\n` +
      `${service.detail}\n\n` +
      `💰 Tarif : **${service.prix}**\n\n` +
      `Souhaitez-vous recevoir un **devis gratuit** ?`
    );
    setTimeout(() => showQuickReplies(['✅ Oui, devis gratuit !', '💰 Voir les tarifs', '🔙 Autres services']), 2800);
    return;
  }

  fallbackCount++;
  if (fallbackCount >= 3) {
    botTypeThen('Laissez-moi vous proposer directement un **devis gratuit** 😊');
    setTimeout(startLeadCapture, 2000);
  } else {
    botTypeThen(FALLBACK_MESSAGES[Math.min(fallbackCount - 1, FALLBACK_MESSAGES.length - 1)]);
    setTimeout(showServiceQuickReplies, 2200);
  }
}

function handleServiceChosen(text, raw) {
  if (YES_PATTERN.test(raw) || /devis/.test(text)) {
    startLeadCapture();
    return;
  }
  if (/tarif|prix|combien/.test(text)) {
    const service = SERVICES.find(s => s.id === leadData.service);
    botTypeThen(`Le tarif pour **${service.label}** est **${service.prix}** 💰\nSouhaitez-vous un devis personnalisé gratuit ?`);
    setTimeout(() => showQuickReplies(['✅ Oui, devis gratuit !', '🔙 Autres services']), 2500);
    return;
  }
  if (NO_PATTERN.test(raw) || /autre/.test(text)) {
    leadData.service = null;
    state = CONV.BROWSING;
    botTypeThen('Pas de problème ! 😊 Quel autre service vous intéresse ?');
    setTimeout(showServiceQuickReplies, 2000);
    return;
  }
  handleBrowsing(text, raw);
}

function startLeadCapture() {
  state = CONV.COLLECT_NAME;
  const intro = leadData.service
    ? 'Parfait ! 🎉 Pour votre **devis gratuit**, j\'ai besoin de quelques infos.\n\n'
    : 'Super ! Pour votre **devis gratuit**, j\'ai besoin de quelques infos.\n\n';
  botTypeThen(intro + 'Quel est votre **prénom et nom** ?');
}

function collectName(raw) {
  if (raw.trim().length < 2) {
    botTypeThen('Pourriez-vous me donner votre prénom et nom ? 😊');
    return;
  }
  leadData.name = raw.trim();
  state = CONV.COLLECT_EMAIL;
  botTypeThen(`Merci **${raw.split(' ')[0]}** ! 😊\n\nQuelle est votre **adresse email** pour recevoir le devis ?`);
}

function collectEmail(raw) {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw.trim())) {
    botTypeThen('Cet email ne semble pas valide. Pourriez-vous le vérifier ? 📧\n(exemple : nom@email.com)');
    return;
  }
  leadData.email = raw.trim();
  state = CONV.COLLECT_PHONE;
  botTypeThen('Parfait ! 📧\n\nEt votre **numéro de téléphone** ? (pour qu\'un conseiller vous rappelle rapidement)');
}

function collectPhone(raw) {
  const digits = raw.replace(/[\s\-\.]/g, '');
  if (!/^(\+33|0)[1-9]\d{8}$/.test(digits)) {
    botTypeThen('Ce numéro semble incorrect. Format attendu : **06 XX XX XX XX** ou **01 XX XX XX XX** 📞');
    return;
  }
  leadData.phone = raw.trim();
  state = CONV.COLLECT_DATE;
  botTypeThen('Super ! 📞\n\nQuelles sont vos **disponibilités** ?\n(ex : "semaine prochaine le matin", "dès que possible", "samedi")');
}

function collectDate(raw) {
  leadData.date = raw.trim();
  state = CONV.CONFIRMED;

  const serviceLabel = leadData.service
    ? (SERVICES.find(s => s.id === leadData.service)?.label ?? 'Service')
    : 'Non précisé';

  submitLead(leadData);

  botTypeThen(
    '✅ **Demande envoyée avec succès !**\n\n' +
    `Récapitulatif :\n` +
    `• Service : ${serviceLabel}\n` +
    `• Nom : ${leadData.name}\n` +
    `• Email : ${leadData.email}\n` +
    `• Téléphone : ${leadData.phone}\n` +
    `• Disponibilités : ${leadData.date}\n\n` +
    '🕐 Un conseiller BrightNest vous contactera **dans les 2 heures ouvrées**.\n\n' +
    'Merci de votre confiance ! 🌟',
    2000
  );
  setTimeout(() => showQuickReplies(['🏠 Retour à l\'accueil', '📞 Appeler maintenant']), 5000);
}

function handlePostConfirm(text, raw) {
  if (/accueil|recommencer|autre/.test(text)) {
    leadData = { service: null, name: null, email: null, phone: null, date: null };
    fallbackCount = 0;
    state = CONV.BROWSING;
    botTypeThen('Bien sûr ! Comment puis-je vous aider ? 😊');
    setTimeout(showServiceQuickReplies, 2000);
    return;
  }
  if (/appeler|t.l.phone|appel/.test(text)) {
    botTypeThen('📞 Appelez-nous au **01 XX XX XX XX**\nNos conseillers sont disponibles du lundi au samedi, de 8h à 20h.');
    return;
  }
  botTypeThen('Votre demande a bien été enregistrée 😊 Un conseiller vous rappelle très vite !');
}

// --- Lead submission ---

function submitLead(data) {
  console.log('BrightNest lead captured:', data);
  // Production: fetch('/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
}

// --- Matching helpers ---

function normalizeText(input) {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function matchService(normalizedText) {
  for (const service of SERVICES) {
    for (const keyword of service.keywords) {
      const nk = keyword.normalize('NFD').replace(/[̀-ͯ]/g, '');
      if (normalizedText.includes(nk)) return service;
    }
  }
  return null;
}

function matchFAQ(raw) {
  for (const { pattern, key } of FAQ_PATTERNS) {
    if (pattern.test(raw)) return key;
  }
  return null;
}

// --- UI helpers ---

function botTypeThen(message, delay = 1600) {
  const messages = document.getElementById('messages');
  const typing = document.createElement('div');
  typing.className = 'bot response';
  typing.id = 'typing';
  typing.innerHTML = '<img src="bot-mini.png" class="avatar" alt=""/>' +
    '<span class="typing-dots"><span></span><span></span><span></span></span>';
  messages.appendChild(typing);
  scrollDown();

  setTimeout(() => {
    typing.remove();
    botMessage(message);
    const plain = message.replace(/\*\*/g, '').replace(/\n/g, ' ');
    if (plain.length < 120) textToSpeech(plain);
  }, delay);
}

function botMessage(text) {
  const messages = document.getElementById('messages');
  const div = document.createElement('div');
  div.className = 'bot response';
  div.innerHTML =
    '<img src="bot-mini.png" class="avatar" alt=""/>' +
    '<span>' + renderMarkdown(text) + '</span>';
  messages.appendChild(div);
  scrollDown();
}

function addUserMessage(text) {
  const messages = document.getElementById('messages');
  const div = document.createElement('div');
  div.className = 'user response';
  div.innerHTML =
    '<span>' + escapeHTML(text) + '</span>' +
    '<img src="user.png" class="avatar" alt="Vous"/>';
  messages.appendChild(div);
  scrollDown();
}

function showServiceQuickReplies() {
  showQuickReplies([
    ...SERVICES.map(s => s.label),
    '💬 Devis gratuit',
    '❓ FAQ',
  ]);
}

function showQuickReplies(options) {
  const container = document.getElementById('quick-replies');
  container.innerHTML = '';
  options.forEach(label => {
    const btn = document.createElement('button');
    btn.className = 'quick-reply-btn';
    btn.textContent = label;
    btn.addEventListener('click', () => {
      clearQuickReplies();
      processInput(label);
    });
    container.appendChild(btn);
  });
}

function clearQuickReplies() {
  document.getElementById('quick-replies').innerHTML = '';
}

function scrollDown() {
  const m = document.getElementById('messages');
  m.scrollTop = m.scrollHeight;
}

function renderMarkdown(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');
}

function escapeHTML(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
