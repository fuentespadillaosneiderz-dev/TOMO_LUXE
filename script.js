const FALLBACK_IMG = "img/tomo-luxe-perfumes.png";
const WHATSAPP_PHONE = "573000000000"; // Cambia por tu número real con indicativo
const WOMPI_CHECKOUT_URL = ""; // Opcional: pega aquí tu enlace real de pago Wompi

const PRODUCTS = [
  {
    id: 1,
    name: "9AM DIVE",
    brand: "Afnan",
    category: "hombres",
    price: 185000,
    image: "img/9am-dive.jpg",
    desc: "Fragancia aromática acuática fresca y energética. Abre con limón, menta, grosellas negras y pimienta rosa; evoluciona hacia manzana, incienso y cedro, cerrando sobre una base limpia de jengibre, sándalo, pachulí y jazmín. Ideal para uso diario y climas cálidos."
  },
  {
    id: 2,
    name: "212 HEROES FOREVER YOUNG",
    brand: "Carolina Herrera",
    category: "hombres",
    price: 340000,
    image: "img/212 Heroes-Forever-Young.jpg",
    desc: "Aroma aromático frutal moderno y juvenil con salida vibrante de pera, jengibre y cannabis; corazón herbáceo de geranio y salvia, y un fondo masculino de almizcle y cuero."
  },
  {
    id: 3,
    name: "BLUE SEDUCTION",
    brand: "Antonio Banderas",
    category: "hombres",
    price: 145000,
    image: "img/Blueseduction.jpg",
    desc: "Fragancia oriental fougère fresca y seductora. Combina melón, bergamota, menta y grosellas negras en la salida con notas acuáticas, manzana verde y capuchino, asentadas sobre ámbar y maderas suaves."
  },
  {
    id: 4,
    name: "THE ONE",
    brand: "Dolce & Gabbana",
    category: "hombres",
    price: 330000,
    image: "img/The-One.jpg",
    desc: "Clásico amaderado especiado elegante y cálido. Destaca por su salida de toronja, cilantro y albahaca, un corazón envolvente de cardamomo y jengibre, y un fondo sensual de tabaco, ámbar y cedro."
  },
  {
    id: 5,
    name: "AVENTUS FOR HER",
    brand: "Creed",
    category: "unisex",
    price: 450000,
    image: "img/Aventus-for-Her.jpg",
    desc: "Chipre frutal sofisticado y potente. Inicia con manzana verde, bergamota, limón y pachulí; revela un corazón floral amaderado de rosa, sándalo y almizcle, y cierra con durazno, grosellas negras, lila y ámbar."
  },
  {
    id: 6,
    name: "CK IN2U",
    brand: "Calvin Klein",
    category: "unisex",
    price: 170000,
    image: "img/CK-IN2U-for-Her.jpg",
    desc: "Fragancia oriental floral cítrica y espontánea. Abre con toronja rosada, bergamota de Sicilia y hojas de grosellero rojo; continúa con cactus y orquídea, y descansa en vainilla, cedro rojo y ámbar."
  },
  {
    id: 7,
    name: "CK ONE SHOCK",
    brand: "Calvin Klein",
    category: "unisex",
    price: 175000,
    image: "img/CK-One-Shock-for-Her.jpg",
    desc: "Aroma oriental especiado dulce y urbano. Mezcla flor de pasionaria, amapola roja y peonía con chocolate mexicano, zarzamora y narciso, rematado con vainilla, almizcle y ámbar."
  },
  {
    id: 8,
    name: "Q BY DOLCE & GABBANA",
    brand: "Dolce & Gabbana",
    category: "unisex",
    price: 390000,
    image: "img/Q-by-Dolce-&-Gabbana.jpg",
    desc: "Fragancia aromática frutal con carácter magnético. Combina limón siciliano, naranja sanguina y jazmín en la apertura con un corazón jugoso de cereza y heliotropo sobre almizcle y cedro."
  },
  {
    id: 9,
    name: "212 SEXY",
    brand: "Carolina Herrera",
    category: "damas",
    price: 335000,
    image: "img/212-Sexy.jpg",
    desc: "Oriental floral cálido y envolvente. Abre con pimienta rosa, mandarina y bergamota; desarrolla un corazón dulce de algodón de azúcar, gardenia y flores, y finaliza con vainilla, sándalo y almizcle."
  },
  {
    id: 10,
    name: "212 VIP",
    brand: "Carolina Herrera",
    category: "damas",
    price: 345000,
    image: "img/212-VIP.jpg",
    desc: "Fragancia oriental vainilla festiva y glamurosa. Sus notas de salida de ron y maracuyá dan paso a un corazón cremoso de gardenia y almizcle, sobre una base cálida de vainilla y haba tonka."
  },
  {
    id: 11,
    name: "212 VIP ROSÉ I LOVE NY",
    brand: "Carolina Herrera",
    category: "damas",
    price: 355000,
    image: "img/212-VIP-Rosé-love.jpg",
    desc: "Edición floral frutal cremosa y vibrante con salida de bergamota y chabacano; un corazón aromático de jazmín egipcio y leche almizclada, y un fondo suave de pachulí y café."
  },
  {
    id: 12,
    name: "212 VIP ROSÉ RED",
    brand: "Carolina Herrera",
    category: "damas",
    price: 360000,
    image: "img/212-VIP-Rosé-Red.jpg",
    desc: "Aroma floral frutal especiado y audaz. Destaca por su toque chispeante de licor de frambuesa y tomate, seguido de rosa de Bulgaria y tiramisú sobre maderas elegantes y almizcle."
  },
  {
    id: 13,
    name: "212 VIP ROSÉ SMILEY",
    brand: "Carolina Herrera",
    category: "damas",
    price: 355000,
    image: "img/212-VIP-Rosé-Smiley.jpg",
    desc: "Fragancia floral frutal alegre y luminosa. Abre con mandarina de Madagascar y violeta; revela un corazón de lavanda y rosa, y cierra con bálsamo de abeto y notas amaderadas limpias."
  },
  {
    id: 14,
    name: "ACQUA DI GIOIA",
    brand: "Giorgio Armani",
    category: "damas",
    price: 295000,
    image: "img/Acqua-di-Gioia.jpg",
    desc: "Floral acuático refrescante inspirado en la naturaleza mediterránea. Combina limón de Amalfi y menta triturada con jazmín de agua, peonía y pimienta rosa sobre cedro de Virginia, ládano y azúcar moreno."
  },
  {
    id: 15,
    name: "ARMANI CODE FOR WOMEN",
    brand: "Giorgio Armani",
    category: "damas",
    price: 315000,
    image: "img/Armani-Code-for-Women.jpg",
    desc: "Fragancia floral cítrica misteriosa y seductora. Mezcla naranja italiana, naranja amarga y jazmín en la salida con flor de azahar del naranjo y jengibre, sobre un fondo dulce de miel de azahar y vainilla."
  },
  {
    id: 16,
    name: "BE DELICIOUS",
    brand: "DKNY",
    category: "damas",
    price: 235000,
    image: "img/Be-Delicious.jpg",
    desc: "Floral frutal fresco y jugoso centrado en la manzana verde crujiente, pepino y toronja, acompañado de magnolia, nardos, lirio de los valles y rosa sobre sándalo y ámbar blanco."
  },
  {
    id: 17,
    name: "BOMBSHELL",
    brand: "Victoria's Secret",
    category: "damas",
    price: 250000,
    image: "img/Bomba.jpg",
    desc: "Fragancia floral frutal chispeante y femenina. Abre con maracuyá, toronja, piña y fresa; florece con peonía Shangri-la, orquídea de vainilla y jazmín, y descansa en almizcle y maderas claras."
  },
  {
    id: 18,
    name: "BURBERRY HER",
    brand: "Burberry",
    category: "damas",
    price: 340000,
    image: "img/Buberry.jpg",
    desc: "Floral frutal gourmand moderno y adictivo. Destaca por una explosión de frutos rojos (fresa, frambuesa, zarzamora y cereza) suavizada por jazmín y violeta sobre almizcle, ámbar y vainilla."
  },
  {
    id: 19,
    name: "CAROLINA HERRERA",
    brand: "Carolina Herrera",
    category: "damas",
    price: 330000,
    image: "img/Carolina-Herrera.jpg",
    desc: "Icónico floral blanco clásico y atemporal. Sus notas de chabacano, flor de azahar y bergamota conducen a un bouquet opulento de nardos, jazmín e ylang-ylang sobre sándalo, ámbar y musgo."
  },
  {
    id: 20,
    name: "CH CAROLINA HERRERA",
    brand: "Carolina Herrera",
    category: "damas",
    price: 340000,
    image: "img/CH.jpg",
    desc: "Oriental floral sofisticado y acogedor. Combina frutas tropicales, bergamota y toronja con praliné, canela, rosa y jazmín sambac sobre gamuza, pachulí, sándalo y almizcle."
  },
  {
    id: 21,
    name: "CHANCE EAU DE PARFUM",
    brand: "Chanel",
    category: "damas",
    price: 420000,
    image: "img/Chance-Eau de-Parfum.jpg",
    desc: "Chipre floral envolvente y elegante. Abre con pimienta rosa, evoluciona hacia un corazón aterciopelado de jazmín e iris, y se asienta en pachulí, almizcle blanco y vainilla."
  },
  {
    id: 22,
    name: "CHANCE EAU FRAÎCHE",
    brand: "Chanel",
    category: "damas",
    price: 415000,
    image: "img/Chance-Eau-Fraîche.jpg",
    desc: "Chipre floral chispeante y lleno de vitalidad. Sus notas cítricas de limón y cedro se funden con jacinto de agua y jazmín sobre una estela limpia de madera de teca, iris, ámbar y almizcle blanco."
  },
  {
    id: 23,
    name: "CHANCE EAU TENDRE",
    brand: "Chanel",
    category: "damas",
    price: 425000,
    image: "img/Chance-Eau-Tendre.jpg",
    desc: "Floral frutal delicado y romántico. Mezcla membrillo y toronja en la salida con un corazón tierno de jacinto y jazmín, reposando sobre almizcle blanco, iris, cedro de Virginia y ámbar."
  },
  {
    id: 24,
    name: "CHANEL N°5",
    brand: "Chanel",
    category: "damas",
    price: 440000,
    image: "img/Chanel-N°5.jpg",
    desc: "El floral aldehídico más emblemático de la alta perfumería. Combina aldehídos luminosos, ylang-ylang y neroli con rosa de mayo, jazmín e iris sobre sándalo, vainilla, vetiver y almizcle."
  },
  {
    id: 25,
    name: "CLOUD",
    brand: "Ariana Grande",
    category: "damas",
    price: 240000,
    image: "img/cloud.jpg",
    desc: "Floral frutal gourmand cremoso y reconfortante. Abre con flor de lavanda, pera y bergamota; desarrolla crema batida, praliné y coco en el corazón, y cierra con almizcle y notas amaderadas."
  },
  {
    id: 26,
    name: "COCO MADEMOISELLE",
    brand: "Chanel",
    category: "damas",
    price: 430000,
    image: "img/Coco-Mademoiselle.jpg",
    desc: "Oriental floral vibrante y distinguido. Abre con naranja, mandarina y bergamota; revela un corazón de rosa turca, jazmín y mimosa, y finaliza con pachulí, almizcle blanco, vainilla y vetiver."
  },
  {
    id: 27,
    name: "DEVOTION",
    brand: "Dolce & Gabbana",
    category: "damas",
    price: 370000,
    image: "img/Devotion.jpg",
    desc: "Gourmand luminoso y sensual de tres notas maestras: salida de limón confitado, corazón radiante de flor de azahar del naranjo y un fondo cálido y cremoso de vainilla de Madagascar."
  },
  {
    id: 28,
    name: "ESCAPE",
    brand: "Calvin Klein",
    category: "damas",
    price: 185000,
    image: "img/Escape.jpg",
    desc: "Floral acuático aromático fresco y aventurero. Mezcla melón, manzanilla, caléndula y manzana con durazno, rosa, clavel y jazmín sobre sándalo, almizcle, musgo de roble y vainilla."
  },
  {
    id: 29,
    name: "ETERNITY FOR WOMEN",
    brand: "Calvin Klein",
    category: "damas",
    price: 190000,
    image: "img/Eternity-for-Women.jpg",
    desc: "Floral clásico limpio y romántico. Abre con notas verdes, fresia, salvia y cítricos; florece con clavel, azucena, lirio de los valles, narciso y rosa sobre almizcle, sándalo y heliotropo."
  },
  {
    id: 30,
    name: "EUPHORIA",
    brand: "Calvin Klein",
    category: "damas",
    price: 245000,
    image: "img/Euphoria.jpg",
    desc: "Oriental floral exótico e intenso. Sus notas de granada, caqui y acordes verdes dan paso a orquídea negra y flor de loto, sobre un fondo profundo de caoba, ámbar, violeta negra y crema batida."
  },
  {
    id: 31,
    name: "FANTASY",
    brand: "Britney Spears",
    category: "damas",
    price: 165000,
    image: "img/famtasy.jpg",
    desc: "Floral frutal gourmand dulce y juguetón. Inicia con kiwi, lichi rojo y membrillo; despliega un corazón goloso de chocolate blanco, quequito, orquídea y jazmín sobre almizcle, raíz de lirio y maderas."
  },
  {
    id: 32,
    name: "GOOD GIRL FANTASTIC PINK",
    brand: "Carolina Herrera",
    category: "damas",
    price: 390000,
    image: "img/Good Girl Fantastic Pink.jpg",
    desc: "Edición de coleccionista oriental floral con el icónico contraste de almendra y café en la salida, nardos y jazmín sambac en el corazón, y haba tonka, cacao y vainilla en el fondo."
  },
  {
    id: 33,
    name: "GOOD GIRL",
    brand: "Carolina Herrera",
    category: "damas",
    price: 380000,
    image: "img/Good Girl.jpg",
    desc: "Oriental floral audaz y magnético. Combina almendra, café, bergamota y limón con un bouquet opulento de nardos, jazmín sambac y flor de azahar sobre haba tonka, cacao, vainilla y praliné."
  },
  {
    id: 34,
    name: "GOOD GIRL GLORIOUS GOLD",
    brand: "Carolina Herrera",
    category: "damas",
    price: 395000,
    image: "img/Good-Girl-Glorious-Gold.jpg",
    desc: "Edición dorada intensa y festiva que equilibra almendra y café tostado con jazmín sambac y nardos luminosos, cerrando sobre un acorde cremoso de cacao, haba tonka y sándalo."
  },
  {
    id: 35,
    name: "GOOD GIRL LÉGÈRE",
    brand: "Carolina Herrera",
    category: "damas",
    price: 375000,
    image: "img/Good-Girl-Légère.jpg",
    desc: "Versión más luminosa y cremosa del clásico Good Girl. Abre con ylang-ylang, mandarina y bergamota; desarrolla jazmín y nardos en el corazón, y se funde en dulce de leche, haba tonka y sándalo."
  },
  {
    id: 36,
    name: "HER CONFESSION",
    brand: "Lattafa",
    category: "damas",
    price: 210000,
    image: "img/Her-Confession.jpg",
    desc: "Fragancia oriental floral cremosa y misteriosa. Abre con canela y acordes místicos; revela un corazón envolvente de jazmín, nardos e incienso, y descansa en vainilla, haba tonka y almizcle."
  },
  {
    id: 37,
    name: "LIGHT BLUE",
    brand: "Dolce & Gabbana",
    category: "damas",
    price: 260000,
    image: "img/Light-Blue.jpg",
    desc: "Floral frutal mediterráneo fresco y soleado. Destaca por su salida de limón siciliano, manzana, cedro y campanilla; corazón de bambú, jazmín y rosa blanca sobre cedro, almizcle y ámbar."
  },
  {
    id: 38,
    name: "ODYSSEY MARSHMALLOW",
    brand: "Armaf",
    category: "damas",
    price: 185000,
    image: "img/Odyssey-Marshmallow.jpg",
    desc: "Gourmand dulce y esponjoso con notas protagonistas de malvavisco avainillado, frutos rojos suaves y flores blancas cremosas sobre una estela cálida de almizcle dulce y ámbar."
  },
  {
    id: 39,
    name: "OMNIA AMETHYSTE",
    brand: "Bvlgari",
    category: "damas",
    price: 310000,
    image: "img/Omnia-Amethyste.jpg",
    desc: "Almizcle floral amaderado aterciopelado y elegante. Inicia con notas verdes y toronja rosada; florece con iris y rosa de Bulgaria, y finaliza sobre heliotropo y notas amaderadas suaves."
  },
  {
    id: 40,
    name: "OMNIA CORAL",
    brand: "Bvlgari",
    category: "damas",
    price: 320000,
    image: "img/Omnia-Coral.jpg",
    desc: "Floral frutal radiante y veraniego. Combina bergamota y bayas de Goji con nenúfar, flor de hibisco y granada, cerrando sobre una base limpia de almizcle y cedro de Virginia."
  },
  {
    id: 41,
    name: "OMNIA CRYSTALLINE",
    brand: "Bvlgari",
    category: "damas",
    price: 315000,
    image: "img/Omnia-Crystalline.jpg",
    desc: "Floral acuático puro y cristalino. Sus notas de bambú y pera nashi se entrelazan con flor de loto, té y casia sobre un fondo delicado de almizcle, madera de gaiac y musgo de roble."
  },
  {
    id: 42,
    name: "OMNIA PINK SAPPHIRE",
    brand: "Bvlgari",
    category: "damas",
    price: 325000,
    image: "img/Omnia-Pink-Sapphire.jpg",
    desc: "Floral efervescente y exótico. Abre con toronja rosada, toronja y pimienta rosa; revela un corazón tropical de frangipani y flor de tiaré sobre almizcle blanco, vainilla y maderas."
  },
  {
    id: 43,
    name: "SHOW ME LOVE",
    brand: "Escada",
    category: "damas",
    price: 220000,
    image: "img/Show-Me-Love.jpg",
    desc: "Floral frutal gourmand jugoso y encantador. Abre con mora azul dulce, continúa con un corazón luminoso de jazmín y remata con un acorde irresistible de macaron de mora azul."
  },
  {
    id: 44,
    name: "SORBETTO ROSSO",
    brand: "Escada",
    category: "damas",
    price: 215000,
    image: "img/Sorbetto-Rosso.jpg",
    desc: "Aromático frutal refrescante inspirado en la costa Amalfitana. Sus notas de pera, calone y naranja tangerina llevan a un corazón veraniego de sandía, sal de mar y fresa sobre praliné y almizcle."
  },
  {
    id: 45,
    name: "SWEET LIKE CANDY",
    brand: "Ariana Grande",
    category: "damas",
    price: 230000,
    image: "img/Sweet-Like-Candy.jpg",
    desc: "Floral frutal gourmand coqueto y dulce. Mezcla zarzamora, pera y bergamota con crema batida, malvavisco, grosellas negras y jazmín sobre vainilla y madera de cachemira."
  },
  {
    id: 46,
    name: "THANK U NEXT",
    brand: "Ariana Grande",
    category: "damas",
    price: 235000,
    image: "img/Thank.avif",
    desc: "Floral frutal gourmand moderno y divertido. Abre con frambuesa y pera; desarrolla un corazón cremoso de coco y rosa rosada, y finaliza con macarrón dulce y almizcle."
  },
  {
    id: 47,
    name: "SÌ GIORGIO ARMANI",
    brand: "Giorgio Armani",
    category: "damas",
    price: 360000,
    image: "img/Sì-Giorgio-Armani.jpg",
    desc: "Chipre frutal moderno, elegante y con gran fijación. Destaca por su licor de grosellas negras en la salida, rosa de mayo y fresia en el corazón, y vainilla, pachulí, ambroxan y notas amaderadas."
  },
  {
    id: 48,
    name: "MISS DIOR",
    brand: "Dior",
    category: "damas",
    price: 0,
    image: "img/MISS-DIOR.jpg",
    desc: "Floral aterciopelado y romántico con iris, peonía y lirio de los valles en la apertura; rosa centifolia, chabacano y durazno en el corazón, sobre vainilla, almizcle, haba tonka y sándalo."
  },
  {
    id: 49,
    name: "OLYMPEA",
    brand: "Paco Rabanne",
    category: "damas",
    price: 0,
    image: "img/OLYMPEA.jpg",
    desc: "Oriental floral sensual con su firma única de vainilla salada. Combina jazmín de agua, mandarina verde y flor de jengibre sobre ámbar gris, madera de cachemira y sándalo."
  },
  {
    id: 50,
    name: "LAYTON",
    brand: "Parfums de Marly",
    category: "unisex",
    price: 0,
    image: "img/LAYTON.jpg",
    desc: "Oriental floral amaderado de nicho intenso y distinguido. Abre con manzana, lavanda, bergamota y mandarina; corazón de geranio, violeta y jazmín sobre vainilla, cardamomo, sándalo y pimienta."
  },
  {
    id: 51,
    name: "OMBRE NOMADE",
    brand: "Louis Vuitton",
    category: "unisex",
    price: 0,
    image: "img/Ombre-Nomade.jpg",
    desc: "Oriental amaderado opulento y ahumado de altísima duración. Combina madera de oud, incienso y frambuesa con rosa, benjuí, abedul, azafrán y amberwood."
  },
  {
    id: 52,
    name: "HAWAS MEN",
    brand: "Rasasi",
    category: "hombres",
    price: 0,
    image: "img/HAWAS-MEN.jpg",
    desc: "Aromático acuático potente y magnético. Abre con manzana, bergamota, limón y canela; corazón de notas acuáticas, ciruela y cardamomo sobre ámbar gris, almizcle, pachulí y madera flotante."
  },
  {
    id: 53,
    name: "KHAMRAH",
    brand: "Lattafa",
    category: "unisex",
    price: 0,
    image: "img/KHAMRAH.jpg",
    desc: "Aromático especiado gourmand cálido y envolvente. Sus notas de canela, nuez moscada y bergamota dan paso a dátiles, praliné y nardos sobre vainilla, haba tonka, amberwood, mirra y benjuí."
  },
  {
    id: 54,
    name: "KHAMRAH QAHWA",
    brand: "Lattafa",
    category: "unisex",
    price: 0,
    image: "img/KHAMRAH-QAHWA.jpg",
    desc: "Oriental vainilla especiado con un giro intenso de café tostado. Combina canela, cardamomo y jengibre con praliné, frutas confitadas y flores blancas sobre café, vainilla, haba tonka y benjuí."
  },
  {
    id: 55,
    name: "KHAMRAH DUKHAN",
    brand: "Lattafa",
    category: "unisex",
    price: 0,
    image: "img/KHAMRAH-DUKHAN.jpg",
    desc: "Versión más oscura, especiada y ahumada de la línea Khamrah. Mezcla especias cálidas, pimiento morrón y mandarina con incienso, ládano y flor de azahar sobre tabaco, praliné, ámbar y haba tonka."
  }
];

