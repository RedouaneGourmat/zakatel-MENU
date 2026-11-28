import type { Product } from '@/types/menu'

const rawProducts: Product[] = [
  // ==========================================
  // PIZZAS (-- Taille moyenne --)
  // ==========================================
  {
    id: 'pizza-margarita',
    name: 'Pizza Margarita',
    categoryId: 'pizza',
    price: 75,
    currency: 'DH',
    section: 'restaurant',
    badge: 'Classique',
    isVegetarian: true,
    isPopular: true,
    image: '/images/dishes/pizza_margherita.webp',
    description: 'Pâte artisanale fine, sauce tomate cuisinée maison, mozzarella fior di latte fondante et basilic frais.',
    ingredients: ['Pâte', 'Sauce tomate', 'Mozzarella']
  },
  {
    id: 'pizza-viande-hachee',
    name: 'Pizza Viande Hachée',
    categoryId: 'pizza',
    price: 85,
    currency: 'DH',
    section: 'restaurant',
    badge: 'Populaire',
    isPopular: true,
    image: '/images/dishes/pizza_margherita.webp',
    description: 'Pâte artisanale, sauce tomate maison, viande hachée fraîche assaisonnée, champignons sautés.',
    ingredients: ['Pâte', 'Sauce tomate', 'Viande hachée', 'Champignons']
  },
  {
    id: 'pizza-norvegienne',
    name: 'Pizza Norvégienne',
    categoryId: 'pizza',
    price: 99,
    currency: 'DH',
    section: 'restaurant',
    badge: 'Chef Special',
    image: '/images/dishes/saumon_grille.webp',
    description: 'Câpres, ciboulette fraîche ciselée, saumon fumé de Norvège, base crème végétale onctueuse.',
    ingredients: ['Câpre', 'Ciboulette', 'Saumon fumé', 'Crème végétale']
  },
  {
    id: 'pizza-veneses',
    name: 'Pizza Veneses',
    categoryId: 'pizza',
    price: 80,
    currency: 'DH',
    section: 'restaurant',
    image: '/images/dishes/pizza_margherita.webp',
    description: 'Pâte croustillante, sauce tomate, blanc de poulet mariné et jeunes pousses d’épinards frais.',
    ingredients: ['Pâte', 'Sauce tomate', 'Blanc de poulet', 'Épinards']
  },
  {
    id: 'pizza-4-fromages',
    name: 'Pizza 4 Fromages',
    categoryId: 'pizza',
    price: 85,
    currency: 'DH',
    section: 'restaurant',
    isVegetarian: true,
    image: '/images/dishes/pizza_margherita.webp',
    description: 'Quatuor gourmand : mozzarella fondante, gorgonzola au goût affirmé, fontale crémeuse et emmental doré.',
    ingredients: ['Mozzarella', 'Gorgonzola', 'Fontale', 'Emmental']
  },
  {
    id: 'pizza-fruits-de-mer',
    name: 'Pizza Fruits De Mer',
    categoryId: 'pizza',
    price: 95,
    currency: 'DH',
    section: 'restaurant',
    badge: 'Coup de Cœur',
    image: '/images/dishes/pizza_margherita.webp',
    description: 'Généreusement garnie de crevettes roses, calamars tendres et champignons de Paris au parfum iodé.',
    ingredients: ['Crevettes', 'Calamars', 'Champignons de Paris']
  },
  {
    id: 'pizza-charcuterie',
    name: 'Pizza Charcuterie',
    categoryId: 'pizza',
    price: 80,
    currency: 'DH',
    section: 'restaurant',
    image: '/images/dishes/pizza_margherita.webp',
    description: 'Pour les amateurs de charcuterie : chorizo savoureux, salami fumé et jambon de dinde fumé.',
    ingredients: ['Chorizo', 'Salami fumé', 'Jambon de dinde fumé']
  },
  {
    id: 'pizza-vegetarienne',
    name: 'Pizza Végétarienne',
    categoryId: 'pizza',
    price: 85,
    currency: 'DH',
    section: 'restaurant',
    isVegetarian: true,
    image: '/images/dishes/pizza_margherita.webp',
    description: 'Ail doré, courgettes fondantes, trio de poivrons jaunes, verts et rouges, tomates cerises, aubergines et olives noires.',
    ingredients: ['Ail', 'Courgettes', 'Poivrons', 'Tomates cerises', 'Aubergines', 'Olives noires']
  },
  {
    id: 'pizza-4-saisons',
    name: 'Pizza 4 Saisons',
    categoryId: 'pizza',
    price: 95,
    currency: 'DH',
    section: 'restaurant',
    isPopular: true,
    image: '/images/dishes/pizza_margherita.webp',
    description: 'Composition riche : maïs doux, viande hachée, blanc de poulet, olives noires, crevettes fraîches, calamars et poivron vert.',
    ingredients: ['Maïs', 'Viande hachée', 'Poulet', 'Olives', 'Crevettes', 'Calamars', 'Poivron vert']
  },
  {
    id: 'pizza-napoli',
    name: 'Pizza Napoli',
    categoryId: 'pizza',
    price: 85,
    currency: 'DH',
    section: 'restaurant',
    image: '/images/dishes/pizza_margherita.webp',
    description: 'Anchois salés traditionnels, pointe d’ail, thym sauvage, origan parfumé, basilic frais et olives noires.',
    ingredients: ['Anchois salés', 'Ail', 'Thym', 'Origan', 'Basilic frais', 'Olives noires']
  },
  {
    id: 'pizza-mexicaine',
    name: 'Pizza Mexicaine',
    categoryId: 'pizza',
    price: 90,
    currency: 'DH',
    section: 'restaurant',
    isSpicy: true,
    image: '/images/dishes/pizza_margherita.webp',
    description: 'Maïs croquant, viande hachée pur bœuf parfumée aux épices, champignons et fromage fondant.',
    ingredients: ['Maïs', 'Viande hachée', 'Champignons']
  },
  {
    id: 'pizza-thon',
    name: 'Pizza Thon',
    categoryId: 'pizza',
    price: 80,
    currency: 'DH',
    section: 'restaurant',
    image: '/images/dishes/pizza_margherita.webp',
    description: 'Sauce tomate mijotée, thon émietté de qualité, olives noires et fines lamelles d’oignon doré.',
    ingredients: ['Sauce tomate', 'Thon', 'Olives noires', 'Oignon']
  },

  // ==========================================
  // LES TAJINES
  // ==========================================
  {
    id: 'tajine-vh-300g',
    name: 'Tajine De Viande Hachée (300g)',
    categoryId: 'tajines',
    subGroup: 'Petits',
    price: 60,
    currency: 'DH',
    section: 'restaurant',
    badge: '300g',
    image: '/images/dishes/tajine_veau.webp',
    description: 'Kefta de bœuf fraîchement préparée, mijotée en sauce tomate aux herbes fraîches et épices du terroir.',
    ingredients: ['Viande hachée 300g', 'Sauce tomate', 'Épices marocaines']
  },
  {
    id: 'tajine-poulet-frites-olives',
    name: 'Tajine De Poulet Frites-Olives',
    categoryId: 'tajines',
    subGroup: 'Petits',
    price: 65,
    currency: 'DH',
    section: 'restaurant',
    isPopular: true,
    image: '/images/dishes/tajine_poulet.webp',
    description: 'Morceaux de poulet tendres et dorés, sauce onctueuse au citron confit, frites dorées et olives violettes.',
    ingredients: ['Poulet', 'Frites', 'Olives', 'Citron confit']
  },
  {
    id: 'tajine-viande-legumes',
    name: 'Tajine De Viande Aux Légumes',
    categoryId: 'tajines',
    subGroup: 'Petits',
    price: 90,
    currency: 'DH',
    section: 'restaurant',
    image: '/images/dishes/tajine_veau.webp',
    description: 'Viande mijotée fondante accompagnée d’un panaché de légumes frais du marché de saison.',
    ingredients: ['Viande', 'Légumes de saison', 'Sauce mijotée']
  },
  {
    id: 'tajine-viande-pruneaux',
    name: 'Tajine De Viande Aux Pruneaux',
    categoryId: 'tajines',
    subGroup: 'Petits',
    price: 95,
    currency: 'DH',
    section: 'restaurant',
    badge: 'Coup de Cœur',
    isPopular: true,
    image: '/images/dishes/tajine_veau.webp',
    description: 'Viande mijotée au safran et cannelle, pruneaux caramélisés fondants et amandes croquantes dorées.',
    ingredients: ['Viande tendre', 'Pruneaux caramélisés', 'Amandes dorées']
  },
  {
    id: 'tajine-vh-500g',
    name: 'Tajine De Viande Hachée (500g)',
    categoryId: 'tajines',
    subGroup: 'Grands',
    price: 100,
    currency: 'DH',
    section: 'restaurant',
    badge: '500g',
    image: '/images/dishes/tajine_veau.webp',
    description: 'Grand tajine généreux de 500g de kefta de bœuf mijotée en sauce tomate épicée.',
    ingredients: ['Viande hachée 500g', 'Sauce tomate cuisinée']
  },
  {
    id: 'tajine-poulet-entier',
    name: 'Tajine De Poulet Entier Frites-Olives',
    categoryId: 'tajines',
    subGroup: 'Grands',
    price: 140,
    currency: 'DH',
    section: 'restaurant',
    badge: 'Poulet Entier',
    image: '/images/dishes/tajine_poulet.webp',
    description: 'Un poulet fermier entier mijoté à la perfection dans sa sauce au safran, accompagné de frites et olives.',
    ingredients: ['Poulet entier', 'Frites maison', 'Olives', 'Dagmira']
  },
  {
    id: 'tajine-viande-legumes-grand',
    name: 'Tajine De Viande Aux Légumes (0.700g)',
    categoryId: 'tajines',
    subGroup: 'Grands',
    price: 170,
    currency: 'DH',
    section: 'restaurant',
    badge: '700g',
    image: '/images/dishes/tajine_veau.webp',
    description: 'Grand tajine royal pour la table, 700g de viande savoureuse garnie de carottes, petits pois, courgettes et pommes de terre.',
    ingredients: ['Viande 700g', 'Légumes du marché', 'Sauce onctueuse']
  },
  {
    id: 'tajine-viande-pruneaux-grand',
    name: 'Tajine De Viande Aux Pruneaux (0.700g)',
    categoryId: 'tajines',
    subGroup: 'Grands',
    price: 190,
    currency: 'DH',
    section: 'restaurant',
    badge: '700g Royal',
    image: '/images/dishes/tajine_veau.webp',
    description: 'Tajine royal 700g de viande tendre et fondante, pruneaux confits au miel et amandes effilées.',
    ingredients: ['Viande 700g', 'Pruneaux confits', 'Amandes dorées', 'Graines de sésame']
  },
  {
    id: 'tajine-couscous',
    name: 'Couscous Traditionnel',
    categoryId: 'tajines',
    subGroup: 'Spécialités',
    price: 90,
    currency: 'DH',
    section: 'restaurant',
    badge: 'Chaque Vendredi',
    isPopular: true,
    image: '/images/dishes/tajine_veau.webp',
    description: 'Le grand classique du vendredi : semoule fine cuite à la vapeur, viandes tendres, sept légumes et bouillon parfumé.',
    ingredients: ['Semoule fine', 'Viandes sélectionnées', 'Sept légumes', 'Pois chiches']
  },

  // ==========================================
  // GRILLADES (au Kg)
  // ==========================================
  {
    id: 'grill-viande-hachee',
    name: 'Viande Hachée au Kg',
    categoryId: 'grillades',
    price: 190,
    currency: 'DH',
    section: 'restaurant',
    badge: 'Au Kg',
    image: '/images/dishes/grillade_mixte.webp',
    description: 'Kefta de bœuf fraîchement hachée et assaisonnée de persil, oignons et épices marocaines, grillée au feu de braise.',
    ingredients: ['Viande hachée fraîche', 'Épices', 'Persil', 'Oignons']
  },
  {
    id: 'grill-brochettes',
    name: 'Brochettes De Viande au Kg',
    categoryId: 'grillades',
    price: 210,
    currency: 'DH',
    section: 'restaurant',
    badge: 'Au Kg',
    isPopular: true,
    image: '/images/dishes/grillade_mixte.webp',
    description: 'Morceaux de viande de bœuf tendre minutieusement marinés et grillés sur pique au charbon de bois.',
    ingredients: ['Bœuf tendre mariné', 'Épices du chef']
  },
  {
    id: 'grill-cotelettes',
    name: 'Côtelettes d’Agneau au Kg',
    categoryId: 'grillades',
    price: 200,
    currency: 'DH',
    section: 'restaurant',
    badge: 'Au Kg',
    isPopular: true,
    image: '/images/dishes/grillade_mixte.webp',
    description: 'Côtelettes d’agneau fraîches et savoureuses, assaisonnées au sel et cumin et grillées bien croustillantes.',
    ingredients: ['Côtelettes d’agneau', 'Sel', 'Cumin']
  },
  {
    id: 'grill-merguez',
    name: 'Merguez au Kg',
    categoryId: 'grillades',
    price: 140,
    currency: 'DH',
    section: 'restaurant',
    badge: 'Au Kg',
    isSpicy: true,
    image: '/images/dishes/grillade_mixte.webp',
    description: 'Merguez artisanales fraîches, relevées avec piment doux, harissa et coriandre.',
    ingredients: ['Merguez artisanale', 'Épices']
  },
  {
    id: 'grill-foie',
    name: 'Foie De Mouton au Kg',
    categoryId: 'grillades',
    price: 230,
    currency: 'DH',
    section: 'restaurant',
    badge: 'Au Kg',
    image: '/images/dishes/grillade_mixte.webp',
    description: 'Foie de mouton frais coupé et grillé à point, parfumé au cumin et paprika.',
    ingredients: ['Foie de mouton frais', 'Cumin', 'Sel']
  },
  {
    id: 'grill-dinde',
    name: 'Dinde au Kg',
    categoryId: 'grillades',
    price: 120,
    currency: 'DH',
    section: 'restaurant',
    badge: 'Au Kg',
    image: '/images/dishes/grillade_mixte.webp',
    description: 'Filets de dinde frais, légers et tendres, marinés aux herbes et grillés minute.',
    ingredients: ['Filet de dinde', 'Marinade maison']
  },

  // ==========================================
  // LES PLATS
  // ==========================================
  {
    id: 'plat-emince-dinde',
    name: 'Émincé de Dinde',
    categoryId: 'plats',
    price: 85,
    currency: 'DH',
    section: 'restaurant',
    image: '/images/dishes/grillade_mixte.webp',
    description: 'Escalope de dinde coupée en fines lamelles sautées, nappée d’une délicieuse crème blanche aux champignons de Paris.',
    ingredients: ['Escalope de dinde', 'Crème blanche', 'Champignons']
  },
  {
    id: 'plat-mixte-grille',
    name: 'Mixte Grillé',
    categoryId: 'plats',
    price: 110,
    currency: 'DH',
    section: 'restaurant',
    badge: 'Gourmand',
    isPopular: true,
    image: '/images/dishes/grillade_mixte.webp',
    description: 'Assortiments généreux de viandes sélectionnées grillées à point, servies avec accompagnement.',
    ingredients: ['Assortiments de viandes grillées']
  },
  {
    id: 'plat-florentine',
    name: 'Escalope à La Florentine',
    categoryId: 'plats',
    price: 90,
    currency: 'DH',
    section: 'restaurant',
    image: '/images/dishes/grillade_mixte.webp',
    description: 'Escalope de dinde panée croustillante, jambon de bœuf fumé savoureux, gratinée au four avec fromage fondant.',
    ingredients: ['Escalope panée', 'Jambon de bœuf fumé', 'Fromage gratiné']
  },
  {
    id: 'plat-chef-viande',
    name: 'Escalope Du Chef Viande',
    categoryId: 'plats',
    price: 95,
    currency: 'DH',
    section: 'restaurant',
    badge: 'Spécialité Chef',
    isPopular: true,
    image: '/images/dishes/grillade_mixte.webp',
    description: 'Steak de viande tendre cuit selon votre convenance, nappé d’une riche sauce crème aux champignons et gorgonzola crémeux.',
    ingredients: ['Steak de viande', 'Crème champignon', 'Gorgonzola']
  },

  // ==========================================
  // PÂTES
  // ==========================================
  {
    id: 'pate-spaghetti-bolognaise',
    name: 'Spaghetti Bolognaises',
    categoryId: 'pates',
    price: 50,
    currency: 'DH',
    section: 'restaurant',
    isPopular: true,
    image: '/images/dishes/spaghetti_bolognaise.webp',
    description: 'Spaghetti al dente, généreuse sauce rouge cuisinée à la viande hachée fraîche et pointe de ricotta fraîche.',
    ingredients: ['Pâtes', 'Viande hachée', 'Sauce rouge', 'Ricotta']
  },
  {
    id: 'pate-penne-scampi',
    name: 'Penné Scampi Sauce Blanche',
    categoryId: 'pates',
    price: 60,
    currency: 'DH',
    section: 'restaurant',
    badge: 'Fruits de Mer',
    image: '/images/dishes/spaghetti_bolognaise.webp',
    description: 'Penné, courgettes sautées, crevettes, basilic, crème végétale onctueuse, épinards frais et champignons de Paris.',
    ingredients: ['Penné', 'Courgettes', 'Crevettes', 'Basilic', 'Crème végétale', 'Épinards', 'Champignons de Paris']
  },
  {
    id: 'pate-tagliatelles-chef',
    name: 'Tagliatelles Du Chef',
    categoryId: 'pates',
    price: 65,
    currency: 'DH',
    section: 'restaurant',
    badge: 'Recette Chef',
    image: '/images/dishes/spaghetti_bolognaise.webp',
    description: 'Pâtes tagliatelles, chorizo, salami, jambon de dinde fumé, crème végétale, pousses d’épinards et champignons de Paris.',
    ingredients: ['Tagliatelles', 'Chorizo', 'Salami', 'Jambon de dinde fumé', 'Crème végétale', 'Épinards', 'Champignons']
  },
  {
    id: 'pate-linguini-poulet',
    name: 'Linguini Poulet Champignons',
    categoryId: 'pates',
    price: 75,
    currency: 'DH',
    section: 'restaurant',
    image: '/images/dishes/spaghetti_bolognaise.webp',
    description: 'Linguini soyeuses, dinde dorée, sauce blanche veloutée et ricotta fondante.',
    ingredients: ['Pâtes linguini', 'Dinde', 'Sauce blanche', 'Ricotta']
  },
  {
    id: 'pate-lasagne-viande',
    name: 'Lasagne Viande Hachée',
    categoryId: 'pates',
    price: 55,
    currency: 'DH',
    section: 'restaurant',
    isPopular: true,
    image: '/images/dishes/spaghetti_bolognaise.webp',
    description: 'Pâtes en couches garnies de viande hachée mijotée, sauce béchamel maison, gratinées au four au fromage.',
    ingredients: ['Pâtes lasagne', 'Viande hachée', 'Gratinées au four', 'Fromage']
  },
  {
    id: 'pate-lasagne-fruits-mer',
    name: 'Lasagne Fruits De Mer',
    categoryId: 'pates',
    price: 60,
    currency: 'DH',
    section: 'restaurant',
    badge: 'Saveurs Marines',
    image: '/images/dishes/spaghetti_bolognaise.webp',
    description: 'Feuillets de pâtes fraîches et mélange de fruits de mer savoureux, nappés de béchamel et gratinés au four.',
    ingredients: ['Pâtes lasagne', 'Fruits de mer', 'Sauce gratinée', 'Fromage']
  },

  // ==========================================
  // ENTRÉES FROIDES & SALADES
  // ==========================================
  {
    id: 'ef-marocaine',
    name: 'Salade Marocaine (1 pers)',
    categoryId: 'entrees-froides',
    price: 20,
    currency: 'DH',
    section: 'restaurant',
    badge: '1 pers',
    isVegetarian: true,
    image: '/images/dishes/salade_cesar.webp',
    description: 'Tomate fraîche mûre, oignon doux émincé, filet d’huile d’olive vierge, jus de citron frais, sel, poivre noir et persil.',
    ingredients: ['Tomate fraîche', 'Oignon', 'Huile d’olive', 'Citron', 'Persil']
  },
  {
    id: 'ef-nicoise',
    name: 'Salade Niçoise (2 pers)',
    categoryId: 'entrees-froides',
    price: 49,
    currency: 'DH',
    section: 'restaurant',
    badge: '2 pers',
    image: '/images/dishes/salade_cesar.webp',
    description: 'Salade verte, chou rouge, tomate fraîche, oignon, olives noires, pomme de terre, carottes, riz, haricots verts, betteraves, ricotta, anchois marinés et tomates cerises.',
    ingredients: ['Salade verte', 'Tomate', 'Pomme de terre', 'Riz', 'Anchois marinés', 'Ricotta']
  },
  {
    id: 'ef-cesar',
    name: 'Salade César (1 pers)',
    categoryId: 'entrees-froides',
    price: 59,
    currency: 'DH',
    section: 'restaurant',
    badge: '1 pers',
    isPopular: true,
    image: '/images/dishes/salade_cesar.webp',
    description: 'Blanc de poulet émincé, salade batavia croquante, sauce moutarde maison, copeaux de parmesan, tomates cerises et œuf.',
    ingredients: ['Blanc de poulet', 'Salade batavia', 'Sauce moutarde', 'Parmesan', 'Tomates cerises', 'Œuf']
  },
  {
    id: 'ef-cordon-bleu',
    name: 'Du Chef Cordon Bleu (1 pers)',
    categoryId: 'entrees-froides',
    price: 70,
    currency: 'DH',
    section: 'restaurant',
    badge: '1 pers',
    image: '/images/dishes/salade_cesar.webp',
    description: 'Cordon Bleu doré, fromage gruyère, salade batavia, persil, tomates cerises, sauce crémeuse végétale au vinaigre de cidre.',
    ingredients: ['Cordon Bleu', 'Fromage gruyère', 'Salade batavia', 'Tomates cerises', 'Sauce crème cidre']
  },
  {
    id: 'ef-fruits-de-mer',
    name: 'Salade Fruits De Mer (1 pers)',
    categoryId: 'entrees-froides',
    price: 65,
    currency: 'DH',
    section: 'restaurant',
    badge: '1 pers',
    image: '/images/dishes/salade_cesar.webp',
    description: 'Salade verte fraîche, persil, tomates cerises, crevettes tendres, anneaux de calamar, jus de citron, basilic et huile d’olive.',
    ingredients: ['Salade verte', 'Crevettes', 'Calamar', 'Tomate cerise', 'Citron', 'Huile d’olive']
  },
  {
    id: 'ef-avocat-crevettes',
    name: 'Avocat aux Crevettes (1 pers)',
    categoryId: 'entrees-froides',
    price: 59,
    currency: 'DH',
    section: 'restaurant',
    badge: '1 pers',
    image: '/images/dishes/crevettes.webp',
    description: 'Demi-avocat crémeux garni de crevettes roses fraîches, nappé de sauce cocktail rose du Chef.',
    ingredients: ['Avocat frais', 'Crevettes', 'Sauce rose']
  },
  {
    id: 'ef-mexicaine',
    name: 'Salade Mexicaine (1 pers)',
    categoryId: 'entrees-froides',
    price: 55,
    currency: 'DH',
    section: 'restaurant',
    badge: '1 pers',
    image: '/images/dishes/salade_cesar.webp',
    description: 'Base de riz parfumé, maïs doux croquant, thon émietté et sauce mayonnaise onctueuse.',
    ingredients: ['Riz', 'Maïs', 'Thon', 'Sauce Mayonnaise']
  },
  {
    id: 'ef-exotique',
    name: 'Salade Exotique (1 pers)',
    categoryId: 'entrees-froides',
    price: 70,
    currency: 'DH',
    section: 'restaurant',
    badge: '1 pers',
    image: '/images/dishes/salade_cesar.webp',
    description: 'Mélange rafraîchissant de légumes frais et fruits de saison coupés en dés, sauce légère.',
    ingredients: ['Légumes Frais', 'Fruits De Saison']
  },
  {
    id: 'ef-gourmande-familiale',
    name: 'Salade Gourmande Familiale (6 pers)',
    categoryId: 'entrees-froides',
    price: 199,
    currency: 'DH',
    section: 'restaurant',
    badge: '6 pers (Famille)',
    isPopular: true,
    image: '/images/dishes/salade_cesar.webp',
    description: 'Plateau royal géant garni pour 6 personnes : assortiment de salades composées, crudités, fromages, charcuteries et sauces.',
    ingredients: ['Grand assortiment composé pour 6 personnes']
  },

  // ==========================================
  // ENTRÉES CHAUDES
  // ==========================================
  {
    id: 'ec-pil-pil',
    name: 'Pil Pil à L’ancienne (1 pers)',
    categoryId: 'entrees-chaudes',
    price: 55,
    currency: 'DH',
    section: 'restaurant',
    badge: '1 pers',
    isPopular: true,
    image: '/images/dishes/crevettes.webp',
    description: 'Crevettes mijotées dans l’huile d’olive parfumée à l’ail, jus de citron, basilic frais et persil.',
    ingredients: ['Crevettes', 'Citron', 'Basilic', 'Persil', 'Huile d’olive']
  },
  {
    id: 'ec-brochettes-dinde',
    name: 'Brochettes De Dinde au Citron Vert (1 pers)',
    categoryId: 'entrees-chaudes',
    price: 59,
    currency: 'DH',
    section: 'restaurant',
    badge: '1 pers',
    image: '/images/dishes/crevettes.webp',
    description: 'Dinde marinée avec zeste de citron vert, jus de citron et pointe de moutarde, grillée minute.',
    ingredients: ['Dinde', 'Zeste de citron vert', 'Citron', 'Moutarde']
  },
  {
    id: 'ec-crevettes-provencale',
    name: 'Crevettes à La Provençale (1 pers)',
    categoryId: 'entrees-chaudes',
    price: 69,
    currency: 'DH',
    section: 'restaurant',
    badge: '1 pers',
    image: '/images/dishes/crevettes.webp',
    description: 'Crevettes fraîches poêlées au beurre persillé, citron pressé et basilic doux.',
    ingredients: ['Crevettes fraîches', 'Persil', 'Citron', 'Basilic']
  },
  {
    id: 'ec-harira-bissara',
    name: 'Harira ou Bissara Traditionnelle',
    categoryId: 'entrees-chaudes',
    price: 16,
    currency: 'DH',
    section: 'restaurant',
    isPopular: true,
    image: '/images/dishes/crevettes.webp',
    description: 'Harira marocaine parfumée aux herbes, tomates et lentilles ou velouté de Bissara aux fèves, huile d’olive et cumin.',
    ingredients: ['Soupe traditionnelle au choix']
  },
  {
    id: 'ec-supplement-harira',
    name: 'Supplément Harira Complète',
    categoryId: 'entrees-chaudes',
    price: 4,
    currency: 'DH',
    section: 'restaurant',
    badge: 'Formule',
    image: '/images/dishes/crevettes.webp',
    description: 'Garniture complète pour accompagner votre Harira : chebakia au miel + œuf dur + dattes fraîches + pain.',
    ingredients: ['Chebakia', 'Œuf', 'Datte', 'Pain']
  },

  // ==========================================
  // SUPPLÉMENTS
  // ==========================================
  {
    id: 'sup-olives-sauce',
    name: 'Olives ou Sauce',
    categoryId: 'supplements',
    price: 6,
    currency: 'DH',
    section: 'restaurant',
    image: '/images/dishes/grillade_mixte.webp',
    description: 'Portion d’olives marinées ou sauce maison au choix.',
    ingredients: ['Olives marinées ou sauce']
  },
  {
    id: 'sup-taktouka-zaalouk',
    name: 'Taktouka ou Zaalouk',
    categoryId: 'supplements',
    price: 15,
    currency: 'DH',
    section: 'restaurant',
    badge: 'Tradition',
    image: '/images/dishes/grillade_mixte.webp',
    description: 'Zaalouk d’aubergines grillées ou Taktouka de tomates et poivrons confits à l’huile d’olive.',
    ingredients: ['Aubergines ou poivrons', 'Tomates', 'Ail', 'Huile d’olive']
  },
  {
    id: 'sup-frites',
    name: 'Portion de Frites',
    categoryId: 'supplements',
    price: 15,
    currency: 'DH',
    section: 'restaurant',
    image: '/images/dishes/grillade_mixte.webp',
    description: 'Frites croustillantes et bien dorées.',
    ingredients: ['Pommes de terre fraîches']
  },
  {
    id: 'sup-pain',
    name: 'Pain Maison',
    categoryId: 'supplements',
    price: 2,
    currency: 'DH',
    section: 'restaurant',
    image: '/images/dishes/grillade_mixte.webp',
    description: 'Pain frais traditionnel cuit du jour.',
    ingredients: ['Pain frais']
  },

  // ==========================================
  // PANINIS
  // ==========================================
  {
    id: 'panini-viande-hachee',
    name: 'Panini Viande Hachée',
    categoryId: 'paninis',
    price: 35,
    currency: 'DH',
    section: 'cafeteria',
    isPopular: true,
    image: '/images/dishes/panini.webp',
    description: 'Pain panini grillé croustillant, viande hachée fraîche assaisonnée, fromage fondu et sauce.',
    ingredients: ['Pain panini', 'Viande hachée', 'Fromage']
  },
  {
    id: 'panini-poulet',
    name: 'Panini Poulet',
    categoryId: 'paninis',
    price: 35,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/panini.webp',
    description: 'Pain croustillant, émincé de blanc de poulet mariné, fromage filant et sauce blanche.',
    ingredients: ['Pain panini', 'Poulet mariné', 'Fromage']
  },
  {
    id: 'panini-fromage',
    name: 'Panini Fromage',
    categoryId: 'paninis',
    price: 29,
    currency: 'DH',
    section: 'cafeteria',
    isVegetarian: true,
    image: '/images/dishes/panini.webp',
    description: 'Mélange généreux de fromages fondants dorés au grill.',
    ingredients: ['Pain panini', 'Fromage fondant']
  },
  {
    id: 'panini-fruits-de-mer',
    name: 'Panini Fruits De Mer',
    categoryId: 'paninis',
    price: 40,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/panini.webp',
    description: 'Crevettes, calamars sautés, fromage mozzarella et sauce spéciale.',
    ingredients: ['Pain panini', 'Fruits de mer', 'Fromage']
  },
  {
    id: 'panini-mixte',
    name: 'Panini Mixte',
    categoryId: 'paninis',
    price: 45,
    currency: 'DH',
    section: 'cafeteria',
    badge: 'Gourmand',
    isPopular: true,
    image: '/images/dishes/panini.webp',
    description: 'Duo savoureux de viande hachée et poulet avec double fromage fondant.',
    ingredients: ['Pain panini', 'Viande hachée', 'Poulet', 'Fromage']
  },

  // ==========================================
  // BURGERS
  // ==========================================
  {
    id: 'burger-simple',
    name: 'Simple Burger',
    categoryId: 'burgers',
    price: 35,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/burger_gourmet.webp',
    description: 'Steak de bœuf grillé, pain brioché moelleux, salade fraîche, tomate et sauce burger.',
    ingredients: ['Pain burger', 'Steak bœuf', 'Salade', 'Tomate']
  },
  {
    id: 'burger-chicken',
    name: 'Chicken Burger',
    categoryId: 'burgers',
    price: 35,
    currency: 'DH',
    section: 'cafeteria',
    isPopular: true,
    image: '/images/dishes/burger_gourmet.webp',
    description: 'Filet de poulet croustillant pané, pain doré, salade batavia et sauce mayonnaise au poivre.',
    ingredients: ['Pain burger', 'Poulet croustillant', 'Salade']
  },
  {
    id: 'burger-egg',
    name: 'Egg Burger',
    categoryId: 'burgers',
    price: 39,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/burger_gourmet.webp',
    description: 'Steak pur bœuf grillé, œuf au plat au jaune coulant, salade, tomate et sauce.',
    ingredients: ['Pain burger', 'Steak bœuf', 'Œuf au plat', 'Salade']
  },
  {
    id: 'burger-cheese',
    name: 'Cheese Burger',
    categoryId: 'burgers',
    price: 39,
    currency: 'DH',
    section: 'cafeteria',
    isPopular: true,
    image: '/images/dishes/burger_gourmet.webp',
    description: 'Steak de bœuf juteux, tranche de cheddar fondu onctueux, cornichons et sauce cheddar.',
    ingredients: ['Pain burger', 'Steak bœuf', 'Cheddar fondant', 'Sauce']
  },
  {
    id: 'burger-egg-cheese',
    name: 'Egg Cheese Burger',
    categoryId: 'burgers',
    price: 49,
    currency: 'DH',
    section: 'cafeteria',
    badge: 'Favori',
    image: '/images/dishes/burger_gourmet.webp',
    description: 'Le combo parfait : steak pur bœuf, tranche de cheddar fondu et œuf au plat doré.',
    ingredients: ['Pain burger', 'Steak bœuf', 'Cheddar', 'Œuf']
  },
  {
    id: 'burger-big',
    name: 'Big Burger',
    categoryId: 'burgers',
    price: 55,
    currency: 'DH',
    section: 'cafeteria',
    badge: 'Double Steak',
    image: '/images/dishes/burger_gourmet.webp',
    description: 'Double steak de bœuf grillé, double portion de cheddar, oignons confits et sauce spéciale.',
    ingredients: ['Double steak bœuf', 'Double cheddar', 'Sauce spéciale']
  },
  {
    id: 'burger-big-zaka',
    name: 'Big Zaka Burger',
    categoryId: 'burgers',
    price: 59,
    currency: 'DH',
    section: 'cafeteria',
    badge: 'Signature Zakatel',
    isPopular: true,
    image: '/images/dishes/burger_gourmet.webp',
    description: 'Le burger signature du complexe : triple épaisseur, steaks bœuf & croustillant, cheddar coulant, œuf et sauce Zakatel secrète.',
    ingredients: ['Recette signature Espace Zakatel']
  },

  // ==========================================
  // TACOS
  // ==========================================
  {
    id: 'tacos-poulet',
    name: 'Tacos Poulet',
    categoryId: 'tacos',
    price: 45,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/tacos.webp',
    description: 'Galette de blé grillée, émincé de poulet tendre mariné, frites croustillantes et sauce fromagère maison.',
    ingredients: ['Poulet mariné', 'Frites', 'Sauce fromagère']
  },
  {
    id: 'tacos-nuggets',
    name: 'Tacos Nuggets',
    categoryId: 'tacos',
    price: 55,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/tacos.webp',
    description: 'Nuggets de poulet bien dorés, frites chaudes, sauce fromagère onctueuse dorée au grill.',
    ingredients: ['Nuggets croustillants', 'Frites', 'Sauce fromagère']
  },
  {
    id: 'tacos-viande-hachee',
    name: 'Tacos Viande Hachée',
    categoryId: 'tacos',
    price: 55,
    currency: 'DH',
    section: 'cafeteria',
    isPopular: true,
    image: '/images/dishes/tacos.webp',
    description: 'Viande hachée pur bœuf assaisonnée aux épices douces, frites croustillantes et généreuse sauce fromagère.',
    ingredients: ['Viande hachée', 'Frites', 'Sauce fromagère']
  },
  {
    id: 'tacos-mixte',
    name: 'Tacos Mixte',
    categoryId: 'tacos',
    price: 65,
    currency: 'DH',
    section: 'cafeteria',
    badge: 'Bestseller',
    isPopular: true,
    image: '/images/dishes/tacos.webp',
    description: 'Le favori absolu : duo viande hachée & poulet mariné, frites croustillantes et sauce fromagère coulante.',
    ingredients: ['Viande hachée', 'Poulet', 'Frites', 'Sauce fromagère']
  },
  {
    id: 'tacos-fruits-de-mer',
    name: 'Tacos Fruits De Mer',
    categoryId: 'tacos',
    price: 65,
    currency: 'DH',
    section: 'cafeteria',
    badge: 'Saveur Marine',
    image: '/images/dishes/tacos.webp',
    description: 'Crevettes sautées, calamars tendres, frites et sauce fromagère.',
    ingredients: ['Crevettes', 'Calamars', 'Frites', 'Sauce fromagère']
  },

  // ==========================================
  // EAU MINÉRALE
  // ==========================================
  {
    id: 'eau-033',
    name: 'Bouteille D’eau 0.33 cl',
    categoryId: 'eau-minerale',
    price: 4,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/jus.webp',
    description: 'Eau minérale plate fraîche (Sidi Ali, Aïn Saïss, Bahia, Ciel).',
    ingredients: ['Eau minérale plate 0.33 cl']
  },
  {
    id: 'eau-15l',
    name: 'Bouteille D’eau 1.5 L',
    categoryId: 'eau-minerale',
    price: 15,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/jus.webp',
    description: 'Grande bouteille d’eau minérale plate fraîche (Sidi Ali, Aïn Saïss, Bahia, Ciel).',
    ingredients: ['Eau minérale plate 1.5 L']
  },
  {
    id: 'eau-petillante',
    name: 'Bouteille D’eau Pétillante',
    categoryId: 'eau-minerale',
    price: 20,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/jus.webp',
    description: 'Eau minérale gazeuse naturelle rafraîchissante (Oulmès).',
    ingredients: ['Eau gazeuse Oulmès']
  },

  // ==========================================
  // DESSERTS
  // ==========================================
  {
    id: 'dessert-creme-caramel',
    name: 'Crème Caramel',
    categoryId: 'desserts',
    price: 18,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/crepe.webp',
    description: 'Crème renversée onctueuse et fondante avec son coulis de caramel ambré fait maison.',
    ingredients: ['Crème aux œufs', 'Caramel']
  },
  {
    id: 'dessert-creme-brulee',
    name: 'Crème Brûlée',
    categoryId: 'desserts',
    price: 25,
    currency: 'DH',
    section: 'cafeteria',
    isPopular: true,
    image: '/images/dishes/crepe.webp',
    description: 'Crème vanillée onctueuse avec sa fine croûte de cassonade caramélisée au chalumeau.',
    ingredients: ['Crème vanille', 'Sucre caramélisé']
  },
  {
    id: 'dessert-panacotta',
    name: 'Panacotta',
    categoryId: 'desserts',
    price: 22,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/crepe.webp',
    description: 'Dessert italien soyeux à la crème vanillée, servi avec coulis de fruits rouges.',
    ingredients: ['Crème soyeuse', 'Coulis de fruits']
  },
  {
    id: 'dessert-nougat-glacee',
    name: 'Nougat Glacée',
    categoryId: 'desserts',
    price: 25,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/crepe.webp',
    description: 'Nougat glacé aux amandes croquantes, pistaches et miel, nappé d’un coulis doux.',
    ingredients: ['Nougat glacé', 'Fruits secs', 'Miel']
  },
  {
    id: 'dessert-tiramisu',
    name: 'Tiramisu',
    categoryId: 'desserts',
    price: 25,
    currency: 'DH',
    section: 'cafeteria',
    isPopular: true,
    image: '/images/dishes/crepe.webp',
    description: 'Véritable tiramisu italien : biscuits savoyards imbibés de café, mascarpone aérien et cacao amer.',
    ingredients: ['Mascarpone', 'Biscuits café', 'Cacao']
  },
  {
    id: 'dessert-coupe-fruits',
    name: 'Coupe Salade De Fruits',
    categoryId: 'desserts',
    price: 45,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/crepe.webp',
    description: 'Coupe fraîche de fruits de saison variés découpés en dés avec jus d’orange pressé.',
    ingredients: ['Fruits frais de saison']
  },
  {
    id: 'dessert-assiette-fruit-saison-1p',
    name: 'Assiette Fruit De Saison (1 pers)',
    categoryId: 'desserts',
    price: 70,
    currency: 'DH',
    section: 'cafeteria',
    badge: '1 pers',
    image: '/images/dishes/crepe.webp',
    description: 'Belle assiette dressée de fruits frais de saison coupés pour 1 personne.',
    ingredients: ['Fruits de saison sélectionnés']
  },
  {
    id: 'dessert-assiette-gourmande-fruits',
    name: 'Assiette Gourmande : Fruits De Saison',
    categoryId: 'desserts',
    price: 180,
    currency: 'DH',
    section: 'cafeteria',
    badge: 'À Partager',
    image: '/images/dishes/crepe.webp',
    description: 'Plateau somptueux et généreux de fruits frais de saison joliment présentés pour la table.',
    ingredients: ['Grand assortiment de fruits frais']
  },
  {
    id: 'dessert-assiette-gourmande-italienne',
    name: 'Assiette Gourmande : Italienne',
    categoryId: 'desserts',
    price: 150,
    currency: 'DH',
    section: 'cafeteria',
    badge: 'Prestige',
    image: '/images/dishes/crepe.webp',
    description: 'Assortiment gourmand de spécialités sucrées italiennes et douceurs du Chef.',
    ingredients: ['Desserts italiens variés']
  },

  // ==========================================
  // CRÊPES
  // ==========================================
  {
    id: 'crepe-sucre-miel',
    name: 'Crêpe Crème Fraîche ou Sucre Glace ou Miel',
    categoryId: 'crepes',
    price: 24,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/crepe.webp',
    description: 'Crêpe dorée minute au choix : nappage crème fraîche légère, voile de sucre glace ou pur miel d’abeille.',
    ingredients: ['Crêpe dorée', 'Crème fraîche / Sucre glace / Miel']
  },
  {
    id: 'crepe-nutella',
    name: 'Crêpe Nutella',
    categoryId: 'crepes',
    price: 26,
    currency: 'DH',
    section: 'cafeteria',
    isPopular: true,
    image: '/images/dishes/crepe.webp',
    description: 'Généreusement nappée de véritable pâte à tartiner Nutella fondante.',
    ingredients: ['Crêpe', 'Nutella']
  },
  {
    id: 'crepe-nutella-banane-citron',
    name: 'Crêpe Nutella : Banane ou Citron',
    categoryId: 'crepes',
    price: 28,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/crepe.webp',
    description: 'Nutella fondant avec rondelles de bananes fraîches ou pointe de zeste de citron acidulé.',
    ingredients: ['Crêpe', 'Nutella', 'Banane ou Citron']
  },
  {
    id: 'crepe-nutella-fruits',
    name: 'Crêpe Nutella : Fruit Sec ou Fruit Exotique',
    categoryId: 'crepes',
    price: 35,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/crepe.webp',
    description: 'Nutella nappé de fruits secs croquants (amandes, noisettes) ou de morceaux de fruits exotiques frais.',
    ingredients: ['Crêpe', 'Nutella', 'Fruits secs ou exotiques']
  },
  {
    id: 'crepe-special',
    name: 'Crêpe Special (Kit Kat, Kinder Bueno ou Oreo)',
    categoryId: 'crepes',
    price: 39,
    currency: 'DH',
    section: 'cafeteria',
    badge: 'Gourmande',
    isPopular: true,
    image: '/images/dishes/crepe.webp',
    description: 'Crêpe gourmande garnie au choix : morceaux de Kit Kat croustillants, Kinder Bueno fondant ou brisures d’Oreo.',
    ingredients: ['Crêpe', 'Chocolat', 'Kit Kat / Kinder Bueno / Oreo']
  },
  {
    id: 'crepe-salee',
    name: 'Crêpe Salée (Au Choix)',
    categoryId: 'crepes',
    price: 45,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/crepe.webp',
    description: 'Crêpe salée garnie à la commande avec fromage, garniture au choix et sauce onctueuse.',
    ingredients: ['Crêpe salée', 'Garniture au choix', 'Fromage']
  },

  // ==========================================
  // GAUFRES
  // ==========================================
  {
    id: 'gaufre-sucre-miel',
    name: 'Gaufre : Crème Fraîche ou Sucre Glace ou Miel',
    categoryId: 'gaufres',
    price: 22,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/crepe.webp',
    description: 'Gaufre croustillante et moelleuse dorée au fer, servie avec crème fraîche, sucre glace ou miel pur.',
    ingredients: ['Gaufre dorée', 'Crème fraîche / Sucre glace / Miel']
  },
  {
    id: 'gaufre-nutella',
    name: 'Gaufre Nutella',
    categoryId: 'gaufres',
    price: 25,
    currency: 'DH',
    section: 'cafeteria',
    isPopular: true,
    image: '/images/dishes/crepe.webp',
    description: 'Nappage généreux de Nutella fondant sur une gaufre croustillante tout juste cuite.',
    ingredients: ['Gaufre', 'Nutella chaud']
  },
  {
    id: 'gaufre-nutella-fruits',
    name: 'Gaufre Nutella : Fruit Sec ou Fruit Exotique',
    categoryId: 'gaufres',
    price: 29,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/crepe.webp',
    description: 'Gaufre Nutella avec éclats de fruits secs croquants ou fruits exotiques coupés.',
    ingredients: ['Gaufre', 'Nutella', 'Fruits secs ou exotiques']
  },
  {
    id: 'gaufre-special',
    name: 'Gaufre Special (Kit Kat, Kinder Bueno ou Oreo)',
    categoryId: 'gaufres',
    price: 35,
    currency: 'DH',
    section: 'cafeteria',
    badge: 'Extrême Gourmand',
    isPopular: true,
    image: '/images/dishes/crepe.webp',
    description: 'Gaufre gourmande surmontée au choix de Kit Kat, Kinder Bueno fondant ou biscuits Oreo.',
    ingredients: ['Gaufre', 'Nutella', 'Kit Kat / Kinder Bueno / Oreo']
  },

  // ==========================================
  // GLACES
  // ==========================================
  {
    id: 'glace-boule',
    name: 'Boule De Glaces Artisanales',
    categoryId: 'glaces',
    price: 12,
    currency: 'DH',
    section: 'cafeteria',
    isPopular: true,
    image: '/images/dishes/crepe.webp',
    description: 'Boule de glace artisanale onctueuse. Parfums : vanille, chocolat, citron, fraise, café, yaourt, mangue, pistache, nougat praliné, babel, oreo, caramel, kiwi, framboise, chewing-gum.',
    ingredients: ['Parfum au choix parmi 15 parfums disponibles']
  },
  {
    id: 'glace-supplement-creme',
    name: 'Supplément Crème Fraîche',
    categoryId: 'glaces',
    price: 2,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/crepe.webp',
    description: 'Généreux dôme de crème fraîche fouettée pour sublimer vos glaces.',
    ingredients: ['Crème fraîche fouettée']
  },

  // ==========================================
  // SODA CANETTE
  // ==========================================
  {
    id: 'soda-canette-33',
    name: 'Canette Limonade 0.33 cl',
    categoryId: 'soda-canette',
    price: 15,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/jus.webp',
    description: 'Canette 33cl bien glacée au choix : Coca-Cola, Hawaï, Fanta Orange, Fanta Citron, Sprite, Schweppes Citron-Tonic, Pomms.',
    ingredients: ['Boisson gazeuse 0.33 cl au choix']
  },
  {
    id: 'soda-energisante',
    name: 'Canette Énergisante (Red Bull, B 52, Power-Horse)',
    categoryId: 'soda-canette',
    price: 35,
    currency: 'DH',
    section: 'cafeteria',
    badge: 'Énergie',
    image: '/images/dishes/jus.webp',
    description: 'Canette de boisson énergisante fraîche : Red Bull, B 52 ou Power-Horse.',
    ingredients: ['Boisson énergisante au choix']
  },

  // ==========================================
  // JUS DE FRUITS (1 x Jus de Fruit)
  // ==========================================
  {
    id: 'jus-orange',
    name: 'Jus d’Orange',
    categoryId: 'jus',
    price: 26,
    currency: 'DH',
    section: 'cafeteria',
    isPopular: true,
    image: '/images/dishes/jus.webp',
    description: 'Oranges douces du Maroc fraîchement pressées à la minute sans sucres ajoutés.',
    ingredients: ['100% Oranges fraîches']
  },
  {
    id: 'jus-citron',
    name: 'Jus de Citron',
    categoryId: 'jus',
    price: 26,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/jus.webp',
    description: 'Citron pressé rafraîchissant avec menthe fraîche ou nature.',
    ingredients: ['Citron frais']
  },
  {
    id: 'jus-banane',
    name: 'Jus de Banane',
    categoryId: 'jus',
    price: 26,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/jus.webp',
    description: 'Bananes fraîches mixées avec du lait onctueux.',
    ingredients: ['Banane fraîche', 'Lait']
  },
  {
    id: 'jus-pomme',
    name: 'Jus de Pomme',
    categoryId: 'jus',
    price: 26,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/jus.webp',
    description: 'Pommes croquantes pressées minute, douceur naturelle.',
    ingredients: ['Pommes fraîches']
  },
  {
    id: 'jus-poire',
    name: 'Jus de Poire',
    categoryId: 'jus',
    price: 28,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/jus.webp',
    description: 'Poires juteuses mixées délicatement.',
    ingredients: ['Poires fraîches']
  },
  {
    id: 'jus-peche',
    name: 'Jus de Pêche',
    categoryId: 'jus',
    price: 28,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/jus.webp',
    description: 'Pêches savoureuses gorgées de soleil et mixées à la commande.',
    ingredients: ['Pêches fraîches']
  },
  {
    id: 'jus-fraise',
    name: 'Jus de Fraise',
    categoryId: 'jus',
    price: 28,
    currency: 'DH',
    section: 'cafeteria',
    isPopular: true,
    image: '/images/dishes/jus.webp',
    description: 'Fraises fraîches parfumées mixées avec jus d’orange ou lait selon préférence.',
    ingredients: ['Fraises fraîches']
  },
  {
    id: 'jus-avocat',
    name: 'Jus d’Avocat',
    categoryId: 'jus',
    price: 35,
    currency: 'DH',
    section: 'cafeteria',
    isPopular: true,
    image: '/images/dishes/jus.webp',
    description: 'Avocat crémeux mixé avec du lait entier et une touche de fleur d’oranger.',
    ingredients: ['Avocat frais', 'Lait']
  },
  {
    id: 'jus-mangue',
    name: 'Jus de Mangue',
    categoryId: 'jus',
    price: 35,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/jus.webp',
    description: 'Mangue exotique pulpeuse et parfumée.',
    ingredients: ['Mangue fraîche']
  },
  {
    id: 'jus-amande',
    name: 'Jus d’Amande',
    categoryId: 'jus',
    price: 35,
    currency: 'DH',
    section: 'cafeteria',
    badge: 'Tradition',
    image: '/images/dishes/jus.webp',
    description: 'Lait d’amandes fraîches pilées délicatement à la marocaine avec pointe de fleur d’oranger.',
    ingredients: ['Amandes', 'Lait', 'Fleur d’oranger']
  },
  {
    id: 'jus-cocktail',
    name: 'Cocktail De Fruits',
    categoryId: 'jus',
    price: 35,
    currency: 'DH',
    section: 'cafeteria',
    isPopular: true,
    image: '/images/dishes/jus.webp',
    description: 'Mélange de fruits frais de saison mixés pour une explosion de vitamines.',
    ingredients: ['Mélange de fruits frais']
  },
  {
    id: 'jus-avocat-sec',
    name: 'Avocat Fruit Sec',
    categoryId: 'jus',
    price: 45,
    currency: 'DH',
    section: 'cafeteria',
    badge: 'Énergie',
    isPopular: true,
    image: '/images/dishes/jus.webp',
    description: 'Avocat onctueux enrichi d’amandes, noix, dattes et raisins secs, pur concentré d’énergie.',
    ingredients: ['Avocat', 'Amandes', 'Noix', 'Dattes', 'Lait']
  },
  {
    id: 'jus-mojito-energique',
    name: 'Mojito Énergique',
    categoryId: 'jus',
    price: 50,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/jus.webp',
    description: 'Mojito vitaminé avec jus frais, menthe pilée, citron vert et boisson énergisante.',
    ingredients: ['Citron vert', 'Menthe fraîche', 'Boisson énergisante']
  },
  {
    id: 'jus-zaazae',
    name: 'Zaazae Maison',
    categoryId: 'jus',
    price: 55,
    currency: 'DH',
    section: 'cafeteria',
    badge: 'Spécialité Royale',
    isPopular: true,
    image: '/images/dishes/jus.webp',
    description: 'Le célèbre Zaazae du Nord : base avocat onctueuse, fruits frais, fruits secs croquants, Kit Kat, Oreo, chocolat et chantilly.',
    ingredients: ['Avocat', 'Fruits secs', 'Kit Kat', 'Oreo', 'Chantilly', 'Coulis chocolat']
  },

  // ==========================================
  // BOISSONS CHAUDES
  // ==========================================
  {
    id: 'bc-the-nadore',
    name: 'Thé Nadoré',
    categoryId: 'boissons-chaudes',
    price: 15,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/jus.webp',
    description: 'Thé traditionnel infusé à la façon de Nador avec menthe et absinthe selon saison.',
    ingredients: ['Thé vert', 'Menthe fraîche']
  },
  {
    id: 'bc-lait-chaud-froid',
    name: 'Lait Chaud ou Froid',
    categoryId: 'boissons-chaudes',
    price: 13,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/jus.webp',
    description: 'Verre de lait entier servi chaud ou frais selon votre préférence.',
    ingredients: ['Lait entier']
  },
  {
    id: 'bc-cafe-noir',
    name: 'Café Noir Pressé, Nescafé ou Américain',
    categoryId: 'boissons-chaudes',
    price: 15,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/jus.webp',
    description: 'Espresso serré, café allongé américain ou Nescafé avec sa crème dorée.',
    ingredients: ['Café sélectionné']
  },
  {
    id: 'bc-cafe-creme',
    name: 'Café Crème Et Similaire',
    categoryId: 'boissons-chaudes',
    price: 15,
    currency: 'DH',
    section: 'cafeteria',
    isPopular: true,
    image: '/images/dishes/jus.webp',
    description: 'Café au lait onctueux, cappuccino doux ou café cassé à l’italienne.',
    ingredients: ['Café', 'Lait chaud monté en mousse']
  },
  {
    id: 'bc-chocolat-chaud',
    name: 'Chocolat Chaud',
    categoryId: 'boissons-chaudes',
    price: 15,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/jus.webp',
    description: 'Chocolat au lait crémeux, doux et réconfortant.',
    ingredients: ['Chocolat pur cacao', 'Lait entier']
  },
  {
    id: 'bc-tisane',
    name: 'Tisane Lipton ou Verveine',
    categoryId: 'boissons-chaudes',
    price: 14,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/jus.webp',
    description: 'Infusion apaisante : sachet Lipton ou feuilles de verveine naturelle.',
    ingredients: ['Infusion au choix']
  },
  {
    id: 'bc-cafe-capsule',
    name: 'Café Capsule',
    categoryId: 'boissons-chaudes',
    price: 25,
    currency: 'DH',
    section: 'cafeteria',
    badge: 'Premium',
    image: '/images/dishes/jus.webp',
    description: 'Café grands crus en capsule, extraction parfaite aux arômes intenses.',
    ingredients: ['Café premium capsule']
  },
  {
    id: 'bc-cappuccino',
    name: 'Cappuccino ou Chocolat Spécial',
    categoryId: 'boissons-chaudes',
    price: 28,
    currency: 'DH',
    section: 'cafeteria',
    isPopular: true,
    image: '/images/dishes/jus.webp',
    description: 'Cappuccino avec mousse de lait généreuse et cacao en poudre ou chocolat gourmand nappé de chantilly.',
    ingredients: ['Espresso', 'Mousse de lait veloutée', 'Cacao']
  },
  {
    id: 'bc-petit-the-menthe',
    name: 'Petit Thé à La Menthe',
    categoryId: 'boissons-chaudes',
    price: 15,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/jus.webp',
    description: 'Théière individuelle de thé vert marocain infusé à la menthe fraîche.',
    ingredients: ['Thé vert gunpowder', 'Menthe fraîche', 'Sucre']
  },
  {
    id: 'bc-grand-the-menthe',
    name: 'Grand Thé à La Menthe',
    categoryId: 'boissons-chaudes',
    price: 25,
    currency: 'DH',
    section: 'cafeteria',
    badge: 'Théière Royale',
    image: '/images/dishes/jus.webp',
    description: 'Grande théière conviviale à partager, thé vert marocain à la menthe fraîche et mousse traditionnelle.',
    ingredients: ['Grande théière à la menthe']
  },

  // ==========================================
  // COCKTAILS, SMOOTHIES, MILKSHAKES
  // ==========================================
  {
    id: 'cocktail-smoothies',
    name: 'Smoothies (au choix)',
    categoryId: 'cocktails',
    subGroup: 'Smoothies',
    price: 45,
    currency: 'DH',
    section: 'cafeteria',
    badge: 'Au Choix',
    isPopular: true,
    image: '/images/dishes/jus.webp',
    description: 'Smoothies rafraîchissants au choix : Kiwi King, Pink Lady, Happy Heart, Red Flower, Manguine, Savanah, Top Énergie.',
    ingredients: ['Kiwi King', 'Pink Lady', 'Happy Heart', 'Red Flower', 'Manguine', 'Savanah', 'Top Énergie']
  },
  {
    id: 'cocktail-mocktail',
    name: 'Mocktail (au choix)',
    categoryId: 'cocktails',
    subGroup: 'Mocktail',
    price: 40,
    currency: 'DH',
    section: 'cafeteria',
    badge: 'Au Choix',
    image: '/images/dishes/jus.webp',
    description: 'Cocktails sans alcool raffinés au choix : Sunrise, Virgin Colada, Blue Hawaiian, Black Ocean.',
    ingredients: ['Sunrise', 'Virgin Colada', 'Blue Hawaiian', 'Black Ocean']
  },
  {
    id: 'cocktail-milkshake',
    name: 'Milk-Shake (au choix)',
    categoryId: 'cocktails',
    subGroup: 'Milk-Shake',
    price: 40,
    currency: 'DH',
    section: 'cafeteria',
    badge: 'Au Choix',
    isPopular: true,
    image: '/images/dishes/jus.webp',
    description: 'Milk-shakes onctueux garnis de chantilly au choix : Fraise, Vanille, Caramel, Kitkat, Lotus, Oreo.',
    ingredients: ['Fraise', 'Vanille', 'Caramel', 'Kitkat', 'Lotus', 'Oreo']
  },
  {
    id: 'cocktail-mojito',
    name: 'Mojito (au choix)',
    categoryId: 'cocktails',
    subGroup: 'Mojito',
    price: 40,
    currency: 'DH',
    section: 'cafeteria',
    badge: 'Au Choix',
    isPopular: true,
    image: '/images/dishes/jus.webp',
    description: 'Mojitos bien frappés menthe et glace pilée au choix : Passion, Fraise, Mangue, Framboise, Blueberry, Bubble Gum, Blue, Classic.',
    ingredients: ['Passion', 'Fraise', 'Mangue', 'Framboise', 'Blueberry', 'Bubble Gum', 'Blue', 'Classic']
  },
  {
    id: 'cocktail-frappuccino',
    name: 'Frappuccino (au choix)',
    categoryId: 'cocktails',
    subGroup: 'Frappuccino',
    price: 35,
    currency: 'DH',
    section: 'cafeteria',
    badge: 'Au Choix',
    image: '/images/dishes/jus.webp',
    description: 'Café glacé gourmand mixé avec crème au choix : Caramel, Noisette, Chocolat, Mocha, Vanille, Kitkat, Lotus, Oreo.',
    ingredients: ['Caramel', 'Noisette', 'Chocolat', 'Mocha', 'Vanille', 'Kitkat', 'Lotus', 'Oreo']
  },
  {
    id: 'cocktail-bubble-tea',
    name: 'Bubble Tea (au choix)',
    categoryId: 'cocktails',
    subGroup: 'Bubble Tea',
    price: 45,
    currency: 'DH',
    section: 'cafeteria',
    badge: 'Perles de Fruit',
    image: '/images/dishes/jus.webp',
    description: 'Thé glacé rafraîchissant avec perles éclatantes en bouche au choix : Pêche ou Fruits Rouges.',
    ingredients: ['Pêche', 'Fruits Rouges']
  },
  {
    id: 'cocktail-ice-tea',
    name: 'Ice Tea (au choix)',
    categoryId: 'cocktails',
    subGroup: 'Ice Tea & Latte',
    price: 35,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/jus.webp',
    description: 'Thé glacé infusé maison bien frais au choix : Pêche, Fruits Rouges ou Citron.',
    ingredients: ['Pêche', 'Fruits Rouges', 'Citron']
  },
  {
    id: 'cocktail-ice-latte',
    name: 'Ice Latte (au choix)',
    categoryId: 'cocktails',
    subGroup: 'Ice Tea & Latte',
    price: 35,
    currency: 'DH',
    section: 'cafeteria',
    image: '/images/dishes/jus.webp',
    description: 'Latte frappé sur glaçons au choix : Strawberry Ice Latte ou Blue Ice Latte.',
    ingredients: ['Strawberry Ice Latte', 'Blue Ice Latte']
  },

  // ==========================================
  // MENU ENFANTS (69 DH)
  // ==========================================
  {
    id: 'menu-enfant-spaghetti',
    name: 'Menu Enfants Spaghetti Bolognese',
    categoryId: 'menu-enfants',
    price: 69,
    currency: 'DH',
    section: 'cafeteria',
    badge: 'Formule Complète',
    isPopular: true,
    image: '/images/dishes/burger_gourmet.webp',
    description: 'Formule complète : Spaghetti bolognaises + Frites dorées + Jus de fruit + Une Boule De Glace Ou Crème Caramel.',
    ingredients: ['Spaghetti bolognaises', 'Frites', 'Jus de fruit', 'Boule de glace ou Crème caramel']
  },
  {
    id: 'menu-enfant-burger',
    name: 'Menu Enfants Hamburger',
    categoryId: 'menu-enfants',
    price: 69,
    currency: 'DH',
    section: 'cafeteria',
    badge: 'Formule Complète',
    isPopular: true,
    image: '/images/dishes/burger_gourmet.webp',
    description: 'Formule complète : Hamburger bœuf moelleux + Frites croustillantes + Soda au choix + Une Boule De Glace Ou Crème Caramel.',
    ingredients: ['Hamburger bœuf', 'Frites', 'Soda', 'Boule de glace ou Crème caramel']
  }
]

