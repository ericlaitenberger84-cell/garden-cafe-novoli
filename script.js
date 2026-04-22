/* ============ Garden Café — i18n + interactions ============ */

const translations = {
  it: {
    'nav.about': 'Il Locale',
    'nav.sala': 'La Sala',
    'nav.garden': 'Giardino',
    'nav.menu': 'Menu',
    'nav.drinks': 'Drinks',
    'nav.gallery': 'Gallery',
    'nav.contact': 'Contatti',

    'hero.eyebrow': 'Novoli · Puglia',
    'hero.tagline': 'Lounge bar · Food · Aperitivo',
    'hero.cta1': 'Scopri il menu',
    'hero.cta2': 'Prenota un tavolo',
    'hero.scroll': 'scorri',

    'about.eyebrow': 'Il Locale',
    'about.title': 'Un angolo di Puglia<br/>tra palme e profumi',
    'about.p1': "Nel cuore di Novoli, il Garden Café è il punto d'incontro per la colazione, la pausa pranzo e l'aperitivo. Bancone elegante, distillati selezionati, pasticceria fresca ogni mattina e un giardino tra le palme che profuma di Salento.",
    'about.p2': 'Dalla mattina fino a sera tardi, tra un caffè, una puccia salentina e un cocktail firmato dal nostro bartender.',
    'about.tag1': 'Caffetteria',
    'about.tag2': 'Cucina veloce',
    'about.tag3': 'Aperitivo',
    'about.tag4': 'Cocktail bar',

    'sala.eyebrow': 'La Sala',
    'sala.title': 'Eleganza<br/>dietro al vetro',
    'sala.p1': "Una sala luminosa, separé floreali in metallo e grandi vetrate che lasciano entrare la luce del Salento. Lo spazio ideale per un pranzo di lavoro, un aperitivo tranquillo o una cena tra amici.",
    'sala.p2': "Raffinatezza, comfort e un'atmosfera che invita a prendersi il proprio tempo.",

    'garden.eyebrow': 'Il Giardino',
    'garden.title': 'Sotto le palme,<br/>il tempo rallenta',
    'garden.p1': "Divani lounge, ombrelloni, una fontana di pietra e il fruscio delle palme: il nostro giardino è il modo migliore di vivere l'aperitivo salentino, lontano dal caos.",
    'garden.p2': 'Perfetto per un pranzo veloce al sole, un caffè pomeridiano o un cocktail al tramonto.',

    'menu.eyebrow': 'La Carta',
    'menu.title': 'Food',
    'menu.sub': 'Piadine, puccia salentina, baguette e sandwich special grill. Tutto servito con il sapore della tradizione del Salento.',
    'menu.special': 'special grill',
    'menu.cover': 'Coperto',

    'drinks.eyebrow': 'La Carta',
    'drinks.title': 'Drinks & Vini',
    'drinks.sub': 'Classici internazionali, signature cocktail e una selezione di etichette pugliesi.',
    'drinks.analcolico': 'Cocktail analcolico',
    'drinks.rosati': 'Vini Rosati',
    'drinks.bianchi': 'Vini Bianchi',
    'drinks.rossi': 'Vini Rossi',

    'gallery.eyebrow': 'Atmosfera',
    'gallery.title': 'Gallery',

    'contact.eyebrow': 'Contatti',
    'contact.title': 'Vieni a trovarci',
    'contact.p1': 'Siamo a Novoli, in provincia di Lecce. Prenota un tavolo o passa a salutarci.',
    'contact.address': 'Indirizzo',
    'contact.phone': 'Telefono',
    'contact.hours': 'Orari',
    'contact.hoursValue': 'Lun–Dom · 07:00 – 00:00',
    'contact.cta': 'Prenota ora',

    'reserve.eyebrow': 'Prenotazione',
    'reserve.title': 'Prenota il tuo tavolo',
    'reserve.sub': 'Compila il modulo: riceveremo la tua richiesta via email e ti confermeremo il prima possibile.',
    'reserve.name': 'Nome e cognome *',
    'reserve.phone': 'Telefono',
    'reserve.people': 'Persone',
    'reserve.date': 'Data *',
    'reserve.time': 'Orario *',
    'reserve.notes': 'Note (allergie, occasioni, richieste speciali)',
    'reserve.cta': 'Conferma prenotazione',

    'footer.rights': 'Tutti i diritti riservati.'
  },

  en: {
    'nav.about': 'The Venue',
    'nav.sala': 'The Lounge',
    'nav.garden': 'Garden',
    'nav.menu': 'Menu',
    'nav.drinks': 'Drinks',
    'nav.gallery': 'Gallery',
    'nav.contact': 'Contact',

    'hero.eyebrow': 'Novoli · Apulia',
    'hero.tagline': 'Lounge bar · Food · Aperitivo',
    'hero.cta1': 'View the menu',
    'hero.cta2': 'Book a table',
    'hero.scroll': 'scroll',

    'about.eyebrow': 'The Venue',
    'about.title': 'A corner of Apulia<br/>among palms and scents',
    'about.p1': 'In the heart of Novoli, Garden Café is the meeting point for breakfast, lunch break and aperitivo. An elegant counter, selected spirits, fresh pastries every morning and a garden under palm trees that smells like Salento.',
    'about.p2': 'From morning until late night — between a coffee, a Salento-style puccia and a signature cocktail from our bartender.',
    'about.tag1': 'Coffee shop',
    'about.tag2': 'Quick bites',
    'about.tag3': 'Aperitivo',
    'about.tag4': 'Cocktail bar',

    'sala.eyebrow': 'The Lounge',
    'sala.title': 'Elegance<br/>behind the glass',
    'sala.p1': 'A bright dining room, floral metal dividers and large windows that welcome the Salento light. The ideal space for a business lunch, a quiet aperitivo or a dinner with friends.',
    'sala.p2': 'Refinement, comfort and an atmosphere that invites you to take your time.',

    'garden.eyebrow': 'The Garden',
    'garden.title': 'Under the palms,<br/>time slows down',
    'garden.p1': 'Lounge sofas, parasols, a stone fountain and the rustle of palms: our garden is the best way to live the Salento aperitivo, away from the noise.',
    'garden.p2': 'Perfect for a quick lunch in the sun, an afternoon coffee or a sunset cocktail.',

    'menu.eyebrow': 'The List',
    'menu.title': 'Food',
    'menu.sub': 'Piadine, Salento puccia, baguettes and sandwich special grill. All served with the flavours of Salento tradition.',
    'menu.special': 'special grill',
    'menu.cover': 'Cover charge',

    'drinks.eyebrow': 'The List',
    'drinks.title': 'Drinks & Wines',
    'drinks.sub': 'International classics, signature cocktails and a curated selection of Apulian labels.',
    'drinks.analcolico': 'Non-alcoholic cocktail',
    'drinks.rosati': 'Rosé Wines',
    'drinks.bianchi': 'White Wines',
    'drinks.rossi': 'Red Wines',

    'gallery.eyebrow': 'Atmosphere',
    'gallery.title': 'Gallery',

    'contact.eyebrow': 'Contact',
    'contact.title': 'Come and visit us',
    'contact.p1': 'We are in Novoli, in the province of Lecce. Book a table or drop by to say hi.',
    'contact.address': 'Address',
    'contact.phone': 'Phone',
    'contact.hours': 'Hours',
    'contact.hoursValue': 'Mon–Sun · 7:00 am – 12:00 am',
    'contact.cta': 'Book now',

    'reserve.eyebrow': 'Reservation',
    'reserve.title': 'Book your table',
    'reserve.sub': 'Fill out the form: we will receive your request by email and confirm as soon as possible.',
    'reserve.name': 'Full name *',
    'reserve.phone': 'Phone',
    'reserve.people': 'Guests',
    'reserve.date': 'Date *',
    'reserve.time': 'Time *',
    'reserve.notes': 'Notes (allergies, occasion, special requests)',
    'reserve.cta': 'Confirm reservation',

    'footer.rights': 'All rights reserved.'
  },

  fr: {
    'nav.about': 'Le Lieu',
    'nav.sala': 'La Salle',
    'nav.garden': 'Jardin',
    'nav.menu': 'Menu',
    'nav.drinks': 'Boissons',
    'nav.gallery': 'Galerie',
    'nav.contact': 'Contact',

    'hero.eyebrow': 'Novoli · Pouilles',
    'hero.tagline': 'Lounge bar · Restauration · Apéritif',
    'hero.cta1': 'Voir le menu',
    'hero.cta2': 'Réserver une table',
    'hero.scroll': 'défiler',

    'about.eyebrow': 'Le Lieu',
    'about.title': 'Un coin des Pouilles<br/>entre palmiers et parfums',
    'about.p1': "Au cœur de Novoli, le Garden Café est le point de rencontre pour le petit-déjeuner, la pause déjeuner et l'apéritif. Un bar élégant, des spiritueux sélectionnés, des pâtisseries fraîches chaque matin et un jardin entre les palmiers qui sent le Salento.",
    'about.p2': "Du matin jusqu'à tard le soir, entre un café, une puccia salentine et un cocktail signé par notre bartender.",
    'about.tag1': 'Caféteria',
    'about.tag2': 'Cuisine rapide',
    'about.tag3': 'Apéritif',
    'about.tag4': 'Cocktail bar',

    'sala.eyebrow': 'La Salle',
    'sala.title': 'Élégance<br/>derrière la vitre',
    'sala.p1': "Une salle lumineuse, des séparations florales en métal et de grandes baies vitrées qui laissent entrer la lumière du Salento. L'espace idéal pour un déjeuner d'affaires, un apéritif tranquille ou un dîner entre amis.",
    'sala.p2': "Raffinement, confort et une atmosphère qui invite à prendre son temps.",

    'garden.eyebrow': 'Le Jardin',
    'garden.title': 'Sous les palmiers,<br/>le temps ralentit',
    'garden.p1': "Canapés lounge, parasols, une fontaine en pierre et le bruissement des palmiers : notre jardin est la meilleure façon de vivre l'apéritif salentin, loin du bruit.",
    'garden.p2': 'Parfait pour un déjeuner rapide au soleil, un café de l\'après-midi ou un cocktail au coucher du soleil.',

    'menu.eyebrow': 'La Carte',
    'menu.title': 'Cuisine',
    'menu.sub': 'Piadines, puccia salentine, baguettes et sandwichs grill. Tout servi avec les saveurs de la tradition du Salento.',
    'menu.special': 'special grill',
    'menu.cover': 'Couvert',

    'drinks.eyebrow': 'La Carte',
    'drinks.title': 'Boissons & Vins',
    'drinks.sub': 'Classiques internationaux, cocktails signature et une sélection d\'étiquettes des Pouilles.',
    'drinks.analcolico': 'Cocktail sans alcool',
    'drinks.rosati': 'Vins Rosés',
    'drinks.bianchi': 'Vins Blancs',
    'drinks.rossi': 'Vins Rouges',

    'gallery.eyebrow': 'Ambiance',
    'gallery.title': 'Galerie',

    'contact.eyebrow': 'Contact',
    'contact.title': 'Venez nous voir',
    'contact.p1': 'Nous sommes à Novoli, dans la province de Lecce. Réservez une table ou passez nous dire bonjour.',
    'contact.address': 'Adresse',
    'contact.phone': 'Téléphone',
    'contact.hours': 'Horaires',
    'contact.hoursValue': 'Lun–Dim · 07h00 – 00h00',
    'contact.cta': 'Réserver',

    'reserve.eyebrow': 'Réservation',
    'reserve.title': 'Réservez votre table',
    'reserve.sub': 'Remplissez le formulaire : nous recevrons votre demande par email et confirmerons dès que possible.',
    'reserve.name': 'Nom et prénom *',
    'reserve.phone': 'Téléphone',
    'reserve.people': 'Personnes',
    'reserve.date': 'Date *',
    'reserve.time': 'Heure *',
    'reserve.notes': 'Notes (allergies, occasions, demandes spéciales)',
    'reserve.cta': 'Confirmer la réservation',

    'footer.rights': 'Tous droits réservés.'
  }
};