let currentCategory = "all";
let searchQuery = "";
let cart = [];
let activeDetailProduct = null;
let detailQty = 1;
let checkoutItems = [];
let discountRate = 0;

const escapeHtml = (text) =>
  String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const formatCOP = (value) => {
  if (!value || value <= 0) return "Consultar precio";
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value);
};

const formatCOPDecimals = (value) =>
  "COP $ " +
  new Intl.NumberFormat("es-CO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);

function getFilteredProducts() {
  const q = searchQuery.trim().toLowerCase();
  return PRODUCTS.filter((p) => {
    const matchCat = currentCategory === "all" || p.category === currentCategory;
    const matchQ =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.desc && p.desc.toLowerCase().includes(q));
    return matchCat && matchQ;
  });
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const list = getFilteredProducts();
  if (!list.length) {
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:#a1a1aa;">No se encontraron perfumes.</p>`;
    return;
  }

  grid.innerHTML = list
    .map(
      (p) => `
      <article class="product-card card-category-${escapeHtml(p.category)}">
        <div>
          <span class="category-tag">${escapeHtml(p.category.toUpperCase())}</span>
          <div class="product-img-box" data-open-detail="${p.id}">
            <img class="product-img" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" />
          </div>
          <p class="product-brand">${escapeHtml(p.brand)}</p>
          <div class="product-badge" data-open-detail="${p.id}">✦ ${escapeHtml(p.name)} ✦</div>
          <p class="product-price">${formatCOP(p.price)}</p>
        </div>
        <div class="tl-card-btns">
          <button type="button" class="add-btn" data-add-cart="${p.id}">+ Agregar al carrito</button>
          <button type="button" class="tl-pay-now-btn" data-buy-now="${p.id}">Pagar ahora</button>
        </div>
      </article>
    `
    )
    .join("");

  grid.querySelectorAll(".product-img").forEach((img) => {
    img.addEventListener("error", () => {
      if (!img.src.endsWith(FALLBACK_IMG)) img.src = FALLBACK_IMG;
    }, { once: true });
  });
}

