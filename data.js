// Contenu du site Le P’tit Glouton : sélections, escales (pays), produits et paniers.
// Les produits, marques et saveurs viennent du catalogue du document PFE.
// Les histoires sont des textes de marque à relire et valider par l’équipe.

const IMG = 'images/produits/';

export const SELECTIONS = {
  quebec:    { nom: 'Le Coin Québécois',                         devise: 'Du terroir d’ici, avec fierté',                  couleur: '#F5C97A' },
  asie:      { nom: 'L’Escale Asiatique',                         devise: 'Corée, Japon, Chine, Taïwan, Vietnam, Thaïlande', couleur: '#F0607E' },
  europe:    { nom: 'L’Aventure Européenne',                      devise: 'Allemagne, France, Italie, Pays-Bas, Royaume-Uni', couleur: '#6E9BE8' },
  ameriques: { nom: 'Le Voyage Américain',                        devise: 'Saveurs cultes et explosives',                    couleur: '#E8843A' },
  afrique:   { nom: 'Les Trésors du Moyen-Orient et d’Afrique',   devise: 'Saveurs florales, épicées et sucrées',            couleur: '#3FB58E' },
  insolite:  { nom: 'La Zone Insolite',                           devise: 'Produits rares, viraux et défis de dégustation',  couleur: '#B57BFF' },
};