interface Default3DModelSpec {
  glb: string
  usdz?: string
  diameterMeters: number
}

function getDefault3DModelForProduct(p: Product): Default3DModelSpec | null {
  if (p.categoryId === 'pizza') {
    return { glb: '/models/pizza.glb', diameterMeters: 0.30 }
  }
  if (p.categoryId === 'burgers' || p.id === 'menu-enfant-burger') {
    return { glb: '/models/burger.glb', diameterMeters: 0.18 }
  }
  if (p.id === 'pate-lasagne-viande' || p.id === 'pate-lasagne-fruits-mer') {
    return { glb: '/models/lasagne.glb', usdz: '/models/lasagne.usdz', diameterMeters: 0.24 }
  }
  if (p.id === 'pate-penne-scampi' || p.id === 'pate-tagliatelles-chef' || p.id === 'pate-linguini-poulet') {
    return { glb: '/models/pasta-sauce.glb', usdz: '/models/pasta-sauce.usdz', diameterMeters: 0.26 }
  }
  if (p.categoryId === 'pates' || p.id === 'menu-enfant-spaghetti') {
    return { glb: '/models/spaghetti.glb', usdz: '/models/spaghetti.usdz', diameterMeters: 0.26 }
  }
  if (p.categoryId === 'grillades' || p.id === 'plat-mixte-grille') {
    return { glb: '/models/grillade.glb', usdz: '/models/grillade.usdz', diameterMeters: 0.28 }
  }
  if (p.id === 'plat-chef-viande') {
    return { glb: '/models/escalope.glb', diameterMeters: 0.28 }
  }
  if (p.categoryId === 'plats') {
    return { glb: '/models/plat-gourmet.glb', usdz: '/models/plat-gourmet.usdz', diameterMeters: 0.28 }
  }
  if (
    p.id === 'dessert-tiramisu' ||
    p.id === 'dessert-coupe-fruits' ||
    p.id === 'dessert-assiette-fruit-saison-1p' ||
    p.id === 'dessert-assiette-gourmande-fruits' ||
    p.id === 'jus-zaazae'
  ) {
    return { glb: '/models/coupe-fruits.glb', usdz: '/models/coupe-fruits.usdz', diameterMeters: 0.18 }
  }
  if (
    p.id === 'dessert-assiette-gourmande-italienne' ||
    p.id === 'crepe-special' ||
    p.id === 'gaufre-special'
  ) {
    return { glb: '/models/dessert-chocolat.glb', diameterMeters: 0.16 }
  }
  if (p.categoryId === 'glaces' || p.id === 'dessert-nougat-glacee') {
    return { glb: '/models/glace.glb', usdz: '/models/glace.usdz', diameterMeters: 0.16 }
  }
  return null
}

export const products: Product[] = rawProducts.map((item) => {
  if (item.model3dUrl) return item
  const spec = getDefault3DModelForProduct(item)
  if (!spec) return item
  return {
    ...item,
    has3DModel: true,
    model3dUrl: spec.glb,
    modelUsdzUrl: spec.usdz,
    modelFileName: spec.glb.split('/').pop(),
    modelUsdzFileName: spec.usdz ? spec.usdz.split('/').pop() : undefined,
    modelSource: 'scan-3d',
    scannedDiameterMeters: spec.diameterMeters
  }
})