function applyCategoryFilter(category) {
  currentCategory = category;
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === category);
  });
  const sub = document.getElementById("categorySubtitle");
  const labels = {
    all: "PERFUMES",
    damas: "DAMAS",
    hombres: "HOMBRES",
    unisex: "UNISEX"
  };
  if (sub) sub.textContent = labels[category] || "PERFUMES";
  renderProducts();
}

function addToCart(productId, qty = 1) {
  const product = PRODUCTS.find((p) => p.id === Number(productId));
  if (!product) return;
  const existing = cart.find((item) => item.id === product.id);
  if (existing) existing.qty += qty;
  else cart.push({ ...product, qty });
  updateCartUI();
}

function updateCartUI() {
  const count = cart.reduce((acc, item) => acc + item.qty, 0);
  const total = cart.reduce((acc, item) => acc + (item.price || 0) * item.qty, 0);
  document.getElementById("cartCount").textContent = String(count);
  const mobileCount = document.getElementById("mobileCartCount");
  if (mobileCount) mobileCount.textContent = String(count);
  document.getElementById("cartTotal").textContent = total > 0 ? formatCOP(total) : "Consultar precio";

  const container = document.getElementById("cartItems");
  if (!cart.length) {
    container.innerHTML = `<p style="color:#a1a1aa;">Tu carrito está vacío.</p>`;
    return;
  }

  container.innerHTML = cart
    .map(
      (item, idx) => `
      <div class="cart-item">
        <div>
          <strong>${escapeHtml(item.name)}</strong>
          <div style="font-size:0.82rem;color:#a1a1aa;">${item.qty} × ${formatCOP(item.price)}</div>
        </div>
        <button type="button" data-remove-cart="${idx}" style="background:#27272a;color:#fff;border:none;border-radius:8px;padding:6px 10px;cursor:pointer;">✕</button>
      </div>
    `
    )
    .join("");
}