export const ESCALES = [
  {
    id: 'quebec', pays: 'Québec', drapeau: '⚜️', ville: 'Rimouski — notre port d’attache',
    lat: 48.45, lon: -68.52, iso: ['124'], selection: 'quebec',
    titre: 'Le point de départ',
    histoire: [
      'Tout commence à Rimouski, là où le fleuve devient presque la mer. C’est ici, à La Grande Place, que Lam Ha, Mickael et Anthony ont décidé d’ouvrir une porte sur le monde : une boutique où chaque collation est un billet d’avion.',
      'Mais avant de partir loin, on goûte ce qui pousse chez nous. Au printemps, les cabanes à sucre fument dans les érablières : l’eau d’érable devient sirop, puis tire sur la neige, puis sucre à la crème — la recette que chaque grand-mère jure être la meilleure.',
    ],
    saviezVous: 'Le Québec produit à lui seul environ les trois quarts du sirop d’érable de la planète.',
    produits: [
      { nom: 'Douceurs de l’érable', marque: 'Artisans québécois', emoji: '🍁', saveurs: ['Tire d’érable', 'Sucre à la crème', 'Bonbons à l’érable'] },
      { nom: 'Trouvailles d’ici', marque: 'Producteurs du Québec', emoji: '🍫', saveurs: ['Chocolats', 'Croustilles', 'Sélection en cours'] },
    ],
  },
  {
    id: 'coree', pays: 'Corée du Sud', drapeau: '🇰🇷', ville: 'Séoul',
    lat: 37.57, lon: 126.98, iso: ['410'], selection: 'asie',
    titre: 'Le pays où l’on s’offre des bâtonnets',
    histoire: [
      'Chaque 11 novembre, la Corée du Sud se couvre de petits bâtonnets enrobés de chocolat. La date — 11/11 — ressemble à quatre Pepero bien alignés : alors on en offre à ses amis, à ses collègues, à son amoureux. Un biscuit devenu une fête.',
      'Mais la Corée, c’est aussi le feu. Les nouilles Buldak — « poulet de feu » — ont lancé des millions de défis en ligne : qui osera finir le bol ? Heureusement, le lait à la banane de Binggrae, dans sa petite bouteille ventrue, attend sur le comptoir pour éteindre l’incendie.',
    ],
    saviezVous: 'La bouteille ronde du lait à la banane Binggrae s’inspire des jarres traditionnelles coréennes en terre cuite.',
    produits: [
      { nom: 'Pepero', marque: 'Lotte', img: IMG + 'pepero.png', format: '32 à 50 g', desc: 'Biscuits enrobés de chocolat ou de crème.', saveurs: ['Amande', 'Original', 'Sésame blanc', 'Nude', 'Choco Cookie', 'White Cookie', 'Fraise', 'Snowy Almond', 'Crunchy'] },
      { nom: 'Buldak, nouilles piquantes au poulet', marque: 'Samyang', img: IMG + 'buldak.jpeg', format: '130 g', saveurs: ['3x spicy', '2x spicy', 'Habanero lime', 'Carbonara', 'Taco', 'Fromage', 'Yakisoba', 'Rosé', 'Carbonara crémeux', 'Sweet & spicy', '2x fromage'] },
      { nom: 'Choco Pie', marque: 'Lotte', img: IMG + 'choco-pie.png', format: '336 g', desc: 'En Corée, on l’offre comme un petit geste d’affection.', saveurs: ['Banane', 'Thé au lait sucre brun', 'Cacao', 'Matcha', 'Original'] },
      { nom: 'Lait aromatisé', marque: 'Binggrae', img: IMG + 'binggrae.png', format: '6 × 200 ml', saveurs: ['Banane', 'Melon', 'Fraise', 'Vanille', 'Café', 'Taro'] },
      { nom: 'Marine Boy', marque: 'Orion', img: IMG + 'marine-boy.jpeg', format: '35 g', saveurs: ['Poulet BBQ', 'Crevettes grillées', 'Tomate', 'Algues', 'Original', 'Chocolat', 'Poulet ail-beurre', 'Pizza'] },
    ],
  },
  {
    id: 'japon', pays: 'Japon', drapeau: '🇯🇵', ville: 'Tokyo',
    lat: 35.68, lon: 139.69, iso: ['392'], selection: 'asie',
    titre: 'Le chocolat porte-bonheur',
    histoire: [
      'Au Japon, « KitKat » se prononce « kitto katto », qui sonne comme « kitto katsu » : « tu vas sûrement réussir ». Avant les examens, les parents en glissent dans le sac des élèves, comme un petit talisman sucré.',
      'Le pays en a fait un terrain de jeu : thé matcha, fleur de cerisier et des centaines d’autres saveurs, parfois vendues dans une seule région. Et pour les apprentis chefs, Popin’ Cookin transforme une poudre et quelques gouttes d’eau en minuscules sushis, burgers ou gâteaux… qui se mangent !',
    ],
    saviezVous: 'Le Japon a connu plus de 300 saveurs différentes de KitKat au fil des années.',
    produits: [
      { nom: 'KitKat japonais', marque: 'KitKat', emoji: '🍵', saveurs: ['Matcha', 'Fleur de cerisier', 'Selon arrivage'] },
      { nom: 'Kits à cuisiner', marque: 'Popin’ Cookin', img: IMG + 'popin-cookin.png', desc: 'Des bonbons à assembler soi-même, comme une mini-cuisine.', saveurs: ['Sushis', 'Burgers', 'Gâteaux'] },
    ],
  },
  {
    id: 'chine', pays: 'Chine', drapeau: '🇨🇳', ville: 'Pékin',
    lat: 39.9, lon: 116.4, iso: ['156'], selection: 'asie',
    titre: 'Mille saveurs dans un sac de croustilles',
    histoire: [
      'En Chine, une croustille peut goûter la rose, le concombre, le crabe épicé ou le mapo tofu. Les saveurs suivent la cuisine des provinces : chaque sac devient une petite carte du pays, de la mer jusqu’aux montagnes du Sichuan.',
      'À l’heure du thé, on partage les pâtisseries : feuilletés au jaune d’œuf salé, gâteaux au taro, à la châtaigne, au fromage. Des bouchées qu’on offre en famille, surtout à la fête de la mi-automne, quand la lune est pleine.',
    ],
    saviezVous: 'Le jaune d’œuf salé caché au cœur des gâteaux de lune représente la pleine lune.',
    produits: [
      { nom: 'Lay’s, saveurs exclusives de Chine', marque: 'Lay’s', img: IMG + 'lays-chine.png', format: '90 g', saveurs: ['Rose', 'Algues grillées', 'Crevettes épicées', 'Avocat', 'Taro', 'Bacon', 'Truffe', 'Lime', 'Concombre', 'Mapo tofu', 'Steak ananas', 'Crêpe aux oignons', 'Crabe épicé', 'Tomate', 'Prunes séchées'] },
      { nom: 'Pâtisseries et snacks chinois', marque: 'Divers', img: IMG + 'patisseries-chinoises.jpeg', saveurs: ['Gâteau fourré au yaourt', 'Feuilleté au jaune d’œuf salé', 'Gâteau à la viande effilochée', 'Gâteau au fromage', 'Gâteau roulé à la crème', 'Gâteau à la châtaigne', 'Gâteau au taro', 'Gâteau de riz'] },
    ],
  },
  {
    id: 'taiwan', pays: 'Taïwan', drapeau: '🇹🇼', ville: 'Taipei',
    lat: 25.03, lon: 121.56, iso: ['158'], selection: 'asie',
    titre: 'La douceur des marchés de nuit',
    histoire: [
      'À Taïwan, la vie gourmande commence quand le soleil se couche. Dans les marchés de nuit, on flâne entre les étals de mochis tendres, de gâteaux fourrés et de thé aux perles — né sur l’île, d’ailleurs.',
      'Les mochis Seiki gardent ce moelleux de pâte de riz gluant, parfumé à la pêche blanche, au matcha, au sakura ou à la mangue. Les petits choux à la crème d’I-Mei, eux, glissent un nuage de crème dans les boîtes à lunch.',
    ],
    saviezVous: 'Le thé aux perles (bubble tea) a été inventé à Taïwan dans les années 1980.',
    produits: [
      { nom: 'Mochis', marque: 'Seiki', img: IMG + 'seiki-mochi.png', format: '130 g', saveurs: ['Pêche blanche', 'Fraise', 'Matcha', 'Sakura', 'Melon', 'Orange', 'Gelée d’amande', 'Mangue', 'Lime', 'Raisin', 'Kibi dango', 'Kaki séché'] },
      { nom: 'Choux à la crème', marque: 'I-Mei', img: IMG + 'imei-choux.jpeg', format: '57 g', saveurs: ['Chocolat', 'Fraise', 'Lait', 'Lime', 'Bleuet', 'Café'] },
    ],
  },
  {
    id: 'vietnam', pays: 'Vietnam', drapeau: '🇻🇳', ville: 'Hanoï',
    lat: 21.03, lon: 105.85, iso: ['704'], selection: 'asie',
    titre: 'Le plateau du Nouvel An',
    histoire: [
      'Au Vietnam, le Têt — le Nouvel An lunaire — ne se fête pas sans le plateau de douceurs posé au salon. On y pioche un bonbon en accueillant les visiteurs, on échange les vœux de l’année. Offrir une sucrerie, c’est souhaiter une année douce.',
      'Cette tradition, Lam Ha la connaît bien : c’est elle qui a voulu faire voyager jusqu’à Rimouski ces saveurs étonnantes — thé de lotus, longane salé au piment, café au lait. Des bonbons qui surprennent d’abord… puis qu’on n’oublie plus.',
    ],
    saviezVous: 'Le lotus est la fleur emblème du Vietnam : on en parfume le thé, les desserts et même les bonbons.',
    produits: [
      { nom: 'Bonbons Alpenliebe', marque: 'Alpenliebe', img: IMG + 'alpenliebe.jpeg', format: '232 g', saveurs: ['Thé de lotus', 'Longane salé et piment', 'Café au lait', 'Thé au lait', 'Pastèque', 'Matcha', 'Fraise et crème', 'Chocolat', 'Menthe', 'Pêche et pastèque'] },
      { nom: 'Bonbons durs', marque: 'Oishi', img: IMG + 'oishi.jpeg', format: '85 g', desc: 'Très populaires dans toute l’Asie du Sud-Est.', saveurs: ['Goyave', 'Soda glacé au citron', 'Litchi', 'Tamarin', 'Menthe', 'Citron salé', 'Kumquat', 'Yaourt'] },
    ],
  },
  {
    id: 'thailande', pays: 'Thaïlande', drapeau: '🇹🇭', ville: 'Bangkok',
    lat: 13.75, lon: 100.5, iso: ['764'], selection: 'asie',
    titre: 'La collation de la rue',
    histoire: [
      'À Bangkok, la cuisine de rue ne dort jamais. Entre deux tuk-tuks, on grignote des fruits au piment, des brochettes, et ce snack qui fait sursauter les visiteurs : le calmar séché épicé.',
      'Salé, sucré, pimenté et légèrement fumé, il résume l’équilibre thaï, où chaque bouchée cherche toutes les saveurs à la fois. Un défi pour les curieux, un réconfort pour les initiés.',
    ],
    saviezVous: 'La cuisine thaïe cherche l’équilibre entre le sucré, le salé, l’acide et le piquant — souvent dans un même plat.',
    produits: [
      { nom: 'Calmar épicé', marque: 'Bento', img: IMG + 'calmar-bento.jpeg', format: '20 g', saveurs: ['Épicé'] },
    ],
  },
  {
    id: 'france', pays: 'France', drapeau: '🇫🇷', ville: 'Nantes',
    lat: 47.22, lon: -1.55, iso: ['250'], selection: 'europe',
    titre: 'Les biscuits d’une histoire d’amour',
    histoire: [
      'En 1846, à Nantes, Jean-Romain Lefèvre et Pauline-Isabelle Utile se marient… et ouvrent une biscuiterie. Leurs initiales donnent un nom qui traversera les siècles : LU.',
      'Depuis, le Petit Écolier croque son chocolat, les Barquettes bercent la confiture comme de petits bateaux et les Pim’s cachent leur cœur fruité sous le chocolat. Des biscuits qui sentent la récré, de Nantes jusqu’à Rimouski.',
    ],
    saviezVous: 'On raconte que le Petit Beurre LU a 52 dents, comme les 52 semaines de l’année.',
    produits: [
      { nom: 'Biscuits LU', marque: 'LU (Lefèvre-Utile)', img: IMG + 'lu.jpeg', format: '120 g', saveurs: ['Barquette framboise', 'Barquette abricot', 'Barquette chocolat', 'Barquette fraise', 'Napolitain', 'Pim’s framboise', 'Pim’s fraise', 'Petit Écolier'] },
    ],
  },
  {
    id: 'allemagne', pays: 'Allemagne', drapeau: '🇩🇪', ville: 'Bonn',
    lat: 50.73, lon: 7.1, iso: ['276'], selection: 'europe',
    titre: 'Des oursons qui dansent',
    histoire: [
      'En 1920, à Bonn, Hans Riegel se lance avec un sac de sucre, une marmite et un rouleau à pâtisserie. Il assemble son nom et sa ville : HAns RIegel BOnn — HARIBO. Deux ans plus tard naissent des oursons dansants en gomme, ancêtres des célèbres Goldbären.',
      'Plus au sud, en 1932, Clara Ritter a une idée de génie : une tablette carrée qui tient dans la poche d’un veston sport sans se briser. Ritter Sport était né : carré, pratique, bon.',
    ],
    saviezVous: 'Le nom HARIBO est un acronyme : HAns RIegel, BOnn.',
    produits: [
      { nom: 'Bonbons gélifiés', marque: 'Haribo', img: IMG + 'haribo.jpeg', format: '142 g', saveurs: ['Goldbären', 'Happy Life', 'Tropifrutti', 'Phantasia', 'Matador Mix', 'Twin Snakes', 'Unicornilicious', 'Chamallows', 'Sour Spaghetti', 'Milkshake', 'Mario Kart', 'Harry Potter', 'Planeten', 'Piratos'] },
      { nom: 'Tablettes de chocolat', marque: 'Ritter Sport', img: IMG + 'ritter-sport.jpeg', format: '100 g', saveurs: ['Lait des Alpes', 'Noisettes entières', 'Amandes entières', 'Double caramel', 'Noix de coco', 'Fraise-yaourt', 'Nougat', 'Miel et sel', 'Menthe', 'Espresso', 'Brownie', 'Caramel salé'] },
    ],
  },
  {
    id: 'royaume-uni', pays: 'Royaume-Uni', drapeau: '🇬🇧', ville: 'Édimbourg',
    lat: 55.95, lon: -3.19, iso: ['826'], selection: 'europe',
    titre: 'L’art de tremper son biscuit',
    histoire: [
      'Au Royaume-Uni, l’heure du thé est presque sacrée, et la grande question est de savoir quel biscuit y tremper. McVitie’s, née à Édimbourg au 19e siècle, y répond depuis des générations.',
      'Le Hobnob, croquant à l’avoine, est arrivé en 1985. Son nom vient d’une vieille expression anglaise, « to hobnob », qui veut dire passer du bon temps entre amis. Le biscuit parfait pour une jasette autour d’une tasse.',
    ],
    saviezVous: 'Les Britanniques boivent environ 100 millions de tasses de thé par jour.',
    produits: [
      { nom: 'Hobnobs', marque: 'McVitie’s', img: IMG + 'hobnobs.jpeg', format: '255 g', saveurs: ['Avoine croquante'] },
    ],
  },
  {
    id: 'pays-bas', pays: 'Pays-Bas', drapeau: '🇳🇱', ville: 'Amsterdam',
    lat: 52.37, lon: 4.9, iso: ['528'], selection: 'europe',
    titre: 'L’heure du borrel',
    histoire: [
      'Aux Pays-Bas, la fin de journée a un nom : le borrel. On se retrouve entre amis avec des bols de borrelnootjes — des arachides enrobées d’une pâte croquante et épicée — et de tijgernootjes, tigrées comme leur nom.',
      'Juste à côté, les biscuits salés Buiteman font honneur au pays du fromage : cheddar, parmesan, gruyère et, bien sûr, gouda. Petit pays, grandes traditions d’apéro.',
    ],
    saviezVous: 'Le gouda tient son nom de la ville de Gouda, où on le négocie depuis le Moyen Âge.',
    produits: [
      { nom: 'Tijgernootjes et Borrelnootjes', marque: 'Duyvis', img: IMG + 'duyvis.png', format: '275 g', saveurs: ['Bacon et fromage', 'BBQ et paprika', 'Cocktail', 'Provençale', 'Orientale', 'Pesto', 'Paprika épicé'] },
      { nom: 'Biscuits au fromage', marque: 'Buiteman', img: IMG + 'buiteman.png', format: '75 g', saveurs: ['Cheddar', 'Parmigiano Reggiano', 'Gruyère', 'Gouda', 'Gouda et ciboulette'] },
    ],
  },
  {
    id: 'italie', pays: 'Italie', drapeau: '🇮🇹', ville: 'Rome',
    lat: 41.9, lon: 12.5, iso: ['380'], selection: 'europe',
    titre: 'La colazione en douceur',
    histoire: [
      'En Italie, le déjeuner du matin — la colazione — est sucré et rapide : un espresso, un cornetto, et on file. Misura en a imaginé des versions plus légères : sans lactose, au chocolat noir, aux fibres… et même au sirop d’érable.',
      'Une Italie qui prend soin d’elle sans renoncer au plaisir. Et un joli clin d’œil : les saveurs voyagent dans les deux sens, l’érable de chez nous s’invite aussi là-bas.',
    ],
    saviezVous: '« Misura » veut dire « mesure » en italien : le plaisir, avec équilibre.',
    produits: [
      { nom: 'Croissants et biscuits', marque: 'Misura', img: IMG + 'misura.jpeg', format: '246 g', saveurs: ['Chocolat sans lait', 'Érable et céréales', 'Fibrextra chocolat noir', 'Privolat abricot', 'Sans lactose', 'Baies et raisins', 'Citrouille, carotte, orange', 'Fibrextra miel'] },
    ],
  },
  {
    id: 'mexique', pays: 'Mexique', drapeau: '🇲🇽', ville: 'Mexico',
    lat: 19.43, lon: -99.13, iso: ['484'], selection: 'ameriques',
    titre: 'Le piquant qui roule',
    histoire: [
      'Au Mexique, on met du chili et de la lime sur presque tout : la mangue, le maïs, le melon d’eau. C’est dans cet esprit que naissent, en 1999, les Takis : des tortillas de maïs roulées serré et couvertes d’épices.',
      'Leur rouge vif et leur feu ont conquis les cours d’école du monde entier. Fuego, Blue Heat, Nacho intense : chaque sac est un défi qu’on se lance entre amis.',
    ],
    saviezVous: 'Le maïs est cultivé au Mexique depuis près de 9 000 ans.',
    produits: [
      { nom: 'Croustilles roulées', marque: 'Takis', img: IMG + 'takis.jpeg', format: '80 g', saveurs: ['Fuego', 'Blue Heat', 'Nacho intense', 'Xtrem lime', 'Chile limón', 'BBQ', 'Jalapeño'] },
    ],
  },
  {
    id: 'afrique-ouest', pays: 'Nigeria et Afrique de l’Ouest', drapeau: '🇳🇬', ville: 'Lagos',
    lat: 6.52, lon: 3.38, iso: ['566', '288'], selection: 'afrique',
    titre: 'Le croquant des jours de fête',
    histoire: [
      'Au Nigeria, quand approchent Noël ou un grand mariage, les cuisines s’animent : on pétrit, on découpe de petits carrés de pâte, on les fait frire jusqu’à ce qu’ils soient dorés. Ce sont les chin chin, croquants, légèrement sucrés, parfumés à la muscade ou à la vanille.',
      'Toute l’Afrique de l’Ouest partage cette générosité : le plantain grillé ou en croustilles, le riz jollof, les ragoûts d’arachide. Une cuisine pensée pour une grande tablée.',
    ],
    saviezVous: 'Le riz jollof fait l’objet d’une célèbre rivalité amicale entre le Nigeria et le Ghana : chacun jure avoir la meilleure recette.',
    produits: [
      { nom: 'Chin Chin', marque: 'Omotayo', img: IMG + 'chin-chin.jpeg', format: '70 g', saveurs: ['Original', 'Vanille', 'Muscade', 'Citron', 'Cayenne'] },
      { nom: 'Croustilles de plantain', marque: 'Soldanza', img: IMG + 'plantain.jpeg', format: '42 g', saveurs: ['Légèrement salé', 'Mûr naturellement sucré', 'Lime', 'Poivron doux', 'Doux-épicé'] },
      { nom: 'Plats ouest-africains', marque: 'AYO Foods', img: IMG + 'ayo.png', format: '283 g', saveurs: ['Riz jollof', 'Waakye', 'Poulet yassa', 'Ragoût de feuilles de manioc', 'Soupe egusi', 'Ragoût d’arachide', 'Aboboi'] },
    ],
  },
  {
    id: 'afrique-du-sud', pays: 'Afrique du Sud', drapeau: '🇿🇦', ville: 'Johannesburg',
    lat: -26.2, lon: 28.05, iso: ['710'], selection: 'afrique',
    titre: 'Autour du feu du braai',
    histoire: [
      'En Afrique du Sud, le braai — le barbecue — est presque une institution nationale. Et autour du feu, il y a souvent un sac de croustilles Simba, la marque au lion fondée en 1956.',
      'Parmi ses saveurs, une raconte tout un pays : le chakalaka, une relish de légumes épicée née dans les townships de Johannesburg. Chutney, steak grillé, piment… autant de goûts de là-bas, qu’on découvre ici.',
    ],
    saviezVous: 'Le 24 septembre, jour du Patrimoine, beaucoup de Sud-Africains le surnomment « National Braai Day ».',
    produits: [
      { nom: 'Croustilles', marque: 'Simba', img: IMG + 'simba.png', format: '120 g', saveurs: ['Chakalaka', 'Chutney', 'Sel et poivre', 'Bœuf grillé', 'Steak', 'Piment mexicain'] },
    ],
  },
  {
    id: 'turquie', pays: 'Turquie', drapeau: '🇹🇷', ville: 'Istanbul',
    lat: 41.0, lon: 28.98, iso: ['792'], selection: 'afrique', aVenir: true,
    titre: 'Prochaine escale : les délices d’Istanbul',
    histoire: [
      'On raconte qu’à Istanbul, à la fin du 18e siècle, le confiseur Hacı Bekir perfectionna le lokum : un cube moelleux à l’eau de rose, roulé dans le sucre glace, que l’Europe appellera « loukoum ».',
      'Cette escale est en préparation : l’équipe cherche les meilleurs importateurs pour vous ramener le vrai goût du Bosphore.',
    ],
    saviezVous: 'En anglais, le lokum porte un joli surnom : « Turkish delight », le délice turc.',
    produits: [],
  },
  {
    id: 'liban', pays: 'Liban', drapeau: '🇱🇧', ville: 'Beyrouth',
    lat: 33.89, lon: 35.5, iso: ['422'], selection: 'afrique', aVenir: true,
    titre: 'Prochaine escale : les biscuits des fêtes',
    histoire: [
      'Au Liban, à Pâques comme à l’Aïd, les familles se réunissent pour façonner les maamouls : de petits biscuits de semoule fourrés aux dattes, aux pistaches ou aux noix, pressés dans des moules de bois sculptés.',
      'Fleur d’oranger, eau de rose, pistache : des saveurs florales qui racontent des traditions millénaires. Cette escale arrive bientôt au P’tit Glouton.',
    ],
    saviezVous: 'La forme du maamoul change selon sa garniture : on devine ce qu’il cache avant même d’y goûter.',
    produits: [],
  },
];

