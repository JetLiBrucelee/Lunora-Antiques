const categoryTemplates = {
  "Clocks": {
    makers: ["Breguet", "Jaeger-LeCoultre", "Cartier", "Thomas Tompion", "John Harrison", "Vulliamy", "Dent", "Leroy et Fils", "Barraud & Lunds", "Benjamin Lewis Vulliamy", "Raingo Frères", "Le Roy & Fils", "Edward East", "James McCabe", "Charles Frodsham", "Matthew Norman", "Franz Hermle", "Kieninger", "Comitti", "Elliott"],
    materials: ["Bronze", "Gilt Bronze", "Mahogany", "Walnut", "Marble", "Ormolu", "Rosewood", "Oak", "Ebony", "Brass"],
    styles: ["Empire", "Georgian", "Victorian", "Art Deco", "Baroque", "Rococo", "Neoclassical", "Biedermeier", "Louis XV", "Louis XVI", "Regency", "Federal"],
    productTypes: ["Mantel Clock", "Wall Clock", "Longcase Clock", "Carriage Clock", "Skeleton Clock", "Bracket Clock", "Table Clock", "Mystery Clock", "Regulator", "Pocket Watch"],
    origins: ["French", "British", "Swiss", "German", "Austrian", "American", "Italian"],
    periods: ["17th Century", "18th Century", "19th Century", "20th Century"],
    adjectives: ["Exceptional", "Magnificent", "Superb", "Rare", "Important", "Fine", "Outstanding", "Elegant", "Distinguished", "Remarkable"],
    descriptors: ["with intricate gilt decoration", "featuring hand-painted dial", "with precision movement", "adorned with classical figures", "with striking mechanism", "featuring moon phase complication", "with enamel dial and Roman numerals", "displaying exceptional craftsmanship", "with original pendulum and key", "featuring automaton scene"],
    dimensions: ['18"H x 12"W x 6"D', '24"H x 14"W x 8"D', '30"H x 10"W x 6"D', '48"H x 16"W x 8"D', '84"H x 20"W x 12"D', '15"H x 10"W x 5"D', '6"H x 4"W x 3"D', '36"H x 12"W x 7"D'],
    priceRange: [8000, 250000],
  },
  "Furniture": {
    makers: ["Thomas Chippendale", "George Hepplewhite", "Thomas Sheraton", "André-Charles Boulle", "Jean-Henri Riesener", "Georges Jacob", "Duncan Phyfe", "Gillows of Lancaster", "Thomas Hope", "William Kent", "Robert Adam", "Charles Cressent", "Bernard van Risenburgh", "Martin Carlin", "John Linnell", "William Vile", "Ince & Mayhew", "Seddon Sons & Shackleton", "Holland & Sons", "Heal & Son"],
    materials: ["Mahogany", "Walnut", "Rosewood", "Oak", "Satinwood", "Ebony", "Kingwood", "Tulipwood", "Maple", "Cherry", "Pine", "Marquetry"],
    styles: ["Chippendale", "Georgian", "Victorian", "Queen Anne", "Regency", "Louis XV", "Louis XVI", "Empire", "Federal", "Arts & Crafts", "Art Deco", "William IV", "Sheraton", "Hepplewhite", "Adam"],
    productTypes: ["Chair", "Table", "Cabinet", "Desk", "Bookcase", "Chest of Drawers", "Sideboard", "Console Table", "Commode", "Settee", "Bureau", "Armoire", "Secretary", "Vitrine", "Etagere", "Dining Table", "Writing Table"],
    origins: ["British", "French", "American", "Italian", "Dutch", "German"],
    periods: ["17th Century", "18th Century", "19th Century", "20th Century"],
    adjectives: ["Grand", "Magnificent", "Superb", "Exquisite", "Stately", "Rare", "Important", "Fine", "Elegant", "Handsome"],
    descriptors: ["with original brass hardware", "featuring elaborate marquetry inlay", "with hand-carved foliate decoration", "displaying exceptional figured grain", "with gilt bronze mounts", "featuring original leather surface", "with serpentine front and cabriole legs", "adorned with classical motifs", "with crossbanded top and inlaid border", "featuring original finish and patina"],
    dimensions: ['30"H x 48"W x 24"D', '36"H x 72"W x 18"D', '42"H x 60"W x 22"D', '84"H x 48"W x 16"D', '29"H x 54"W x 30"D', '38"H x 28"W x 26"D', '34"H x 42"W x 20"D', '96"H x 84"W x 18"D'],
    priceRange: [5000, 180000],
  },
  "Jewelry": {
    makers: ["Cartier", "Van Cleef & Arpels", "Tiffany & Co.", "Bvlgari", "Harry Winston", "Boucheron", "Chaumet", "Chopard", "Graff", "David Webb", "JAR", "Verdura", "Jean Schlumberger", "Suzanne Belperron", "René Boivin", "Mauboussin", "Mellerio dits Meller", "Garrard & Co.", "Asprey", "Fabergé"],
    materials: ["Gold", "Platinum", "Silver", "Rose Gold", "White Gold", "Yellow Gold"],
    styles: ["Art Deco", "Art Nouveau", "Victorian", "Edwardian", "Georgian", "Belle Époque", "Retro", "Mid-Century Modern", "Renaissance Revival", "Mughal"],
    productTypes: ["Necklace", "Ring", "Bracelet", "Brooch", "Earrings", "Pendant", "Tiara", "Cufflinks", "Watch", "Suite", "Choker", "Bangle"],
    origins: ["French", "British", "American", "Italian", "Indian", "Russian", "Swiss"],
    periods: ["18th Century", "19th Century", "20th Century"],
    adjectives: ["Extraordinary", "Breathtaking", "Magnificent", "Stunning", "Exquisite", "Rare", "Dazzling", "Opulent", "Spectacular", "Remarkable"],
    descriptors: ["set with brilliant-cut diamonds", "featuring natural Burmese rubies", "with Kashmir sapphire centerstone", "adorned with Colombian emeralds", "set with South Sea pearls", "featuring cabochon-cut stones", "with pavé diamond setting", "set with fancy yellow diamonds", "featuring calibré-cut sapphires", "with natural alexandrite"],
    dimensions: ['16" length', '7" circumference', 'Size 6.5', '2" diameter', '1.5" drop', '18" chain', '3" wingspan', '7.5" length'],
    priceRange: [12000, 450000],
  },
  "Silver": {
    makers: ["Paul Storr", "Hester Bateman", "Paul de Lamerie", "Georg Jensen", "Tiffany & Co.", "Christofle", "Odiot", "Buccellati", "Gorham", "Reed & Barton", "Thomas Pitts", "Matthew Boulton", "Robert Garrard", "Fabergé", "Omar Ramsden", "Charles Robert Ashbee", "Paul Revere II", "John Schofield", "Benjamin Smith", "Edward Barnard & Sons"],
    materials: ["Sterling Silver", "Silver-Gilt", "Silver Plate", "Vermeil", "Silver and Enamel"],
    styles: ["Georgian", "Victorian", "Edwardian", "Art Nouveau", "Art Deco", "Rococo", "Neoclassical", "Arts & Crafts", "Regency", "Empire"],
    productTypes: ["Tea Service", "Candelabra", "Epergne", "Tureen", "Coffee Pot", "Salver", "Wine Cooler", "Centerpiece", "Flatware Set", "Trophy Cup", "Box", "Jug", "Goblet", "Bowl", "Vase"],
    origins: ["British", "French", "American", "Italian", "Danish", "Russian", "German"],
    periods: ["17th Century", "18th Century", "19th Century", "20th Century"],
    adjectives: ["Magnificent", "Important", "Superb", "Fine", "Exceptional", "Rare", "Stunning", "Distinguished", "Elegant", "Outstanding"],
    descriptors: ["with repousse floral decoration", "featuring gadrooned borders", "with applied cast ornaments", "adorned with engraved armorial", "with bright-cut engraving", "featuring chased scroll decoration", "with original gilded interior", "adorned with classical figures", "with acanthus leaf handles", "featuring engine-turned decoration"],
    dimensions: ['12"H x 8"W', '14"H x 16"W', '6"H x 12"D', '10"H x 6"D', '18"H x 24"W', '8"H x 10"D', '4"L x 3"W x 2"H'],
    priceRange: [5000, 150000],
  },
  "Glass": {
    makers: ["Tiffany Studios", "René Lalique", "Emile Gallé", "Daum Nancy", "Steuben", "Baccarat", "Waterford", "Murano Workshop", "Venini", "Loetz", "Webb", "Stevens & Williams", "Val Saint Lambert", "Moser", "Lobmeyr"],
    materials: ["Glass", "Crystal", "Opaline Glass", "Cameo Glass", "Art Glass", "Favrile Glass", "Pâte de Verre"],
    styles: ["Art Nouveau", "Art Deco", "Victorian", "Baroque", "Mid-Century Modern", "Jugendstil", "Empire", "Venetian"],
    productTypes: ["Vase", "Bowl", "Decanter", "Chandelier", "Lamp", "Mirror", "Wine Glass Set", "Figurine", "Perfume Bottle", "Centerpiece", "Goblet", "Sculpture"],
    origins: ["French", "American", "Italian", "Czech", "Austrian", "British", "Irish", "Swedish"],
    periods: ["18th Century", "19th Century", "20th Century"],
    adjectives: ["Spectacular", "Stunning", "Rare", "Exceptional", "Magnificent", "Fine", "Outstanding", "Luminous", "Extraordinary", "Superb"],
    descriptors: ["with iridescent surface", "featuring cameo-carved overlay", "with applied glass decoration", "displaying opalescent qualities", "with etched classical scenes", "featuring acid-cut design", "with internally decorated patterns", "adorned with gilded highlights", "featuring aventurine inclusions", "with trailed glass decoration"],
    dimensions: ['14"H x 6"D', '8"H x 10"D', '12"H x 4"D', '18"H x 8"D', '24"H x 6"D', '6"H x 8"D', '48"H x 36"D'],
    priceRange: [4000, 120000],
  },
  "Decorative Arts": {
    makers: ["Fabergé", "Christofle", "Barbedienne", "Thomire", "Sèvres", "Royal Copenhagen", "Meissen", "Worcester", "Chelsea", "Florentine Workshop", "Imperial Workshop", "Han Dynasty Workshop", "Wedgwood", "Elkington", "Minton"],
    materials: ["Bronze", "Marble", "Gilt Bronze", "Terracotta", "Jade", "Ivory", "Enamel", "Onyx", "Alabaster", "Porphyry"],
    styles: ["Empire", "Art Deco", "Art Nouveau", "Renaissance", "Baroque", "Neoclassical", "Rococo", "Han", "Qing", "Victorian", "Gothic Revival", "Aesthetic Movement"],
    productTypes: ["Sculpture", "Bust", "Carving", "Vase", "Urn", "Obelisk", "Plaque", "Casket", "Figure Group", "Relief Panel", "Automaton", "Globe", "Coffer"],
    origins: ["French", "Italian", "Chinese", "Japanese", "British", "Russian", "German", "Austrian", "Egyptian", "Greek"],
    periods: ["15th Century", "16th Century", "17th Century", "18th Century", "19th Century", "20th Century", "2nd Century"],
    adjectives: ["Remarkable", "Important", "Extraordinary", "Magnificent", "Superb", "Rare", "Impressive", "Fine", "Museum-Quality", "Exceptional"],
    descriptors: ["with rich brown patina", "featuring gilt highlights", "with intricate chased decoration", "displaying exceptional detail", "with original polychrome", "featuring inlaid precious metals", "with allegorical scene", "adorned with classical mythology", "with elaborate surface treatment", "featuring mixed metal techniques"],
    dimensions: ['12"H x 8"W x 6"D', '24"H x 16"W x 12"D', '18"H x 10"W x 8"D', '8"H x 12"W x 6"D', '36"H x 20"W x 14"D', '6"H x 4"W x 3"D'],
    priceRange: [6000, 200000],
  },
  "Porcelain & Ceramics": {
    makers: ["Meissen", "Sèvres", "Royal Copenhagen", "Chelsea", "Derby", "Worcester", "Wedgwood", "Minton", "KPM Berlin", "Imperial Kilns", "Vienna", "Capodimonte", "Bow", "Staffordshire", "Herend"],
    materials: ["Porcelain", "Bone China", "Earthenware", "Stoneware", "Faience", "Majolica", "Celadon"],
    styles: ["Baroque", "Rococo", "Neoclassical", "Chinoiserie", "Ming", "Qing", "Imari", "Delft", "Art Nouveau", "Art Deco", "Victorian"],
    productTypes: ["Vase", "Figurine", "Plate", "Urn", "Tea Set", "Charger", "Bowl", "Jardinière", "Tureen", "Garniture Set", "Plaque", "Centerpiece"],
    origins: ["German", "French", "British", "Chinese", "Japanese", "Italian", "Danish", "Hungarian", "Dutch"],
    periods: ["15th Century", "16th Century", "17th Century", "18th Century", "19th Century", "20th Century"],
    adjectives: ["Exquisite", "Rare", "Important", "Magnificent", "Fine", "Superb", "Outstanding", "Charming", "Exceptional", "Beautiful"],
    descriptors: ["with hand-painted floral reserves", "featuring gilt ground decoration", "with cobalt blue and white design", "adorned with pastoral scenes", "with crossed swords mark", "featuring famille rose palette", "with underglaze blue decoration", "adorned with chinoiserie motifs", "with elaborate gilded borders", "featuring enameled figure decoration"],
    dimensions: ['15"H x 9"D', '12"H x 10"W x 8"D', '14"D', '18"H x 10"W', '8"H x 12"D', '6"H x 8"D', '24"H x 14"W'],
    priceRange: [3000, 180000],
  },
  "Lighting": {
    makers: ["Baccarat", "Tiffany Studios", "Caldwell & Co.", "Waterford", "Lobmeyr", "Osler", "Perry & Co.", "Hancock & Co.", "F. & C. Osler", "Lalique", "Daum", "Muller Frères", "Pairpoint", "Handel", "Gagneau"],
    materials: ["Crystal", "Bronze", "Gilt Bronze", "Glass", "Brass", "Iron", "Ormolu", "Alabaster", "Opaline"],
    styles: ["Empire", "Baroque", "Rococo", "Art Nouveau", "Art Deco", "Georgian", "Victorian", "Neoclassical", "Louis XV", "Louis XVI", "Gothic Revival"],
    productTypes: ["Chandelier", "Candelabra", "Table Lamp", "Sconce", "Floor Lamp", "Lantern", "Girandole", "Lustre", "Wall Light", "Bouillotte Lamp"],
    origins: ["French", "British", "American", "Austrian", "Italian", "Czech", "Irish"],
    periods: ["18th Century", "19th Century", "20th Century"],
    adjectives: ["Spectacular", "Magnificent", "Grand", "Elegant", "Superb", "Rare", "Impressive", "Fine", "Stunning", "Exceptional"],
    descriptors: ["with hand-cut crystal prisms", "featuring scrolling foliate arms", "with opaline glass shades", "adorned with crystal pendeloques", "with patinated bronze figures", "featuring stained glass shade", "with mercury gilded finish", "adorned with cast classical ornaments", "with etched glass hurricane shades", "featuring original candle fittings"],
    dimensions: ['48"H x 36"D', '28"H x 14"W', '24"H x 16"D', '18"H x 10"W', '60"H x 18"D', '36"H x 24"D', '12"H x 8"W'],
    priceRange: [5000, 180000],
  },
  "Rugs & Textiles": {
    makers: ["Isfahan Workshop", "Tabriz Workshop", "Hereke Workshop", "Oushak Workshop", "Aubusson", "Savonnerie", "Gobelins", "Kashan Workshop", "Kerman Workshop", "Sultanabad Workshop", "Ziegler & Co.", "Bessarabian Workshop", "William Morris", "Donegal Workshop", "Merton Abbey"],
    materials: ["Silk", "Wool", "Cotton", "Silk & Wool", "Metallic Thread", "Tapestry Weave"],
    styles: ["Traditional", "Ottoman", "Safavid", "Mughal", "Arts & Crafts", "Art Deco", "Aubusson", "Savonnerie", "Tribal", "Classical"],
    productTypes: ["Rug", "Carpet", "Tapestry", "Runner", "Prayer Rug", "Kilim", "Wall Hanging", "Embroidered Panel", "Silk Panel"],
    origins: ["Persian", "Turkish", "French", "Indian", "Chinese", "Afghan", "Caucasian", "British", "Egyptian"],
    periods: ["16th Century", "17th Century", "18th Century", "19th Century", "20th Century"],
    adjectives: ["Exceptional", "Magnificent", "Rare", "Important", "Fine", "Superb", "Outstanding", "Extraordinary", "Stunning", "Museum-Quality"],
    descriptors: ["with intricate medallion design", "featuring all-over floral pattern", "with vegetable dyed colors", "displaying exceptional knot density", "with Tree of Life motif", "featuring hunting scene design", "with prayer niche composition", "adorned with arabesque borders", "with pictorial narrative design", "featuring silk highlights"],
    dimensions: ["10' x 7'", "12' x 9'", "15' x 10'", "8' x 5'", "20' x 12'", "6' x 4'", "14' x 10'", "3' x 12' (runner)"],
    priceRange: [8000, 250000],
  },
};


