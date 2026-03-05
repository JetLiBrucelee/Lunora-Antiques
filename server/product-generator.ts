const realAntiqueProducts = [
  {
    image: "https://rauantiques.com/cdn/shop/files/31-1333_2_4ad534fa-19c7-4258-90b5-8587c4311778.png?v=1715329754&width=700",
    name: "Ornamental Turning Lathe by Holtzapffel & Co.",
    shortDescription: "Antique ornamental lathe with collection of carving tools by Holtzapffel & Co.",
    description: "A remarkable ornamental turning lathe by the celebrated firm of Holtzapffel & Co., accompanied by an extensive collection of original carving tools. This exceptional piece of precision engineering represents the pinnacle of Victorian-era craftsmanship. The lathe features intricate brass fittings and a robust iron frame, designed for the creation of decorative turned objects. Holtzapffel & Co. was renowned as the finest maker of ornamental turning lathes in the 19th century, producing instruments of unparalleled quality for discerning collectors and craftsmen.",
    price: 188500,
    category: "Decorative Arts",
    period: "19th Century",
    maker: "Holtzapffel & Co.",
    material: "Iron & Brass",
    origin: "British",
    style: "Victorian",
    productType: "Ornamental Lathe",
    dimensions: '60"H x 48"W x 24"D',
    itemPrefix: "31-1333",
  },
  {
    image: "https://rauantiques.com/cdn/shop/files/31-6605_2_86765a7c-1135-4c30-928b-eeeb158bdade.png?v=1772352392&width=700",
    name: "The Yates Gold Cup",
    shortDescription: "Rare Georgian gold presentation cup, hallmarked London 1801",
    description: "An extraordinarily rare and historically significant gold cup, hallmarked London 1801. This magnificent presentation piece was crafted as a token of respect for William Yates, bearing an eloquent inscription commemorating his important services. Gold cups of this period are exceptionally rare, as most were melted down during times of economic hardship. The elegant neoclassical form features delicate engraved decoration and a beautifully proportioned silhouette characteristic of the finest Georgian goldsmithing.",
    price: 178500,
    category: "Silver",
    period: "19th Century",
    maker: "London Goldsmith",
    material: "Gold",
    origin: "British",
    style: "Georgian",
    productType: "Presentation Cup",
    dimensions: '8"H x 5"D',
    itemPrefix: "31-6605",
  },
  {
    image: "https://rauantiques.com/cdn/shop/files/31-5945_2.png?v=1738725491&width=700",
    name: "Monumental Three-Train Bracket Clock by J.C. Jennens & Sons",
    shortDescription: "Exceptional English bracket clock with three-train movement, circa 1880",
    description: "A monumental and exceptionally rare three-train bracket clock by the distinguished English firm of J.C. Jennens & Sons, circa 1880. This imposing timepiece features an elaborately carved case with architectural details, housing a complex three-train movement with Westminster chime. The silvered dial displays Roman numerals with finely engraved spandrels and subsidiary dials. The movement strikes on a nest of eight bells with additional hour strike on a coiled gong, producing a rich and melodious sound that exemplifies the finest traditions of English clockmaking.",
    price: 188500,
    category: "Clocks",
    period: "19th Century",
    maker: "J.C. Jennens & Sons",
    material: "Ebonized Wood & Gilt Bronze",
    origin: "British",
    style: "Victorian",
    productType: "Bracket Clock",
    dimensions: '36"H x 18"W x 12"D',
    itemPrefix: "31-5945",
  },
  {
    image: "https://rauantiques.com/cdn/shop/files/31-5437_2.png?v=1769783315&width=700",
    name: "Gorham Sterling Silver Flatware Service, 705 Pieces",
    shortDescription: "Monumental Gorham sterling silver flatware service, circa 1888",
    description: "A truly monumental sterling silver flatware service by the celebrated Gorham Manufacturing Company, comprising an extraordinary 705 pieces, circa 1888. This magnificent service represents one of the largest and most complete Gorham flatware sets known to exist. Each piece is beautifully crafted with intricate pattern work and bears the Gorham hallmark. The service includes settings for every conceivable dining occasion, from formal dinner pieces to specialized serving implements, reflecting the grand dining traditions of America's Gilded Age.",
    price: 188500,
    category: "Silver",
    period: "19th Century",
    maker: "Gorham Manufacturing Co.",
    material: "Sterling Silver",
    origin: "American",
    style: "Victorian",
    productType: "Flatware Service",
    dimensions: 'Various sizes, service for 24',
    itemPrefix: "31-5437",
  },
  {
    image: "https://rauantiques.com/cdn/shop/files/31-8776_2_42b4dea7-69b1-4a51-89d5-074f7100e494.png?v=1754421886&width=700",
    name: "Edo Period Samurai Suit of Armor",
    shortDescription: "Authentic 18th century Japanese samurai armor in exceptional condition",
    description: "An extraordinary and authentic Edo Period samurai suit of armor dating to the 18th century. This remarkable suit represents the pinnacle of Japanese armoring traditions, featuring a finely lacquered iron and leather construction with intricate lacing in traditional colors. The kabuto (helmet) is adorned with a dramatic maedate (crest), while the menpo (face guard) displays a fierce expression designed to intimidate enemies. Every element of this armor demonstrates the extraordinary craftsmanship of Japan's master armorers, from the precisely fitted kozane (scales) to the elegant silk cording.",
    price: 188500,
    category: "Decorative Arts",
    period: "18th Century",
    maker: "Japanese Master Armorer",
    material: "Iron, Leather & Silk",
    origin: "Japanese",
    style: "Edo",
    productType: "Suit of Armor",
    dimensions: '66"H x 24"W x 18"D',
    itemPrefix: "31-8776",
  },
  {
    image: "https://rauantiques.com/cdn/shop/files/29-3001_2.png?v=1758655627&width=700",
    name: "Russian Malachite and Pietre Dure Plinths",
    shortDescription: "Pair of antique Russian pietre dure plinths with malachite and semi-precious stones, circa 1825",
    description: "A magnificent pair of Russian pietre dure plinths crafted with exquisite malachite and semi-precious stone inlay, circa 1825. These exceptional decorative objects exemplify the finest traditions of Russian lapidary arts during the Imperial period. Each plinth features beautifully figured malachite panels set within elaborate borders of contrasting semi-precious stones, creating a stunning visual effect. The masterful stone cutting and fitting techniques demonstrate the extraordinary skill of Russian craftsmen who supplied the Imperial court with objects of the highest quality.",
    price: 168500,
    category: "Decorative Arts",
    period: "19th Century",
    maker: "Imperial Russian Workshop",
    material: "Malachite & Semi-Precious Stones",
    origin: "Russian",
    style: "Neoclassical",
    productType: "Decorative Plinths",
    dimensions: '12"H x 10"W x 10"D each',
    itemPrefix: "29-3001",
  },
  {
    image: "https://rauantiques.com/cdn/shop/files/29-9092_2.png?v=1715329180&width=700",
    name: "Arburo Orchestrion Organ by Bursens and Roels",
    shortDescription: "Art Deco orchestrion dance hall organ with 168 pipes, circa 1928-29",
    description: "A spectacular Arburo orchestrion dance hall organ by the Belgian firm of Bursens and Roels, circa 1928-29. This magnificent mechanical musical instrument features 168 organ pipes, an integrated accordion mechanism, and a full percussion section including drums, cymbals, and xylophone. The Art Deco case is elaborately decorated with colorful painted panels and geometric designs characteristic of the period. Orchestrions of this scale and complexity are exceptionally rare survivors, as most were destroyed during World War II. This instrument has been meticulously maintained and remains in playing condition.",
    price: 168500,
    category: "Decorative Arts",
    period: "20th Century",
    maker: "Bursens & Roels",
    material: "Wood, Metal & Glass",
    origin: "Belgian",
    style: "Art Deco",
    productType: "Orchestrion Organ",
    dimensions: '96"H x 120"W x 36"D',
    itemPrefix: "29-9092",
  },
  {
    image: "https://rauantiques.com/cdn/shop/files/32-1275_2.png?v=1767187605&width=700",
    name: "Tiffany Studios City in the Sky Window",
    shortDescription: "Rare Tiffany Studios stained glass window, circa 1920",
    description: "An exceptionally rare and important stained glass window by Tiffany Studios, known as 'City in the Sky,' circa 1920. This breathtaking work of art showcases Louis Comfort Tiffany's revolutionary glass-making techniques at their most ambitious. The window depicts an ethereal cityscape floating among luminous clouds, rendered in Tiffany's signature opalescent and confetti glass. The extraordinary range of colors and textures creates a mesmerizing interplay of light that changes throughout the day. Windows of this quality and scale from Tiffany Studios are exceedingly rare on the open market.",
    price: 164500,
    category: "Glass",
    period: "20th Century",
    maker: "Tiffany Studios",
    material: "Stained Glass & Lead",
    origin: "American",
    style: "Art Nouveau",
    productType: "Stained Glass Window",
    dimensions: '72"H x 48"W',
    itemPrefix: "32-1275",
  },
  {
    image: "https://rauantiques.com/cdn/shop/files/32-1818_2_1178c42d-43aa-4df0-b428-1c02d548b421.png?v=1772370937&width=700",
    name: "Set of Four George III Silver Wine Coolers by Rundell, Bridge & Rundell",
    shortDescription: "Four Georgian silver wine coolers by Rundell, Bridge & Rundell, London 1806",
    description: "A magnificent and historically important set of four George III silver wine coolers by the renowned Royal goldsmiths Rundell, Bridge & Rundell, hallmarked London 1806. Made by the celebrated silversmiths Digby Scott and Benjamin Smith, these exceptional wine coolers feature bold campana forms with applied vine and grape decoration, shell-capped handles, and gadrooned borders. Rundell, Bridge & Rundell served as goldsmiths to King George III and produced some of the finest silver of the Regency period. Sets of four wine coolers of this quality and provenance are extraordinarily rare.",
    price: 148500,
    category: "Silver",
    period: "19th Century",
    maker: "Rundell, Bridge & Rundell",
    material: "Sterling Silver",
    origin: "British",
    style: "Regency",
    productType: "Wine Coolers",
    dimensions: '10"H x 9"D each',
    itemPrefix: "32-1818",
  },
  {
    image: "https://rauantiques.com/cdn/shop/files/29-1585_2_609c44fa-bbec-443f-8c7f-3ccd6ca749b2.png?v=1758655615&width=700",
    name: "American Federal Style Dining Room Suite, 19 Pieces",
    shortDescription: "Complete American Federal Revival dining suite, circa 1880",
    description: "A grand and complete American Federal Revival dining room suite comprising 19 pieces, circa 1880. This exceptional ensemble includes a monumental dining table with multiple leaves, a set of dining chairs, and matching sideboards, all crafted in the finest tradition of American cabinetmaking. The suite features the characteristic inlaid decoration, shield-back chairs, and tapered legs associated with the Federal style. The rich mahogany displays a beautiful figured grain and warm patina developed over more than a century. Complete dining suites of this quality and scope are exceptionally rare.",
    price: 148800,
    category: "Furniture",
    period: "19th Century",
    maker: "American Cabinetmaker",
    material: "Mahogany",
    origin: "American",
    style: "Federal",
    productType: "Dining Suite",
    dimensions: 'Table: 30"H x 120"W x 48"D',
    itemPrefix: "29-1585",
  },
  {
    image: "https://rauantiques.com/cdn/shop/files/31-3838_2_aa10773a-95f5-41f1-ab59-95d49831cace.png?v=1715329658&width=700",
    name: "Isabella D'Este and Francesco II Gonzaga Majolica Busts by Angelo Minghetti",
    shortDescription: "Pair of Italian majolica busts depicting Renaissance figures, circa 1880",
    description: "A remarkable pair of Italian majolica busts by the renowned workshop of Angelo Minghetti, depicting the celebrated Renaissance figures Isabella d'Este and Francesco II Gonzaga, circa 1880. These impressive busts showcase the extraordinary skill of the Minghetti workshop in recreating the splendor of Renaissance portraiture in richly colored majolica. Isabella d'Este was known as the 'First Lady of the Renaissance' and was an avid patron of the arts. The busts feature elaborate polychrome decoration with intricate scrollwork and saturated colors characteristic of the finest 19th century Italian majolica.",
    price: 138500,
    category: "Decorative Arts",
    period: "19th Century",
    maker: "Angelo Minghetti",
    material: "Majolica",
    origin: "Italian",
    style: "Renaissance Revival",
    productType: "Bust",
    dimensions: '24"H x 16"W x 10"D each',
    itemPrefix: "31-3838",
  },
];

function slugify(name: string): string {
  return name.toLowerCase()
    .replace(/['']/g, '')
    .replace(/[&]/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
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
  const generated: Array<any> = [];
  const usedSlugs = new Set<string>();

  for (let i = 0; i < count; i++) {
    const template = realAntiqueProducts[i % realAntiqueProducts.length];
    const variantNum = Math.floor(i / realAntiqueProducts.length) + 1;

    let name = template.name;
    let slug = slugify(name);

    if (variantNum > 1) {
      slug = `${slug}-${variantNum}`;
    }

    let attempt = 0;
    while (usedSlugs.has(slug)) {
      attempt++;
      slug = `${slugify(name)}-v${variantNum}-${attempt}`;
    }
    usedSlugs.add(slug);

    const itemNum = `LGA-${(startingId + i).toString().padStart(4, '0')}`;

    generated.push({
      name,
      slug,
      description: template.description,
      shortDescription: template.shortDescription,
      price: template.price,
      images: [template.image],
      category: template.category,
      period: template.period,
      maker: template.maker,
      material: template.material,
      origin: template.origin,
      style: template.style,
      productType: template.productType,
      dimensions: template.dimensions,
      featured: false,
      inStock: true,
      itemNumber: itemNum,
    });
  }

  return generated;
}
