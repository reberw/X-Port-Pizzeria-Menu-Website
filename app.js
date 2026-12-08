/* ==========================================================================
   X-PORT PIZZERIA & GRILLHOUSE — Interactive Menu Data, Sliders & Scrollspy
   Pure Vanilla JavaScript (ES6+), Zero External Dependencies
   ========================================================================== */

(function () {
  "use strict";

  const MENU_CATEGORIES = [
    {
      id: "cat-salads",
      tabLabel: "Salads",
      titleEn: "SALADS / SALATE",
      titleDe: "SALATE / SALADS",
      noteEn: "Crisp Swiss iceberg lettuce and fresh garden vegetables with homemade dressing.",
      noteDe: "Knackiger Schweizer Eisbergsalat und frisches Gemüse mit hausgemachtem Dressing.",
      items: [
        {
          slug: "green-salad",
          name: "Green Salad",
          price: "CHF 12.–",
          descEn: "Homemade dressing and Swiss iceberg lettuce.",
          descDe: "Hausgemachtes Dressing und Schweizer Eisbergsalat.",
          badge: "VEGI"
        },
        {
          slug: "beef-salad",
          name: "Beef Salad",
          price: "CHF 16.–",
          descEn: "Homemade dressing, grilled beef, cherry tomatoes, cucumber and red onion.",
          descDe: "Hausgemachtes Dressing, gegrilltes Rindfleisch, Cherrytomaten, Gurke und rote Zwiebeln."
        },
        {
          slug: "chicken-salad",
          name: "Chicken Salad",
          price: "CHF 15.–",
          descEn: "Homemade dressing, grilled chicken, Parmesan cheese, cucumber, cherry tomatoes and red onion.",
          descDe: "Hausgemachtes Dressing, gegrilltes Poulet, Parmesan, Gurke, Cherrytomaten und rote Zwiebeln."
        },
        {
          slug: "arabic-salad",
          name: "Arabic Salad",
          price: "CHF 14.–",
          descEn: "Homemade dressing, tomatoes, cucumber, red onion and coriander.",
          descDe: "Hausgemachtes Dressing, Tomaten, Gurke, rote Zwiebeln und Koriander.",
          badge: "VEGI"
        },
        {
          slug: "greek-salad",
          name: "Greek Salad",
          price: "CHF 18.–",
          descEn: "Homemade dressing, tomatoes, cucumber, red onion, olives and feta cheese.",
          descDe: "Hausgemachtes Dressing, Tomaten, Gurke, rote Zwiebeln, Oliven und Fetakäse.",
          badge: "VEGI"
        }
      ]
    },
    {
      id: "cat-snacks",
      tabLabel: "Snacks",
      titleEn: "SNACKS",
      titleDe: "SNACKS",
      noteEn: "Served hot with homemade sauce or ketchup.",
      noteDe: "Heiss serviert mit hausgemachter Sauce oder Ketchup.",
      items: [
        {
          slug: "french-fries",
          name: "French Fries",
          price: "CHF 8.–",
          descEn: "Homemade sauce or ketchup.",
          descDe: "Hausgemachte Sauce oder Ketchup.",
          badge: "VEGI"
        },
        {
          slug: "chicken-nuggets",
          name: "Chicken Nuggets (6 pcs)",
          price: "CHF 10.–",
          descEn: "Homemade sauce or ketchup.",
          descDe: "Hausgemachte Sauce oder Ketchup."
        },
        {
          slug: "american-fries",
          name: "American Fries",
          price: "CHF 9.–",
          descEn: "Homemade sauce or ketchup.",
          descDe: "Hausgemachte Sauce oder Ketchup.",
          badge: "VEGI"
        },
        {
          slug: "chili-cheese-fries",
          name: "Chili Cheese Fries",
          price: "CHF 11.–",
          descEn: "Homemade sauce or ketchup, cheese and jalapeños.",
          descDe: "Hausgemachte Sauce oder Ketchup, Käse und Jalapeños.",
          badge: "SPICY / SCHARF"
        },
        {
          slug: "parmesan-garlic-fries",
          name: "Parmesan Garlic Fries",
          price: "CHF 11.–",
          descEn: "Homemade sauce or ketchup and garlic sauce.",
          descDe: "Hausgemachte Sauce oder Ketchup und Knoblauchsauce.",
          badge: "VEGI"
        }
      ]
    },
    {
      id: "cat-grill-menus",
      tabLabel: "Grill Menus",
      titleEn: "GRILL MENUS",
      titleDe: "GRILL MENÜS",
      noteEn: "Charcoal-grilled skewers served with rice or fries and grilled vegetables.",
      noteDe: "Vom Grill mit Reis oder Pommes frites und Grillgemüse serviert.",
      items: [
        {
          slug: "classic-shish-kebabs",
          name: "Classic Shish Kebabs",
          price: "CHF 24.50",
          descEn: "2 beef shish kebabs, rice or fries and grilled vegetables.",
          descDe: "2 Rindfleischspiesse, Reis oder Pommes frites und Grillgemüse."
        },
        {
          slug: "chicken-shish-kebab",
          name: "Chicken Shish Kebab",
          price: "CHF 24.50",
          descEn: "2 chicken shish kebabs, rice or fries and grilled vegetables.",
          descDe: "2 Pouletspiesse, Reis oder Pommes frites und Grillgemüse."
        },
        {
          slug: "lamb-shish-kebab",
          name: "Lamb Shish Kebab",
          price: "CHF 26.50",
          descEn: "2 lamb shish kebabs, rice or fries and grilled vegetables.",
          descDe: "2 Lammspiesse, Reis oder Pommes frites und Grillgemüse."
        }
      ]
    },
    {
      id: "cat-beef-shawarma",
      tabLabel: "Beef Shawarma",
      titleEn: "BEEF STEAK SHAWARMA",
      titleDe: "BEEF STEAK SHAWARMA",
      noteEn: "Tenderly marinated beef steak shawarma carved fresh with signature garlic sauce.",
      noteDe: "Zart mariniertes Beef Steak Shawarma mit feiner Knoblauchsauce.",
      items: [
        {
          slug: "beef-steak-shawarma-wrap",
          name: "Beef Steak Shawarma Wrap",
          price: "CHF 15.50",
          descEn: "Garlic sauce.",
          descDe: "Knoblauchsauce."
        },
        {
          slug: "beef-steak-sandwich",
          name: "Beef Steak Sandwich",
          price: "CHF 15.50",
          descEn: "Garlic sauce.",
          descDe: "Knoblauchsauce."
        },
        {
          slug: "beef-steak-bowl",
          name: "Beef Steak Bowl",
          price: "CHF 17.50",
          descEn: "Rice or fries and vegetables.",
          descDe: "Reis oder Pommes frites und Gemüse."
        },
        {
          slug: "beef-steak-arabic-box",
          name: "Beef Steak Arabic Box",
          price: "CHF 22.50",
          descEn: "Rice or fries.",
          descDe: "Reis oder Pommes frites."
        }
      ]
    },
    {
      id: "cat-chicken-shawarma",
      tabLabel: "Chicken Shawarma",
      titleEn: "CHICKEN SHAWARMA",
      titleDe: "CHICKEN SHAWARMA",
      noteEn: "Spiced chicken shawarma roasted on the spit and paired with garlic sauce.",
      noteDe: "Würziges Poulet-Shawarma vom Drehspiess mit Knoblauchsauce.",
      items: [
        {
          slug: "chicken-shawarma-wrap",
          name: "Chicken Shawarma Wrap",
          price: "CHF 12.00",
          descEn: "Garlic sauce.",
          descDe: "Knoblauchsauce."
        },
        {
          slug: "chicken-shawarma-sandwich",
          name: "Chicken Shawarma Sandwich",
          price: "CHF 12.00",
          descEn: "Garlic sauce.",
          descDe: "Knoblauchsauce."
        },
        {
          slug: "chicken-shawarma-bowl",
          name: "Chicken Shawarma Bowl",
          price: "CHF 16.50",
          descEn: "Rice and vegetables.",
          descDe: "Reis und Gemüse."
        },
        {
          slug: "chicken-shawarma-arabic-box",
          name: "Chicken Shawarma Arabic Box",
          price: "CHF 21.00",
          descEn: "Rice or fries.",
          descDe: "Reis oder Pommes frites."
        }
      ]
    },
    {
      id: "cat-crispy-chicken",
      tabLabel: "Crispy Chicken",
      titleEn: "CRISPY CHICKEN",
      titleDe: "CRISPY CHICKEN",
      noteEn: "Golden-breaded crispy chicken wraps, sandwiches, and chicken burgers.",
      noteDe: "Knuspriges Poulet als Wrap, Sandwich oder saftiger Burger.",
      items: [
        {
          slug: "crispy-chicken-wrap",
          name: "Crispy Chicken Wrap",
          price: "CHF 12.00",
          descEn: "Homemade sauce.",
          descDe: "Hausgemachte Sauce."
        },
        {
          slug: "crispy-chicken-sandwich",
          name: "Crispy Chicken Sandwich",
          price: "CHF 12.00",
          descEn: "Homemade sauce.",
          descDe: "Hausgemachte Sauce."
        },
        {
          slug: "crispy-chicken-burger",
          name: "Crispy Chicken Burger",
          price: "CHF 12.00",
          descEn: "Single burger.",
          descDe: "Einfacher Burger."
        },
        {
          slug: "grilled-chicken-burger",
          name: "Grilled Chicken Burger",
          price: "CHF 14.00",
          descEn: "Single burger.",
          descDe: "Einfacher Burger."
        }
      ]
    },
    {
      id: "cat-beef-burgers",
      tabLabel: "Beef Burgers",
      titleEn: "GRILLED BEEF BURGERS",
      titleDe: "GRILLED BEEF BURGERS",
      noteEn: "Flame-grilled beef patties served single or with crispy golden fries.",
      noteDe: "Saftig gegrillte Rindfleisch-Burger, wahlweise mit Pommes frites.",
      items: [
        {
          slug: "classic-cheeseburger",
          name: "Classic Cheeseburger",
          price: "CHF 14.00",
          descEn: "Single burger.",
          descDe: "Einfacher Burger."
        },
        {
          slug: "western-burger",
          name: "Western Burger",
          price: "CHF 17.00",
          descEn: "With fries.",
          descDe: "Mit Pommes frites."
        },
        {
          slug: "hawaii-burger",
          name: "Hawaii Burger",
          price: "CHF 18.00",
          descEn: "With fries.",
          descDe: "Mit Pommes frites."
        },
        {
          slug: "mexican-burger",
          name: "Mexican Burger",
          price: "CHF 18.00",
          descEn: "With fries.",
          descDe: "Mit Pommes frites.",
          badge: "SPICY / SCHARF"
        },
        {
          slug: "double-burger",
          name: "Double Burger",
          price: "CHF 23.00",
          descEn: "With fries.",
          descDe: "Mit Pommes frites."
        },
        {
          slug: "x-port-burger",
          name: "X-Port Burger",
          price: "CHF 20.00",
          descEn: "With bacon and fries.",
          descDe: "Mit Speck und Pommes frites.",
          badge: "HOUSE SIGNATURE"
        }
      ]
    },
    {
      id: "cat-falafel",
      tabLabel: "Falafel Vegi",
      titleEn: "HOMEMADE FALAFEL VEGI",
      titleDe: "HAUSGEMACHTE FALAFEL VEGI",
      noteEn: "All falafel dishes are served with hummus.",
      noteDe: "Alle Falafelgerichte werden mit Hummus serviert.",
      items: [
        {
          slug: "falafel-wrap",
          name: "Falafel Wrap",
          price: "CHF 12.00",
          descEn: "Served with hummus.",
          descDe: "Mit Hummus serviert.",
          badge: "VEGI"
        },
        {
          slug: "falafel-sandwich",
          name: "Falafel Sandwich",
          price: "CHF 12.00",
          descEn: "Served with hummus.",
          descDe: "Mit Hummus serviert.",
          badge: "VEGI"
        },
        {
          slug: "falafel-bowl",
          name: "Falafel Bowl",
          price: "CHF 16.00",
          descEn: "Rice or fries and vegetables. Served with hummus.",
          descDe: "Reis oder Pommes frites und Gemüse. Mit Hummus serviert.",
          badge: "VEGI"
        },
        {
          slug: "falafel-plate",
          name: "Falafel Plate",
          price: "CHF 16.50",
          descEn: "Rice or fries and vegetables. Served with hummus.",
          descDe: "Reis oder Pommes frites und Gemüse. Mit Hummus serviert.",
          badge: "VEGI"
        }
      ]
    },
    {
      id: "cat-plates",
      tabLabel: "Plates",
      titleEn: "PLATES",
      titleDe: "TELLER",
      noteEn: "Generous full-plate portions served with rice or fries.",
      noteDe: "Grosszügige Tellergerichte serviert mit Reis oder Pommes frites.",
      items: [
        {
          slug: "crispy-chicken-wings",
          name: "Crispy Chicken Wings",
          price: "CHF 18.00",
          descEn: "Chicken wings and fries.",
          descDe: "Chicken Wings und Pommes frites."
        },
        {
          slug: "chicken-shawarma-plate",
          name: "Chicken Shawarma Plate",
          price: "CHF 18.00",
          descEn: "Rice or fries.",
          descDe: "Reis oder Pommes frites."
        },
        {
          slug: "beef-shawarma-plate",
          name: "Beef Shawarma Plate",
          price: "CHF 22.50",
          descEn: "Rice or fries.",
          descDe: "Reis oder Pommes frites."
        }
      ]
    },
    {
      id: "cat-pizzas",
      tabLabel: "Pizzas",
      titleEn: "PIZZAS",
      titleDe: "PIZZEN",
      noteEn: "All pizzas are made with crispy dough, tomato sauce, mozzarella cheese and oregano.",
      noteDe: "Alle Pizzen bestehen aus knusprigem Teig, Tomatensauce, Mozzarella und Oregano.",
      interludeBefore: true,
      items: [
        {
          slug: "pizza-margherita",
          name: "Margherita",
          prices: { cm33: "CHF 15.–", cm40: "CHF 25.–" },
          descEn: "Mozzarella, tomato sauce.",
          descDe: "Mozzarella, Tomatensauce.",
          badge: "VEGI"
        },
        {
          slug: "pizza-cipolla",
          name: "Cipolla",
          prices: { cm33: "CHF 16.–", cm40: "CHF 26.–" },
          descEn: "Onions.",
          descDe: "Zwiebeln.",
          badge: "VEGI"
        },
        {
          slug: "pizza-funghi-vegi",
          name: "Funghi Vegi",
          prices: { cm33: "CHF 16.–", cm40: "CHF 26.–" },
          descEn: "White mushrooms.",
          descDe: "Champignons.",
          badge: "VEGI"
        },
        {
          slug: "pizza-prosciutto",
          name: "Prosciutto",
          prices: { cm33: "CHF 17.–", cm40: "CHF 27.–" },
          descEn: "Ham.",
          descDe: "Vorderschinken."
        },
        {
          slug: "pizza-salami",
          name: "Salami",
          prices: { cm33: "CHF 17.–", cm40: "CHF 27.–" },
          descEn: "Salami.",
          descDe: "Salami."
        },
        {
          slug: "pizza-new-delhi-vegi",
          name: "New Delhi Vegi",
          prices: { cm33: "CHF 18.–", cm40: "CHF 28.–" },
          descEn: "Mushrooms, bell peppers, olives and jalapeños.",
          descDe: "Champignons, Peperoni, Oliven und Jalapeños.",
          badge: "VEGI"
        },
        {
          slug: "pizza-hawaii",
          name: "Hawaii",
          prices: { cm33: "CHF 19.–", cm40: "CHF 28.–" },
          descEn: "Ham and pineapple.",
          descDe: "Vorderschinken und Ananas."
        },
        {
          slug: "pizza-prosciutto-funghi",
          name: "Prosciutto / Funghi",
          prices: { cm33: "CHF 18.–", cm40: "CHF 28.–" },
          descEn: "Ham and white mushrooms.",
          descDe: "Vorderschinken und Champignons."
        },
        {
          slug: "pizza-diavolo",
          name: "Diavolo (Spicy / Scharf)",
          prices: { cm33: "CHF 19.–", cm40: "CHF 29.–" },
          descEn: "Ham, spicy salami and bell peppers.",
          descDe: "Vorderschinken, scharfe Salami und Peperoni.",
          badge: "SPICY / SCHARF"
        },
        {
          slug: "pizza-calabrese",
          name: "Calabrese (Spicy / Scharf)",
          prices: { cm33: "CHF 19.–", cm40: "CHF 29.–" },
          descEn: "Spicy salami, bell peppers and onions.",
          descDe: "Scharfe Salami, Peperoni und Zwiebeln.",
          badge: "SPICY / SCHARF"
        },
        {
          slug: "pizza-al-tonno",
          name: "Al Tonno",
          prices: { cm33: "CHF 20.–", cm40: "CHF 30.–" },
          descEn: "Tuna, onions and olives.",
          descDe: "Thunfisch, Zwiebeln und Oliven."
        },
        {
          slug: "pizza-vegetaria-vegi",
          name: "Vegetaria Vegi",
          prices: { cm33: "CHF 20.–", cm40: "CHF 30.–" },
          descEn: "White mushrooms, bell peppers, artichokes and spinach.",
          descDe: "Champignons, Peperoni, Artischocken und Spinat.",
          badge: "VEGI"
        },
        {
          slug: "pizza-kebab",
          name: "Kebab Pizza",
          prices: { cm33: "CHF 22.–", cm40: "CHF 32.–" },
          descEn: "Kebab meat, onions and olives.",
          descDe: "Kebabfleisch, Zwiebeln und Oliven."
        },
        {
          slug: "pizza-quattro-stagioni",
          name: "Quattro Stagioni",
          prices: { cm33: "CHF 22.–", cm40: "CHF 30.–" },
          descEn: "Ham, white mushrooms, artichokes and bell peppers.",
          descDe: "Vorderschinken, Champignons, Artischocken und Peperoni."
        },
        {
          slug: "pizza-quattro-formaggi-vegi",
          name: "Quattro Formaggi Vegi",
          prices: { cm33: "CHF 22.–", cm40: "CHF 30.–" },
          descEn: "Gorgonzola, feta cheese and Parmesan.",
          descDe: "Gorgonzola, Fetakäse und Parmesan.",
          badge: "VEGI"
        },
        {
          slug: "pizza-x-port",
          name: "X-Port Pizza",
          prices: { cm33: "CHF 23.–", cm40: "CHF 33.–" },
          descEn: "Ham, salami, bacon, white mushrooms, bell peppers, onions, garlic and spinach.",
          descDe: "Vorderschinken, Salami, Speck, Champignons, Peperoni, Zwiebeln, Knoblauch und Spinat.",
          badge: "HOUSE SIGNATURE"
        },
        {
          slug: "pizza-wunsch-diy",
          name: "Wunsch Pizza / DIY Pizza",
          prices: { cm33: "CHF 23.–", cm40: "CHF 35.–" },
          descEn: "Choose up to 6 toppings.",
          descDe: "Maximal 6 Zutaten nach Wahl.",
          badge: "CUSTOM / DIY"
        }
      ]
    }
  ];

  // State (German default)
  let currentLang = "de";
  let currentSearch = "";
  const sliderStates = new Map(); // slug -> active slide index (0..2)

  const UI_TEXT = {
    de: {
      navSalads: "Salate",
      navGrill: "Grill",
      navShawarma: "Shawarma",
      navBurgers: "Burger",
      navPizzas: "Pizzen",
      mobileHeader: "MENÜ-KATEGORIEN",
      heroKicker: "OFFIZIELLES MENÜ 2027 · DE / EN",
      heroSubtitle:
        "Knusprige Pizzen in 33 cm und 40 cm, saftige Shish Kebabs vom Grill, frisch geschnittenes Beef- & Poulet-Shawarma, hausgemachte Falafel und gegrillte Rindfleisch-Burger.",
      heroCta: "MENÜ ENTDECKEN ↓",
      heroJumpPizzas: "ZU DEN PIZZEN →",
      statItems: "MENÜPUNKTE",
      statCategories: "KATEGORIEN",
      statPizzaSizes: "PIZZAGRÖSSEN",
      statPricing: "SCHWEIZER PREISE",
      searchPlaceholder: "Gericht oder Zutat suchen (z.B. Kebab, Speck, Vegi)...",
      emptyTitle: "KEINE PASSENDEN GERICHTE GEFUNDEN",
      emptyNote:
        "Versuchen Sie eine andere Zutat oder setzen Sie den Filter zurück, um alle 10 Kategorien anzuzeigen.",
      resetBtn: "FILTER ZURÜCKSETZEN",
      footerBrandDesc:
        "X-Port Pizzeria & Grillhouse — Frisch zubereitete Salate, Grill-Menüs, Shawarma, Crispy Chicken, Burger, hausgemachte Falafel und Pizzen aus knusprigem Teig.",
      footerColBurgers: "BURGER, FALAFEL & PIZZEN",
      footerNotesTitle: "HINWEISE",
      footerNote1: "Alle Falafelgerichte werden mit Hummus serviert.",
      footerNote2:
        "Alle Pizzen bestehen aus knusprigem Teig, Tomatensauce, Mozzarella und Oregano.",
      footerNote3: "Alle Preise in Schweizer Franken (CHF).",
      footerCaption: "© 2027 X-PORT PIZZERIA & GRILLHOUSE. ALLE PREISE IN CHF.",
      priceLabel: "PREIS",
      dishSingular: "GERICHT",
      dishPlural: "GERICHTE",
      showing: (v, t) => `ZEIGE ${v} VON ${t} GERICHTEN`,
      interludeTitle: "KNUSPRIGER TEIG & FRISCHER MOZZARELLA",
      interludeCopy:
        "Jede X-Port Pizza wird in 33 cm oder 40 cm mit Tomatensauce, Mozzarella und aromatischem Oregano gebacken.",
      interludeCta: "ALLE 17 PIZZEN ANSEHEN ↓"
    },
    en: {
      navSalads: "Salads",
      navGrill: "Grill",
      navShawarma: "Shawarma",
      navBurgers: "Burgers",
      navPizzas: "Pizzas",
      mobileHeader: "MENU CATEGORIES",
      heroKicker: "OFFICIAL MENU 2027 · EN / DE",
      heroSubtitle:
        "Wood-fired 33 cm and 40 cm pizzas, charcoal-seared shish kebabs, freshly carved beef and chicken shawarma, crispy homemade falafel, and flame-grilled burgers.",
      heroCta: "EXPLORE THE MENU ↓",
      heroJumpPizzas: "JUMP TO PIZZAS →",
      statItems: "MENU ITEMS",
      statCategories: "CATEGORIES",
      statPizzaSizes: "PIZZA SIZES",
      statPricing: "SWISS PRICING",
      searchPlaceholder: "Filter dishes or ingredients (e.g. Kebab, Bacon, Vegi)...",
      emptyTitle: "NO MATCHING DISHES FOUND",
      emptyNote:
        "Try searching another ingredient or clear the filter to browse all 10 categories.",
      resetBtn: "RESET FILTER",
      footerBrandDesc:
        "X-Port Pizzeria & Grillhouse — Freshly prepared salads, grill menus, shawarma, crispy chicken, burgers, homemade falafel, and crispy-dough pizzas.",
      footerColBurgers: "BURGERS, FALAFEL & PIZZAS",
      footerNotesTitle: "MENU NOTES",
      footerNote1: "All falafel dishes served with hummus.",
      footerNote2:
        "All pizzas made with crispy dough, tomato sauce, mozzarella & oregano.",
      footerNote3: "All prices in Swiss Francs (CHF).",
      footerCaption: "© 2027 X-PORT PIZZERIA & GRILLHOUSE. ALL PRICES IN CHF.",
      priceLabel: "PRICE",
      dishSingular: "DISH",
      dishPlural: "DISHES",
      showing: (v, t) => `SHOWING ${v} OF ${t} DISHES`,
      interludeTitle: "CRAFTED WITH CRISPY DOUGH & MOZZARELLA",
      interludeCopy:
        "Every X-Port pizza is baked in 33 cm or 40 cm with tomato sauce, melted mozzarella cheese, and aromatic oregano.",
      interludeCta: "VIEW ALL 17 PIZZAS ↓"
    }
  };

  function getUiDict() {
    return currentLang === "en" ? UI_TEXT.en : UI_TEXT.de;
  }

  const TAB_LABELS_DE = {
    "cat-salads": "Salate",
    "cat-snacks": "Snacks",
    "cat-grill-menus": "Grill Menüs",
    "cat-beef-shawarma": "Beef Shawarma",
    "cat-chicken-shawarma": "Chicken Shawarma",
    "cat-crispy-chicken": "Crispy Chicken",
    "cat-beef-burgers": "Beef Burger",
    "cat-falafel": "Falafel Vegi",
    "cat-plates": "Teller",
    "cat-pizzas": "Pizzen"
  };

  function getCategoryTabLabel(cat) {
    return currentLang === "en" ? cat.tabLabel : TAB_LABELS_DE[cat.id] || cat.tabLabel;
  }

  function applyUiLanguage() {
    const dict = getUiDict();
    document.documentElement.lang = currentLang === "en" ? "en" : "de";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });
    if (searchInput) {
      searchInput.placeholder = dict.searchPlaceholder;
    }
  }

  // DOM References
  const categoryTabsEl = document.getElementById("category-tabs");
  const mobileSheetLinksEl = document.getElementById("mobile-sheet-links");
  const menuSectionsRoot = document.getElementById("menu-sections-root");
  const searchInput = document.getElementById("menu-search");
  const searchClearBtn = document.getElementById("search-clear");
  const resetSearchBtn = document.getElementById("reset-search-btn");
  const emptySearchState = document.getElementById("empty-search-state");
  const visibleCountLabel = document.getElementById("visible-count-label");
  const mobileSheet = document.getElementById("mobile-sheet");
  const openMobileNavBtn = document.getElementById("open-mobile-nav");
  const closeMobileNavBtn = document.getElementById("close-mobile-nav");

  function getBadgeClass(badge) {
    if (!badge) return "";
    if (badge.includes("SPICY")) return "card-badge--spicy";
    if (badge === "VEGI") return "card-badge--vegi";
    if (badge === "HOUSE SIGNATURE") return "card-badge--signature";
    return "";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function wm(fileName) {
    return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(fileName)}?width=640`;
  }

  function unsplash(id, w = 640) {
    return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
  }

  const PHOTO = {
    // Salads
    greenSalad1: wm("GreenSalad.jpg"),
    greenSalad2: wm("Green_Salad.JPG"),
    beefSalad1: wm("Thai_Beef_Salad_(8476361911).jpg"),
    chickenSalad1: wm("Chicken_Caesar_salad_at_the_office.jpg"),
    chickenSalad2: wm("Grilled_Chicken_Fattoush_Salad.jpg"),
    caesarSalad: wm("Caesar_salad.jpg"),
    arabicSalad1: wm("Arab_Salad.jpg"),
    arabicSalad2: wm("Fattoush.JPG"),
    arabicSalad3: wm("Fattoush_mixed-salad.jpg"),
    greekSalad1: wm("Greek_Salad.jpg"),
    gardenSaladUnsplash: unsplash("1540420773420-3366772f4999"),
    saladVegiUnsplash: unsplash("1512621776951-a57141f2eefd"),

    // Snacks & Fries & Nuggets & Wings
    fries1: wm("French_Fries.jpg"),
    fries2: wm("BK-French-Fries.jpg"),
    fries3: unsplash("1598679253544-2c97992403ea"),
    americanFries: wm("Curly_Fries.jpg"),
    chiliFries1: wm("Chili_cheese_fries.jpg"),
    chiliFries2: wm("Chilli_cheese_fries.jpg"),
    cheeseFries: wm("Cheese_Fries.jpg"),
    nuggets1: wm("Chicken_Nuggets.jpg"),
    nuggets2: wm("Chicken_nuggets_-_10pc.jpg"),
    nuggets3: wm("Crispy_chicken_nuggets.jpg"),
    wings1: wm("Chicken_Wings,_2013_(01).jpg"),
    wings2: wm("Chicken_wings_as_food.jpg"),

    // Grill & Shawarma
    shishKebab1: wm("Shish_Kebab.jpg"),
    shishKebab2: wm("Şiş_kebap.jpg"),
    shishKebabPilav: wm("Şiş_kebap_and_pilav.jpg"),
    lambKebab: wm("Shish_kebap_(lamb).jpg"),
    chickenKebab1: wm("Chicken_kebabs.jpg"),
    chickenKebab2: wm("Chicken_Kabab.jpg"),
    chickenKebabFries: wm("Chicken_kebab_with_fries_and_vegetables.jpg"),
    grillUnsplash: unsplash("1555939594-58d7cb561ad1"),
    beefShawarma1: wm("Beef_shawarma_and_tabbouleh,_Qantas,_2024_(01).jpg"),
    shawarma2: wm("Shawarma_2.jpg"),
    chickenShawarma1: wm("Chicken_Shawarma.jpg"),
    chickenShawarmaBowl: wm("Chicken_Shawarma_and_shawarma_bowl.jpg"),

    // Crispy Chicken & Burgers
    chickenBurger1: wm("Fried_chicken_sandwich.jpg"),
    chickenBurger2: wm("Fast_Food_Fried_Chicken_Sandwiches.jpg"),
    chickenFriedUnsplash: unsplash("1626082927389-6cd097cdc6ec"),
    chickenSandwichUnsplash: unsplash("1620921571216-9e63a35d978a"),
    doubleBurger1: wm("Classic_double_cheeseburger.jpg"),
    doubleBurger2: wm("Burger_King_double_cheeseburger.jpg"),
    baconBurger1: wm("Bacon_cheeseburger.jpg"),
    baconBurger2: wm("NYC-Diner-Bacon-Cheeseburger.jpg"),

    // Falafel & Hummus
    falafel1: wm("Falafel.JPG"),
    falafel2: wm("Falafels_2.jpg"),
    hummus1: wm("Hummus.jpg"),
    hummus2: wm("Hummus_from_The_Nile.jpg"),

    // Pizzas
    pizzaMargherita1: wm("Margherita_Originale.JPG"),
    pizzaMargherita2: unsplash("1574071318508-1cdbab80d002"),
    pizzaFunghi: wm("Italian_Pizza_(funghi).jpg"),
    pizzaProsciutto: wm("Pizza_Prosciutto.jpg"),
    pizzaSalami: wm("Pepperoni_pizza.jpg"),
    pizzaPepperoniUnsplash: unsplash("1604382355076-af4b0eb60143"),
    pizzaHawaii: wm("Hawaiian_pizza_1.jpg"),
    pizzaDiavola: wm("Pizza_Diavola_@_Pizzeria_Da_Zero_@_Milan_(50115300593).jpg"),
    pizzaKebab: wm("Pizzakebab_Göteborg.jpg"),
    pizzaQuattroStagioni: wm("Pizza_Quattro_Stagioni.jpg"),
    pizzaQuattroFormaggi: wm("Pizza_quattro_formaggi_at_restaurant,_Chalk_Farm_Road,_London.jpg"),
    pizzaVegi1: wm("Vegetarian_Pizza.jpg"),
    pizzaVegi2: wm("Vegetarian-pizza.jpg"),
    pizzaArtisanUnsplash: unsplash("1513104890138-7c749659a591"),
    pizzaCheeseUnsplash: unsplash("1593504049359-74330189a345")
  };

  const SLIDE_MAP = {
    "green-salad": [PHOTO.greenSalad1, PHOTO.greenSalad2, PHOTO.gardenSaladUnsplash],
    "beef-salad": [PHOTO.beefSalad1, PHOTO.gardenSaladUnsplash, PHOTO.greenSalad1],
    "chicken-salad": [PHOTO.chickenSalad1, PHOTO.chickenSalad2, PHOTO.caesarSalad],
    "arabic-salad": [PHOTO.arabicSalad1, PHOTO.arabicSalad2, PHOTO.arabicSalad3],
    "greek-salad": [PHOTO.greekSalad1, PHOTO.gardenSaladUnsplash, PHOTO.arabicSalad2],

    "french-fries": [PHOTO.fries1, PHOTO.fries2, PHOTO.fries3],
    "chicken-nuggets": [PHOTO.nuggets1, PHOTO.nuggets2, PHOTO.nuggets3],
    "american-fries": [PHOTO.americanFries, PHOTO.fries3, PHOTO.fries1],
    "chili-cheese-fries": [PHOTO.chiliFries1, PHOTO.chiliFries2, PHOTO.cheeseFries],
    "parmesan-garlic-fries": [PHOTO.cheeseFries, PHOTO.fries3, PHOTO.fries2],

    "classic-shish-kebabs": [PHOTO.shishKebab1, PHOTO.shishKebabPilav, PHOTO.grillUnsplash],
    "chicken-shish-kebab": [PHOTO.chickenKebab1, PHOTO.chickenKebabFries, PHOTO.chickenKebab2],
    "lamb-shish-kebab": [PHOTO.lambKebab, PHOTO.shishKebab2, PHOTO.shishKebabPilav],

    "beef-steak-shawarma-wrap": [PHOTO.shawarma2, PHOTO.beefShawarma1, PHOTO.shishKebab1],
    "beef-steak-sandwich": [PHOTO.beefShawarma1, PHOTO.shawarma2, PHOTO.grillUnsplash],
    "beef-steak-bowl": [PHOTO.beefShawarma1, PHOTO.chickenShawarmaBowl, PHOTO.saladVegiUnsplash],
    "beef-steak-arabic-box": [PHOTO.shishKebabPilav, PHOTO.beefShawarma1, PHOTO.fries1],

    "chicken-shawarma-wrap": [PHOTO.chickenShawarma1, PHOTO.shawarma2, PHOTO.chickenKebab1],
    "chicken-shawarma-sandwich": [PHOTO.chickenBurger1, PHOTO.chickenShawarma1, PHOTO.fries1],
    "chicken-shawarma-bowl": [PHOTO.chickenShawarmaBowl, PHOTO.chickenSalad2, PHOTO.chickenShawarma1],
    "chicken-shawarma-arabic-box": [PHOTO.chickenKebabFries, PHOTO.chickenShawarmaBowl, PHOTO.fries2],

    "crispy-chicken-wrap": [PHOTO.chickenShawarma1, PHOTO.chickenFriedUnsplash, PHOTO.shawarma2],
    "crispy-chicken-sandwich": [PHOTO.chickenBurger1, PHOTO.chickenBurger2, PHOTO.chickenSandwichUnsplash],
    "crispy-chicken-burger": [PHOTO.chickenBurger2, PHOTO.chickenSandwichUnsplash, PHOTO.chickenFriedUnsplash],
    "grilled-chicken-burger": [PHOTO.chickenSandwichUnsplash, PHOTO.chickenBurger1, PHOTO.chickenSalad1],

    "classic-cheeseburger": [PHOTO.doubleBurger1, PHOTO.doubleBurger2, PHOTO.baconBurger1],
    "western-burger": [PHOTO.baconBurger1, PHOTO.baconBurger2, PHOTO.fries2],
    "hawaii-burger": [PHOTO.doubleBurger2, PHOTO.baconBurger2, PHOTO.fries1],
    "mexican-burger": [PHOTO.doubleBurger1, PHOTO.baconBurger1, PHOTO.chiliFries1],
    "double-burger": [PHOTO.doubleBurger1, PHOTO.doubleBurger2, PHOTO.baconBurger2],
    "x-port-burger": [PHOTO.baconBurger2, PHOTO.baconBurger1, PHOTO.doubleBurger1],

    "falafel-wrap": [PHOTO.falafel1, PHOTO.hummus1, PHOTO.falafel2],
    "falafel-sandwich": [PHOTO.falafel2, PHOTO.falafel1, PHOTO.hummus2],
    "falafel-bowl": [PHOTO.hummus1, PHOTO.falafel1, PHOTO.saladVegiUnsplash],
    "falafel-plate": [PHOTO.falafel1, PHOTO.hummus2, PHOTO.arabicSalad2],

    "crispy-chicken-wings": [PHOTO.wings1, PHOTO.wings2, PHOTO.chickenFriedUnsplash],
    "chicken-shawarma-plate": [PHOTO.chickenKebabFries, PHOTO.chickenShawarmaBowl, PHOTO.shishKebabPilav],
    "beef-shawarma-plate": [PHOTO.shishKebabPilav, PHOTO.beefShawarma1, PHOTO.grillUnsplash],

    "pizza-margherita": [PHOTO.pizzaMargherita1, PHOTO.pizzaMargherita2, PHOTO.pizzaArtisanUnsplash],
    "pizza-cipolla": [PHOTO.pizzaArtisanUnsplash, PHOTO.pizzaCheeseUnsplash, PHOTO.pizzaMargherita2],
    "pizza-funghi-vegi": [PHOTO.pizzaFunghi, PHOTO.pizzaArtisanUnsplash, PHOTO.pizzaVegi1],
    "pizza-prosciutto": [PHOTO.pizzaProsciutto, PHOTO.pizzaFunghi, PHOTO.pizzaArtisanUnsplash],
    "pizza-salami": [PHOTO.pizzaSalami, PHOTO.pizzaPepperoniUnsplash, PHOTO.pizzaDiavola],
    "pizza-new-delhi-vegi": [PHOTO.pizzaVegi1, PHOTO.pizzaVegi2, PHOTO.pizzaArtisanUnsplash],
    "pizza-hawaii": [PHOTO.pizzaHawaii, PHOTO.pizzaCheeseUnsplash, PHOTO.pizzaMargherita2],
    "pizza-prosciutto-funghi": [PHOTO.pizzaFunghi, PHOTO.pizzaProsciutto, PHOTO.pizzaQuattroStagioni],
    "pizza-diavolo": [PHOTO.pizzaDiavola, PHOTO.pizzaSalami, PHOTO.pizzaPepperoniUnsplash],
    "pizza-calabrese": [PHOTO.pizzaPepperoniUnsplash, PHOTO.pizzaDiavola, PHOTO.pizzaSalami],
    "pizza-al-tonno": [PHOTO.pizzaArtisanUnsplash, PHOTO.pizzaCheeseUnsplash, PHOTO.pizzaMargherita1],
    "pizza-vegetaria-vegi": [PHOTO.pizzaVegi2, PHOTO.pizzaVegi1, PHOTO.pizzaFunghi],
    "pizza-kebab": [PHOTO.pizzaKebab, PHOTO.pizzaPepperoniUnsplash, PHOTO.pizzaArtisanUnsplash],
    "pizza-quattro-stagioni": [PHOTO.pizzaQuattroStagioni, PHOTO.pizzaProsciutto, PHOTO.pizzaFunghi],
    "pizza-quattro-formaggi-vegi": [PHOTO.pizzaQuattroFormaggi, PHOTO.pizzaCheeseUnsplash, PHOTO.pizzaMargherita1],
    "pizza-x-port": [PHOTO.pizzaPepperoniUnsplash, PHOTO.pizzaQuattroStagioni, PHOTO.pizzaKebab],
    "pizza-wunsch-diy": [PHOTO.pizzaArtisanUnsplash, PHOTO.pizzaMargherita2, PHOTO.pizzaSalami]
  };

  const CATEGORY_BACKUP_PHOTO = {
    "cat-salads": PHOTO.gardenSaladUnsplash,
    "cat-snacks": PHOTO.fries3,
    "cat-grill-menus": PHOTO.grillUnsplash,
    "cat-beef-shawarma": PHOTO.grillUnsplash,
    "cat-chicken-shawarma": PHOTO.grillUnsplash,
    "cat-crispy-chicken": PHOTO.chickenFriedUnsplash,
    "cat-beef-burgers": PHOTO.chickenSandwichUnsplash,
    "cat-falafel": PHOTO.saladVegiUnsplash,
    "cat-plates": PHOTO.grillUnsplash,
    "cat-pizzas": PHOTO.pizzaArtisanUnsplash
  };

  function makeFallbackDataUri(title) {
    const safeTitle = escapeHtml(title || "X-PORT PIZZERIA").toUpperCase().slice(0, 32);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" width="640" height="400"><rect width="640" height="400" fill="#0d0d0d"/><rect x="0" y="0" width="213" height="4" fill="#009246"/><rect x="213" y="0" width="214" height="4" fill="#ffffff"/><rect x="427" y="0" width="213" height="4" fill="#ce2b37"/><text x="320" y="192" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="22" font-weight="700">${safeTitle}</text><text x="320" y="226" text-anchor="middle" fill="#7e7e7e" font-family="sans-serif" font-size="12" font-weight="700" letter-spacing="2">X-PORT PIZZERIA &amp; GRILLHOUSE</text></svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function getItemSlides(slug, catId, itemName) {
    const urls = SLIDE_MAP[slug] || [PHOTO.pizzaArtisanUnsplash, PHOTO.pizzaMargherita2, PHOTO.pizzaCheeseUnsplash];
    const backupUrl = CATEGORY_BACKUP_PHOTO[catId] || PHOTO.pizzaArtisanUnsplash;
    const fallback = makeFallbackDataUri(itemName);
    return urls.map((url) => ({
      url,
      backupUrl,
      fallback
    }));
  }

  function renderCategoryNavigation() {
    const dict = getUiDict();
    const activeTabEl = categoryTabsEl.querySelector(".category-tab-active");
    const activeId = activeTabEl ? activeTabEl.dataset.categoryTab : MENU_CATEGORIES[0].id;

    categoryTabsEl.innerHTML = MENU_CATEGORIES.map((cat) => {
      const activeClass = cat.id === activeId ? " category-tab-active" : "";
      return `
        <button
          type="button"
          class="category-tab${activeClass}"
          data-category-tab="${cat.id}"
          data-scroll-target="${cat.id}"
        >
          ${escapeHtml(getCategoryTabLabel(cat))}
        </button>
      `;
    }).join("");

    mobileSheetLinksEl.innerHTML = MENU_CATEGORIES.map((cat, idx) => {
      const num = String(idx + 1).padStart(2, "0");
      return `
        <a
          href="#${cat.id}"
          class="mobile-sheet-link"
          data-scroll-target="${cat.id}"
          data-mobile-link="true"
        >
          <span>${num} · ${escapeHtml(getCategoryTabLabel(cat))}</span>
          <span class="count">${cat.items.length} ${escapeHtml(dict.dishPlural)} →</span>
        </a>
      `;
    }).join("");
  }

  function formatDescription(item) {
    if (currentLang === "en") {
      return `<p class="card-desc">${escapeHtml(item.descEn)}</p>`;
    }
    if (currentLang === "de") {
      return `<p class="card-desc">${escapeHtml(item.descDe)}</p>`;
    }
    return `
      <p class="card-desc">${escapeHtml(item.descEn)}</p>
      <p class="card-desc card-desc--de">${escapeHtml(item.descDe)}</p>
    `;
  }

  function formatCategoryNote(cat) {
    if (currentLang === "en") return escapeHtml(cat.noteEn);
    if (currentLang === "de") return escapeHtml(cat.noteDe);
    return `${escapeHtml(cat.noteEn)} <span style="color: var(--muted);">/ ${escapeHtml(cat.noteDe)}</span>`;
  }

  function formatPriceFooter(item) {
    if (item.prices) {
      return `
        <div class="card-price-dual">
          <div class="price-size-cell">
            <span class="price-size-label">33 CM</span>
            <span class="price-size-val">${escapeHtml(item.prices.cm33)}</span>
          </div>
          <div class="price-size-cell">
            <span class="price-size-label">40 CM</span>
            <span class="price-size-val">${escapeHtml(item.prices.cm40)}</span>
          </div>
        </div>
      `;
    }
    return `
      <div class="card-price-single">
        <span class="price-caption">${escapeHtml(getUiDict().priceLabel)}</span>
        <span class="price-value">${escapeHtml(item.price)}</span>
      </div>
    `;
  }

  function renderCard(item, cat, isAboveFold) {
    const slides = getItemSlides(item.slug, cat.id, item.name);
    const activeSlide = sliderStates.get(item.slug) || 0;
    const badgeHtml = item.badge
      ? `<span class="card-badge ${getBadgeClass(item.badge)}">${escapeHtml(item.badge)}</span>`
      : "";

    const slidesHtml = slides
      .map((slide, i) => {
        const isInitialSlide = i === activeSlide;
        const srcAttr = isInitialSlide
          ? `src="${slide.url}"`
          : `data-src="${slide.url}"`;
        const loadingAttr = isInitialSlide && isAboveFold ? "eager" : "lazy";
        const priorityAttr = isInitialSlide && isAboveFold ? ' fetchpriority="high"' : "";
        return `
        <div class="card-slide">
          <img
            ${srcAttr}
            alt="${escapeHtml(item.name)} — View ${i + 1}"
            loading="${loadingAttr}"
            decoding="async"${priorityAttr}
            draggable="false"
            onerror="if(!this.dataset.triedBackup){this.dataset.triedBackup='1';this.src='${slide.backupUrl}';}else{this.onerror=null;this.src='${slide.fallback}';}"
          />
          <div class="card-slide-scrim"></div>
        </div>
      `;
      })
      .join("");

    const dotsHtml = slides
      .map(
        (_, i) => `
        <button
          type="button"
          class="slider-dot${i === activeSlide ? " is-active" : ""}"
          data-slide-dot="${i}"
          aria-label="Show image ${i + 1} of ${slides.length} for ${escapeHtml(item.name)}"
        ></button>
      `
      )
      .join("");

    return `
      <article class="menu-card" data-slug="${item.slug}">
        <div
          class="card-slider"
          tabindex="0"
          role="region"
          aria-roledescription="carousel"
          aria-label="${escapeHtml(item.name)} photos"
          data-slider-slug="${item.slug}"
        >
          <div
            class="card-slider-track"
            style="transform: translateX(-${activeSlide * 100}%);"
          >
            ${slidesHtml}
          </div>

          <button
            type="button"
            class="carousel-arrow carousel-arrow--prev"
            data-slide-prev
            aria-label="Previous image for ${escapeHtml(item.name)}"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>

          <button
            type="button"
            class="carousel-arrow carousel-arrow--next"
            data-slide-next
            aria-label="Next image for ${escapeHtml(item.name)}"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>

          <div class="slider-hud">
            <span class="slider-counter" data-slide-counter>0${activeSlide + 1} / 0${slides.length}</span>
            <div class="slider-dots">
              ${dotsHtml}
            </div>
          </div>
        </div>

        <div class="card-body">
          <div class="card-meta-row">
            <span class="card-category-tag">${escapeHtml(getCategoryTabLabel(cat))}</span>
            ${badgeHtml}
          </div>
          <h3 class="card-title">${escapeHtml(item.name)}</h3>
          <div class="card-desc-group">
            ${formatDescription(item)}
          </div>
          ${formatPriceFooter(item)}
        </div>
      </article>
    `;
  }

  function matchesSearch(item, cat, query) {
    if (!query) return true;
    const haystack = [
      item.name,
      item.descEn,
      item.descDe,
      item.badge || "",
      cat.tabLabel,
      cat.titleEn,
      cat.titleDe
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  }

  function renderMenuSections() {
    const query = currentSearch.trim().toLowerCase();
    const totalDishes = MENU_CATEGORIES.reduce((sum, c) => sum + c.items.length, 0);
    let visibleDishes = 0;

    const htmlParts = [];

    MENU_CATEGORIES.forEach((cat, idx) => {
      const filteredItems = cat.items.filter((item) => matchesSearch(item, cat, query));
      if (filteredItems.length === 0) return;

      visibleDishes += filteredItems.length;

      if (cat.interludeBefore && !query) {
        const dict = getUiDict();
        htmlParts.push(`
          <section class="editorial-photo-band" aria-label="Pizza Craft">
            <div class="editorial-photo-bg" aria-hidden="true">
              <img
                src="https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=1200&q=75"
                alt=""
                loading="lazy"
                decoding="async"
                onerror="this.onerror=null;this.src='${makeFallbackDataUri("X-PORT PIZZERIA")}';"
              />
            </div>
            <div class="container editorial-photo-inner">
              <div class="m-stripe-divider m-stripe-short" style="margin: 0 auto 24px;" aria-hidden="true"></div>
              <h2 class="editorial-photo-title">${escapeHtml(dict.interludeTitle)}</h2>
              <p class="editorial-photo-copy">${escapeHtml(dict.interludeCopy)}</p>
              <button type="button" class="button-primary-outline" data-scroll-target="cat-pizzas">
                ${escapeHtml(dict.interludeCta)}
              </button>
            </div>
          </section>
        `);
      }

      const dict = getUiDict();
      const num = String(idx + 1).padStart(2, "0");
      const totalCats = String(MENU_CATEGORIES.length).padStart(2, "0");
      const softClass = idx % 2 === 1 ? " menu-section--soft" : "";
      const heading = currentLang === "de" ? cat.titleDe : cat.titleEn;

      htmlParts.push(`
        <section class="menu-section${softClass}" id="${cat.id}" aria-labelledby="${cat.id}-title">
          <div class="container">
            <header class="section-header">
              <div class="section-kicker-row">
                <span class="section-kicker">${num} / ${totalCats}</span>
                <span class="section-item-count">${filteredItems.length} ${escapeHtml(filteredItems.length === 1 ? dict.dishSingular : dict.dishPlural)}</span>
              </div>
              <h2 class="section-title" id="${cat.id}-title">${escapeHtml(heading)}</h2>
              <div class="m-stripe-divider m-stripe-short" aria-hidden="true"></div>
              <p class="section-note">${formatCategoryNote(cat)}</p>
            </header>

            <div class="menu-grid">
              ${filteredItems.map((item, itemIdx) => renderCard(item, cat, idx === 0 && itemIdx < 3)).join("")}
            </div>
          </div>
        </section>
      `);
    });

    menuSectionsRoot.innerHTML = htmlParts.join("");
    visibleCountLabel.textContent = getUiDict().showing(visibleDishes, totalDishes);

    if (visibleDishes === 0) {
      emptySearchState.classList.add("is-visible");
    } else {
      emptySearchState.classList.remove("is-visible");
    }

    bindSliderInteractions();
    setupScrollSpy();
  }

  /* ========================================================================
     Per-Item Image Sliders (Buttons, Dots, Touch Swipe, Keyboard Arrows)
     ======================================================================== */
  function hydrateSlideImage(img) {
    if (img && !img.getAttribute("src") && img.dataset.src) {
      img.setAttribute("src", img.dataset.src);
    }
  }

  function hydrateSlider(sliderEl, targetIndex) {
    const imgs = sliderEl.querySelectorAll(".card-slide img");
    if (typeof targetIndex === "number") {
      hydrateSlideImage(imgs[targetIndex]);
      hydrateSlideImage(imgs[(targetIndex + 1) % imgs.length]);
    } else {
      imgs.forEach(hydrateSlideImage);
    }
  }

  function setSlide(sliderEl, nextIndex) {
    const slug = sliderEl.dataset.sliderSlug;
    const track = sliderEl.querySelector(".card-slider-track");
    const slides = sliderEl.querySelectorAll(".card-slide");
    const dots = sliderEl.querySelectorAll(".slider-dot");
    const counter = sliderEl.querySelector("[data-slide-counter]");

    const count = slides.length;
    const normalized = ((nextIndex % count) + count) % count;
    sliderStates.set(slug, normalized);

    hydrateSlider(sliderEl, normalized);
    track.style.transform = `translateX(-${normalized * 100}%)`;
    dots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === normalized);
    });
    if (counter) {
      counter.textContent = `0${normalized + 1} / 0${count}`;
    }
  }

  let sliderTimers = [];
  let sliderVisibilityObserver = null;

  function clearSliderAutoplay() {
    sliderTimers.forEach((timerId) => clearInterval(timerId));
    sliderTimers = [];
    if (sliderVisibilityObserver) {
      sliderVisibilityObserver.disconnect();
      sliderVisibilityObserver = null;
    }
  }

  function bindSliderInteractions() {
    clearSliderAutoplay();

    const sliders = document.querySelectorAll(".card-slider");
    const prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const visibleSliders = new Set();

    if ("IntersectionObserver" in window) {
      sliderVisibilityObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              visibleSliders.add(entry.target);
              const curr = sliderStates.get(entry.target.dataset.sliderSlug) || 0;
              hydrateSlider(entry.target, curr);
            } else {
              visibleSliders.delete(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: "150px 0px" }
      );
    }

    sliders.forEach((slider, idx) => {
      const slug = slider.dataset.sliderSlug;
      const prevBtn = slider.querySelector("[data-slide-prev]");
      const nextBtn = slider.querySelector("[data-slide-next]");
      const dots = slider.querySelectorAll("[data-slide-dot]");
      let isPaused = false;
      let timerId = null;

      const startTimer = () => {
        if (prefersReducedMotion || timerId !== null) return;
        const delay = 3600 + (idx % 5) * 450;
        timerId = setInterval(() => {
          if (
            document.hidden ||
            isPaused ||
            (sliderVisibilityObserver && !visibleSliders.has(slider))
          ) {
            return;
          }
          const curr = sliderStates.get(slug) || 0;
          setSlide(slider, curr + 1);
        }, delay);
        sliderTimers.push(timerId);
      };

      const resetTimer = () => {
        if (timerId !== null) {
          clearInterval(timerId);
          sliderTimers = sliderTimers.filter((id) => id !== timerId);
          timerId = null;
        }
        startTimer();
      };

      if (sliderVisibilityObserver) {
        sliderVisibilityObserver.observe(slider);
      } else {
        visibleSliders.add(slider);
      }
      startTimer();

      slider.addEventListener("mouseenter", () => {
        isPaused = true;
        hydrateSlider(slider);
      });
      slider.addEventListener("mouseleave", () => {
        isPaused = false;
      });
      slider.addEventListener("focusin", () => {
        isPaused = true;
      });
      slider.addEventListener("focusout", () => {
        isPaused = false;
      });

      prevBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const curr = sliderStates.get(slug) || 0;
        setSlide(slider, curr - 1);
        resetTimer();
      });

      nextBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const curr = sliderStates.get(slug) || 0;
        setSlide(slider, curr + 1);
        resetTimer();
      });

      dots.forEach((dot) => {
        dot.addEventListener("click", (e) => {
          e.stopPropagation();
          const slideIdx = Number(dot.dataset.slideDot);
          setSlide(slider, slideIdx);
          resetTimer();
        });
      });

      // Keyboard arrow support
      slider.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          setSlide(slider, (sliderStates.get(slug) || 0) - 1);
          resetTimer();
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          setSlide(slider, (sliderStates.get(slug) || 0) + 1);
          resetTimer();
        }
      });

      // Touch / Pointer Swipe Support
      let startX = 0;
      let startY = 0;
      let isPointerDown = false;

      slider.addEventListener("pointerdown", (e) => {
        if (e.target.closest("button")) return;
        isPointerDown = true;
        isPaused = true;
        startX = e.clientX;
        startY = e.clientY;
      });

      slider.addEventListener("pointerup", (e) => {
        if (!isPointerDown) return;
        isPointerDown = false;
        isPaused = false;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
          const curr = sliderStates.get(slug) || 0;
          setSlide(slider, dx < 0 ? curr + 1 : curr - 1);
          resetTimer();
        }
      });

      slider.addEventListener("pointercancel", () => {
        isPointerDown = false;
        isPaused = false;
      });
    });
  }

  /* ========================================================================
     Smooth Scroll Navigation (Category Click -> Smooth Scroll)
     ======================================================================== */
  function scrollToElementById(targetId) {
    if (targetId === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const target = document.getElementById(targetId);
    if (!target) return;

    const topNav = document.getElementById("top-nav");
    const rail = document.getElementById("menu-navigation");
    const offset =
      (topNav ? topNav.offsetHeight : 64) +
      (targetId !== "menu-navigation" && rail ? rail.offsetHeight : 0) +
      4;

    const targetTop = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: "smooth"
    });

    if (targetId.startsWith("cat-")) {
      setActiveCategoryTab(targetId);
    }
  }

  function setActiveCategoryTab(catId) {
    const tabs = categoryTabsEl.querySelectorAll("[data-category-tab]");
    tabs.forEach((tab) => {
      const isMatch = tab.dataset.categoryTab === catId;
      tab.classList.toggle("category-tab-active", isMatch);
      if (isMatch) {
        const railWidth = categoryTabsEl.clientWidth;
        const targetLeft = tab.offsetLeft - railWidth / 2 + tab.offsetWidth / 2;
        categoryTabsEl.scrollTo({
          left: Math.max(0, targetLeft),
          behavior: "smooth"
        });
      }
    });

    document.querySelectorAll(".top-nav-link").forEach((link) => {
      link.classList.toggle("is-active", link.dataset.scrollTarget === catId);
    });
  }

  let sectionObserver = null;
  function setupScrollSpy() {
    if (sectionObserver) {
      sectionObserver.disconnect();
    }

    const sections = document.querySelectorAll(".menu-section");
    if (!sections.length) return;

    sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveCategoryTab(visible[0].target.id);
        }
      },
      {
        rootMargin: "-140px 0px -65% 0px",
        threshold: 0
      }
    );

    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  /* ========================================================================
     Mobile Sheet Drawer & Global Event Delegation
     ======================================================================== */
  function openMobileSheet() {
    mobileSheet.classList.add("is-open");
    mobileSheet.setAttribute("aria-hidden", "false");
    openMobileNavBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeMobileSheet() {
    mobileSheet.classList.remove("is-open");
    mobileSheet.setAttribute("aria-hidden", "true");
    openMobileNavBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  function bindGlobalEvents() {
    // Delegated smooth scroll for all category tabs, nav links, hero buttons, footer links
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-scroll-target]");
      if (!trigger) return;

      e.preventDefault();
      const targetId = trigger.dataset.scrollTarget;
      if (mobileSheet.classList.contains("is-open")) {
        closeMobileSheet();
      }
      scrollToElementById(targetId);
    });

    // Language switch
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentLang = btn.dataset.lang;
        document.querySelectorAll(".lang-btn").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        applyUiLanguage();
        renderCategoryNavigation();
        renderMenuSections();
      });
    });

    // Search filter
    searchInput.addEventListener("input", () => {
      currentSearch = searchInput.value;
      searchClearBtn.classList.toggle("is-visible", currentSearch.length > 0);
      renderMenuSections();
    });

    const clearSearch = () => {
      searchInput.value = "";
      currentSearch = "";
      searchClearBtn.classList.remove("is-visible");
      renderMenuSections();
      searchInput.focus();
    };

    searchClearBtn.addEventListener("click", clearSearch);
    resetSearchBtn.addEventListener("click", clearSearch);

    // Mobile sheet controls
    openMobileNavBtn.addEventListener("click", openMobileSheet);
    closeMobileNavBtn.addEventListener("click", closeMobileSheet);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileSheet.classList.contains("is-open")) {
        closeMobileSheet();
      }
    });
  }

  // Initialize App
  applyUiLanguage();
  renderCategoryNavigation();
  renderMenuSections();
  bindGlobalEvents();
})();