const antiqueImages = [
  "https://rauantiques.com/cdn/shop/files/31-1333_2_4ad534fa-19c7-4258-90b5-8587c4311778.png?v=1715329754&width=700",
  "https://rauantiques.com/cdn/shop/files/31-6605_2_86765a7c-1135-4c30-928b-eeeb158bdade.png?v=1772352392&width=700",
  "https://rauantiques.com/cdn/shop/files/31-5945_2.png?v=1738725491&width=700",
  "https://rauantiques.com/cdn/shop/files/31-5437_2.png?v=1769783315&width=700",
  "https://rauantiques.com/cdn/shop/files/31-8776_2_42b4dea7-69b1-4a51-89d5-074f7100e494.png?v=1754421886&width=700",
  "https://rauantiques.com/cdn/shop/files/29-3001_2.png?v=1758655627&width=700",
  "https://rauantiques.com/cdn/shop/files/29-9092_2.png?v=1715329180&width=700",
  "https://rauantiques.com/cdn/shop/files/32-1275_2.png?v=1767187605&width=700",
  "https://rauantiques.com/cdn/shop/files/32-1818_2_1178c42d-43aa-4df0-b428-1c02d548b421.png?v=1772370937&width=700",
  "https://rauantiques.com/cdn/shop/files/29-1585_2_609c44fa-bbec-443f-8c7f-3ccd6ca749b2.png?v=1758655615&width=700",
  "https://rauantiques.com/cdn/shop/files/31-3838_2_aa10773a-95f5-41f1-ab59-95d49831cace.png?v=1715329658&width=700",
];

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