export const ZONE_INSOLITE = {
  id: 'insolite', pays: 'La Zone Insolite', drapeau: '🌠', ville: 'En orbite autour du monde',
  selection: 'insolite',
  titre: 'Les bonbons venus d’Internet',
  histoire: [
    'Certaines gourmandises ne viennent pas d’un pays : elles viennent d’Internet. Elles tournent en orbite autour du monde, de vidéo en vidéo, jusqu’au jour où l’on peut enfin y goûter.',
    'Défis à l’aveugle, bonbons géants, gommes qui s’épluchent comme un vrai fruit : bienvenue dans la section la plus folle de la boutique. Ici, on ne déguste pas seulement — on filme sa réaction.',
  ],
  saviezVous: 'Dans Bean Boozled, chaque bonbon délicieux a un jumeau identique… au goût de chaussette sale ou d’œuf pourri. Bonne chance !',
  produits: [
    { nom: 'Bean Boozled', marque: 'Jelly Belly', img: IMG + 'bean-boozled.jpeg', desc: 'La roulette des jelly beans : délicieux ou dégoûtant ?', saveurs: ['Défi de dégustation'] },
    { nom: 'Dalgona Squid Game et biscuits Stranger Things', marque: 'Yummers', img: IMG + 'yummers-dalgona.png', format: '140 g et 135 g', saveurs: ['Vanille', 'Beurre', 'Chocolat et baies'] },
    { nom: 'Peelerz, gommes à éplucher', marque: 'Amos', img: IMG + 'amos-peelerz.jpeg', format: '170 g', saveurs: ['Raisin', 'Orange', 'Banane', 'Pêche', 'Mangue', 'Litchi', 'Melon d’eau', 'Fruit de la passion', 'Kiwi'] },
    { nom: 'Ourson géant', marque: 'Bonbon géant', img: IMG + 'ourson-geant.jpeg', saveurs: ['Framboise bleue', 'Mangue', 'Pomme verte'] },
    { nom: 'Gummies rétro', marque: 'Fandom Snacks', img: IMG + 'fandom.png', format: '125 g', saveurs: ['Pac-Man', 'Space Invaders', 'Tetris'] },
    { nom: 'Gummies thématiques', marque: 'eFrutti', img: IMG + 'efrutti.png', format: '77 g', saveurs: ['Boulangerie', 'Sac de lunch', 'Cinéma', 'Mardi taco'] },
  ],
};

