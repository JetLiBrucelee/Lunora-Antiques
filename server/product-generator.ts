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

const u = (id: string) => `https://images.unsplash.com/photo-${id}?w=600&h=600&fit=crop`;

const categoryImages: Record<string, string[]> = {
  "Clocks": [
    u("1508962914676-134849a727f0"), u("1563861826100-9cb868fdbe1c"), u("1415604934674-561df9abf539"),
    u("1524592094714-0f0654e20314"), u("1495231916356-a86217efff12"), u("1509048191080-d2984bad6ae5"),
    u("1501139083538-0139583c060f"), u("1526726538690-5cbf956ae2fd"), u("1592329347810-1fb5aab5aa2f"),
    u("1541696490-8744a5dc0228"), u("1583743814966-8936f5b7be1a"), u("1523587692672-6aa01a429259"),
    u("1584208124888-0a44d7e04088"), u("1455849318743-b2233052fcff"), u("1533090161767-e6ffed986c88"),
    u("1557180295-76eee20432fd"), u("1504274066651-8d31a536b11a"), u("1518281361980-0dbef54ae77b"),
    u("1585123388867-3bfe6dd4bdbf"), u("1590402494587-44b71d7772f6"), u("1548686304-89d188a80029"),
    u("1516714819001-8ee7a13b71d7"), u("1486578077620-8a022d1f0f2a"), u("1500382017468-9049fed747ef"),
    u("1551524164-687a55da2149"), u("1580130732478-4e339fb6836f"), u("1506784365847-714e4559047e"),
    u("1560439513-74b037a25d84"), u("1596540267207-75f9aded5777"), u("1595515106969-1ce29566ff1c"),
    u("1502672260266-1c1ef2d93688"), u("1556909114-f6e7ad7d3136"), u("1544117519-31731f4fac3d"),
    u("1570652842998-7f53b6e7bee0"), u("1528396774785-c41e57e47dbc"), u("1527168027773-0cc890c4f42e"),
    u("1558618666-fcd25c85f82e"), u("1559128010-7c1ad6e1b6a5"), u("1594222665281-34587f3579ad"),
    u("1517457373958-b7bdd4587205"), u("1612531286276-4e171d0e24cd"), u("1586105449897-20b5efeb3233"),
    u("1581783898382-80983a0d3b2f"), u("1553877522-43269d4ea984"), u("1570297121826-f3e5f40fa2b7"),
    u("1579783902614-a3fb3927b6a5"), u("1562088287-e08f6b1bae1c"), u("1614174486872-bf028de5accc"),
    u("1589891447437-96e4f7c7a7a0"), u("1605721911519-3dfeb3be25e7"), u("1519710164239-da123dc03ef4"),
    u("1545158535-c3f7168c28b6"), u("1597423498219-04418210827d"), u("1515005319283-4b65dc8efc37"),
    u("1578668577796-a73af113a633"), u("1567538096630-e0c55bd6374c"), u("1534067783941-51c9c23ecefd"),
    u("1617806118233-18e1de247200"), u("1576022162028-0fa101d06395"), u("1553356084-58ef4a67b2a7"),
    u("1491438590914-bc09fcaaf77a"), u("1531835551805-16d864c8d311"), u("1585123134895-31f3bc3f2a3c"),
    u("1566312922674-2e341fcc0c4a"), u("1615876234886-fd9a39fda97f"),
  ],
  "Furniture": [
    u("1555041469-a586c61ea9bc"), u("1506439773649-6e0eb8cfb237"), u("1538688525198-9b88f6f53126"),
    u("1580480055273-228ff5388ef8"), u("1595428774223-ef52624120d2"), u("1567538096630-e0c55bd6374c"),
    u("1551298370-9d3d53740c72"), u("1549187774-b4e9b0445b40"), u("1586023492125-27b2c045efd7"),
    u("1598300042247-d088f8ab3a91"), u("1555688616-d424401e34ee"), u("1616627577385-5c0c4dab55a5"),
    u("1505693416388-ac5ce068fe85"), u("1594026112284-02bb6f3352fe"), u("1618220179428-22790b461013"),
    u("1555041469-a586c61ea9be"), u("1600210491892-03d54c0aaf87"), u("1600585152220-90363fe7e115"),
    u("1600607687939-ce8a6c25118c"), u("1600566753086-00f18fb6b3ea"), u("1600121848594-d8644e57abab"),
    u("1617325247661-675ab386e5bb"), u("1615876234886-fd9a39fda97f"), u("1556228578-0d85b1a0d2d7"),
    u("1493106641515-6b5631de4bb9"), u("1524758631624-e2822e304c36"), u("1540574163026-643ea20ade25"),
    u("1558997519-83ea9252edf8"), u("1560185127-6ed189bf02f4"), u("1565191999-551e2b28ed66"),
    u("1556228453-efd6c1ff04f6"), u("1550226891-ef816aed4a98"), u("1519710164239-da123dc03ef4"),
    u("1592078615290-033ee584e267"), u("1594222665281-34587f3579ad"), u("1565193566173-7a0ee3dbe261"),
    u("1582582621959-48d27397dc69"), u("1556909114-f6e7ad7d3136"), u("1578898886225-c7c894047cf2"),
    u("1631049307264-da0ec9d70304"), u("1631049035182-249067d7b2e3"), u("1618220179428-22790b461014"),
    u("1603665301175-57ba46f392bf"), u("1501045661006-fcebe0257c3f"), u("1519974719765-e6559eac2575"),
    u("1616137422495-1e9e46e2aa77"), u("1581539250439-c96689b516dd"), u("1523755231516-e43fd2e8dca5"),
    u("1534422298391-e4f8c172dddb"), u("1507003211169-0a1dd7228f2d"), u("1611048267451-e6ed8af4f702"),
    u("1618219740975-d40978bb7378"), u("1560185007-5f0bb1866cab"), u("1584622650111-993a426fbf0a"),
    u("1556228720-195a672e7b50"), u("1595514535215-948ce56f3fc3"), u("1580581916920-2e9e1e3b3e3a"),
    u("1631049035182-249067d7b2e4"), u("1615529328331-f8917597711f"), u("1590381105924-c72589b9ef3f"),
    u("1617806118233-18e1de247201"), u("1524758631624-e2822e304c37"), u("1571508601891-ca5e7a713859"),
    u("1600566753086-00f18fb6b3eb"), u("1585412459212-8def26f7f16a"),
  ],
  "Jewelry": [
    u("1515562141589-67f0d937ceb4"), u("1573408301185-9146fe634ad0"), u("1602751584552-8ba73aad10e1"),
    u("1605100804763-247f67b3557e"), u("1611591437281-460bfbe1220a"), u("1599643478518-a784e5dc4c8f"),
    u("1535632066927-ab7c9ab60908"), u("1603561591411-07134e71a2a9"), u("1617038260897-41a1f14a8ca0"),
    u("1588444837495-c6cfeb53f32d"), u("1506630448388-4e683c67ddb0"), u("1612817159949-195b6eb9e31a"),
    u("1630019852942-f89202989a59"), u("1622398925373-3f91b1e275f5"), u("1543294001-f7cd5d7fb516"),
    u("1596944924616-7b38e7cfac36"), u("1610701596007-11502861dcfa"), u("1589782182703-2aaa69037b5b"),
    u("1584488471624-4a82cd373a3d"), u("1610394782490-2fd0b60eb13e"), u("1609587312208-cea54be969e7"),
    u("1625134673337-519d4d10b313"), u("1619468129361-605ebea04b44"), u("1617806118233-18e1de247200"),
    u("1594222665281-34587f3579ad"), u("1576022162028-0fa101d06395"), u("1561839561-b13bcfe95249"),
    u("1515692140631-e6d27bec8a14"), u("1600721391776-b5cd0e109bf7"), u("1610398752800-53c0d53ddf55"),
    u("1605100804763-247f67b35570"), u("1617038260897-41a1f14a8ca1"), u("1630019852942-f89202989a60"),
    u("1581783898382-80983a0d3b2f"), u("1592503254549-d83d24c7b063"), u("1605092676920-8ac5ae40c7c8"),
    u("1622398925373-3f91b1e275f6"), u("1576022162028-0fa101d06396"), u("1543294001-f7cd5d7fb517"),
    u("1600721391776-b5cd0e109bf8"), u("1610398752800-53c0d53ddf56"), u("1515692140631-e6d27bec8a15"),
    u("1602751584552-8ba73aad10e2"), u("1611591437281-460bfbe1220b"), u("1599643478518-a784e5dc4c90"),
    u("1535632066927-ab7c9ab60909"), u("1603561591411-07134e71a2a0"), u("1588444837495-c6cfeb53f33d"),
    u("1506630448388-4e683c67ddb1"), u("1612817159949-195b6eb9e32a"), u("1596944924616-7b38e7cfac37"),
    u("1610701596007-11502861dcfb"), u("1589782182703-2aaa69037b5c"), u("1584488471624-4a82cd373a3e"),
    u("1610394782490-2fd0b60eb14e"), u("1609587312208-cea54be969e8"), u("1625134673337-519d4d10b314"),
    u("1619468129361-605ebea04b45"), u("1573408301185-9146fe634ad1"), u("1605100804763-247f67b35571"),
    u("1617038260897-41a1f14a8ca2"), u("1630019852942-f89202989a61"), u("1581783898382-80983a0d3b30"),
    u("1592503254549-d83d24c7b064"), u("1605092676920-8ac5ae40c7c9"),
  ],
  "Silver": [
    u("1584488471624-4a82cd373a3d"), u("1610701596007-11502861dcfa"), u("1589782182703-2aaa69037b5b"),
    u("1596944924616-7b38e7cfac36"), u("1595424063210-1cf7c2e6b8e1"), u("1581783898382-80983a0d3b2f"),
    u("1610394782490-2fd0b60eb13e"), u("1592503254549-d83d24c7b063"), u("1605092676920-8ac5ae40c7c8"),
    u("1609587312208-cea54be969e7"), u("1625134673337-519d4d10b313"), u("1619468129361-605ebea04b44"),
    u("1617806118233-18e1de247200"), u("1594222665281-34587f3579ad"), u("1576022162028-0fa101d06395"),
    u("1558618666-fcd25c85f82e"), u("1544967082-d9d25d867d66"), u("1580136579312-94651dfd596d"),
    u("1581337204873-ef36aa186caa"), u("1579783902614-a3fb3927b6a5"), u("1549887534-1541e9326642"),
    u("1513519245088-0e12902e35ca"), u("1577083552431-6e5fd01988ec"), u("1531913764164-f85c3e01b2aa"),
    u("1605721911519-3dfeb3be25e7"), u("1578749556568-bc2c40e68b61"), u("1551913902-c92207136625"),
    u("1582738411706-bfc8e691d1c2"), u("1547891654-e66ed7ebb968"), u("1561839561-b13bcfe95249"),
    u("1553877522-43269d4ea984"), u("1565193566173-7a0ee3dbe261"), u("1610701596061-2ecf227e85b2"),
    u("1493106641515-6b5631de4bb9"), u("1490312278390-ab64016e0aa9"), u("1564399429085-bc8c61e0e9cd"),
    u("1607346256330-dee7af15f7c5"), u("1558191053-a1e2c4643f96"), u("1570297121826-f3e5f40fa2b7"),
    u("1534067783941-51c9c23ecefd"), u("1566312922674-2e341fcc0c4a"), u("1585123134895-31f3bc3f2a3c"),
    u("1562088287-e08f6b1bae1c"), u("1614174486872-bf028de5accc"), u("1589891447437-96e4f7c7a7a0"),
    u("1545158535-c3f7168c28b6"), u("1515005319283-4b65dc8efc37"), u("1578668577796-a73af113a633"),
    u("1556909114-f6e7ad7d3136"), u("1544117519-31731f4fac3d"), u("1570652842998-7f53b6e7bee0"),
    u("1528396774785-c41e57e47dbc"), u("1527168027773-0cc890c4f42e"), u("1559128010-7c1ad6e1b6a5"),
    u("1517457373958-b7bdd4587205"), u("1612531286276-4e171d0e24cd"), u("1586105449897-20b5efeb3233"),
    u("1548686304-89d188a80029"), u("1516714819001-8ee7a13b71d7"), u("1486578077620-8a022d1f0f2a"),
    u("1500382017468-9049fed747ef"), u("1551524164-687a55da2149"), u("1580130732478-4e339fb6836f"),
    u("1506784365847-714e4559047e"), u("1560439513-74b037a25d84"),
  ],
  "Glass": [
    u("1543332164-6e82f355badc"), u("1518531933037-91b2f5f229cc"), u("1576020799627-aeac74d58064"),
    u("1490312278390-ab64016e0aa9"), u("1581783342308-f792dbdd27c5"), u("1563299796-17596ed6b017"),
    u("1580537659466-0a9bfa916a54"), u("1584199507640-cb1b52f1f3a4"), u("1608613304810-2d4dd52511a2"),
    u("1516563347829-1f76ae325886"), u("1582845512747-e42001c95638"), u("1495638036240-89fba741c9e2"),
    u("1513467655676-561b7d489a88"), u("1556228578-626e9590b81b"), u("1524484485831-a92ffc0de03f"),
    u("1507473885765-e6ed057ab6fe"), u("1540932239986-30128078f3c5"), u("1513506003901-1e6a229e2d15"),
    u("1543198126-a8ad8e47fb22"), u("1530603907829-659dc1d4e5a4"), u("1494438639946-1ebd1d20bf85"),
    u("1572045497716-93dfe3f83394"), u("1558882224-dda166ffe92d"), u("1567459168805-4c67e42a2bf6"),
    u("1504898770365-14faca6a7320"), u("1597423498219-04418210827d"), u("1519710164239-da123dc03ef4"),
    u("1558618666-fcd25c85f82e"), u("1544967082-d9d25d867d66"), u("1580136579312-94651dfd596d"),
    u("1581337204873-ef36aa186caa"), u("1579783902614-a3fb3927b6a5"), u("1549887534-1541e9326642"),
    u("1513519245088-0e12902e35ca"), u("1577083552431-6e5fd01988ec"), u("1531913764164-f85c3e01b2aa"),
    u("1605721911519-3dfeb3be25e7"), u("1578749556568-bc2c40e68b61"), u("1551913902-c92207136625"),
    u("1582738411706-bfc8e691d1c2"), u("1547891654-e66ed7ebb968"), u("1561839561-b13bcfe95249"),
    u("1553877522-43269d4ea984"), u("1565193566173-7a0ee3dbe261"), u("1610701596061-2ecf227e85b2"),
    u("1493106641515-6b5631de4bb9"), u("1564399429085-bc8c61e0e9cd"), u("1607346256330-dee7af15f7c5"),
    u("1558191053-a1e2c4643f96"), u("1570297121826-f3e5f40fa2b7"), u("1534067783941-51c9c23ecefd"),
    u("1566312922674-2e341fcc0c4a"), u("1585123134895-31f3bc3f2a3c"), u("1562088287-e08f6b1bae1c"),
    u("1614174486872-bf028de5accc"), u("1589891447437-96e4f7c7a7a0"), u("1545158535-c3f7168c28b6"),
    u("1515005319283-4b65dc8efc37"), u("1578668577796-a73af113a633"), u("1556909114-f6e7ad7d3136"),
    u("1544117519-31731f4fac3d"), u("1570652842998-7f53b6e7bee0"), u("1528396774785-c41e57e47dbc"),
    u("1527168027773-0cc890c4f42e"), u("1559128010-7c1ad6e1b6a5"),
  ],
  "Decorative Arts": [
    u("1558618666-fcd25c85f82e"), u("1544967082-d9d25d867d66"), u("1580136579312-94651dfd596d"),
    u("1581337204873-ef36aa186caa"), u("1579783902614-a3fb3927b6a5"), u("1549887534-1541e9326642"),
    u("1513519245088-0e12902e35ca"), u("1577083552431-6e5fd01988ec"), u("1531913764164-f85c3e01b2aa"),
    u("1605721911519-3dfeb3be25e7"), u("1578749556568-bc2c40e68b61"), u("1551913902-c92207136625"),
    u("1582738411706-bfc8e691d1c2"), u("1547891654-e66ed7ebb968"), u("1561839561-b13bcfe95249"),
    u("1553877522-43269d4ea984"), u("1565193566173-7a0ee3dbe261"), u("1610701596061-2ecf227e85b2"),
    u("1493106641515-6b5631de4bb9"), u("1490312278390-ab64016e0aa9"), u("1564399429085-bc8c61e0e9cd"),
    u("1607346256330-dee7af15f7c5"), u("1558191053-a1e2c4643f96"), u("1570297121826-f3e5f40fa2b7"),
    u("1534067783941-51c9c23ecefd"), u("1566312922674-2e341fcc0c4a"), u("1585123134895-31f3bc3f2a3c"),
    u("1562088287-e08f6b1bae1c"), u("1614174486872-bf028de5accc"), u("1589891447437-96e4f7c7a7a0"),
    u("1545158535-c3f7168c28b6"), u("1515005319283-4b65dc8efc37"), u("1578668577796-a73af113a633"),
    u("1556909114-f6e7ad7d3136"), u("1544117519-31731f4fac3d"), u("1570652842998-7f53b6e7bee0"),
    u("1528396774785-c41e57e47dbc"), u("1527168027773-0cc890c4f42e"), u("1559128010-7c1ad6e1b6a5"),
    u("1517457373958-b7bdd4587205"), u("1612531286276-4e171d0e24cd"), u("1586105449897-20b5efeb3233"),
    u("1508962914676-134849a727f0"), u("1563861826100-9cb868fdbe1c"), u("1415604934674-561df9abf539"),
    u("1524592094714-0f0654e20314"), u("1495231916356-a86217efff12"), u("1509048191080-d2984bad6ae5"),
    u("1501139083538-0139583c060f"), u("1526726538690-5cbf956ae2fd"), u("1592329347810-1fb5aab5aa2f"),
    u("1541696490-8744a5dc0228"), u("1583743814966-8936f5b7be1a"), u("1523587692672-6aa01a429259"),
    u("1584208124888-0a44d7e04088"), u("1455849318743-b2233052fcff"), u("1533090161767-e6ffed986c88"),
    u("1557180295-76eee20432fd"), u("1504274066651-8d31a536b11a"), u("1518281361980-0dbef54ae77b"),
    u("1585123388867-3bfe6dd4bdbf"), u("1590402494587-44b71d7772f6"), u("1548686304-89d188a80029"),
    u("1516714819001-8ee7a13b71d7"), u("1486578077620-8a022d1f0f2a"),
  ],
  "Porcelain & Ceramics": [
    u("1565193566173-7a0ee3dbe261"), u("1610701596061-2ecf227e85b2"), u("1578749556568-bc2c40e68b61"),
    u("1493106641515-6b5631de4bb9"), u("1490312278390-ab64016e0aa9"), u("1564399429085-bc8c61e0e9cd"),
    u("1607346256330-dee7af15f7c5"), u("1558191053-a1e2c4643f96"), u("1570297121826-f3e5f40fa2b7"),
    u("1534067783941-51c9c23ecefd"), u("1566312922674-2e341fcc0c4a"), u("1585123134895-31f3bc3f2a3c"),
    u("1562088287-e08f6b1bae1c"), u("1614174486872-bf028de5accc"), u("1589891447437-96e4f7c7a7a0"),
    u("1558618666-fcd25c85f82e"), u("1544967082-d9d25d867d66"), u("1580136579312-94651dfd596d"),
    u("1581337204873-ef36aa186caa"), u("1579783902614-a3fb3927b6a5"), u("1549887534-1541e9326642"),
    u("1513519245088-0e12902e35ca"), u("1577083552431-6e5fd01988ec"), u("1531913764164-f85c3e01b2aa"),
    u("1605721911519-3dfeb3be25e7"), u("1551913902-c92207136625"), u("1582738411706-bfc8e691d1c2"),
    u("1547891654-e66ed7ebb968"), u("1561839561-b13bcfe95249"), u("1553877522-43269d4ea984"),
    u("1545158535-c3f7168c28b6"), u("1515005319283-4b65dc8efc37"), u("1578668577796-a73af113a633"),
    u("1556909114-f6e7ad7d3136"), u("1544117519-31731f4fac3d"), u("1570652842998-7f53b6e7bee0"),
    u("1528396774785-c41e57e47dbc"), u("1527168027773-0cc890c4f42e"), u("1559128010-7c1ad6e1b6a5"),
    u("1517457373958-b7bdd4587205"), u("1612531286276-4e171d0e24cd"), u("1586105449897-20b5efeb3233"),
    u("1581783898382-80983a0d3b2f"), u("1592503254549-d83d24c7b063"), u("1605092676920-8ac5ae40c7c8"),
    u("1609587312208-cea54be969e7"), u("1625134673337-519d4d10b313"), u("1619468129361-605ebea04b44"),
    u("1617806118233-18e1de247200"), u("1594222665281-34587f3579ad"), u("1576022162028-0fa101d06395"),
    u("1508962914676-134849a727f0"), u("1563861826100-9cb868fdbe1c"), u("1415604934674-561df9abf539"),
    u("1524592094714-0f0654e20314"), u("1495231916356-a86217efff12"), u("1509048191080-d2984bad6ae5"),
    u("1501139083538-0139583c060f"), u("1526726538690-5cbf956ae2fd"), u("1592329347810-1fb5aab5aa2f"),
    u("1541696490-8744a5dc0228"), u("1583743814966-8936f5b7be1a"), u("1523587692672-6aa01a429259"),
    u("1584208124888-0a44d7e04088"), u("1455849318743-b2233052fcff"),
  ],
  "Lighting": [
    u("1524484485831-a92ffc0de03f"), u("1507473885765-e6ed057ab6fe"), u("1540932239986-30128078f3c5"),
    u("1513506003901-1e6a229e2d15"), u("1543198126-a8ad8e47fb22"), u("1530603907829-659dc1d4e5a4"),
    u("1494438639946-1ebd1d20bf85"), u("1572045497716-93dfe3f83394"), u("1558882224-dda166ffe92d"),
    u("1567459168805-4c67e42a2bf6"), u("1504898770365-14faca6a7320"), u("1597423498219-04418210827d"),
    u("1519710164239-da123dc03ef4"), u("1533090161767-e6ffed986c88"), u("1558618666-fcd25c85f82e"),
    u("1544967082-d9d25d867d66"), u("1580136579312-94651dfd596d"), u("1581337204873-ef36aa186caa"),
    u("1579783902614-a3fb3927b6a5"), u("1549887534-1541e9326642"), u("1513519245088-0e12902e35ca"),
    u("1577083552431-6e5fd01988ec"), u("1531913764164-f85c3e01b2aa"), u("1605721911519-3dfeb3be25e7"),
    u("1578749556568-bc2c40e68b61"), u("1551913902-c92207136625"), u("1582738411706-bfc8e691d1c2"),
    u("1547891654-e66ed7ebb968"), u("1561839561-b13bcfe95249"), u("1553877522-43269d4ea984"),
    u("1565193566173-7a0ee3dbe261"), u("1610701596061-2ecf227e85b2"), u("1493106641515-6b5631de4bb9"),
    u("1490312278390-ab64016e0aa9"), u("1564399429085-bc8c61e0e9cd"), u("1607346256330-dee7af15f7c5"),
    u("1558191053-a1e2c4643f96"), u("1570297121826-f3e5f40fa2b7"), u("1534067783941-51c9c23ecefd"),
    u("1566312922674-2e341fcc0c4a"), u("1585123134895-31f3bc3f2a3c"), u("1562088287-e08f6b1bae1c"),
    u("1614174486872-bf028de5accc"), u("1589891447437-96e4f7c7a7a0"), u("1545158535-c3f7168c28b6"),
    u("1515005319283-4b65dc8efc37"), u("1578668577796-a73af113a633"), u("1556909114-f6e7ad7d3136"),
    u("1544117519-31731f4fac3d"), u("1570652842998-7f53b6e7bee0"), u("1528396774785-c41e57e47dbc"),
    u("1527168027773-0cc890c4f42e"), u("1559128010-7c1ad6e1b6a5"), u("1517457373958-b7bdd4587205"),
    u("1612531286276-4e171d0e24cd"), u("1586105449897-20b5efeb3233"), u("1581783898382-80983a0d3b2f"),
    u("1592503254549-d83d24c7b063"), u("1605092676920-8ac5ae40c7c8"), u("1609587312208-cea54be969e7"),
    u("1625134673337-519d4d10b313"), u("1619468129361-605ebea04b44"), u("1594222665281-34587f3579ad"),
    u("1576022162028-0fa101d06395"), u("1548686304-89d188a80029"),
  ],
  "Rugs & Textiles": [
    u("1600166898405-da9535204843"), u("1584286595398-a59511e0649f"), u("1531835551805-16d864c8d311"),
    u("1560391668-4522e21b0a95"), u("1582582621959-48d27397dc69"), u("1600210491892-03d54c0aaf87"),
    u("1533327325824-76bc4e62d560"), u("1600607687939-ce8a6c25118c"), u("1600585152220-90363fe7e115"),
    u("1617325247661-675ab386e5bb"), u("1615876234886-fd9a39fda97f"), u("1586023492125-27b2c045efd7"),
    u("1558618666-fcd25c85f82e"), u("1544967082-d9d25d867d66"), u("1580136579312-94651dfd596d"),
    u("1555041469-a586c61ea9bc"), u("1506439773649-6e0eb8cfb237"), u("1538688525198-9b88f6f53126"),
    u("1580480055273-228ff5388ef8"), u("1595428774223-ef52624120d2"), u("1567538096630-e0c55bd6374c"),
    u("1551298370-9d3d53740c72"), u("1549187774-b4e9b0445b40"), u("1598300042247-d088f8ab3a91"),
    u("1555688616-d424401e34ee"), u("1616627577385-5c0c4dab55a5"), u("1505693416388-ac5ce068fe85"),
    u("1594026112284-02bb6f3352fe"), u("1618220179428-22790b461013"), u("1600566753086-00f18fb6b3ea"),
    u("1600121848594-d8644e57abab"), u("1524758631624-e2822e304c36"), u("1540574163026-643ea20ade25"),
    u("1558997519-83ea9252edf8"), u("1560185127-6ed189bf02f4"), u("1565191999-551e2b28ed66"),
    u("1556228453-efd6c1ff04f6"), u("1550226891-ef816aed4a98"), u("1519710164239-da123dc03ef4"),
    u("1592078615290-033ee584e267"), u("1594222665281-34587f3579ad"), u("1565193566173-7a0ee3dbe261"),
    u("1578898886225-c7c894047cf2"), u("1631049307264-da0ec9d70304"), u("1631049035182-249067d7b2e3"),
    u("1603665301175-57ba46f392bf"), u("1501045661006-fcebe0257c3f"), u("1519974719765-e6559eac2575"),
    u("1616137422495-1e9e46e2aa77"), u("1581539250439-c96689b516dd"), u("1523755231516-e43fd2e8dca5"),
    u("1534422298391-e4f8c172dddb"), u("1507003211169-0a1dd7228f2d"), u("1611048267451-e6ed8af4f702"),
    u("1618219740975-d40978bb7378"), u("1560185007-5f0bb1866cab"), u("1584622650111-993a426fbf0a"),
    u("1556228720-195a672e7b50"), u("1595514535215-948ce56f3fc3"), u("1580581916920-2e9e1e3b3e3a"),
    u("1615529328331-f8917597711f"), u("1590381105924-c72589b9ef3f"), u("1571508601891-ca5e7a713859"),
    u("1585412459212-8def26f7f16a"), u("1553356084-58ef4a67b2a7"),
  ],
};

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
      images: [categoryImages[category][i % categoryImages[category].length]],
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