function slugify(name: string): string {
  return name.toLowerCase()
    .replace(/['']/g, '')
    .replace(/[&]/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function pick<T>(arr: T[], rand: () => number): T {
  return arr[Math.floor(rand() * arr.length)];
}

function priceInRange(range: number[], rand: () => number): number {
  const min = range[0];
  const max = range[1];
  const raw = min + rand() * (max - min);
  return Math.round(raw / 500) * 500;
}

export function generateProducts(count: number, startingId: number = 31): Array<{
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  images: string[];
  category: string;
  period: string;
  maker: string;
  material: string;
  origin: string;
  style: string;
  productType: string;
  dimensions: string;
  featured: boolean;
  inStock: boolean;
  itemNumber: string;
}> {
  const rand = seededRandom(42);
  const categories = Object.keys(categoryTemplates);
  const generated: Array<any> = [];
  const usedSlugs = new Set<string>();

  for (let i = 0; i < count; i++) {
    const category = categories[i % categories.length];
    const tmpl = categoryTemplates[category as keyof typeof categoryTemplates];

    const adj = pick(tmpl.adjectives, rand);
    const maker = pick(tmpl.makers, rand);
    const productType = pick(tmpl.productTypes, rand);
    const material = pick(tmpl.materials, rand);
    const origin = pick(tmpl.origins, rand);
    const style = pick(tmpl.styles, rand);
    const period = pick(tmpl.periods, rand);
    const descriptor = pick(tmpl.descriptors, rand);
    const dimensions = pick(tmpl.dimensions, rand);
    const price = priceInRange(tmpl.priceRange, rand);

    let name = `${adj} ${origin} ${style} ${productType}`;
    if (rand() > 0.5) {
      name = `${adj} ${maker} ${productType}`;
    }
    if (rand() > 0.7) {
      name = `${period} ${origin} ${material} ${productType}`;
    }

    let slug = slugify(name);
    let attempt = 0;
    while (usedSlugs.has(slug)) {
      attempt++;
      slug = slugify(name) + `-${attempt}`;
    }
    usedSlugs.add(slug);

    const itemNum = `LGA-${(startingId + i).toString().padStart(4, '0')}`;

    const description = `A ${adj.toLowerCase()} ${period.toLowerCase()} ${productType.toLowerCase()} by ${maker}, crafted in ${material.toLowerCase()} ${descriptor}. This ${origin.toLowerCase()} ${style.toLowerCase()} masterpiece exemplifies the finest traditions of ${category.toLowerCase()} craftsmanship. The piece showcases extraordinary attention to detail and represents an important example of ${period.toLowerCase()} artistry. Acquired from a distinguished private collection.`;

    const shortDescription = `${adj} ${material.toLowerCase()} ${productType.toLowerCase()} ${descriptor}`;

    generated.push({
      name,
      slug,
      description,
      shortDescription,
      price,
      images: [antiqueImages[i % antiqueImages.length]],
      category,
      period,
      maker,
      material,
      origin,
      style,
      productType,
      dimensions,
      featured: false,
      inStock: rand() > 0.08,
      itemNumber: itemNum,
    });
  }

  return generated;
}