function openOverlay(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add("open");
  el.setAttribute("aria-hidden", "false");
}

function closeOverlay(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove("open");
  el.setAttribute("aria-hidden", "true");
}

function openDetailModal(productId) {
  const product = PRODUCTS.find((p) => p.id === Number(productId));
  if (!product) return;
  activeDetailProduct = product;
  detailQty = 1;

  document.getElementById("tlDetailCat").textContent = product.category.toUpperCase();
  document.getElementById("tlDetailName").textContent = product.name;
  document.getElementById("tlDetailBrand").textContent = product.brand;
  document.getElementById("tlDetailMetaBrand").textContent = product.brand;
  document.getElementById("tlDetailMetaCat").textContent = product.category;
  document.getElementById("tlDetailRef").textContent = `TL-${String(product.id).padStart(3, "0")}`;
  document.getElementById("tlDetailDesc").textContent =
    product.desc || `Fragancia ${product.name} de ${product.brand}.`;
  document.getElementById("tlDetailPrice").textContent = formatCOP(product.price);
  document.getElementById("tlQtyVal").textContent = "1";

  ["tlDetailImg", "pmThumb1", "pmThumb2", "pmThumb3"].forEach((id) => {
    const img = document.getElementById(id);
    if (img) {
      img.src = product.image;
      img.alt = product.name;
      img.onerror = () => { img.src = FALLBACK_IMG; };
    }
  });

  setZoom(1);
  document.querySelectorAll(".tl-thumb").forEach((btn, i) => btn.classList.toggle("active", i === 0));
  openOverlay("tlDetailModal");
}