function setLang(lang) {
  const dict = translations[lang];
  if (!dict) return;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.innerHTML = dict[key];
  });
  document.querySelectorAll('.nav__lang button').forEach(b => {
    b.classList.toggle('is-active', b.dataset.lang === lang);
  });
  try { localStorage.setItem('gc-lang', lang); } catch (_) {}
}

document.querySelectorAll('.nav__lang button').forEach(btn => {
  btn.addEventListener('click', () => setLang(btn.dataset.lang));
});

let saved = 'it';
try { saved = localStorage.getItem('gc-lang') || 'it'; } catch (_) {}
setLang(saved);

// Mobile nav toggle
const toggle = document.querySelector('.nav__toggle');
const links  = document.querySelector('.nav__links');
toggle?.addEventListener('click', () => links.classList.toggle('is-open'));
links?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('is-open')));

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Reservation form
const reserveForm = document.getElementById('reserveForm');
const reserveStatus = document.getElementById('reserveStatus');

const statusMsg = {
  it: {
    sending: 'Invio in corso…',
    ok: 'Prenotazione ricevuta! Ti contatteremo a breve per la conferma.',
    err: 'Ops, qualcosa è andato storto. Riprova o chiamaci al +39 329 386 1483.'
  },
  en: {
    sending: 'Sending…',
    ok: 'Reservation received! We will contact you shortly to confirm.',
    err: 'Oops, something went wrong. Please retry or call +39 329 386 1483.'
  },
  fr: {
    sending: 'Envoi en cours…',
    ok: 'Réservation reçue ! Nous vous contacterons pour confirmer.',
    err: 'Oups, une erreur est survenue. Réessayez ou appelez le +39 329 386 1483.'
  }
};

function currentLang() {
  return document.documentElement.lang in statusMsg ? document.documentElement.lang : 'it';
}

reserveForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const msg = statusMsg[currentLang()];
  const fd = new FormData(reserveForm);
  const data = Object.fromEntries(fd.entries());

  reserveStatus.className = 'reserve__status';
  reserveStatus.textContent = msg.sending;

  try {
    const res = await fetch('/api/reserve', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const json = await res.json();
    if (!res.ok || !json.ok) throw new Error(json.error || 'fail');
    reserveStatus.textContent = msg.ok + ` (#${json.id})`;
    reserveStatus.classList.add('is-success');
    reserveForm.reset();
    document.getElementById('r-persone').value = 2;
  } catch (err) {
    reserveStatus.textContent = msg.err;
    reserveStatus.classList.add('is-error');
    console.error(err);
  }
});

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = 1;
      e.target.style.transform = 'translateY(0)';
      io.unobserve(e.target);
    }
  });
}, { threshold: .12 });

document.querySelectorAll('.section > .container > *, .hero__content > *').forEach(el => {
  el.style.opacity = 0;
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity .8s ease, transform .8s ease';
  io.observe(el);
});
