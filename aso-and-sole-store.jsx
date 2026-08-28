import React, { useState, useMemo, useEffect, useRef } from "react";

/* ============================================================================
   ASO & SOLE — demo storefront
   Single-file React app. Everything is dummy data (see CATALOGUE below).
   Swap BRAND, CURRENCY and CATALOGUE to make it your own.
   ========================================================================== */

const BRAND = {
  name: "ASO & SOLE",
  city: "Abuja",
  since: "2026",
  address: "12 Aminu Kano Crescent, Wuse II, Abuja",
  phone: "+234 800 000 0000",
  email: "hello@asoandsole.ng",
};

const FREE_DELIVERY_OVER = 150000;
const PROMO = { code: "SOLE10", off: 0.1, label: "10% off your bag" };

const fmt = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});
const money = (n) => fmt.format(Math.round(n));

/* --- tile colours: the shop's visual system --------------------------------- */
const TILES = ["#1E3A6E", "#E3A32A", "#2C5B4A", "#BE4A32", "#5B3A76"];

/* --- dummy catalogue --------------------------------------------------------- */
const SHOE_SIZES = ["39", "40", "41", "42", "43", "44", "45", "46"];
const CLOTH_SIZES = ["XS", "S", "M", "L", "XL", "2XL"];

const C = {
  black: "#1A1A1C",
  white: "#F4F3EF",
  bone: "#DCD3C3",
  indigo: "#27407A",
  olive: "#5A6141",
  rust: "#A64B2E",
  sand: "#C9A87C",
  wine: "#5C2333",
  grey: "#8A8D8F",
  sky: "#8FB1CC",
};

const CATALOGUE = [
  // ---------- SHOES ----------
  { id: "s01", kind: "sneaker", cat: "shoes", type: "Sneakers", name: "Kubwa Runner Low", price: 62000, was: 78000, rating: 4.6, reviews: 214, stock: 18, tag: "Best seller",
    colors: [["Bone", C.bone], ["Black", C.black], ["Indigo", C.indigo]],
    blurb: "A low-profile everyday trainer with a foam midsole that keeps its shape after long days on hard ground.",
    details: ["Suede and mesh upper", "Compression-moulded EVA midsole", "Rubber outsole with 3mm tread", "Removable cushioned insole"] },
  { id: "s02", kind: "boot", cat: "shoes", type: "Boots", name: "Kano Chelsea Boot", price: 128000, rating: 4.8, reviews: 96, stock: 7, tag: "Low stock",
    colors: [["Black", C.black], ["Rust", C.rust]],
    blurb: "Full-grain leather, elastic side panels, and a stacked heel that takes polish well.",
    details: ["Full-grain leather upper", "Goodyear-welted sole", "Elastic gore panels", "Leather lining"] },
  { id: "s03", kind: "heel", cat: "shoes", type: "Heels", name: "Marina Point Heel 85", price: 95000, rating: 4.4, reviews: 143, stock: 22,
    colors: [["Black", C.black], ["Wine", C.wine], ["Bone", C.bone]],
    blurb: "An 85mm stiletto with a padded footbed — the pair you can actually stand in through a whole event.",
    details: ["85mm covered heel", "Padded leather footbed", "Pointed toe", "Non-slip sole grip"] },
  { id: "s04", kind: "sandal", cat: "shoes", type: "Sandals", name: "Bar Beach Slide", price: 34000, rating: 4.2, reviews: 388, stock: 40,
    colors: [["Black", C.black], ["Sand", C.sand], ["Olive", C.olive]],
    blurb: "A moulded slide with a contoured footbed. Rinses clean, dries fast.",
    details: ["One-piece moulded EVA", "Contoured arch support", "Water-safe", "Weighs 180g"] },
  { id: "s05", kind: "loafer", cat: "shoes", type: "Loafers", name: "Ikoyi Penny Loafer", price: 88000, rating: 4.7, reviews: 61, stock: 14,
    colors: [["Rust", C.rust], ["Black", C.black]],
    blurb: "Softened leather with a hand-stitched apron. No break-in period.",
    details: ["Hand-stitched apron", "Soft calf leather", "Leather-wrapped 20mm heel", "Unlined for flex"] },
  { id: "s06", kind: "sneaker", cat: "shoes", type: "Sneakers", name: "Court Classic 77", price: 74500, rating: 4.5, reviews: 302, stock: 26, tag: "New",
    colors: [["White", C.white], ["Sky", C.sky], ["Olive", C.olive]],
    blurb: "A clean tennis silhouette on a cupsole. Wears in, not out.",
    details: ["Tumbled leather upper", "Vulcanised cupsole", "Perforated toe box", "Cotton laces (spare set included)"] },
  { id: "s07", kind: "boot", cat: "shoes", type: "Boots", name: "Harmattan Hiker", price: 142000, rating: 4.9, reviews: 54, stock: 9,
    colors: [["Olive", C.olive], ["Black", C.black], ["Sand", C.sand]],
    blurb: "Built for dusty roads and rough tracks, with a lugged sole that grips wet stone.",
    details: ["Water-resistant nubuck", "6mm lugged rubber outsole", "Padded ankle collar", "Speed-lace hardware"] },
  { id: "s08", kind: "sandal", cat: "shoes", type: "Sandals", name: "Lekki Strap Sandal", price: 48000, rating: 4.3, reviews: 128, stock: 0,
    colors: [["Sand", C.sand], ["Black", C.black]],
    blurb: "Adjustable leather straps over a cork-lined footbed that moulds to your foot.",
    details: ["Vegetable-tanned straps", "Cork and latex footbed", "Adjustable brass buckles", "Resoleable"] },
  { id: "s09", kind: "heel", cat: "shoes", type: "Heels", name: "Zaria Block Heel", price: 82000, was: 98000, rating: 4.5, reviews: 176, stock: 19, tag: "Best seller",
    colors: [["Wine", C.wine], ["Black", C.black], ["Sand", C.sand]],
    blurb: "A 60mm block heel with an ankle strap — stable enough for outdoor venues.",
    details: ["60mm block heel", "Adjustable ankle strap", "Suede upper", "Rubber heel cap"] },
  { id: "s10", kind: "sneaker", cat: "shoes", type: "Sneakers", name: "Studio Trainer", price: 69000, rating: 4.1, reviews: 87, stock: 31,
    colors: [["Grey", C.grey], ["Black", C.black]],
    blurb: "A flat, flexible trainer for gym floors and walking. Breathes in the heat.",
    details: ["Engineered knit upper", "Flat 4mm drop", "Gum rubber outsole", "Machine washable"] },
  { id: "s11", kind: "loafer", cat: "shoes", type: "Loafers", name: "Yaba Driving Shoe", price: 91000, rating: 4.6, reviews: 44, stock: 12,
    colors: [["Indigo", C.indigo], ["Rust", C.rust]],
    blurb: "Pebbled rubber sole that wraps the heel. Made for long drives and short walks.",
    details: ["Pebble-grip sole", "Soft suede upper", "Elasticated topline", "Fully lined"] },
  { id: "s12", kind: "boot", cat: "shoes", type: "Boots", name: "Rain Season Boot", price: 115000, rating: 4.4, reviews: 73, stock: 16,
    colors: [["Black", C.black], ["Indigo", C.indigo]],
    blurb: "Sealed seams and a high shaft for the weeks when the roads flood.",
    details: ["Fully sealed seams", "Rated to 30cm of water", "Fleece-lined shaft", "Reflective heel pull"] },

  // ---------- CLOTHING ----------
  { id: "c01", kind: "tee", cat: "clothing", type: "T-shirts", name: "Everyday Cotton Tee", price: 18500, rating: 4.7, reviews: 512, stock: 80, tag: "Best seller",
    colors: [["White", C.white], ["Black", C.black], ["Olive", C.olive], ["Wine", C.wine]],
    blurb: "220gsm combed cotton with a collar that holds its shape past the tenth wash.",
    details: ["220gsm combed cotton", "Ribbed collar with taped shoulders", "Pre-shrunk", "Regular fit"] },
  { id: "c02", kind: "hoodie", cat: "clothing", type: "Hoodies", name: "Heavyweight Hoodie", price: 46000, was: 55000, rating: 4.8, reviews: 268, stock: 34,
    colors: [["Grey", C.grey], ["Black", C.black], ["Indigo", C.indigo]],
    blurb: "400gsm brushed fleece, cut boxy through the body with a double-layer hood.",
    details: ["400gsm brushed fleece", "Double-layer hood", "Ribbed cuffs and hem", "Metal-tipped drawcords"] },
  { id: "c03", kind: "dress", cat: "clothing", type: "Dresses", name: "Adire Wrap Dress", price: 72000, rating: 4.9, reviews: 91, stock: 11, tag: "Low stock",
    colors: [["Indigo", C.indigo], ["Wine", C.wine]],
    blurb: "Hand-dyed indigo cotton, cut as a true wrap with an inner tie so it stays closed.",
    details: ["Hand-dyed adire cotton", "Inner and outer waist ties", "Midi length", "Side seam pockets"] },
  { id: "c04", kind: "shirt", cat: "clothing", type: "Shirts", name: "Linen Camp Shirt", price: 39000, rating: 4.5, reviews: 187, stock: 45,
    colors: [["Bone", C.bone], ["Sky", C.sky], ["Olive", C.olive]],
    blurb: "Open-collar linen that moves air. The one you reach for at 34°C.",
    details: ["100% washed linen", "Camp collar", "Boxy fit", "Corozo buttons"] },
  { id: "c05", kind: "trousers", cat: "clothing", type: "Trousers", name: "Wide Tailored Trouser", price: 58000, rating: 4.6, reviews: 122, stock: 28,
    colors: [["Black", C.black], ["Bone", C.bone], ["Olive", C.olive]],
    blurb: "A high waist and a wide, straight leg that hangs clean without pressing.",
    details: ["Crease-resistant twill", "Hook-and-bar closure", "Deep front pockets", "Unfinished hem for tailoring"] },
  { id: "c06", kind: "jacket", cat: "clothing", type: "Jackets", name: "Souvenir Bomber", price: 96000, rating: 4.7, reviews: 66, stock: 13, tag: "New",
    colors: [["Wine", C.wine], ["Black", C.black]],
    blurb: "Satin body with ribbed trims and a lining you can actually wear inside out.",
    details: ["Satin shell, quilted lining", "Ribbed collar, cuffs and hem", "Two-way zip", "Embroidered back panel"] },
  { id: "c07", kind: "tee", cat: "clothing", type: "T-shirts", name: "Oversized Boxy Tee", price: 22000, rating: 4.4, reviews: 240, stock: 62,
    colors: [["Sand", C.sand], ["Black", C.black], ["Sky", C.sky]],
    blurb: "Dropped shoulders, wide body, cropped a little short. Sized to layer.",
    details: ["240gsm cotton", "Dropped shoulder seams", "Wide body, short length", "Garment dyed"] },
  { id: "c08", kind: "hoodie", cat: "clothing", type: "Hoodies", name: "Zip-Through Hoodie", price: 52000, rating: 4.3, reviews: 105, stock: 24,
    colors: [["Olive", C.olive], ["Grey", C.grey]],
    blurb: "A mid-weight zip-up for cold offices and early flights.",
    details: ["320gsm loopback cotton", "YKK two-way zip", "Split kangaroo pocket", "Regular fit"] },
  { id: "c09", kind: "dress", cat: "clothing", type: "Dresses", name: "Slip Midi Dress", price: 65000, rating: 4.5, reviews: 158, stock: 20,
    colors: [["Wine", C.wine], ["Black", C.black], ["Sand", C.sand]],
    blurb: "Bias-cut satin that skims rather than clings, with adjustable straps.",
    details: ["Bias-cut satin", "Adjustable straps", "Fully lined", "Midi length"] },
  { id: "c10", kind: "shirt", cat: "clothing", type: "Shirts", name: "Oxford Shirt", price: 42000, rating: 4.6, reviews: 199, stock: 38,
    colors: [["White", C.white], ["Sky", C.sky], ["Indigo", C.indigo]],
    blurb: "Proper button-down oxford cloth. Stiff at first, softer every wash.",
    details: ["140gsm oxford cotton", "Button-down collar", "Single chest pocket", "Split back yoke"] },
  { id: "c11", kind: "trousers", cat: "clothing", type: "Trousers", name: "Pleated Trouser", price: 61000, rating: 4.2, reviews: 78, stock: 17,
    colors: [["Bone", C.bone], ["Grey", C.grey]],
    blurb: "Double-pleated front with a tapered leg — dressy without the suit.",
    details: ["Double front pleats", "Tapered from the knee", "Side adjusters", "Half-lined"] },
  { id: "c12", kind: "jacket", cat: "clothing", type: "Jackets", name: "Denim Trucker Jacket", price: 78000, was: 92000, rating: 4.7, reviews: 211, stock: 21,
    colors: [["Indigo", C.indigo], ["Bone", C.bone]],
    blurb: "14oz rigid denim that fades where you fold it. Cut slightly long in the body.",
    details: ["14oz rigid selvedge denim", "Copper hardware", "Two chest pockets", "Adjustable waist tabs"] },
];