function setZoom(scale) {
  const img = document.getElementById("tlDetailImg");
  if (img) img.style.transform = `scale(${scale})`;
}

function openCheckout(items, modeLabel = "Pagar ahora") {
  checkoutItems = items.length ? items : [...cart];
  if (!checkoutItems.length) return;
  discountRate = 0;
  document.getElementById("tlDiscInput").value = "";
  document.getElementById("tlDiscMsg").textContent = "";
  document.getElementById("tlCheckoutStatus").textContent = "";
  document.getElementById("tlCheckoutModeBadge").textContent = modeLabel;

  const orderBox = document.getElementById("tlOrderCompleteBox");
  const refundBox = document.getElementById("tlRefundFormBox");
  const refundReason = document.getElementById("tlRefundReason");
  const refundStatus = document.getElementById("tlRefundStatus");
  if (orderBox) orderBox.hidden = true;
  if (refundBox) refundBox.hidden = true;
  if (refundReason) refundReason.value = "";
  if (refundStatus) refundStatus.textContent = "";

  renderCheckoutSummary();
  openOverlay("tlCheckoutModal");
}

function renderCheckoutSummary() {
  const itemsBox = document.getElementById("tlChkItems");
  itemsBox.innerHTML = checkoutItems
    .map(
      (item) => `
      <div class="tl-chk-item">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" />
        <div style="flex:1;">
          <strong>${escapeHtml(item.name)}</strong>
          <div style="color:#64748b;font-size:0.78rem;">Cant: ${item.qty}</div>
        </div>
        <b>${formatCOP((item.price || 0) * item.qty)}</b>
      </div>
    `
    )
    .join("");

  const subtotal = checkoutItems.reduce((acc, i) => acc + (i.price || 0) * i.qty, 0);
  const discount = Math.round(subtotal * discountRate);
  const shipChecked = document.querySelector('input[name="tlShipping"]:checked');
  const shipping = shipChecked ? Number(shipChecked.dataset.cost || 0) : 0;
  const tip = document.getElementById("chkTip").checked ? 5000 : 0;
  const total = Math.max(0, subtotal - discount + shipping + tip);

  document.getElementById("tlChkSub").textContent = formatCOPDecimals(subtotal);
  document.getElementById("tlChkDisc").textContent = `- ${formatCOPDecimals(discount)}`;
  document.getElementById("tlChkShip").textContent = shipping ? formatCOPDecimals(shipping) : "GRATIS";
  document.getElementById("tlChkTip").textContent = formatCOPDecimals(tip);
  document.getElementById("tlChkTotal").textContent = formatCOPDecimals(total);
}

