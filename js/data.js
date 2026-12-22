// =====================================================
// FeastExpress - Menu & Deals Data
// 6 categories x 5 items = 30 food items
// =====================================================

const CATEGORIES = [
  { id: "burgers",  name: "Burgers",    emoji: "🍔" },
  { id: "pizza",    name: "Pizza",      emoji: "🍕" },
  { id: "desi",     name: "Desi Meals", emoji: "🍛" },
  { id: "snacks",   name: "Snacks",     emoji: "🍟" },
  { id: "drinks",   name: "Drinks",     emoji: "🥤" },
  { id: "desserts", name: "Desserts",   emoji: "🍰" }
];

const MENU_ITEMS = [
  // ---------- Burgers ----------
  { id: "b1", name: "Beef Burger", image: "images/01_beef_burger.png", category: "burgers", price: 650, emoji: "🍔", featured: true,
    desc: "Juicy grilled beef patty with cheese, lettuce, onions and our house sauce." },
  { id: "b2", name: "Chicken Burger", image: "images/02_chicken_burger.png", category: "burgers", price: 550, emoji: "🍔",
    desc: "Grilled chicken fillet with fresh lettuce, tomato and creamy mayo." },
  { id: "b3", name: "Zinger Burger", image: "images/03_zinger_burger.png", category: "burgers", price: 600, emoji: "🍔", featured: true,
    desc: "Crispy fried chicken fillet with spicy mayo in a soft sesame bun." },
  { id: "b4", name: "Double Smash Burger", image: "images/04_double_smash_burger.png", category: "burgers", price: 950, emoji: "🍔",
    desc: "Two smashed beef patties, double cheese, pickles and caramelised onions." },
  { id: "b5", name: "Grilled Mushroom Burger", image: "images/05_grilled_mushroom_burger.png", category: "burgers", price: 700, emoji: "🍔",
    desc: "Chicken patty topped with sautéed mushrooms and melted Swiss cheese." },

  // ---------- Pizza ----------
  { id: "p1", name: "Chicken Tikka Pizza", image: "images/06_chicken_tikka_pizza.png", category: "pizza", price: 1400, emoji: "🍕", featured: true,
    desc: "Medium pizza loaded with spicy tikka chunks, onions and green chillies." },
  { id: "p2", name: "Chicken Fajita Pizza", image: "images/07_chicken_fajita_pizza.png", category: "pizza", price: 1400, emoji: "🍕",
    desc: "Medium pizza with fajita chicken, capsicum, onions and mozzarella." },
  { id: "p3", name: "Cheese Lover Pizza", image: "images/08_cheese_lover_pizza.png", category: "pizza", price: 1200, emoji: "🍕",
    desc: "Medium pizza with a triple blend of mozzarella, cheddar and parmesan." },
  { id: "p4", name: "Pepperoni Pizza", image: "images/09_pepperoni_pizza.png", category: "pizza", price: 1500, emoji: "🍕",
    desc: "Classic medium pizza topped with beef pepperoni and extra cheese." },
  { id: "p5", name: "Veggie Supreme Pizza", image: "images/10_veggie_supreme_pizza.png", category: "pizza", price: 1250, emoji: "🍕",
    desc: "Medium pizza with olives, mushrooms, capsicum, sweetcorn and onions." },

  // ---------- Desi Meals ----------
  { id: "d1", name: "Chicken Biryani", image: "images/11_chicken_biryani.png", category: "desi", price: 450, emoji: "🍛", featured: true,
    desc: "Fragrant basmati rice layered with spiced chicken, served with raita." },
  { id: "d2", name: "Chicken Karahi (Half)", image: "images/12_chicken_karahi.png", category: "desi", price: 1600, emoji: "🍲",
    desc: "Tomato-based karahi cooked with ginger, green chillies and fresh spices." },
  { id: "d3", name: "Beef Pulao", image: "images/13_beef_pulao.png", category: "desi", price: 500, emoji: "🍚",
    desc: "Aromatic yakhni pulao with tender beef pieces and fried onions." },
  { id: "d4", name: "Beef Nihari", image: "images/14_beef_nihari.png", category: "desi", price: 700, emoji: "🍲",
    desc: "Slow-cooked overnight beef stew served with 2 naans and garnish." },
  { id: "d5", name: "Daal Chawal", image: "images/15_daal_chawal.png", category: "desi", price: 350, emoji: "🍛",
    desc: "Comforting yellow daal tadka with steamed rice and kachumber salad." },

  // ---------- Snacks ----------
  { id: "s1", name: "French Fries", image: "images/16_french_fries.png", category: "snacks", price: 250, emoji: "🍟", featured: true,
    desc: "Golden crispy fries sprinkled with our signature masala." },
  { id: "s2", name: "Chicken Roll", image: "images/17_chicken_roll.png", category: "snacks", price: 350, emoji: "🌯",
    desc: "Paratha roll filled with chicken tikka, onions and mint chutney." },
  { id: "s3", name: "Chicken Nuggets (6 pcs)", image: "images/18_chicken_nuggets_6pcs.png", category: "snacks", price: 450, emoji: "🍗",
    desc: "Crispy breaded chicken nuggets served with garlic dip." },
  { id: "s4", name: "Loaded Fries", image: "images/19_loaded_fries.png", category: "snacks", price: 550, emoji: "🍟",
    desc: "Fries topped with cheese sauce, jalapeños and chicken chunks." },
  { id: "s5", name: "Samosa (2 pcs)", image: "images/20_samosa_2pcs.png", category: "snacks", price: 150, emoji: "🥟",
    desc: "Crunchy samosas stuffed with spiced potatoes, served with chutney." },

  // ---------- Drinks ----------
  { id: "r1", name: "Soft Drink (500ml)", image: "images/21_soft_drink_500ml.png", category: "drinks", price: 150, emoji: "🥤",
    desc: "Chilled soft drink of your choice: cola, lemon-lime or orange." },
  { id: "r2", name: "Fresh Orange Juice", image: "images/22_fresh_orange_juice.png", category: "drinks", price: 300, emoji: "🍊",
    desc: "Freshly squeezed orange juice with no added sugar." },
  { id: "r3", name: "Mango Shake", image: "images/23_mango_shake.png", category: "drinks", price: 350, emoji: "🥭", featured: true,
    desc: "Thick and creamy shake made with fresh seasonal mangoes." },
  { id: "r4", name: "Chocolate Shake", image: "images/24_chocolate_shake.png", category: "drinks", price: 400, emoji: "🥤",
    desc: "Rich chocolate shake topped with whipped cream." },
  { id: "r5", name: "Mint Margarita", image: "images/25_mint_margarita.png", category: "drinks", price: 300, emoji: "🍹",
    desc: "Refreshing blend of fresh mint, lemon and crushed ice." },

  // ---------- Desserts ----------
  { id: "e1", name: "Ice Cream Sundae", image: "images/26_ice_cream_sundae.png", category: "desserts", price: 300, emoji: "🍨",
    desc: "Two scoops of vanilla ice cream with chocolate sauce and nuts." },
  { id: "e2", name: "Fudge Brownie", image: "images/27_fudge_brownie.png", category: "desserts", price: 350, emoji: "🍫",
    desc: "Warm, gooey chocolate brownie served with chocolate drizzle." },
  { id: "e3", name: "Chocolate Cake Slice", image: "images/28_chocolate_cake_slice.png", category: "desserts", price: 450, emoji: "🍰",
    desc: "Moist layered chocolate cake with rich ganache frosting." },
  { id: "e4", name: "Kheer", image: "images/29_kheer.png", category: "desserts", price: 250, emoji: "🍮",
    desc: "Traditional rice pudding with cardamom, pistachios and almonds." },
  { id: "e5", name: "Gulab Jamun (3 pcs)", image: "images/30_gulab_jamun_3pcs.png", category: "desserts", price: 250, emoji: "🟤",
    desc: "Soft milk dumplings soaked in warm rose-flavoured sugar syrup." }
];