const sizesFor = (p) => (p.cat === "shoes" ? SHOE_SIZES : CLOTH_SIZES);

/* ============================================================================
   Product illustrations — generated SVG, no external images
   ========================================================================== */
function Garment({ kind, fill = "#FBFAF8" }) {
  const shade = "rgba(0,0,0,.20)";
  const ink = "rgba(0,0,0,.34)";
  const S = { fill: "none", stroke: ink, strokeWidth: 3, strokeLinecap: "round" };

  const shapes = {
    sneaker: (
      <g>
        <path fill={fill} d="M16 112c0 12 8 18 22 18h130c10 0 16-6 16-14 0-7-5-12-12-14-14-4-26-11-36-21l-16-16c-8-8-19-13-31-12l-25 2c-24 2-38 16-40 37l-1 10c-5 1-7 5-7 10z" />
        <path fill={shade} d="M16 112c0 12 8 18 22 18h130c10 0 16-6 16-14v-4H16z" />
        <path {...S} d="M52 74l24-8M56 88l24-8M60 102l24-8" />
        <path {...S} d="M26 100c14-8 30-8 44-2" />
      </g>
    ),
    boot: (
      <g>
        <path fill={fill} d="M52 24h58l4 46c2 18 12 28 26 34l26 10c8 3 12 8 12 14 0 8-6 12-16 12H46c-10 0-16-6-16-16l6-64z" />
        <path fill={shade} d="M30 124c0 10 6 16 16 16h116c10 0 16-4 16-12v-4H30z" />
        <path {...S} d="M52 24c0 8 13 12 29 12s29-4 29-12" />
        <path {...S} d="M44 62h68M46 88h66" />
      </g>
    ),
    heel: (
      <g>
        <path fill={fill} d="M178 116c6 0 8 5 4 9l-88 4c-22 1-38-4-46-14l-4-6 12-4c16-6 30-16 40-30l14-20c6-8 14-12 22-10 10 3 14 12 12 22l-6 26c-2 10 4 18 14 20z" />
        <path fill={fill} d="M50 118h14l-4 34H46z" />
        <path fill={shade} d="M178 116c6 0 8 5 4 9l-88 4c-18 1-32-2-41-9 34 2 84-1 125-4z" />
        <path {...S} d="M104 74c10 6 22 8 34 6" />
      </g>
    ),
    sandal: (
      <g>
        <path fill={fill} d="M20 110c0 12 10 18 24 18h118c14 0 22-7 22-16s-8-14-22-14H44c-14 0-24 3-24 12z" />
        <path fill={shade} d="M20 112c2 10 11 16 24 16h118c13 0 21-6 22-14-10 6-26 8-48 8H62c-20 0-34-4-42-10z" />
        <path fill={fill} d="M54 98c4-24 24-36 48-36s42 13 46 36h-20c-4-14-14-20-26-20s-22 6-26 20z" />
        <path {...S} d="M96 62V44M78 50h44" />
      </g>
    ),
    loafer: (
      <g>
        <path fill={fill} d="M22 108c0 14 10 20 24 20h120c12 0 18-6 18-14 0-8-6-13-16-15-18-3-32-9-44-17l-14-10c-10-7-22-10-36-8-28 4-48 20-52 44z" />
        <path fill={shade} d="M22 110c1 12 11 18 24 18h120c12 0 18-5 18-13v-3H22z" />
        <path fill={shade} d="M62 84l48-9 3 14-48 9z" />
        <path {...S} d="M34 96c14-10 30-14 46-12" />
      </g>
    ),
    tee: (
      <g>
        <path fill={fill} d="M70 26L58 20 36 34 26 52l18 14 10-8v82c0 4 3 6 6 6h80c3 0 6-2 6-6V58l10 8 18-14-10-18-22-14-12 6c-6 10-18 16-30 16s-24-6-30-16z" />
        <path {...S} d="M70 26c6 10 18 16 30 16s24-6 30-16" />
        <path fill={shade} d="M54 132h92v12c0 4-3 6-6 6H60c-3 0-6-2-6-6z" />
      </g>
    ),
    hoodie: (
      <g>
        <path fill={fill} d="M66 30L52 26 30 42 20 60l18 14 12-10v76c0 4 3 6 6 6h88c3 0 6-2 6-6V64l12 10 18-14-10-18-22-16-14 4z" />
        <path fill={fill} d="M66 30c0-14 15-24 34-24s34 10 34 24c0 12-15 22-34 22S66 42 66 30z" />
        <path fill={shade} d="M74 96h52v30H74z" />
        <path {...S} d="M88 48l6 14M112 48l-6 14M74 96h52v30H74z" />
      </g>
    ),
    dress: (
      <g>
        <path fill={fill} d="M72 22l-8-8 18-6c8 10 28 10 36 0l18 6-8 8-6 48 32 78c1 4-2 6-5 6H51c-3 0-6-2-5-6l32-78z" />
        <path {...S} d="M82 8c8 10 28 10 36 0M78 70h44" />
        <path fill={shade} d="M46 148c-1 4 2 6 5 6h98c3 0 6-2 5-6l-6-14H52z" />
      </g>
    ),
    shirt: (
      <g>
        <path fill={fill} d="M72 26L44 34 24 60l18 16 8-10v80c0 4 3 6 6 6h88c3 0 6-2 6-6V66l8 10 18-16-20-26-28-8-28 12z" />
        <path fill={fill} d="M72 26l28 16 28-16-14-6-14 10-14-10z" />
        <path {...S} d="M100 44v106M92 66h1M92 92h1M92 118h1" />
      </g>
    ),
    trousers: (
      <g>
        <path fill={fill} d="M62 20h76l4 40-6 92h-28l-8-66-8 66H64l-6-92z" />
        <path fill={shade} d="M62 20h76l2 20H60z" />
        <path {...S} d="M100 60v26M74 46v18M126 46v18" />
      </g>
    ),
    jacket: (
      <g>
        <path fill={fill} d="M76 24L44 34 24 60l18 16 8-12v84c0 4 3 6 6 6h40V24z" />
        <path fill={fill} d="M124 24l32 10 20 26-18 16-8-12v84c0 4-3 6-6 6h-40V24z" />
        <path {...S} d="M100 30v124" />
        <path {...S} d="M76 24l24 18 24-18" />
        <path fill={shade} d="M60 96h26v6H60zM114 96h26v6h-26z" />
      </g>
    ),
  };

  return (
    <svg viewBox="0 0 200 170" role="img" aria-hidden="true" className="garment">
      {shapes[kind] || shapes.tee}
    </svg>
  );
}