function buildWhatsAppOrderText() {
  const payMethod = document.querySelector('input[name="tlPayMethod"]:checked')?.value || "Wompi (Tarjeta / PSE)";
  const lines = checkoutItems.map((i) => `• ${i.name} x${i.qty} (${formatCOP((i.price || 0) * i.qty)})`);
  const total = document.getElementById("tlChkTotal").textContent;
  return encodeURIComponent(
    `Hola TOMO LUXE, quiero realizar este pedido:\n${lines.join("\n")}\nMétodo de pago: ${payMethod}\nTotal: ${total}`
  );
}

document.addEventListener("DOMContentLoaded", () => {
  const mobileBar = document.createElement("div");
  mobileBar.className = "tl-mobile-bar";
  mobileBar.innerHTML = `
    <a href="#catalogSection">Catálogo</a>
    <button type="button" id="mobileCartBtn">Carrito (<span id="mobileCartCount">0</span>)</button>
  `;
  document.body.appendChild(mobileBar);
  document.body.classList.add("mobile-dock-active");
  document.getElementById("mobileCartBtn").addEventListener("click", () => openOverlay("cartModal"));

  renderProducts();
  updateCartUI();

  const vinyl = document.getElementById("vinylPlatter");
  if (vinyl) vinyl.addEventListener("click", () => vinyl.classList.toggle("paused"));

  document.querySelectorAll("[data-hero-cat]").forEach((link) => {
    link.addEventListener("click", () => applyCategoryFilter(link.dataset.heroCat || "all"));
  });

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyCategoryFilter(btn.dataset.category || "all"));
  });

  const searchInput = document.getElementById("perfumeSearchInput");
  const clearBtn = document.getElementById("clearSearchBtn");
  const suggBox = document.getElementById("searchSuggestions");

  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value;
    clearBtn.classList.toggle("visible", Boolean(searchQuery.trim()));
    renderProducts();

    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      suggBox.classList.remove("open");
      return;
    }
    const matches = PRODUCTS.filter(
      (p) => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)
    );
    suggBox.innerHTML = matches.length
      ? matches
          .slice(0, 6)
          .map(
            (p) => `
          <div class="suggestion-item" data-open-detail="${p.id}">
            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" />
            <div class="suggestion-info">
              <span class="suggestion-name">${escapeHtml(p.name)}</span>
              <span class="suggestion-meta">${escapeHtml(p.brand)} · ${formatCOP(p.price)}</span>
            </div>
          </div>
        `
          )
          .join("")
      : `<div class="suggestion-empty">Sin coincidencias</div>`;
    suggBox.classList.add("open");
  });

  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    clearBtn.classList.remove("visible");
    suggBox.classList.remove("open");
    renderProducts();
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-wrapper")) suggBox.classList.remove("open");

    const detailTarget = e.target.closest("[data-open-detail]");
    if (detailTarget) {
      suggBox.classList.remove("open");
      openDetailModal(detailTarget.dataset.openDetail);
      return;
    }

    const addTarget = e.target.closest("[data-add-cart]");
    if (addTarget) {
      addToCart(addTarget.dataset.addCart, 1);
      addTarget.classList.add("added");
      addTarget.textContent = "✓ Agregado";
      setTimeout(() => {
        addTarget.classList.remove("added");
        addTarget.textContent = "+ Agregar al carrito";
      }, 900);
      return;
    }

    const buyTarget = e.target.closest("[data-buy-now]");
    if (buyTarget) {
      const p = PRODUCTS.find((item) => item.id === Number(buyTarget.dataset.buyNow));
      if (p) openCheckout([{ ...p, qty: 1 }], "Compra directa");
      return;
    }

    const removeCartBtn = e.target.closest("[data-remove-cart]");
    if (removeCartBtn) {
      cart.splice(Number(removeCartBtn.dataset.removeCart), 1);
      updateCartUI();
    }
  });

  document.getElementById("openCartBtn").addEventListener("click", () => openOverlay("cartModal"));
  document.getElementById("closeCartBtn").addEventListener("click", () => closeOverlay("cartModal"));
  document.getElementById("closeCartBackdrop").addEventListener("click", () => closeOverlay("cartModal"));
  document.getElementById("cartGoCheckoutBtn").addEventListener("click", () => {
    if (!cart.length) return;
    closeOverlay("cartModal");
    openCheckout([...cart], "Carrito");
  });
  document.getElementById("whatsappOrderBtn").addEventListener("click", () => {
    if (!cart.length) return;
    checkoutItems = [...cart];
    window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${buildWhatsAppOrderText()}`, "_blank", "noopener");
  });

  document.getElementById("tlCloseDetail").addEventListener("click", () => closeOverlay("tlDetailModal"));
  document.querySelector('[data-tl-close="detail"]').addEventListener("click", () => closeOverlay("tlDetailModal"));

  document.querySelectorAll(".tl-thumb").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tl-thumb").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      setZoom(Number(btn.dataset.tlZoom || 1));
    });
  });

  const zoomStage = document.getElementById("tlZoomStage");
  zoomStage.addEventListener("mousemove", (e) => {
    const rect = zoomStage.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const img = document.getElementById("tlDetailImg");
    img.style.transformOrigin = `${x}% ${y}%`;
    img.style.transform = "scale(1.65)";
  });
  zoomStage.addEventListener("mouseleave", () => setZoom(1));

  document.getElementById("tlQtyMinus").addEventListener("click", () => {
    detailQty = Math.max(1, detailQty - 1);
    document.getElementById("tlQtyVal").textContent = String(detailQty);
  });
  document.getElementById("tlQtyPlus").addEventListener("click", () => {
    detailQty += 1;
    document.getElementById("tlQtyVal").textContent = String(detailQty);
  });
  document.getElementById("tlDetailAddBtn").addEventListener("click", () => {
    if (!activeDetailProduct) return;
    addToCart(activeDetailProduct.id, detailQty);
    closeOverlay("tlDetailModal");
    openOverlay("cartModal");
  });
  document.getElementById("tlDetailBuyBtn").addEventListener("click", () => {
    if (!activeDetailProduct) return;
    closeOverlay("tlDetailModal");
    openCheckout([{ ...activeDetailProduct, qty: detailQty }], "Pagar ahora");
  });

  document.getElementById("tlCloseCheckout").addEventListener("click", () => closeOverlay("tlCheckoutModal"));
  document.querySelector('[data-tl-close="checkout"]').addEventListener("click", () => closeOverlay("tlCheckoutModal"));

  document.querySelectorAll('input[name="tlShipping"]').forEach((r) => {
    r.addEventListener("change", () => {
      document.querySelectorAll('input[name="tlShipping"]').forEach((inp) => {
        inp.closest(".tl-opt-card")?.classList.toggle("active", inp.checked);
      });
      renderCheckoutSummary();
    });
  });

  document.querySelectorAll('input[name="tlPayMethod"]').forEach((r) => {
    r.addEventListener("change", () => {
      document.querySelectorAll('input[name="tlPayMethod"]').forEach((inp) => {
        inp.closest(".tl-opt-card")?.classList.toggle("active", inp.checked);
      });
    });
  });

  document.querySelectorAll('input[name="tlBilling"]').forEach((r) => {
    r.addEventListener("change", () => {
      document.querySelectorAll('input[name="tlBilling"]').forEach((inp) => {
        inp.closest(".tl-opt-card")?.classList.toggle("active", inp.checked);
      });
      document.getElementById("tlAltBillingBox").hidden = r.value !== "diff" || !r.checked;
    });
  });

  document.getElementById("chkTip").addEventListener("change", renderCheckoutSummary);

  document.getElementById("tlDiscApply").addEventListener("click", () => {
    const code = document.getElementById("tlDiscInput").value.trim().toUpperCase();
    const msg = document.getElementById("tlDiscMsg");
    if (code === "TOMO10") {
      discountRate = 0.1;
      msg.textContent = "Descuento del 10% aplicado.";
    } else {
      discountRate = 0;
      msg.textContent = "Código no válido (prueba TOMO10).";
    }
    renderCheckoutSummary();
  });

  let lastOrderRef = "";

  function getSelectedPayMethod() {
    return document.querySelector('input[name="tlPayMethod"]:checked')?.value || "Wompi (Tarjeta / PSE)";
  }

  function showOrderCompletedUI(payMethod) {
    lastOrderRef = `TL-ORD-${Date.now().toString().slice(-6)}`;
    const statusEl = document.getElementById("tlCheckoutStatus");
    const orderBox = document.getElementById("tlOrderCompleteBox");
    const refundBox = document.getElementById("tlRefundFormBox");
    const refundReason = document.getElementById("tlRefundReason");
    const refundStatus = document.getElementById("tlRefundStatus");

    if (refundBox) refundBox.hidden = true;
    if (refundReason) refundReason.value = "";
    if (refundStatus) refundStatus.textContent = "";

    if (statusEl) {
      if (payMethod.startsWith("Wompi")) {
        statusEl.textContent = WOMPI_CHECKOUT_URL
          ? `Pedido ${lastOrderRef} registrado. Se abrió Wompi en otra pestaña.`
          : `Pedido ${lastOrderRef} registrado con Wompi (modo prueba: configura WOMPI_CHECKOUT_URL para cobro real).`;
      } else if (payMethod.startsWith("Nequi")) {
        statusEl.textContent = `Pedido ${lastOrderRef} registrado. Transfiere por Nequi/Bancolombia y envía tu comprobante por WhatsApp si lo deseas.`;
      } else {
        statusEl.textContent = `Pedido ${lastOrderRef} registrado para Pago contra entrega.`;
      }
    }

    if (orderBox) {
      orderBox.hidden = false;
      orderBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  document.getElementById("tlCheckoutForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const payMethod = getSelectedPayMethod();

    if (payMethod.startsWith("Wompi")) {
      if (WOMPI_CHECKOUT_URL) {
        window.open(WOMPI_CHECKOUT_URL, "_blank", "noopener,noreferrer");
      }
      showOrderCompletedUI(payMethod);
      return;
    }

    showOrderCompletedUI(payMethod);
  });

  document.getElementById("tlCheckoutWaBtn").addEventListener("click", () => {
    const payMethod = getSelectedPayMethod();
    window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${buildWhatsAppOrderText()}`, "_blank", "noopener");
    showOrderCompletedUI(payMethod);
  });

  document.getElementById("tlRefundBtn").addEventListener("click", () => {
    const refundBox = document.getElementById("tlRefundFormBox");
    if (refundBox) refundBox.hidden = !refundBox.hidden;
  });

  document.getElementById("tlRefundSendBtn").addEventListener("click", () => {
    const reason = document.getElementById("tlRefundReason").value.trim();
    const refundStatus = document.getElementById("tlRefundStatus");
    if (!reason) {
      if (refundStatus) refundStatus.textContent = "Escribe por qué deseas el reembolso antes de enviar.";
      return;
    }
    const email = document.getElementById("chkEmail").value.trim();
    const msg = encodeURIComponent(
      `Solicitud de reembolso - Pedido ${lastOrderRef || "TOMO LUXE"}\nCorreo: ${email || "No indicado"}\nMotivo: ${reason}`
    );
    window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${msg}`, "_blank", "noopener");
    if (refundStatus) refundStatus.textContent = "Solicitud de reembolso enviada por WhatsApp.";
  });
});