// Combo deals: "original" is the price if items were bought separately
const DEALS = [
  { id: "deal1", name: "Zinger Blast", image: "images/deal1.png", emoji: "🍔", tag: "Best Seller", original: 1750, price: 1399,
    includes: ["2 Zinger Burgers", "1 French Fries", "2 Soft Drinks"] },
  { id: "deal2", name: "Pizza Party", image: "images/deal2.png", emoji: "🍕", tag: "For Sharing", original: 2900, price: 2299,
    includes: ["1 Chicken Tikka Pizza", "1 Cheese Lover Pizza", "1 Soft Drink (1.5L)"] },
  { id: "deal3", name: "Desi Dawat", image: "images/deal3.png", emoji: "🍛", tag: "Family Favourite", original: 2800, price: 2249,
    includes: ["2 Chicken Biryani", "1 Chicken Karahi (Half)", "2 Soft Drinks"] },
  { id: "deal4", name: "Snack Attack", image: "images/deal4.png", emoji: "🍟", tag: "Quick Bite", original: 1350, price: 1099,
    includes: ["6 Chicken Nuggets", "1 Loaded Fries", "1 Chicken Roll"] },
  { id: "deal5", name: "Sweet Tooth", image: "images/deal5.png", emoji: "🍰", tag: "Dessert Combo", original: 1100, price: 849,
    includes: ["1 Fudge Brownie", "1 Ice Cream Sundae", "1 Chocolate Cake Slice"] },
  { id: "deal6", name: "Mega Family Feast", image: "images/deal6.png", emoji: "🎉", tag: "Feeds 4–5", original: 5200, price: 3999,
    includes: ["2 Medium Pizzas", "4 Zinger Burgers", "2 Loaded Fries", "1 Soft Drink (1.5L)"] }
];

// Promo codes accepted on the cart page (percentage off the subtotal)
const PROMO_CODES = {
  "FEAST10": 10,
  "STUDENT15": 15
};