function Tile({ product, index = 0, fill, className = "" }) {
  const bg = TILES[(index + product.id.charCodeAt(1) + product.id.charCodeAt(2)) % TILES.length];
  return (
    <div className={"tile " + className} style={{ background: bg }}>
      <Garment kind={product.kind} fill={fill} />
    </div>
  );
}

/* ============================================================================
   Small pieces
   ========================================================================== */
function Stars({ value, count }) {
  return (
    <span className="stars" title={value + " out of 5"}>
      <span className="stars-track" aria-hidden="true">
        <span className="stars-fill" style={{ width: (value / 5) * 100 + "%" }}>★★★★★</span>
        ★★★★★
      </span>
      <span className="mono xs muted">{value.toFixed(1)} ({count})</span>
    </span>
  );
}

function Swatches({ colors, active, onPick, small }) {
  return (
    <div className={"swatches" + (small ? " small" : "")}>
      {colors.map(([name, hex]) => (
        <button
          key={name}
          type="button"
          className={"swatch" + (active === name ? " on" : "")}
          style={{ background: hex }}
          onClick={onPick ? () => onPick(name) : undefined}
          disabled={!onPick}
          aria-label={name}
          title={name}
        />
      ))}
    </div>
  );
}

/* ============================================================================
   App
   ========================================================================== */
