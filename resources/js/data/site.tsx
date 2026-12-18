export const TEL = '+22374977261';
export const TEL_AFFICHE = '+223 74 97 72 61';
export const EMAIL = 'artberttraore@gmail.com';

export const categories = ['Tous', 'Homme', 'Femme', 'Accessoires', 'Tissus et matériel'] as const;
export type Categorie = (typeof categories)[number];

export type Produit = {
  ref: string;
  nom: string;
  prix: string;
  tailles?: string;
  img: string;
  categorie: Exclude<Categorie, 'Tous'>;
};

export const produits: Produit[] = [
  { ref: 'BOG-001', nom: 'Boubou Bogolan Classique', prix: '35 000 FCFA', tailles: 'M, L, XL, XXL', img: 'boubou.jpg', categorie: 'Homme' },
  { ref: 'BOG-002', nom: 'Robe Traditionnelle', prix: '30 000 FCFA', tailles: 'S, M, L, XL', img: 'robe.jpg', categorie: 'Femme' },
  { ref: 'BOG-003', nom: 'Chemise Bogolan', prix: '25 000 FCFA', tailles: 'M, L, XL', img: 'chemise.jpg', categorie: 'Homme' },
  { ref: 'BOG-004', nom: 'Ensemble Moderne', prix: '40 000 FCFA', tailles: 'S, M, L, XL', img: 'ensemble.jpg', categorie: 'Femme' },
  { ref: 'BOG-005', nom: 'Sac en Bogolan', prix: '15 000 FCFA', img: 'sac.jpg', categorie: 'Accessoires' },
  { ref: 'BOG-006', nom: 'Bogolan au mètre', prix: '5 000 FCFA / mètre', img: 'tissu-metre.jpg', categorie: 'Tissus et matériel' },
];

export const etapes = [
  'Je choisis un modèle',
  `J'appelle le ${TEL_AFFICHE}`,
  'Je donne la référence et ma taille',
  'Nous convenons du paiement et de la livraison',
];

export const menu = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Collection', href: '#collection' },
  { label: 'Notre histoire', href: '#histoire' },
  { label: 'Comment commander', href: '#commander' },
  { label: 'Infos pratiques', href: '#infos' },
  { label: 'Contact', href: '#contact' },
];