export const PANIERS = [
  { nom: 'Découverte', prix: '25 à 40 $', emoji: '🎁', texte: 'Une première escale : quelques trouvailles d’un pays ou d’une région, avec sa carte de voyage illustrée.' },
  { nom: 'Classique', prix: '50 à 75 $', emoji: '🧺', texte: 'Un vrai voyage : plusieurs pays, sucré et salé, présenté à la main avec ruban et papier de soie.' },
  { nom: 'Premium', prix: '100 à 150 $ et plus', emoji: '👑', texte: 'Le tour du monde complet, pour les grandes occasions et les cadeaux d’entreprise. Composition sur mesure.' },
];

// ------------------------------------------------------------------
// Films animés et répliques de Glou, la mascotte.
// scene.decor : éléments de paysage (voir DECORS dans film.js), dessinés de l’arrière vers l’avant.
// scene.particules : petales, feuilles, lanternes, confettis, neige, pluie, braises, bulles, etoiles, sucre.
// Pour utiliser une vraie vidéo à la place du décor : ajouter video: 'videos/mon-pays.mp4' à l’escale.
// ------------------------------------------------------------------
const SCENES = {
  quebec:          { ciel: ['#1b2a4a', '#e8843a'], decor: ['collines', 'fleuve', 'erables', 'cabane', 'phare'], particules: 'feuilles', emojis: ['🍁', '🥞', '🍯'], accent: '#F5C97A' },
  coree:           { ciel: ['#1d1a3a', '#f0607e'], decor: ['montagnes', 'tourSeoul', 'hanok'], particules: 'sucre', emojis: ['🥢', '🍌', '🌶️', '🍫', '🍜'], accent: '#ffd27a' },
  japon:           { ciel: ['#2b1d4a', '#ffb7c5'], decor: ['fuji', 'cerisier', 'torii'], particules: 'petales', emojis: ['🍵', '🌸', '🍫', '🍣'], accent: '#ffd27a' },
  chine:           { ciel: ['#140b2e', '#c0392b'], decor: ['lune', 'muraille', 'pagode'], particules: 'lanternes', emojis: ['🥮', '🏮', '🍵'], accent: '#ffb347' },
  taiwan:          { ciel: ['#120d2a', '#6e5bd0'], decor: ['lune', 'montagnes', 'tour101'], particules: 'lanternes', emojis: ['🧋', '🍡', '🌙'], accent: '#7fe0c8' },
  vietnam:         { ciel: ['#2a1640', '#f5a95a'], decor: ['karsts', 'eau', 'jonque', 'lotus'], particules: 'lanternes', emojis: ['🏮', '🌸', '🍬', '🍵'], eau: '#2f3f6e' },
  thailande:       { ciel: ['#3a1236', '#ff9a3c'], decor: ['soleil', 'stupa', 'palmiers'], particules: 'braises', emojis: ['🌶️', '🦑', '🥭'], accent: '#ffd27a' },
  france:          { ciel: ['#1e2a5a', '#9ec5ff'], decor: ['collines', 'eiffel'], particules: 'sucre', emojis: ['🥐', '🍪', '🥖'], accent: '#ffd27a' },
  allemagne:       { ciel: ['#18243f', '#7aa2e3'], decor: ['montagnes', 'chateau', 'sapins'], particules: 'neige', emojis: ['🐻', '🍫', '🥨'], accent: '#ffd27a' },
  'royaume-uni':   { ciel: ['#2a2f45', '#a6b4c8'], decor: ['collines', 'bigben'], particules: 'pluie', emojis: ['☕', '🫖', '🍪', '☂️'], accent: '#ffd27a' },
  'pays-bas':      { ciel: ['#1f3a5f', '#ffd27a'], decor: ['eau', 'moulin', 'tulipes'], particules: 'petales', emojis: ['🌷', '🧀', '🥜'], eau: '#2a4a78', accent: '#F5C97A' },
  italie:          { ciel: ['#2b1a3d', '#ffb366'], decor: ['soleil', 'collines', 'colisee', 'cypres'], particules: 'sucre', emojis: ['☕', '🥐', '🍋'], accent: '#ffcf8a' },
  mexique:         { ciel: ['#2b0f3a', '#ff6b3d'], decor: ['soleil', 'pyramide', 'cactus'], particules: 'confettis', emojis: ['🌶️', '🌽', '🍋', '🌮'], accent: '#ffd27a' },
  'afrique-ouest': { ciel: ['#3a1a10', '#ffb347'], decor: ['soleil', 'collines', 'baobab'], particules: 'braises', emojis: ['🥜', '🍌', '🥘'], accent: '#ffe08a' },
  'afrique-du-sud':{ ciel: ['#2a1238', '#ff8c42'], decor: ['soleil', 'montagneTable', 'acacia'], particules: 'braises', emojis: ['🔥', '🌶️', '🦁'], accent: '#ffd27a' },
  turquie:         { ciel: ['#1b1240', '#e88aa8'], decor: ['lune', 'mosquee'], particules: 'etoiles', emojis: ['🍬', '☕', '🌹'], accent: '#ffd27a' },
  liban:           { ciel: ['#1a2440', '#f7c59f'], decor: ['collines', 'cedre'], particules: 'sucre', emojis: ['🌰', '🌸', '🍪'], accent: '#ffd27a' },
  insolite:        { ciel: ['#0b0620', '#5b2a9a'], decor: ['planetes'], particules: 'etoiles', emojis: ['😱', '🤢', '😋', '🤯', '🍬'], accent: '#B57BFF' },
};