export default function App() {
  const [view, setView] = useState({ name: "shop" });
  const [cart, setCart] = useState([]);
  const [saved, setSaved] = useState([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const [cat, setCat] = useState("all");
  const [query, setQuery] = useState("");
  const [sizes, setSizes] = useState([]);
  const [colors, setColors] = useState([]);
  const [maxPrice, setMaxPrice] = useState(150000);
  const [inStock, setInStock] = useState(false);
  const [sort, setSort] = useState("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const [promo, setPromo] = useState(null);
  const timer = useRef(null);

  const say = (msg) => {
    setToast(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => { window.scrollTo(0, 0); }, [view.name, view.id]);

  const allColorNames = useMemo(() => {
    const m = new Map();
    CATALOGUE.forEach((p) => p.colors.forEach(([n, h]) => m.set(n, h)));
    return [...m.entries()].sort();
  }, []);

  const toggle = (arr, set, v) =>
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const clearFilters = () => {
    setSizes([]); setColors([]); setMaxPrice(150000); setInStock(false); setQuery("");
  };
  const filterCount =
    sizes.length + colors.length + (inStock ? 1 : 0) + (maxPrice < 150000 ? 1 : 0);

  const results = useMemo(() => {
    let list = CATALOGUE.filter((p) => {
      if (cat !== "all" && p.cat !== cat) return false;
      if (query) {
        const q = query.toLowerCase();
        if (!(p.name + " " + p.type + " " + p.blurb).toLowerCase().includes(q)) return false;
      }
      if (sizes.length && !sizes.some((s) => sizesFor(p).includes(s))) return false;
      if (colors.length && !p.colors.some(([n]) => colors.includes(n))) return false;
      if (p.price > maxPrice) return false;
      if (inStock && p.stock === 0) return false;
      return true;
    });
    const by = {
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      rating: (a, b) => b.rating - a.rating,
      featured: (a, b) => b.reviews - a.reviews,
    };
    return [...list].sort(by[sort]);
  }, [cat, query, sizes, colors, maxPrice, inStock, sort]);

  /* ---- bag ---- */
  const addToBag = (p, size, color, qty = 1) => {
    const key = `${p.id}|${size}|${color}`;
    setCart((c) => {
      const found = c.find((i) => i.key === key);
      if (found) return c.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
      return [...c, { key, id: p.id, size, color, qty }];
    });
    say(`Added ${p.name} to your bag`);
    setBagOpen(true);
  };
  const setQty = (key, qty) =>
    setCart((c) => (qty <= 0 ? c.filter((i) => i.key !== key) : c.map((i) => (i.key === key ? { ...i, qty } : i))));
  const removeLine = (key) => setCart((c) => c.filter((i) => i.key !== key));

  const lines = cart.map((i) => ({ ...i, product: CATALOGUE.find((p) => p.id === i.id) }));
  const subtotal = lines.reduce((s, l) => s + l.product.price * l.qty, 0);
  const bagCount = cart.reduce((s, i) => s + i.qty, 0);
  const discount = promo ? subtotal * promo.off : 0;

  const toggleSaved = (id) => {
    setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
    say(saved.includes(id) ? "Removed from saved" : "Saved for later");
  };

  const openProduct = (p) => setView({ name: "product", id: p.id });

  return (
    <div className="app">
      <Style />

      <Header
        bagCount={bagCount}
        onBag={() => setBagOpen(true)}
        onHome={() => { setView({ name: "shop" }); setCat("all"); }}
        onCat={(c) => { setView({ name: "shop" }); setCat(c); clearFilters(); }}
        cat={view.name === "shop" ? cat : null}
        query={query}
        setQuery={(v) => { setQuery(v); setView({ name: "shop" }); }}
        savedCount={saved.length}
      />

      {view.name === "shop" && (
        <>
          <Hero onCat={(c) => { setCat(c); document.getElementById("shop").scrollIntoView({ behavior: "smooth" }); }} />
          <ShopSection
            results={results}
            cat={cat} setCat={setCat}
            sort={sort} setSort={setSort}
            sizes={sizes} setSizes={setSizes}
            colors={colors} setColors={setColors}
            allColorNames={allColorNames}
            maxPrice={maxPrice} setMaxPrice={setMaxPrice}
            inStock={inStock} setInStock={setInStock}
            clearFilters={clearFilters}
            filterCount={filterCount}
            filtersOpen={filtersOpen} setFiltersOpen={setFiltersOpen}
            toggle={toggle}
            onOpen={openProduct}
            onQuickAdd={addToBag}
            saved={saved} onSave={toggleSaved}
          />
        </>
      )}

      {view.name === "product" && (
        <ProductPage
          product={CATALOGUE.find((p) => p.id === view.id)}
          onBack={() => setView({ name: "shop" })}
          onAdd={addToBag}
          onOpen={openProduct}
          saved={saved}
          onSave={toggleSaved}
        />
      )}

      {view.name === "checkout" && (
        <Checkout
          lines={lines}
          subtotal={subtotal}
          promo={promo}
          setPromo={setPromo}
          discount={discount}
          onDone={(order) => { setView({ name: "done", order }); setCart([]); setPromo(null); }}
          onBack={() => setView({ name: "shop" })}
          say={say}
        />
      )}

      {view.name === "done" && (
        <Confirmation order={view.order} onShop={() => setView({ name: "shop" })} />
      )}

      <Footer onCat={(c) => { setView({ name: "shop" }); setCat(c); }} />

      <BagDrawer
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        lines={lines}
        subtotal={subtotal}
        setQty={setQty}
        removeLine={removeLine}
        onCheckout={() => { setBagOpen(false); setView({ name: "checkout" }); }}
        onShop={() => { setBagOpen(false); setView({ name: "shop" }); }}
      />

      {toast && <div className="toast mono" role="status">{toast}</div>}
    </div>
  );
}

/* ============================================================================
   Header
   ========================================================================== */
function Header({ bagCount, onBag, onHome, onCat, cat, query, setQuery, savedCount }) {
  const [searchOpen, setSearchOpen] = useState(false);
  return (
    <header className="hdr">
      <div className="hdr-in wrap">
        <button className="logo display" onClick={onHome}>{BRAND.name}</button>

        <nav className="nav">
          <button className={cat === "all" ? "on" : ""} onClick={() => onCat("all")}>Everything</button>
          <button className={cat === "shoes" ? "on" : ""} onClick={() => onCat("shoes")}>Shoes</button>
          <button className={cat === "clothing" ? "on" : ""} onClick={() => onCat("clothing")}>Clothing</button>
        </nav>

        <div className="hdr-right">
          <div className={"search" + (searchOpen ? " open" : "")}>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search shoes, shirts, sizes"
              aria-label="Search the shop"
            />
            {query && <button className="clear" onClick={() => setQuery("")} aria-label="Clear search">×</button>}
          </div>
          <button className="icon-btn" onClick={() => setSearchOpen((s) => !s)} aria-label="Search">⌕</button>
          <button className="bag-btn mono" onClick={onBag}>
            Bag<span className="bag-num">{bagCount}</span>
          </button>
        </div>
      </div>
      <div className="ticker mono">
        <span>Free nationwide delivery over {money(FREE_DELIVERY_OVER)}</span>
        <span>Same-day dispatch in {BRAND.city}</span>
        <span>30-day returns</span>
        <span>Pay on delivery available</span>
        <span>Free nationwide delivery over {money(FREE_DELIVERY_OVER)}</span>
        <span>Same-day dispatch in {BRAND.city}</span>
        <span>30-day returns</span>
        <span>Pay on delivery available</span>
      </div>
    </header>
  );
}

/* ============================================================================
   Hero
   ========================================================================== */
function Hero({ onCat }) {
  const picks = [CATALOGUE[5], CATALOGUE[14], CATALOGUE[1]];
  return (
    <section className="hero wrap">
      <div className="hero-copy">
        <p className="eyebrow mono">Est. {BRAND.since} — {BRAND.city}, Nigeria</p>
        <h1 className="display hero-h">
          <span>Shoes and</span>
          <span className="hero-block">clothes</span>
          <span>built to be</span>
          <span>worn out.</span>
        </h1>
        <p className="lede">
          We make a small range and we make it properly. Twenty-four pieces, restocked when
          they sell — no season, no clearance rail.
        </p>
        <div className="hero-cta">
          <button className="btn" onClick={() => onCat("shoes")}>Shop shoes</button>
          <button className="btn ghost" onClick={() => onCat("clothing")}>Shop clothing</button>
        </div>
      </div>

      <div className="hero-tiles" aria-hidden="true">
        {picks.map((p, i) => (
          <div className={"hero-tile t" + i} key={p.id}>
            <Tile product={p} index={i} />
            <span className="hero-tag mono">{p.name} · {money(p.price)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ============================================================================
   Shop
   ========================================================================== */
function ShopSection(props) {
  const {
    results, cat, setCat, sort, setSort, sizes, setSizes, colors, setColors,
    allColorNames, maxPrice, setMaxPrice, inStock, setInStock, clearFilters,
    filterCount, filtersOpen, setFiltersOpen, toggle, onOpen, onQuickAdd, saved, onSave,
  } = props;

  return (
    <section className="shop wrap" id="shop">
      <div className="shop-head">
        <div className="tabs">
          {[["all", "Everything"], ["shoes", "Shoes"], ["clothing", "Clothing"]].map(([k, l]) => (
            <button key={k} className={"tab display" + (cat === k ? " on" : "")} onClick={() => setCat(k)}>
              {l}
            </button>
          ))}
        </div>
        <div className="shop-tools">
          <button className="btn small ghost" onClick={() => setFiltersOpen((o) => !o)}>
            Filters{filterCount ? ` (${filterCount})` : ""}
          </button>
          <label className="sort mono">
            Sort
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="featured">Most reviewed</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="rating">Highest rated</option>
            </select>
          </label>
        </div>
      </div>

      {filtersOpen && (
        <div className="filters">
          <div className="fgroup">
            <p className="flabel mono">Shoe size</p>
            <div className="chips">
              {SHOE_SIZES.map((s) => (
                <button key={s} className={"chip mono" + (sizes.includes(s) ? " on" : "")} onClick={() => toggle(sizes, setSizes, s)}>{s}</button>
              ))}
            </div>
          </div>
          <div className="fgroup">
            <p className="flabel mono">Clothing size</p>
            <div className="chips">
              {CLOTH_SIZES.map((s) => (
                <button key={s} className={"chip mono" + (sizes.includes(s) ? " on" : "")} onClick={() => toggle(sizes, setSizes, s)}>{s}</button>
              ))}
            </div>
          </div>
          <div className="fgroup">
            <p className="flabel mono">Colour</p>
            <div className="chips">
              {allColorNames.map(([n, hex]) => (
                <button key={n} className={"cchip" + (colors.includes(n) ? " on" : "")} onClick={() => toggle(colors, setColors, n)} title={n}>
                  <i style={{ background: hex }} /> {n}
                </button>
              ))}
            </div>
          </div>
          <div className="fgroup">
            <p className="flabel mono">Up to {money(maxPrice)}</p>
            <input type="range" min="15000" max="150000" step="5000" value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))} aria-label="Maximum price" />
            <label className="check mono">
              <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} />
              In stock only
            </label>
            <button className="link" onClick={clearFilters}>Clear all filters</button>
          </div>
        </div>
      )}

      <p className="count mono">{results.length} {results.length === 1 ? "piece" : "pieces"}</p>

      {results.length === 0 ? (
        <div className="empty">
          <p className="display">Nothing matches that yet.</p>
          <p className="muted">Widen the price range or clear a filter to see the rest of the shop.</p>
          <button className="btn" onClick={clearFilters}>Clear all filters</button>
        </div>
      ) : (
        <div className="grid">
          {results.map((p, i) => (
            <ProductCard key={p.id} p={p} i={i} onOpen={onOpen} onQuickAdd={onQuickAdd}
              saved={saved.includes(p.id)} onSave={onSave} />
          ))}
        </div>
      )}
    </section>
  );
}

function ProductCard({ p, i, onOpen, onQuickAdd, saved, onSave }) {
  const off = p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
  const sold = p.stock === 0;
  return (
    <article className={"card" + (sold ? " sold" : "")}>
      <div className="card-media" onClick={() => onOpen(p)} role="button" tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && onOpen(p)}>
        <Tile product={p} index={i} />
        <div className="badges mono">
          {off > 0 && <span className="badge sale">−{off}%</span>}
          {p.tag && <span className="badge">{p.tag}</span>}
          {sold && <span className="badge out">Sold out</span>}
        </div>
        <button className={"heart" + (saved ? " on" : "")}
          onClick={(e) => { e.stopPropagation(); onSave(p.id); }}
          aria-label={saved ? "Remove from saved" : "Save for later"}>♥</button>
        {!sold && (
          <button className="quick mono" onClick={(e) => { e.stopPropagation(); onOpen(p); }}>
            Choose size
          </button>
        )}
      </div>

      <div className="card-body">
        <p className="type mono">{p.type}</p>
        <h3 className="card-name" onClick={() => onOpen(p)}>{p.name}</h3>
        <Stars value={p.rating} count={p.reviews} />
        <div className="card-foot">
          <p className="price mono">
            {money(p.price)}
            {p.was && <s>{money(p.was)}</s>}
          </p>
          <Swatches colors={p.colors} small />
        </div>
      </div>
    </article>
  );
}

/* ============================================================================
   Product page
   ========================================================================== */
function ProductPage({ product: p, onBack, onAdd, onOpen, saved, onSave }) {
  const [size, setSize] = useState("");
  const [color, setColor] = useState(p.colors[0][0]);
  const [qty, setQty] = useState(1);
  const [angle, setAngle] = useState(0);
  const [err, setErr] = useState("");

  useEffect(() => {
    setSize(""); setColor(p.colors[0][0]); setQty(1); setAngle(0); setErr("");
  }, [p.id]);

  const hex = p.colors.find(([n]) => n === color)[1];
  const sold = p.stock === 0;
  const also = CATALOGUE.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 4);

  const submit = () => {
    if (!size) { setErr("Pick a size to add this to your bag."); return; }
    setErr("");
    onAdd(p, size, color, qty);
  };

  return (
    <section className="pdp wrap">
      <button className="back mono" onClick={onBack}>← Back to shop</button>

      <div className="pdp-grid">
        <div className="pdp-media">
          <Tile product={p} index={angle} fill={hex} className="big" />
          <div className="thumbs">
            {[0, 1, 2].map((n) => (
              <button key={n} className={"thumb" + (angle === n ? " on" : "")} onClick={() => setAngle(n)} aria-label={"View " + (n + 1)}>
                <Tile product={p} index={n} fill={hex} />
              </button>
            ))}
          </div>
        </div>

        <div className="pdp-info">
          <p className="type mono">{p.type} · {p.cat === "shoes" ? "Footwear" : "Ready to wear"}</p>
          <h1 className="display pdp-name">{p.name}</h1>
          <Stars value={p.rating} count={p.reviews} />

          <p className="pdp-price mono">
            {money(p.price)}
            {p.was && <s>{money(p.was)}</s>}
          </p>
          <p className="lede small">{p.blurb}</p>

          <div className="opt">
            <p className="flabel mono">Colour — <b>{color}</b></p>
            <Swatches colors={p.colors} active={color} onPick={setColor} />
          </div>

          <div className="opt">
            <div className="opt-head">
              <p className="flabel mono">Size</p>
              <span className="mono xs muted">{p.cat === "shoes" ? "EU sizing" : "Regular fit"}</span>
            </div>
            <div className="chips">
              {sizesFor(p).map((s) => (
                <button key={s} className={"chip mono" + (size === s ? " on" : "")}
                  onClick={() => { setSize(s); setErr(""); }} disabled={sold}>{s}</button>
              ))}
            </div>
            {err && <p className="err mono">{err}</p>}
          </div>

          <div className="buy">
            <div className="stepper mono">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Reduce quantity">−</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="Increase quantity">+</button>
            </div>
            <button className="btn wide" onClick={submit} disabled={sold}>
              {sold ? "Sold out" : "Add to bag"}
            </button>
            <button className={"heart big" + (saved.includes(p.id) ? " on" : "")}
              onClick={() => onSave(p.id)} aria-label="Save for later">♥</button>
          </div>

          <p className="stockline mono">
            {sold ? "Back in stock in about two weeks."
              : p.stock < 12 ? `Only ${p.stock} left in the ${BRAND.city} warehouse.`
              : "In stock — dispatched same day."}
          </p>

          <div className="acc">
            <details open>
              <summary className="mono">Details</summary>
              <ul>{p.details.map((d) => <li key={d}>{d}</li>)}</ul>
            </details>
            <details>
              <summary className="mono">Delivery</summary>
              <ul>
                <li>{BRAND.city} same day — {money(3500)}, ordered before 2pm</li>
                <li>Nationwide 2–5 working days — {money(6000)}</li>
                <li>Free nationwide over {money(FREE_DELIVERY_OVER)}</li>
                <li>Collect free from {BRAND.address}</li>
              </ul>
            </details>
            <details>
              <summary className="mono">Returns</summary>
              <ul>
                <li>30 days from delivery, unworn with tags on</li>
                <li>Free returns within {BRAND.city}</li>
                <li>Refunds land within 5 working days of pickup</li>
              </ul>
            </details>
          </div>
        </div>
      </div>

      <div className="also">
        <h2 className="display sec-h">More {p.cat}</h2>
        <div className="grid">
          {also.map((x, i) => (
            <ProductCard key={x.id} p={x} i={i + 2} onOpen={onOpen} saved={saved.includes(x.id)} onSave={onSave} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   Bag drawer
   ========================================================================== */
function BagDrawer({ open, onClose, lines, subtotal, setQty, removeLine, onCheckout, onShop }) {
  const remaining = Math.max(0, FREE_DELIVERY_OVER - subtotal);
  const pct = Math.min(100, (subtotal / FREE_DELIVERY_OVER) * 100);

  useEffect(() => {
    const esc = (e) => e.key === "Escape" && onClose();
    if (open) window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open, onClose]);

  return (
    <>
      <div className={"scrim" + (open ? " on" : "")} onClick={onClose} />
      <aside className={"drawer" + (open ? " on" : "")} aria-hidden={!open}>
        <div className="drawer-head">
          <h2 className="display">Your bag</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close bag">×</button>
        </div>

        {lines.length === 0 ? (
          <div className="drawer-empty">
            <p className="display">Your bag is empty.</p>
            <p className="muted">Pick something from the shop and it will show up here.</p>
            <button className="btn" onClick={onShop}>Go to the shop</button>
          </div>
        ) : (
          <>
            <div className="ship-bar">
              <div className="ship-track"><i style={{ width: pct + "%" }} /></div>
              <p className="mono xs">
                {remaining === 0 ? "Nationwide delivery is free on this order."
                  : `${money(remaining)} more for free nationwide delivery.`}
              </p>
            </div>

            <div className="lines">
              {lines.map((l) => (
                <div className="line" key={l.key}>
                  <div className="line-img">
                    <Tile product={l.product} index={1} fill={l.product.colors.find(([n]) => n === l.color)[1]} />
                  </div>
                  <div className="line-body">
                    <p className="line-name">{l.product.name}</p>
                    <p className="mono xs muted">{l.color} · Size {l.size}</p>
                    <div className="line-foot">
                      <div className="stepper mono small">
                        <button onClick={() => setQty(l.key, l.qty - 1)} aria-label="Reduce quantity">−</button>
                        <span>{l.qty}</span>
                        <button onClick={() => setQty(l.key, l.qty + 1)} aria-label="Increase quantity">+</button>
                      </div>
                      <p className="mono">{money(l.product.price * l.qty)}</p>
                    </div>
                  </div>
                  <button className="line-x" onClick={() => removeLine(l.key)} aria-label={"Remove " + l.product.name}>×</button>
                </div>
              ))}
            </div>

            <div className="drawer-foot">
              <div className="row mono"><span>Subtotal</span><span>{money(subtotal)}</span></div>
              <p className="mono xs muted">Delivery and any discount are calculated at checkout.</p>
              <button className="btn wide" onClick={onCheckout}>Checkout</button>
              <button className="link" onClick={onClose}>Keep shopping</button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}

/* ============================================================================
   Checkout
   ========================================================================== */
const DELIVERY = [
  { id: "abuja", label: `${BRAND.city} same day`, note: "Ordered before 2pm", fee: 3500 },
  { id: "nation", label: "Nationwide courier", note: "2–5 working days", fee: 6000 },
  { id: "pickup", label: "Collect in store", note: BRAND.address, fee: 0 },
];

function Checkout({ lines, subtotal, promo, setPromo, discount, onDone, onBack, say }) {
  const [step, setStep] = useState(1);
  const [f, setF] = useState({
    name: "", email: "", phone: "", address: "", city: BRAND.city, state: "FCT", note: "",
  });
  const [ship, setShip] = useState("abuja");
  const [pay, setPay] = useState("card");
  const [card, setCard] = useState({ num: "", exp: "", cvv: "" });
  const [code, setCode] = useState("");
  const [codeErr, setCodeErr] = useState("");
  const [errs, setErrs] = useState({});
  const [placing, setPlacing] = useState(false);

  const shipFee = subtotal - discount >= FREE_DELIVERY_OVER && ship !== "pickup"
    ? 0
    : DELIVERY.find((d) => d.id === ship).fee;
  const total = subtotal - discount + shipFee;

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const validate = () => {
    const e = {};
    if (f.name.trim().split(" ").filter(Boolean).length < 2) e.name = "Enter your first and last name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) e.email = "Enter an email we can send the receipt to.";
    if (f.phone.replace(/\D/g, "").length < 10) e.phone = "Enter a phone number the rider can call.";
    if (ship !== "pickup" && f.address.trim().length < 8) e.address = "Enter the street address, including the house number.";
    if (ship !== "pickup" && !f.city.trim()) e.city = "Enter your city.";
    setErrs(e);
    return Object.keys(e).length === 0;
  };

  const applyCode = () => {
    if (code.trim().toUpperCase() === PROMO.code) {
      setPromo(PROMO); setCodeErr(""); say(PROMO.label + " applied");
    } else {
      setPromo(null); setCodeErr("That code isn't valid. Check the spelling and try again.");
    }
  };

  const placeOrder = () => {
    const e = {};
    if (pay === "card") {
      if (card.num.replace(/\D/g, "").length < 15) e.num = "Enter the 16 digits on the front of the card.";
      if (!/^\d{2}\/\d{2}$/.test(card.exp)) e.exp = "Use MM/YY.";
      if (card.cvv.replace(/\D/g, "").length < 3) e.cvv = "3 digits from the back of the card.";
    }
    setErrs(e);
    if (Object.keys(e).length) return;
    setPlacing(true);
    setTimeout(() => {
      onDone({
        ref: "AS-" + Math.floor(1000 + Math.random() * 8999),
        name: f.name, email: f.email, address: f.address, city: f.city,
        ship: DELIVERY.find((d) => d.id === ship),
        pay, total, subtotal, discount, shipFee,
        items: lines.map((l) => ({ name: l.product.name, size: l.size, color: l.color, qty: l.qty, price: l.product.price })),
      });
    }, 900);
  };

  if (lines.length === 0) {
    return (
      <section className="wrap empty tall">
        <p className="display">There's nothing to check out.</p>
        <p className="muted">Add a piece to your bag first.</p>
        <button className="btn" onClick={onBack}>Go to the shop</button>
      </section>
    );
  }

  return (
    <section className="checkout wrap">
      <div className="ck-head">
        <h1 className="display sec-h">Checkout</h1>
        <ol className="steps mono">
          <li className={step >= 1 ? "on" : ""}>1 Delivery</li>
          <li className={step >= 2 ? "on" : ""}>2 Payment</li>
        </ol>
      </div>

      <div className="ck-grid">
        <div className="ck-form">
          {step === 1 && (
            <>
              <h2 className="ck-h mono">Where is it going?</h2>
              <Field label="Full name" err={errs.name}>
                <input value={f.name} onChange={set("name")} placeholder="Amina Bello" autoComplete="name" />
              </Field>
              <div className="two">
                <Field label="Email" err={errs.email}>
                  <input value={f.email} onChange={set("email")} placeholder="amina@example.com" autoComplete="email" />
                </Field>
                <Field label="Phone" err={errs.phone}>
                  <input value={f.phone} onChange={set("phone")} placeholder="0801 234 5678" autoComplete="tel" />
                </Field>
              </div>

              <h2 className="ck-h mono">Delivery</h2>
              <div className="radios">
                {DELIVERY.map((d) => (
                  <label key={d.id} className={"radio" + (ship === d.id ? " on" : "")}>
                    <input type="radio" name="ship" checked={ship === d.id} onChange={() => setShip(d.id)} />
                    <span className="r-body">
                      <b>{d.label}</b>
                      <em>{d.note}</em>
                    </span>
                    <span className="mono">{d.fee === 0 ? "Free" : money(d.fee)}</span>
                  </label>
                ))}
              </div>

              {ship !== "pickup" && (
                <>
                  <Field label="Street address" err={errs.address}>
                    <input value={f.address} onChange={set("address")} placeholder="14 Ademola Adetokunbo Crescent" autoComplete="street-address" />
                  </Field>
                  <div className="two">
                    <Field label="City" err={errs.city}>
                      <input value={f.city} onChange={set("city")} />
                    </Field>
                    <Field label="State">
                      <input value={f.state} onChange={set("state")} />
                    </Field>
                  </div>
                </>
              )}

              <Field label="Note for the rider (optional)">
                <textarea rows="2" value={f.note} onChange={set("note")} placeholder="Gate code, landmark, best time to call" />
              </Field>

              <button className="btn wide" onClick={() => validate() && setStep(2)}>Continue to payment</button>
            </>
          )}

          {step === 2 && (
            <>
              <h2 className="ck-h mono">How are you paying?</h2>
              <div className="radios">
                {[
                  ["card", "Card", "Visa, Mastercard, Verve"],
                  ["transfer", "Bank transfer", "Account details sent after you order"],
                  ["cod", "Pay on delivery", `${BRAND.city} and Lagos only`],
                ].map(([id, label, note]) => (
                  <label key={id} className={"radio" + (pay === id ? " on" : "")}>
                    <input type="radio" name="pay" checked={pay === id} onChange={() => setPay(id)} />
                    <span className="r-body"><b>{label}</b><em>{note}</em></span>
                  </label>
                ))}
              </div>

              {pay === "card" && (
                <div className="cardbox">
                  <Field label="Card number" err={errs.num}>
                    <input inputMode="numeric" value={card.num} placeholder="4084 0000 0000 0000"
                      onChange={(e) => setCard({ ...card, num: e.target.value })} />
                  </Field>
                  <div className="two">
                    <Field label="Expiry" err={errs.exp}>
                      <input placeholder="09/29" value={card.exp} onChange={(e) => setCard({ ...card, exp: e.target.value })} />
                    </Field>
                    <Field label="CVV" err={errs.cvv}>
                      <input placeholder="123" value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value })} />
                    </Field>
                  </div>
                  <p className="mono xs muted">Demo checkout — no card is charged and nothing is stored.</p>
                </div>
              )}

              <div className="ck-actions">
                <button className="btn ghost" onClick={() => setStep(1)}>Back to delivery</button>
                <button className="btn wide" onClick={placeOrder} disabled={placing}>
                  {placing ? "Placing order…" : `Place order · ${money(total)}`}
                </button>
              </div>
            </>
          )}
        </div>

        <aside className="ck-sum">
          <h2 className="ck-h mono">Order summary</h2>
          <div className="sum-lines">
            {lines.map((l) => (
              <div className="sum-line" key={l.key}>
                <div className="sum-img">
                  <Tile product={l.product} index={2} fill={l.product.colors.find(([n]) => n === l.color)[1]} />
                  <span className="sum-qty mono">{l.qty}</span>
                </div>
                <div>
                  <p className="line-name">{l.product.name}</p>
                  <p className="mono xs muted">{l.color} · {l.size}</p>
                </div>
                <p className="mono">{money(l.product.price * l.qty)}</p>
              </div>
            ))}
          </div>

          <div className="promo">
            <input value={code} onChange={(e) => { setCode(e.target.value); setCodeErr(""); }}
              placeholder="Discount code" aria-label="Discount code" />
            <button className="btn small" onClick={applyCode}>Apply</button>
          </div>
          {codeErr && <p className="err mono">{codeErr}</p>}
          {promo && <p className="ok mono">{PROMO.code} — {PROMO.label}</p>}
          <p className="mono xs muted hint">Try {PROMO.code}</p>

          <div className="totals mono">
            <div className="row"><span>Subtotal</span><span>{money(subtotal)}</span></div>
            {discount > 0 && <div className="row off"><span>Discount</span><span>−{money(discount)}</span></div>}
            <div className="row"><span>Delivery</span><span>{shipFee === 0 ? "Free" : money(shipFee)}</span></div>
            <div className="row total"><span>Total</span><span>{money(total)}</span></div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Field({ label, err, children }) {
  return (
    <label className={"field" + (err ? " bad" : "")}>
      <span className="flabel mono">{label}</span>
      {children}
      {err && <span className="err mono">{err}</span>}
    </label>
  );
}

/* ============================================================================
   Confirmation
   ========================================================================== */
function Confirmation({ order, onShop }) {
  const payLabel = { card: "Card", transfer: "Bank transfer", cod: "Pay on delivery" }[order.pay];
  return (
    <section className="wrap done">
      <p className="eyebrow mono">Order {order.ref}</p>
      <h1 className="display sec-h">Thanks, {order.name.split(" ")[0]}. Your order is in.</h1>
      <p className="lede small">
        A receipt is on its way to {order.email}. {order.pay === "transfer"
          ? "The transfer details are in that email — we hold your size for 24 hours."
          : order.pay === "cod"
          ? "Have the cash or a transfer ready for the rider."
          : "We'll text you a tracking link once it leaves the warehouse."}
      </p>

      <div className="receipt">
        <div className="rec-head mono">
          <span>{order.ship.label}</span>
          <span>{payLabel}</span>
        </div>
        {order.items.map((it, i) => (
          <div className="rec-line" key={i}>
            <span>{it.qty}× {it.name} <em className="mono xs muted">{it.color} · {it.size}</em></span>
            <span className="mono">{money(it.price * it.qty)}</span>
          </div>
        ))}
        <div className="rec-tot mono">
          <div className="row"><span>Subtotal</span><span>{money(order.subtotal)}</span></div>
          {order.discount > 0 && <div className="row off"><span>Discount</span><span>−{money(order.discount)}</span></div>}
          <div className="row"><span>Delivery</span><span>{order.shipFee === 0 ? "Free" : money(order.shipFee)}</span></div>
          <div className="row total"><span>Paid</span><span>{money(order.total)}</span></div>
        </div>
      </div>

      <button className="btn" onClick={onShop}>Keep shopping</button>
    </section>
  );
}

/* ============================================================================
   Footer
   ========================================================================== */
function Footer({ onCat }) {
  return (
    <footer className="ftr">
      <div className="wrap ftr-in">
        <div>
          <p className="display ftr-logo">{BRAND.name}</p>
          <p className="muted small">{BRAND.address}</p>
          <p className="mono xs muted">{BRAND.phone} · {BRAND.email}</p>
        </div>
        <div>
          <p className="flabel mono">Shop</p>
          <button className="link" onClick={() => onCat("shoes")}>Shoes</button>
          <button className="link" onClick={() => onCat("clothing")}>Clothing</button>
          <button className="link" onClick={() => onCat("all")}>Everything</button>
        </div>
        <div>
          <p className="flabel mono">Help</p>
          <span className="link">Size guide</span>
          <span className="link">Delivery and returns</span>
          <span className="link">Track an order</span>
        </div>
        <div>
          <p className="flabel mono">Open</p>
          <p className="small muted">Mon–Sat, 9am–7pm<br />Sunday, 12pm–5pm</p>
        </div>
      </div>
      <div className="wrap ftr-bottom mono xs">
        <span>© {BRAND.since} {BRAND.name}. Demo store — no real orders are processed.</span>
        <span>Naira prices include VAT</span>
      </div>
    </footer>
  );
}

/* ============================================================================
   Styles
   ========================================================================== */
function Style() {
  return (
    <style>{`
@import url('https://fonts.googleapis.com/css2?family=Anton&family=DM+Mono:wght@400;500&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&display=swap');

.app{
  --ink:#14161A; --paper:#FBFAF8; --line:#E2DFD8; --muted:#6E6C66;
  --indigo:#1E3A6E; --ochre:#E3A32A; --leaf:#2C5B4A; --clay:#BE4A32; --plum:#5B3A76;
  background:var(--paper); color:var(--ink);
  font-family:'DM Sans',ui-sans-serif,system-ui,sans-serif;
  font-size:16px; line-height:1.55; -webkit-font-smoothing:antialiased;
  min-height:100vh;
}
.app *{box-sizing:border-box;}
.app button,.app input,.app select,.app textarea{font:inherit;color:inherit;}
.app :focus-visible{outline:2px solid var(--ink);outline-offset:2px;}
.display{font-family:'Anton',Impact,sans-serif;font-weight:400;letter-spacing:.01em;text-transform:uppercase;line-height:.94;}
.mono{font-family:'DM Mono',ui-monospace,monospace;letter-spacing:-.01em;}
.wrap{max-width:1240px;margin:0 auto;padding:0 24px;}
.muted{color:var(--muted);} .xs{font-size:11px;} .small{font-size:14px;}
.err{color:var(--clay);font-size:12px;display:block;margin-top:6px;}
.ok{color:var(--leaf);font-size:12px;margin-top:8px;}

/* buttons */
.btn{background:var(--ink);color:var(--paper);border:1px solid var(--ink);padding:14px 26px;
  font-weight:500;font-size:15px;cursor:pointer;border-radius:0;transition:transform .12s ease,background .2s ease;}
.btn:hover{background:var(--indigo);border-color:var(--indigo);}
.btn:active{transform:translateY(1px);}
.btn:disabled{opacity:.4;cursor:not-allowed;}
.btn.ghost{background:transparent;color:var(--ink);}
.btn.ghost:hover{background:var(--ink);color:var(--paper);}
.btn.small{padding:9px 16px;font-size:13px;}
.btn.wide{width:100%;}
.link{background:none;border:0;padding:0;text-align:left;display:block;color:var(--muted);
  font-size:14px;cursor:pointer;text-decoration:underline;text-underline-offset:3px;margin-top:6px;}
.link:hover{color:var(--ink);}
.icon-btn{background:none;border:1px solid var(--line);width:38px;height:38px;font-size:19px;cursor:pointer;}
.icon-btn:hover{border-color:var(--ink);}

/* header */
.hdr{position:sticky;top:0;z-index:40;background:var(--paper);border-bottom:1px solid var(--ink);}
.hdr-in{display:flex;align-items:center;gap:24px;height:68px;}
.logo{background:none;border:0;font-size:26px;cursor:pointer;letter-spacing:.02em;}
.nav{display:flex;gap:22px;margin-left:8px;}
.nav button{background:none;border:0;cursor:pointer;font-size:15px;padding:4px 0;border-bottom:2px solid transparent;}
.nav button:hover{border-color:var(--line);}
.nav button.on{border-color:var(--ink);font-weight:700;}
.hdr-right{margin-left:auto;display:flex;align-items:center;gap:10px;}
.search{width:0;overflow:hidden;transition:width .25s ease;position:relative;}
.search.open{width:220px;}
.search input{width:100%;border:1px solid var(--line);background:transparent;padding:9px 26px 9px 12px;font-size:14px;}
.search input:focus{border-color:var(--ink);}
.search .clear{position:absolute;right:4px;top:5px;background:none;border:0;font-size:17px;cursor:pointer;color:var(--muted);}
.bag-btn{background:var(--ink);color:var(--paper);border:0;padding:10px 14px;cursor:pointer;font-size:13px;display:flex;gap:8px;align-items:center;}
.bag-num{background:var(--ochre);color:var(--ink);min-width:20px;height:20px;display:grid;place-items:center;font-size:12px;font-weight:500;}
.ticker{display:flex;gap:44px;background:var(--ink);color:var(--paper);font-size:11px;padding:7px 0;
  white-space:nowrap;overflow:hidden;text-transform:uppercase;}
.ticker span{animation:slide 34s linear infinite;flex:none;}
@keyframes slide{from{transform:translateX(0)}to{transform:translateX(-100vw)}}

/* hero */
.hero{display:grid;grid-template-columns:1.05fr .95fr;gap:56px;align-items:center;padding-top:72px;padding-bottom:80px;}
.eyebrow{font-size:11px;text-transform:uppercase;letter-spacing:.12em;color:var(--muted);margin:0 0 20px;}
.hero-h{font-size:clamp(46px,7vw,88px);margin:0;display:flex;flex-direction:column;gap:2px;}
.hero-block{background:var(--indigo);color:var(--paper);align-self:flex-start;padding:0 14px 6px;}
.lede{max-width:44ch;color:var(--muted);margin:26px 0 32px;font-size:17px;}
.lede.small{font-size:15px;margin:18px 0 26px;}
.hero-cta{display:flex;gap:12px;flex-wrap:wrap;}
.hero-tiles{position:relative;height:440px;}
.hero-tile{position:absolute;width:60%;animation:rise .7s cubic-bezier(.2,.8,.3,1) both;}
.hero-tile.t0{left:0;top:0;animation-delay:.05s;}
.hero-tile.t1{right:0;top:70px;animation-delay:.15s;}
.hero-tile.t2{left:16%;bottom:0;animation-delay:.25s;}
.hero-tag{display:block;font-size:11px;margin-top:8px;color:var(--muted);}
@keyframes rise{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}

/* tiles */
.tile{aspect-ratio:1/1;display:grid;place-items:center;overflow:hidden;position:relative;}
.tile .garment{width:78%;height:78%;transition:transform .35s cubic-bezier(.2,.8,.3,1);}
.tile.big .garment{width:70%;height:70%;}

/* shop */
.shop{padding-bottom:96px;}
.shop-head{display:flex;align-items:flex-end;justify-content:space-between;gap:20px;
  border-bottom:1px solid var(--ink);padding-bottom:14px;flex-wrap:wrap;}
.tabs{display:flex;gap:8px;}
.tab{background:none;border:0;font-size:clamp(24px,3.4vw,40px);cursor:pointer;color:var(--line);padding:0;}
.tab:hover{color:var(--muted);}
.tab.on{color:var(--ink);}
.shop-tools{display:flex;gap:12px;align-items:center;}
.sort{font-size:12px;display:flex;gap:8px;align-items:center;text-transform:uppercase;color:var(--muted);}
.sort select{border:1px solid var(--line);background:transparent;padding:8px 10px;font-size:13px;cursor:pointer;}

.filters{display:grid;grid-template-columns:repeat(4,1fr);gap:28px;padding:26px 0;border-bottom:1px solid var(--line);}
.flabel{font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);margin:0 0 10px;display:block;}
.chips{display:flex;flex-wrap:wrap;gap:6px;}
.chip{border:1px solid var(--line);background:transparent;padding:7px 12px;font-size:13px;cursor:pointer;min-width:44px;}
.chip:hover{border-color:var(--ink);}
.chip.on{background:var(--ink);color:var(--paper);border-color:var(--ink);}
.chip:disabled{opacity:.35;cursor:not-allowed;}
.cchip{display:flex;align-items:center;gap:7px;border:1px solid var(--line);background:transparent;padding:6px 11px;font-size:13px;cursor:pointer;}
.cchip i{width:12px;height:12px;border:1px solid rgba(0,0,0,.2);}
.cchip.on{border-color:var(--ink);background:var(--ink);color:var(--paper);}
.check{display:flex;gap:8px;align-items:center;font-size:13px;margin-top:14px;cursor:pointer;}
input[type=range]{width:100%;accent-color:var(--ink);}
.count{font-size:12px;color:var(--muted);margin:22px 0 18px;text-transform:uppercase;letter-spacing:.06em;}

.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:30px 24px;}
.card-media{position:relative;cursor:pointer;}
.card-media:hover .garment{transform:scale(1.06) rotate(-2deg);}
.card.sold .card-media{opacity:.55;}
.badges{position:absolute;top:10px;left:10px;display:flex;flex-direction:column;gap:5px;align-items:flex-start;}
.badge{background:var(--paper);color:var(--ink);font-size:10px;padding:4px 8px;text-transform:uppercase;letter-spacing:.06em;}
.badge.sale{background:var(--clay);color:#fff;}
.badge.out{background:var(--ink);color:var(--paper);}
.heart{position:absolute;top:8px;right:8px;background:rgba(251,250,248,.9);border:0;width:32px;height:32px;
  cursor:pointer;font-size:15px;color:var(--muted);line-height:1;}
.heart:hover{color:var(--clay);}
.heart.on{color:var(--clay);}
.heart.big{width:52px;height:52px;font-size:20px;border:1px solid var(--line);position:static;background:transparent;}
.quick{position:absolute;left:10px;right:10px;bottom:10px;background:var(--paper);border:1px solid var(--ink);
  padding:10px;font-size:12px;cursor:pointer;opacity:0;transform:translateY(6px);transition:.2s ease;text-transform:uppercase;}
.card-media:hover .quick,.card-media:focus-within .quick{opacity:1;transform:none;}
.card-body{padding-top:12px;}
.type{font-size:10px;text-transform:uppercase;letter-spacing:.1em;color:var(--muted);margin:0 0 4px;}
.card-name{font-size:16px;font-weight:500;margin:0 0 6px;cursor:pointer;}
.card-name:hover{text-decoration:underline;text-underline-offset:3px;}
.card-foot{display:flex;justify-content:space-between;align-items:center;margin-top:10px;gap:10px;}
.price{font-size:15px;font-weight:500;}
.price s{color:var(--muted);font-size:12px;margin-left:7px;font-weight:400;}
.stars{display:flex;align-items:center;gap:7px;font-size:13px;}
.stars-track{position:relative;color:var(--line);letter-spacing:1px;}
.stars-fill{position:absolute;left:0;top:0;overflow:hidden;white-space:nowrap;color:var(--ochre);}
.swatches{display:flex;gap:5px;}
.swatch{width:20px;height:20px;border:1px solid rgba(0,0,0,.18);cursor:pointer;padding:0;border-radius:50%;}
.swatches.small .swatch{width:13px;height:13px;cursor:default;}
.swatch.on{outline:1px solid var(--ink);outline-offset:2px;}

.empty{text-align:center;padding:70px 0;}
.empty.tall{padding:140px 0;}
.empty .display{font-size:30px;margin:0 0 8px;}
.empty .btn{margin-top:22px;}

/* pdp */
.pdp{padding:32px 0 96px;}
.back{background:none;border:0;font-size:12px;cursor:pointer;color:var(--muted);padding:0 0 26px;text-transform:uppercase;}
.back:hover{color:var(--ink);}
.pdp-grid{display:grid;grid-template-columns:1fr 1fr;gap:64px;}
.thumbs{display:flex;gap:10px;margin-top:12px;}
.thumb{width:76px;border:1px solid transparent;background:none;padding:0;cursor:pointer;}
.thumb.on{border-color:var(--ink);}
.pdp-name{font-size:clamp(32px,4vw,52px);margin:6px 0 12px;}
.pdp-price{font-size:24px;margin:20px 0 0;}
.pdp-price s{color:var(--muted);font-size:16px;margin-left:10px;}
.opt{margin:28px 0;}
.opt-head{display:flex;justify-content:space-between;align-items:baseline;}
.buy{display:flex;gap:10px;align-items:stretch;margin:30px 0 14px;}
.stepper{display:flex;align-items:center;border:1px solid var(--line);}
.stepper button{background:none;border:0;width:44px;font-size:17px;cursor:pointer;align-self:stretch;}
.stepper button:hover{background:var(--ink);color:var(--paper);}
.stepper span{width:34px;text-align:center;font-size:14px;}
.stepper.small button{width:30px;height:28px;font-size:14px;}
.stepper.small span{width:26px;font-size:13px;}
.stockline{font-size:12px;color:var(--muted);}
.acc{margin-top:34px;border-top:1px solid var(--line);}
.acc details{border-bottom:1px solid var(--line);}
.acc summary{padding:16px 0;cursor:pointer;font-size:12px;text-transform:uppercase;letter-spacing:.08em;list-style:none;}
.acc summary::-webkit-details-marker{display:none;}
.acc summary::after{content:'+';float:right;}
.acc details[open] summary::after{content:'–';}
.acc ul{margin:0 0 18px;padding-left:18px;color:var(--muted);font-size:14px;}
.acc li{margin-bottom:6px;}
.also{margin-top:96px;}
.sec-h{font-size:clamp(28px,3.6vw,44px);margin:0 0 26px;}

/* drawer */
.scrim{position:fixed;inset:0;background:rgba(20,22,26,.42);opacity:0;pointer-events:none;transition:opacity .25s;z-index:50;}
.scrim.on{opacity:1;pointer-events:auto;}
.drawer{position:fixed;top:0;right:0;bottom:0;width:min(430px,92vw);background:var(--paper);z-index:60;
  transform:translateX(100%);transition:transform .3s cubic-bezier(.2,.8,.3,1);display:flex;flex-direction:column;
  border-left:1px solid var(--ink);}
.drawer.on{transform:none;}
.drawer-head{display:flex;justify-content:space-between;align-items:center;padding:22px 24px;border-bottom:1px solid var(--ink);}
.drawer-head h2{font-size:24px;margin:0;}
.drawer-empty{padding:60px 24px;text-align:center;}
.drawer-empty .display{font-size:22px;margin:0 0 8px;}
.drawer-empty .btn{margin-top:20px;}
.ship-bar{padding:16px 24px;border-bottom:1px solid var(--line);}
.ship-track{height:4px;background:var(--line);margin-bottom:8px;}
.ship-track i{display:block;height:100%;background:var(--leaf);transition:width .3s;}
.lines{flex:1;overflow-y:auto;padding:8px 24px;}
.line{display:flex;gap:14px;padding:16px 0;border-bottom:1px solid var(--line);position:relative;}
.line-img{width:78px;flex:none;}
.line-body{flex:1;}
.line-name{font-size:14px;font-weight:500;margin:0 0 3px;}
.line-foot{display:flex;justify-content:space-between;align-items:center;margin-top:10px;font-size:14px;}
.line-x{position:absolute;top:14px;right:0;background:none;border:0;font-size:17px;cursor:pointer;color:var(--muted);}
.line-x:hover{color:var(--clay);}
.drawer-foot{padding:20px 24px;border-top:1px solid var(--ink);}
.row{display:flex;justify-content:space-between;font-size:14px;margin-bottom:6px;}
.drawer-foot .btn{margin-top:14px;}
.drawer-foot .link{text-align:center;width:100%;margin-top:12px;}

/* checkout */
.checkout{padding:40px 0 96px;}
.ck-head{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1px solid var(--ink);padding-bottom:16px;flex-wrap:wrap;gap:14px;}
.steps{display:flex;gap:20px;list-style:none;margin:0;padding:0;font-size:12px;text-transform:uppercase;color:var(--line);}
.steps .on{color:var(--ink);}
.ck-grid{display:grid;grid-template-columns:1.25fr .75fr;gap:56px;margin-top:36px;}
.ck-h{font-size:12px;text-transform:uppercase;letter-spacing:.1em;margin:0 0 18px;padding-bottom:8px;border-bottom:1px solid var(--line);}
.ck-form .ck-h{margin-top:34px;}
.ck-form .ck-h:first-child{margin-top:0;}
.field{display:block;margin-bottom:16px;}
.field input,.field textarea{width:100%;border:1px solid var(--line);background:transparent;padding:12px 13px;font-size:15px;}
.field input:focus,.field textarea:focus{border-color:var(--ink);}
.field.bad input,.field.bad textarea{border-color:var(--clay);}
.two{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
.radios{display:flex;flex-direction:column;gap:10px;margin-bottom:22px;}
.radio{display:flex;align-items:center;gap:14px;border:1px solid var(--line);padding:14px 16px;cursor:pointer;}
.radio.on{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink);}
.radio input{accent-color:var(--ink);}
.r-body{flex:1;display:flex;flex-direction:column;}
.r-body b{font-weight:500;font-size:15px;}
.r-body em{font-style:normal;font-size:12px;color:var(--muted);}
.cardbox{border:1px solid var(--line);padding:20px;margin-bottom:22px;}
.ck-actions{display:flex;gap:12px;}
.ck-actions .btn.ghost{flex:none;}
.ck-sum{border:1px solid var(--ink);padding:24px;align-self:start;position:sticky;top:96px;}
.sum-line{display:flex;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid var(--line);font-size:13px;}
.sum-line>p:last-child{margin-left:auto;}
.sum-img{width:54px;flex:none;position:relative;}
.sum-qty{position:absolute;top:-6px;right:-6px;background:var(--ink);color:var(--paper);width:20px;height:20px;
  display:grid;place-items:center;font-size:11px;border-radius:50%;}
.promo{display:flex;gap:8px;margin-top:18px;}
.promo input{flex:1;border:1px solid var(--line);background:transparent;padding:10px 12px;font-size:14px;}
.hint{margin-top:8px;}
.totals{margin-top:20px;padding-top:16px;border-top:1px solid var(--ink);}
.totals .off{color:var(--leaf);}
.totals .total{font-size:18px;padding-top:10px;margin-top:8px;border-top:1px solid var(--line);}

/* confirmation */
.done{padding:70px 0 100px;max-width:720px;}
.done .sec-h{margin-bottom:6px;}
.receipt{border:1px solid var(--ink);margin:30px 0;}
.rec-head{display:flex;justify-content:space-between;background:var(--ink);color:var(--paper);padding:12px 20px;font-size:12px;text-transform:uppercase;}
.rec-line{display:flex;justify-content:space-between;gap:16px;padding:14px 20px;border-bottom:1px solid var(--line);font-size:14px;}
.rec-tot{padding:16px 20px;}

/* footer */
.ftr{border-top:1px solid var(--ink);padding:56px 0 26px;margin-top:auto;}
.ftr-in{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:36px;}
.ftr-logo{font-size:28px;margin:0 0 12px;}
.ftr-bottom{display:flex;justify-content:space-between;gap:16px;color:var(--muted);
  border-top:1px solid var(--line);margin-top:44px;padding-top:20px;flex-wrap:wrap;}

/* toast */
.toast{position:fixed;left:24px;bottom:24px;z-index:80;background:var(--ink);color:var(--paper);
  padding:14px 20px;font-size:13px;animation:pop .25s ease both;max-width:320px;}
@keyframes pop{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}

/* responsive */
@media (max-width:1040px){
  .grid{grid-template-columns:repeat(3,1fr);}
  .filters{grid-template-columns:repeat(2,1fr);}
  .ck-grid{grid-template-columns:1fr;gap:36px;}
  .ck-sum{position:static;}
}
@media (max-width:860px){
  .hero{grid-template-columns:1fr;gap:36px;padding-top:44px;}
  .hero-tiles{height:300px;}
  .hero-tile{width:52%;}
  .pdp-grid{grid-template-columns:1fr;gap:34px;}
  .nav{display:none;}
  .search{width:150px;}
}
@media (max-width:620px){
  .wrap{padding:0 16px;}
  .grid{grid-template-columns:repeat(2,1fr);gap:22px 14px;}
  .filters{grid-template-columns:1fr;gap:20px;}
  .two{grid-template-columns:1fr;}
  .hero-tiles{height:230px;}
  .shop-head{align-items:flex-start;}
  .quick{opacity:1;transform:none;}
  .ck-actions{flex-direction:column;}
  .ftr-in{grid-template-columns:1fr 1fr;}
}

@media (prefers-reduced-motion:reduce){
  .app *,.app *::before,.app *::after{animation-duration:.001s !important;transition-duration:.001s !important;}
  .ticker span{animation:none;}
}
`}</style>
  );
}
