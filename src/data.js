// Démo « Assistant prospects » : une seule appli, une config par agence (#zahra, #guyhoquet).
// Zahra Cadi Tazi : vrais biens publiés sur mon-bien.ma (déc. 2026).
// Guy Hoquet Casablanca : aucun bien visible publiquement, donc EXEMPLES clairement signalés.

const Y = (path) => `https://medias.yakeey.com/cdn-cgi/image/format=auto,width=800/${path}`;
const U = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=75`;

// deal: 'achat' | 'location' ; price en DH (total) ou DH/mois
const ZAHRA_LISTINGS = [
  { id: 'z1', deal: 'achat', type: 'Villa', title: 'Villa 5 ch.', area: 469, rooms: 5, zone: 'Sidi Maarouf', price: 7700000, image: Y('ci210487/image_432323969.jpeg') },
  { id: 'z2', deal: 'achat', type: 'Appartement', title: 'Appartement 3 ch.', area: 181, rooms: 3, zone: 'Casablanca Finance City', price: 4200000, image: Y('ca162683/image_164649106.jpeg') },
  { id: 'z3', deal: 'location', type: 'Appartement', title: 'Appartement 3 ch.', area: 185, rooms: 3, zone: 'Mers Sultan', price: 9800, image: Y('ca204262/image_416494629.jpeg') },
  { id: 'z4', deal: 'achat', type: 'Appartement', title: 'Appartement 2 ch.', area: 84, rooms: 2, zone: 'Sidi Maarouf', price: 1150000, image: Y('ca187035/image_263157727.jpeg') },
  { id: 'z5', deal: 'location', type: 'Bureau / local', title: 'Local commercial', area: 273, rooms: 0, zone: 'Casablanca Finance City', price: 34000, image: Y('ci186624/image_2139600.jpg') },
  { id: 'z6', deal: 'achat', type: 'Appartement', title: 'Appartement 3 ch.', area: 116, rooms: 3, zone: 'Nouaceur', price: 1270000, image: Y('na185882/image_449944139.jpg') },
  { id: 'z7', deal: 'achat', type: 'Appartement', title: 'Appartement 2 ch.', area: 65, rooms: 2, zone: 'Belvédère', price: 1170000, image: Y('ca117893/image_410641771.jpeg') },
  { id: 'z8', deal: 'achat', type: 'Appartement', title: 'Appartement 4 ch.', area: 273, rooms: 4, zone: 'Hôpitaux', price: 2050000, image: Y('ca107889/image_272433029.jpeg') },
  { id: 'z9', deal: 'achat', type: 'Appartement', title: 'Studio 1 ch.', area: 43, rooms: 1, zone: 'Hôpitaux', price: 1300000, image: Y('cs164404/image_338126969.jpeg') },
];

const GH_LISTINGS = [
  { id: 'g1', deal: 'achat', type: 'Appartement', title: 'Appartement 3 ch.', area: 140, rooms: 3, zone: 'Gauthier', price: 2600000, image: U('1600596542815-ffad4c1539a9'), sample: true },
  { id: 'g2', deal: 'achat', type: 'Villa', title: 'Villa 4 ch. avec jardin', area: 380, rooms: 4, zone: 'Californie', price: 6900000, image: U('1600585154340-be6161a56a0c'), sample: true },
  { id: 'g3', deal: 'location', type: 'Appartement', title: 'Appartement meublé 2 ch.', area: 95, rooms: 2, zone: 'Maârif', price: 11000, image: U('1502672260266-1c1ef2d93688'), sample: true },
  { id: 'g4', deal: 'achat', type: 'Appartement', title: 'Appartement 2 ch.', area: 88, rooms: 2, zone: 'Racine', price: 1450000, image: U('1560448204-e02f11c3d0e2'), sample: true },
  { id: 'g5', deal: 'location', type: 'Bureau / local', title: 'Plateau de bureaux', area: 210, rooms: 0, zone: 'Casablanca Finance City', price: 28000, image: U('1497366216548-37526070297c'), sample: true },
  { id: 'g6', deal: 'achat', type: 'Appartement', title: 'Appartement 4 ch. vue mer', area: 190, rooms: 4, zone: 'Ain Diab', price: 4300000, image: U('1512917774080-9991f1c4c750'), sample: true },
];

export const AGENCIES = {
  zahra: {
    slug: 'zahra',
    name: 'Zahra Cadi Tazi',
    short: 'Zahra',
    initials: 'ZC',
    whatsapp: '212675988454',
    owner: 'Zahra',               // à qui la fiche est transmise
    ownerLabel: 'à Zahra',
    portfolio: '120 biens',
    listings: ZAHRA_LISTINGS,
    listingsNote: 'Biens réels publiés par Zahra Cadi Tazi (mon-bien.ma).',
    zones: ['Sidi Maarouf', 'CFC / Anfa', 'Centre-ville', 'Autre quartier'],
    accent: '#8a3b52',
  },
  guyhoquet: {
    slug: 'guyhoquet',
    name: "Guy Hoquet l'Immobilier Casablanca",
    short: 'Guy Hoquet Casablanca',
    initials: 'GH',
    whatsapp: '212600606060',
    owner: 'le conseiller transaction',
    ownerLabel: 'au conseiller transaction',
    portfolio: '105 biens',
    listings: GH_LISTINGS,
    listingsNote: 'Exemples de biens : dans la vraie version, ce sont les biens de votre portefeuille.',
    zones: ['Gauthier / Maârif', 'Californie', 'Racine / Ain Diab', 'CFC / Anfa'],
    accent: '#0b5c8c',
  },
};

// Correspondance zone choisie -> quartiers des annonces
export const ZONE_MATCH = {
  'Sidi Maarouf': ['Sidi Maarouf', 'Nouaceur'],
  'CFC / Anfa': ['Casablanca Finance City', 'Anfa', 'Ain Diab'],
  'Centre-ville': ['Belvédère', 'Hôpitaux', 'Mers Sultan', 'Gauthier', 'Maârif'],
  'Gauthier / Maârif': ['Gauthier', 'Maârif'],
  'Californie': ['Californie'],
  'Racine / Ain Diab': ['Racine', 'Ain Diab'],
};

export const BUDGETS = {
  achat: [
    { label: 'Moins de 1,5 M DH', min: 0, max: 1500000 },
    { label: '1,5 à 3 M DH', min: 1500000, max: 3000000 },
    { label: '3 à 6 M DH', min: 3000000, max: 6000000 },
    { label: 'Plus de 6 M DH', min: 6000000, max: Infinity },
  ],
  location: [
    { label: 'Moins de 10 000 DH/mois', min: 0, max: 10000 },
    { label: '10 à 20 000 DH/mois', min: 10000, max: 20000 },
    { label: 'Plus de 20 000 DH/mois', min: 20000, max: Infinity },
  ],
};

export const fmtPrice = (l) =>
  l.deal === 'location'
    ? `${l.price.toLocaleString('fr-FR')} DH/mois`
    : l.price >= 1000000
      ? `${(l.price / 1000000).toLocaleString('fr-FR', { maximumFractionDigits: 2 })} M DH`
      : `${l.price.toLocaleString('fr-FR')} DH`;

// Prospects d'exemple déjà dans le tableau (fictifs, signalés comme tels dans l'interface)
export const SAMPLE_LEADS = [
  { name: 'Karim', projet: 'Acheter', type: 'Appartement', zone: 'Centre-ville', budget: '1,5 à 3 M DH', delai: 'Dans 3 mois', score: 'Tiède', status: 'Visite prévue', when: 'Hier 21:47' },
  { name: 'Nadia', projet: 'Louer', type: 'Appartement', zone: 'CFC / Anfa', budget: '10 à 20 000 DH/mois', delai: 'Dès que possible', score: 'Chaud', status: 'À rappeler', when: "Aujourd'hui 08:12" },
  { name: 'Mehdi', projet: 'Vendre', type: 'Villa', zone: 'Autre quartier', budget: '—', delai: 'Je me renseigne', score: 'Froid', status: 'Relance J+3', when: 'Lun. 18:05' },
];