const GLOU = {
  quebec: 'Ici, c’est chez nous ! Le sucre à la crème de ma grand-mère est imbattable… chut, ne le dis à personne.',
  coree: 'Attention, les Buldak piquent ! Garde un lait à la banane à portée de main 🍌',
  japon: 'Un KitKat avant un examen ? Kitto katsu… ça porte chance !',
  chine: 'Des croustilles à la rose ? J’ai dit oui avant même de lire le sac.',
  taiwan: 'Les mochis, c’est comme des nuages qu’on peut manger.',
  vietnam: 'Lam Ha me l’a appris : au Têt, on goûte un bonbon pour une année douce 🏮',
  thailande: 'Le calmar épicé, c’est le défi du jour. Tu oses ?',
  france: 'Un Petit Écolier dans une main, une Barquette dans l’autre : la récré parfaite !',
  allemagne: 'Les oursons dansent ? Moi aussi ! 🐻',
  'royaume-uni': 'Trempe ton Hobnob… mais pas trop longtemps, sinon plouf !',
  'pays-bas': 'Borrel veut dire apéro. C’est mon mot néerlandais préféré.',
  italie: 'Un cornetto, un espresso… et on file !',
  mexique: 'Takis Fuego : 3, 2, 1… qui crie en premier ?',
  'afrique-ouest': 'Le chin chin croque comme de petits feux d’artifice.',
  'afrique-du-sud': 'Autour du braai, il y a toujours une place pour un glouton.',
  turquie: 'Je fais déjà mes valises pour Istanbul… les loukoums m’attendent !',
  liban: 'Les maamouls arrivent bientôt. J’ai déjà réservé ma part.',
  insolite: 'Bean Boozled : un bonbon sur deux goûte la chaussette. J’ai perdu trois fois.',
};

