// Editorial content for the site. Facts about Brie de Meaux AOP come from the
// INAO cahier des charges; facts about the maker from fromagerie-donge.fr.

export const selection = {
  number: "No. I",
  season: "Spring",
  cheese: "Brie de Meaux",
  appellation: "AOP",
  maker: "Fromagerie Dongé",
  village: "Triconville",
  region: "Meuse, Lorraine",
  label: [
    { fr: "Appellation d’origine protégée", en: "Protected designation of origin" },
    { fr: "Au lait cru", en: "Raw cow’s milk" },
    { fr: "Moulage manuel", en: "Ladled by hand" },
    { fr: "Affiné dans nos caves", en: "Aged in the maker’s own cellars" },
  ],
};

export type Age = {
  key: "jeune" | "affine" | "noir";
  roman: string;
  name: string;
  fr: string;
  time: string;
  summary: string;
  texture: string;
  aroma: string;
  palate: string;
  /** Colour multiplied over the wheel in the photograph to suggest its age. */
  tint: string;
};

export const ages: Age[] = [
  {
    key: "jeune",
    roman: "I",
    name: "Young",
    fr: "Jeune",
    time: "Around four weeks",
    summary:
      "Brie de Meaux at the start of its life. The rind has bloomed white, but the ripening has only begun to work its way in from the edge.",
    texture: "Supple under the rind, with a firm, chalky heart.",
    aroma: "Fresh milk and cellar.",
    palate: "Milky and bright, lightly salted, with a faint bitterness.",
    tint: "#ffffff",
  },
  {
    key: "affine",
    roman: "II",
    name: "Ripened",
    fr: "Affiné",
    time: "Six to eight weeks",
    summary:
      "Ripe to the centre — affiné à cœur. This is the Brie de Meaux most people fall for, and the reason it was once called the king of cheeses.",
    texture: "Soft and yielding from rind to heart.",
    aroma: "Butter, mushroom, the forest floor.",
    palate: "Cream and hazelnut, round and long.",
    tint: "#efd6a2",
  },
  {
    key: "noir",
    roman: "III",
    name: "Brie Noir",
    fr: "Vieux",
    time: "Eight months and beyond",
    summary:
      "Left in the cellar long after the others have gone. The rind darkens, the paste turns amber and brittle, and something else entirely emerges.",
    texture: "Dense, dry and crystalline; it snaps rather than spreads.",
    aroma: "Deep and earthy — stronger than it tastes.",
    palate: "Dried fruit, walnut and caramel.",
    tint: "#8a6344",
  },
];

export const principles = [
  {
    roman: "I",
    title: "One cheese",
    text: "Each season is given to a single cheese, explored in depth rather than sampled in passing.",
  },
  {
    roman: "II",
    title: "One maker",
    text: "Every stage comes from the same maker, aged under one roof — so what you taste is a place and a way of working.",
  },
  {
    roman: "III",
    title: "Three ages",
    text: "The same cheese at three moments in its life, side by side. The only thing that changes is time.",
  },
  {
    roman: "IV",
    title: "Never repeated",
    text: "Four boxes a year, and once a cheese has had its season, it’s gone. The next is always something new.",
  },
];

export const maker = {
  facts: [
    { value: "1930", label: "Étienne Dongé takes over the fromagerie in Triconville" },
    { value: "3", label: "generations of the Dongé family" },
    { value: "25–30", label: "thin layers of curd, ladled by hand into each mould" },
    { value: "8+", label: "months in the cellar for their Brie Noir" },
  ],
};

export const faqs = [
  {
    q: "What is Les Affinés?",
    a: "A cheese box that arrives four times a year. Each one is devoted to a single exceptional cheese from a single maker, tasted across three distinct ages, with a journal that tells its story.",
  },
  {
    q: "What’s inside a box?",
    a: "The season’s cheese at three ages — young, ripened and long-aged — all from the same maker. Alongside it comes L’Affiné, our journal: a dossier on the cheese and the people behind it, and a tasting guide across all three ages with space kept for your own notes.",
  },
  {
    q: "Why three ages of the same cheese?",
    a: "Because it’s the clearest way to understand affinage. Same milk, same maker, same cellars — so every difference you taste between them is the work of time.",
  },
  {
    q: "What is La Sélection No. I?",
    a: "Brie de Meaux AOP from Fromagerie Dongé in Triconville, in the Meuse. It’s made with raw cow’s milk, ladled into its moulds by hand, and aged in the family’s own cellars — including a Brie Noir left to mature for at least eight months.",
  },
  {
    q: "Will a cheese ever come back?",
    a: "No. Every selection is chosen for its season and never repeated.",
  },
  {
    q: "How do I get the next box?",
    a: "Join La Lettre. Subscribers hear first when each new season’s box is released.",
  },
  {
    q: "What is La Lettre?",
    a: "Our monthly dispatch from the world of French fromage — the makers and affineurs behind each release, and the cheeses and producers we’re currently admiring. It’s free, and you can unsubscribe at any time.",
  },
];

export const appellation = {
  specs: [
    { k: "Milk", v: "Raw cow’s milk, warmed once, to no more than 37 °C" },
    { k: "Moulding", v: "By hand, with the pelle à brie — the only tool the appellation allows" },
    { k: "Ageing", v: "Four weeks at the very least, turned at least once a week in the cellar" },
    { k: "Size", v: "About 36 cm across and 2.5 cm high; 2.6 to 3.3 kg" },
    { k: "Rind", v: "A fine white bloom, flecked with red as it ripens" },
    { k: "Recognised", v: "AOC in 1980; protected across Europe since 1996" },
  ],
};

export const tasting = [
  {
    title: "Give it time",
    text: "Take all three out of the fridge an hour or so before you eat. Cold mutes everything that makes them different.",
  },
  {
    title: "Young to old",
    text: "Start with the youngest and finish with the Brie Noir, so each age builds on the last instead of drowning it.",
  },
  {
    title: "Cut from the centre",
    text: "Slice wedges from the heart out to the rind, so every piece carries both. Never take the nose off a wedge.",
  },
  {
    title: "Keep the rind",
    text: "It belongs to the cheese. Taste a piece with and without, and notice how it changes from one age to the next.",
  },
  {
    title: "Write it down",
    text: "L’Affiné keeps space for your notes on every age. A word or two is enough — texture, aroma, what it reminds you of.",
  },
];

export const pairings = [
  { with: "Young", what: "Champagne or a crisp crémant; a slice of baguette, nothing more." },
  { with: "Ripened", what: "White Burgundy, a light Pinot Noir or a Beaujolais; a farmhouse saison." },
  { with: "Brie Noir", what: "Chestnut honey — or, as they do in Seine-et-Marne, a morning coffee to dip it in." },
];