// ------------------------------------------------------------------
// Contenu des films en épisodes : tradition, mot du pays, quiz, astuce de dégustation.
// mot.lang : code de langue pour la prononciation par la voix du navigateur (si disponible).
// quiz.bonne : index de la bonne réponse dans choix (l’ordre est mélangé à l’affichage).
// ------------------------------------------------------------------
const EPISODES = {
  quebec: {
    tradition: { titre: 'Le temps des sucres', texte: 'Chaque printemps, quand les nuits gèlent et que les jours dégèlent, l’eau d’érable se met à couler. On se retrouve à la cabane : on verse le sirop bouillant sur la neige, on l’enroule sur un bâton… et la tire est prête.', accessoires: ['🍁', '❄️', '🥞', '🪵'] },
    mot: { mot: 'Se sucrer le bec', prononciation: 'se su-cré le bèk', sens: 'Manger des sucreries, se gâter un peu.', langue: 'Québécois', lang: 'fr-CA' },
    quiz: { question: 'Quelle part du sirop d’érable mondial vient du Québec ?', choix: ['Environ les trois quarts', 'Environ 10 %', 'Environ la moitié'], bonne: 0, explication: 'Le Québec produit environ les trois quarts du sirop d’érable de la planète !' },
    astuce: 'À savourer avec un chocolat chaud, après une journée dehors.',
  },
  coree: {
    tradition: { titre: 'Le Pepero Day', texte: 'Le 11 novembre, les vitrines de Séoul débordent de boîtes de Pepero emballées comme des cadeaux. Amis, collègues, amoureux : on s’offre des bâtonnets pour se dire qu’on tient les uns aux autres.', accessoires: ['🎁', '🥢', '💝', '🍫'] },
    mot: { mot: '맛있다', prononciation: 'ma-chit-ta', sens: 'C’est délicieux !', langue: 'Coréen', lang: 'ko-KR' },
    quiz: { question: 'Pourquoi offre-t-on des Pepero le 11 novembre ?', choix: ['Parce que 11/11 ressemble à des bâtonnets', 'C’est l’anniversaire de Lotte', 'C’est la fête des récoltes'], bonne: 0, explication: 'Les quatre « 1 » de la date ressemblent à quatre Pepero alignés !' },
    astuce: 'Les Buldak se dégustent avec un verre de lait… ou un lait à la banane !',
  },
  japon: {
    tradition: { titre: 'Le porte-bonheur des examens', texte: 'En hiver, saison des examens d’entrée, les KitKat se glissent dans les sacs d’école. Certains emballages laissent même une place pour écrire un mot d’encouragement.', accessoires: ['🍫', '📚', '🌸', '✏️'] },
    mot: { mot: 'いただきます', prononciation: 'i-ta-da-ki-mass', sens: 'Merci pour ce repas — on le dit avant de manger.', langue: 'Japonais', lang: 'ja-JP' },
    quiz: { question: 'À quoi ressemble le mot « KitKat » en japonais ?', choix: ['« Tu vas sûrement réussir »', '« Bon voyage »', '« Encore un morceau »'], bonne: 0, explication: '« Kitto katto » sonne comme « kitto katsu » : tu vas sûrement réussir !' },
    astuce: 'Le KitKat au matcha se savoure avec un thé vert bien chaud.',
  },
  chine: {
    tradition: { titre: 'La fête de la mi-automne', texte: 'À la pleine lune de la mi-automne, les familles se réunissent dehors pour admirer la lune. On partage des gâteaux de lune et des lanternes illuminent les rues.', accessoires: ['🥮', '🏮', '🌕', '🍵'] },
    mot: { mot: '好吃', prononciation: 'hao-tchi', sens: 'C’est bon !', langue: 'Mandarin', lang: 'zh-CN' },
    quiz: { question: 'Quelle saveur de croustilles Lay’s existe en Chine ?', choix: ['La rose', 'La poutine', 'Le sirop d’érable'], bonne: 0, explication: 'Rose, concombre, mapo tofu… les saveurs suivent la cuisine des provinces.' },
    astuce: 'Les pâtisseries se partagent avec une tasse de thé oolong.',
  },
  taiwan: {
    tradition: { titre: 'Les marchés de nuit', texte: 'Shilin, Raohe, Ningxia : à Taipei, chaque soir, des centaines de kiosques s’allument. On grignote en marchant, d’un étal à l’autre, jusque tard dans la nuit.', accessoires: ['🧋', '🍡', '🏮', '🌙'] },
    mot: { mot: '夜市', prononciation: 'yé-che', sens: 'Marché de nuit', langue: 'Mandarin de Taïwan', lang: 'zh-TW' },
    quiz: { question: 'Quelle boisson est née à Taïwan ?', choix: ['Le thé aux perles', 'Le café latte', 'Le lait à la banane'], bonne: 0, explication: 'Le bubble tea a été inventé à Taïwan dans les années 1980.' },
    astuce: 'Sortez les mochis 10 minutes avant : ils sont plus moelleux à température ambiante.',
  },
  vietnam: {
    tradition: { titre: 'Le Têt', texte: 'Pour le Nouvel An lunaire, on nettoie la maison, on la décore de branches de fleurs de pêcher ou d’abricotier jaune, et les enfants reçoivent des enveloppes rouges porte-bonheur.', accessoires: ['🧧', '🌼', '🏮', '🍬'] },
    mot: { mot: 'Ngon quá!', prononciation: 'ngonne koua', sens: 'C’est trop bon !', langue: 'Vietnamien', lang: 'vi-VN' },
    quiz: { question: 'Que reçoivent les enfants pour le Têt ?', choix: ['Des enveloppes rouges', 'Des œufs en chocolat', 'Des chaussettes'], bonne: 0, explication: 'Les enveloppes rouges (lì xì) portent chance pour la nouvelle année.' },
    astuce: 'Le bonbon au longane salé et piment : à goûter… lentement !',
  },
  thailande: {
    tradition: { titre: 'Loy Krathong', texte: 'À la pleine lune de novembre, on dépose sur l’eau de petits radeaux de feuilles de bananier ornés de fleurs et de bougies. La rivière se couvre de lumières.', accessoires: ['🕯️', '🌸', '🌕', '🛶'] },
    mot: { mot: 'อร่อย', prononciation: 'a-roï', sens: 'Délicieux !', langue: 'Thaï', lang: 'th-TH' },
    quiz: { question: 'Quelles saveurs la cuisine thaïe cherche-t-elle à équilibrer ?', choix: ['Sucré, salé, acide et piquant', 'Seulement le sucré', 'Le chaud et le froid'], bonne: 0, explication: 'Souvent toutes à la fois, dans le même plat !' },
    astuce: 'Le calmar épicé : un petit morceau à la fois, un verre d’eau à côté.',
  },
  france: {
    tradition: { titre: 'L’heure du goûter', texte: 'Vers 16 h, à la sortie de l’école, c’est l’heure sacrée du goûter : un biscuit, un fruit, parfois un carré de chocolat glissé dans un morceau de pain.', accessoires: ['🍪', '🎒', '🥛', '🍫'] },
    mot: { mot: 'Le goûter', prononciation: 'le gou-té', sens: 'La collation de 16 h des enfants en France.', langue: 'Français de France', lang: 'fr-FR' },
    quiz: { question: 'D’où vient le nom LU ?', choix: ['Des initiales de Lefèvre et Utile', 'Du mot « lune »', 'Du nom d’un bateau'], bonne: 0, explication: 'Jean-Romain Lefèvre et Pauline-Isabelle Utile : L et U !' },
    astuce: 'Les Barquettes se trempent… dans un verre de lait froid.',
  },
  allemagne: {
    tradition: { titre: 'Les marchés de Noël', texte: 'En décembre, les places des villes allemandes s’illuminent de chalets en bois : pain d’épices, amandes grillées, chocolats… et, bien sûr, des sachets d’oursons.', accessoires: ['🎄', '🐻', '🥨', '⭐'] },
    mot: { mot: 'Lecker!', prononciation: 'lè-keur', sens: 'Délicieux !', langue: 'Allemand', lang: 'de-DE' },
    quiz: { question: 'Pourquoi la tablette Ritter Sport est-elle carrée ?', choix: ['Pour tenir dans la poche d’un veston sport', 'Pour s’empiler plus haut', 'À cause d’une erreur de moule'], bonne: 0, explication: 'C’était l’idée de Clara Ritter, en 1932.' },
    astuce: 'La tablette carrée se partage en 16 carrés parfaits.',
  },
  'royaume-uni': {
    tradition: { titre: 'L’afternoon tea', texte: 'L’après-midi, on sort la théière, les tasses fines et les biscuits. Et on débat du sujet le plus sérieux du pays : faut-il tremper son biscuit, et combien de temps ?', accessoires: ['🫖', '☕', '🍪', '☂️'] },
    mot: { mot: 'A cuppa', prononciation: 'a keu-pa', sens: 'Une bonne tasse de thé.', langue: 'Anglais britannique', lang: 'en-GB' },
    quiz: { question: 'Que veut dire « to hobnob » ?', choix: ['Passer du bon temps entre amis', 'Courir sous la pluie', 'Faire cuire de l’avoine'], bonne: 0, explication: 'Le Hobnob est donc le biscuit des bonnes jasettes !' },
    astuce: 'Un Hobnob, trois secondes dans le thé, pas une de plus !',
  },
  'pays-bas': {
    tradition: { titre: 'Le borrel du vendredi', texte: 'Le vendredi en fin d’après-midi, collègues et amis se retrouvent pour le vrijdagmiddagborrel — le borrel du vendredi — autour de noix, de cubes de fromage et de bitterballen.', accessoires: ['🧀', '🥜', '🌷', '🚲'] },
    mot: { mot: 'Gezellig', prononciation: 'gue-zè-lirh', sens: 'Chaleureux, convivial : quand on est bien ensemble.', langue: 'Néerlandais', lang: 'nl-NL' },
    quiz: { question: 'Comment appelle-t-on l’apéro aux Pays-Bas ?', choix: ['Le borrel', 'Le fika', 'La siesta'], bonne: 0, explication: 'Le fika, c’est la pause-café suédoise !' },
    astuce: 'Les tijgernootjes en apéro, avec quelques cubes de gouda.',
  },
  italie: {
    tradition: { titre: 'La colazione au bar', texte: 'Le matin, beaucoup d’Italiens s’arrêtent au bar du coin : un cappuccino, un cornetto, quelques mots avec le barista… et la journée peut commencer.', accessoires: ['☕', '🥐', '🛵', '🍋'] },
    mot: { mot: 'Che buono!', prononciation: 'ké bouo-no', sens: 'Que c’est bon !', langue: 'Italien', lang: 'it-IT' },
    quiz: { question: 'Que veut dire « misura » en italien ?', choix: ['Mesure', 'Matin', 'Miel'], bonne: 0, explication: 'Misura : le plaisir, avec mesure.' },
    astuce: 'Un croissant Misura et un café : la colazione à la maison.',
  },
  mexique: {
    tradition: { titre: 'Le Día de Muertos', texte: 'Début novembre, les familles décorent des autels de fleurs orange, de bougies et de papel picado — des guirlandes de papier découpé — pour honorer leurs proches dans la joie et les couleurs.', accessoires: ['🌼', '🕯️', '💀', '🎉'] },
    mot: { mot: '¡Qué rico!', prononciation: 'ké rri-ko', sens: 'Que c’est bon !', langue: 'Espagnol du Mexique', lang: 'es-MX' },
    quiz: { question: 'En quelle année sont nés les Takis ?', choix: ['1999', '1950', '2015'], bonne: 0, explication: 'Les Takis sont nés au Mexique en 1999.' },
    astuce: 'Takis et quartier de lime fraîche : le duo des amateurs de piquant.',
  },
  'afrique-ouest': {
    tradition: { titre: 'La grande marmite', texte: 'Dans bien des familles ouest-africaines, le grand repas des fêtes rassemble tout le monde autour d’une immense marmite de riz jollof, partagée entre voisins et amis.', accessoires: ['🥘', '🍌', '🥜', '🎶'] },
    mot: { mot: 'Chop', prononciation: 'tchop', sens: 'Manger, en pidgin nigérian.', langue: 'Pidgin nigérian', lang: 'en-NG' },
    quiz: { question: 'Quels pays se disputent la meilleure recette de riz jollof ?', choix: ['Le Nigeria et le Ghana', 'Le Maroc et l’Égypte', 'Le Kenya et l’Éthiopie'], bonne: 0, explication: 'Une rivalité amicale… et très savoureuse !' },
    astuce: 'Les chin chin à la muscade se grignotent comme du maïs soufflé.',
  },
  'afrique-du-sud': {
    tradition: { titre: 'Le braai', texte: 'Le braai, c’est plus qu’un barbecue : c’est un moment de rassemblement. On allume un feu de bois, on jase longtemps avant que la viande grille, et tout le monde est le bienvenu.', accessoires: ['🔥', '🥩', '🌽', '☀️'] },
    mot: { mot: 'Lekker', prononciation: 'lè-keur', sens: 'Super, délicieux : on l’entend partout en Afrique du Sud.', langue: 'Afrikaans', lang: 'af-ZA' },
    quiz: { question: 'Qu’est-ce que le chakalaka ?', choix: ['Une relish de légumes épicée', 'Une danse traditionnelle', 'Un oiseau'], bonne: 0, explication: 'Une relish née dans les townships de Johannesburg.' },
    astuce: 'Les croustilles chakalaka, avec une trempette fraîche.',
  },
  turquie: {
    tradition: { titre: 'L’art de recevoir', texte: 'En Turquie, on offre à l’invité un thé dans un petit verre en forme de tulipe, souvent avec des loukoums. Refuser une deuxième tournée ? Presque impossible !', accessoires: ['🍵', '🍬', '🌹', '🌙'] },
    mot: { mot: 'Afiyet olsun', prononciation: 'a-fi-yèt ol-sounn', sens: 'Bon appétit !', langue: 'Turc', lang: 'tr-TR' },
    quiz: { question: 'Comment appelle-t-on le lokum en anglais ?', choix: ['Turkish delight', 'Sweet cube', 'Rose candy'], bonne: 0, explication: 'Le « délice turc » !' },
    astuce: 'Escale à venir : dites-nous en boutique quelles saveurs vous aimeriez goûter !',
  },
  liban: {
    tradition: { titre: 'Les maamouls de fête', texte: 'Avant Pâques et l’Aïd, la cuisine devient un atelier : petits et grands remplissent la pâte, la pressent dans les moules de bois, puis saupoudrent de sucre glace.', accessoires: ['🌰', '🌸', '🍪', '🌿'] },
    mot: { mot: 'Sahtein', prononciation: 'sah-tèïn', sens: 'Bon appétit — littéralement « deux santés ».', langue: 'Arabe libanais', lang: 'ar-LB' },
    quiz: { question: 'Avec quoi façonne-t-on les maamouls ?', choix: ['Des moules en bois sculptés', 'Une imprimante 3D', 'Des emporte-pièces en plastique'], bonne: 0, explication: 'Chaque forme de moule annonce une garniture différente.' },
    astuce: 'Escale à venir : les maamouls arrivent bientôt en boutique.',
  },
  insolite: {
    tradition: { titre: 'Le défi de dégustation', texte: 'Sur TikTok et YouTube, les défis de dégustation font le tour du monde : on goûte à l’aveugle, on filme sa réaction, on partage. Le pire bonbon devient le meilleur souvenir.', accessoires: ['📱', '😱', '🎬', '🍬'] },
    mot: { mot: 'Mukbang', prononciation: 'meuk-bang', sens: 'Vidéo où l’on mange devant la caméra — un mot venu de Corée.', langue: 'Coréen et Internet', lang: 'ko-KR' },
    quiz: { question: 'Dans Bean Boozled, que risque-t-on de goûter ?', choix: ['Une chaussette sale', 'Du sirop d’érable', 'Du thé vert'], bonne: 0, explication: 'Chaussette sale, œuf pourri… bonne chance !' },
    astuce: 'Jouez à Bean Boozled en famille : le perdant fait la vaisselle !',
  },
};

for (const e of [...ESCALES, ZONE_INSOLITE]) {
  e.scene = SCENES[e.id];
  e.glou = GLOU[e.id];
  Object.assign(e, EPISODES[e.id]);
}
