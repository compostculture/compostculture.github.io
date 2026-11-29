/* ============================================================
   compostculture.com — affiliate config
   Amazon Associates tag: worldcomposti-20
   ------------------------------------------------------------
   HOW LINKS WORK
   Every product gets a KEY. Pages use:
       <a class="amz" data-amz="reotemp-20">View Reotemp 20-inch</a>
   js/site.js resolves the key → builds the full Amazon URL with
   the tag → sets rel="sponsored noopener" target="_blank".
   If a key has no URL, the link is disabled and flagged in the
   console — never a dead link, never a search-page bait.

   HOW TO ADD / UPDATE A LINK
   1. Open affiliate-links.md (site root) — the human checklist.
   2. Paste the exact affiliate URL in the Tagged URL column:
      - dashboard short links (amzn.to / link.amazon) — tag is embedded,
        used as-is, or
      - a plain product URL (amazon.com/dp/ASIN) — ?tag=worldcomposti-20
        is appended at render time.
   3. The matching url: line below gets the same value (or ask the agent).
   Non-Amazon partners (e.g. Hungry Worms) carry tag: false — the URL is
   used exactly as written, never tagged.
   ============================================================ */
window.CC_AFFILIATE = {
  tag: "worldcomposti-20",

  products: {
    /* ---------- compost thermometers (article 03) ---------- */
    "achla-sifter": {
      name: "Achla Designs Compost Sifter Screen with Handles",
      url: "https://link.amazon/B02eAeURw"
    },
    "raw-rutes-rr990": {
      name: "Raw Rutes RR-990 Stainless Garden Sifter",
      url: "https://link.amazon/B00nINrPh"
    },
    "dootiva-sifter": {
      name: "dootiva Rotary Soil Sifter 13-inch",
      url: "https://link.amazon/B05Bo4vy5"
    },
    "earthkeeping-ekg201": {
      name: "Earthkeeping Green Rolling Garden Sifter EKG-201",
      url: "https://link.amazon/B0jeZi8er"
    },
    "hardware-cloth-sifter": {
      name: "Handmade 1/2-inch Hardware Cloth Soil Sifter",
      url: "https://link.amazon/B00N14epS"
    },
    "qutiing-sifter-set": {
      name: "QUTIING 3-Piece Bucket Top Soil Sifter Set",
      url: "https://link.amazon/B0ahBHcec"
    },
    "carod-sifter": {
      name: "CAROD 40W Motorized Soil Sifter 39x19.5",
      url: "https://link.amazon/B03TIuDhC"
    },
    "reotemp-20": {
      name: "REOTEMP 20-inch Backyard Compost Thermometer",
      url: "https://amzn.to/4i0tVFb"
    },
    "reotemp-16": {
      name: "REOTEMP 16-inch Backyard Compost Thermometer",
      url: "https://amzn.to/4yRdimz"
    },
    "reotemp-36-pro": {
      name: "REOTEMP 36-inch Backyard Pro Compost Thermometer",
      url: "https://amzn.to/3U2xOBz"
    },
    "greenco-ygp20": {
      name: "Greenco YGP-20 Dual-Scale Compost Thermometer",
      url: "https://amzn.to/4s8wr0L"
    },
    "vivosun-thermo": {
      name: "VIVOSUN 20-inch Compost Thermometer",
      url: "https://amzn.to/3VRHK1p"
    },

    /* ---------- kitchen caddies (best-kitchen-compost-caddies) ---------- */
    /* url: "" = live as tagged Amazon SEARCH with "exact product pending"
       note until Newell pastes the tagged URL (aquarium-air-pump precedent). */
    "epica-13gal": {
      name: "Epica Kitchen Compost Bin 1.3 gal Stainless (B00AMNCYNQ)",
      url: "https://link.amazon/B09P5tO1L",
      search: "Epica kitchen compost bin countertop 1.3 gallon stainless steel",
    },
    "utopia-13gal": {
      name: "Utopia Kitchen Countertop Compost Bin 1.3 gal Stainless (B015DRQ36E)",
      url: "https://link.amazon/B0itf8ZaP",
      search: "Utopia Kitchen countertop compost bin 1.3 gallon stainless steel",
    },
    "oxo-easyclean": {
      name: "OXO Good Grips Easy-Clean Compost Bin 1.75 gal (B07ZDRTFYN)",
      url: "https://link.amazon/B00eHi1GU",
      search: "OXO Good Grips Easy-Clean Compost Bin 1.75 gallon",
    },
    "redfactor-13gal": {
      name: "RED FACTOR Premium Compost Bin 1.3 gal Stainless dual-filter (B088SRKM1P)",
      url: "https://link.amazon/B0eQrNOxa",
      search: "RED FACTOR compost bin kitchen countertop stainless steel dual filter 1.3 gallon",
    },
    "kazai-elin": {
      name: "KAZAI Compost Bin Kitchen Elin 1.2 gal Bamboo Lid & Filter (B0D8CMP3XR)",
      url: "https://link.amazon/B0gCIP51s",
      search: "KAZAI compost bin kitchen Elin countertop wooden lid filter",
    },
    "simplehuman-4l": {
      name: "simplehuman Compost Caddy 4 L Brushed Stainless (B08S2P53GD)",
      url: "https://link.amazon/B00BggD7h",
      search: "simplehuman compost caddy 4 liter brushed stainless steel",
    },
    "jj-compo": {
      name: "Joseph Joseph Compo Wall Mountable Compost Caddy 1 gal (B08QH197L4)",
      url: "https://link.amazon/B03P32nFU",
      search: "Joseph Joseph Compo wall mountable compost caddy 1 gallon",
    },
    "airnex-collapsible": {
      name: "AIRNEX Collapsible Compost Caddy 1 gal Wheat Straw + 2 Carbon Filters (B0B9H2FSB5)",
      url: "https://link.amazon/B0eHSRDeN",
      search: "AIRNEX collapsible compost bin kitchen counter caddy wheat straw",
    },
    "undersink-2gal": {
      name: "Stainless Hanging Compost Bin 2 gal Under-Sink/Wall (B0C6J5447Y)",
      url: "https://link.amazon/B0e7nQC9G",
      search: "stainless steel hanging compost bin 2 gallon under sink lid carbon filter",
    },

    /* ---------- worm bins (best-worm-bins) ---------- */
    "vermihut-plus": {
      name: "The Original VermiHut Plus 5-Tray Worm Composter",
      url: "https://link.amazon/B0fgniome"
    },
    "urban-worm-bag": {
      name: "Urban Worm Bag v2",
      url: "https://link.amazon/B0cxqzFf1"
    },
    "worm-nerd-wn55": {
      name: "Worm Nerd WN55 4-Tray Worm Bin",
      url: "https://link.amazon/B087k5vjq"
    },
    "worm-factory-360": {
      name: "Worm Factory 360 (4-Tray)",
      url: "https://link.amazon/B02lvq2fP"
    },
    "worm-bucket": {
      name: "Worm Bucket",
      url: "https://link.amazon/B02ehISaK"
    },

    /* ---------- compost bins & tumblers (best-compost-bins) ---------- */
    "hotfrog-dbc4000": {
      name: "FCMP Outdoor HOTFROG Dual Body Tumbling Composter (HF-DBC4000), 37 gal",
      url: "https://link.amazon/B09UtGmbW",
      search: "FCMP HOTFROG dual body tumbling composter HF-DBC4000",
      asin_hint: "B01IFN972U",
    },
    "vevor-crank-53gal": {
      name: "VEVOR Compost Tumbler 53 Gallon Dual Chamber with Hand Crank (XDB-436C)",
      url: "https://link.amazon/B00MXimVc",
      search: "VEVOR compost tumbler 53 gallon dual chamber hand crank",
      asin_hint: "B0GDDJ3P8Z",
    },
    "rsi-maze-65gal": {
      name: "RSI Maze Compost Tumbler 65 Gallon (MCT-MC) with 12-gal cart",
      url: "https://link.amazon/B0bimavMr",
      search: "Maze compost tumbler 65 gallon MCT-MC",
      asin_hint: "B07CCPPJR8",
    },
    "jora-jk270": {
      name: "Jora Composter JK 270, 70 gal, galvanized steel dual chamber",
      url: "https://link.amazon/B0hk0RnAv",
      search: "Jora JK 270 compost tumbler galvanized steel",
      asin_hint: "B004U7LXHS",
    },
    "fcmp-im4000": {
      name: "FCMP IM4000 IMAGINE Double Compost Tumbler",
      url: "https://link.amazon/B0gQ03cMA"
    },
    "vivosun-43gal": {
      name: "VIVOSUN 43-Gallon Compost Tumbler",
      url: "https://link.amazon/B056D5U9j"
    },
    "mg-55gal": {
      name: "Miracle-Gro Dual Chamber Compost Tumbler (2×18.5 gal / 70L)",
      url: "https://link.amazon/B029tghMq"
    },
    "redmon-65gal": {
      name: "Redmon 65-Gallon Compost Tumbler",
      url: "https://link.amazon/B0dcn8R4d"
    },
    "f2c-80gal": {
      name: "F2C 80-Gallon Aeration Compost Box",
      url: "https://link.amazon/B0bGeDQAE"
    },
    "geobin": {
      name: "Geobin Stacked Compost Bins",
      url: "https://link.amazon/B0d1hxpE2"
    },
    "mg-2x185": {
      name: "Miracle-Gro 2×18.5-Gallon Stacked Bin",
      url: "https://link.amazon/B0bqMumWe"
    },

    /* ---------- live worms (Hungry Worms partner store) ---------- */
    /* Non-Amazon affiliate — Hungry Worms (live worm farm, Franklin ID).
       Tracking is in the URL path itself; no tag param, no search fallback.
       "12lb" = the store's 1/2 lb pack listing. Nightcrawler partner URLs
       are live (xmgjgj = African, g1nwsl = European), wired 2026-10-24. */
    "redwigglers-12lb": {
      name: "Red Wigglers, 1/2 lb (live) — Hungry Worms",
      url: "https://hungryworms.com/bkpbaj",
      network: "hungryworms",
      tag: false
    },
    "african-nightcrawlers": {
      name: "African Nightcrawlers (live) — Hungry Worms",
      url: "https://hungryworms.com/xmgjgj",
      network: "hungryworms",
      tag: false
    },
    "european-nightcrawlers": {
      name: "European Nightcrawlers (live) — Hungry Worms",
      url: "https://hungryworms.com/g1nwsl",
      network: "hungryworms",
      tag: false
    },

    /* ---------- hot vs cold vs bokashi (article 04) ---------- */
    "bokashi-starter": {
      name: "Bokashi Composting Starter Kit (bucket + bran)",
      url: "https://amzn.to/4hOOK7Q"
    },
    "jupiterforce-80gal": {
      name: "JupiterForce 80-Gallon Garden Compost Bin",
      url: "https://link.amazon/B09ekhSWl"
    },

    /* ---------- bokashi (bokashi.html) ---------- */
    "scd-single-kit": {
      name: "SCD Probiotics All Seasons Single Starter Kit (5-gallon bin)",
      url: "https://link.amazon/B04q9sAkO"
    },
    "scd-2bin-kit": {
      name: "SCD Probiotics All Seasons 2-Bin Kit + 5 lb bran",
      url: "https://link.amazon/B04Vi6IOR"
    },
    "scd-bran-2lb": {
      name: "SCD Probiotics All Seasons 2 lb dry bokashi bran",
      url: "https://link.amazon/B0e4Mzizg"
    },
    /* TeraGanix Organko (best-bokashi-kits.html) — plain dp URLs, tag appended. */
    "teraganix-organko": {
      name: "TeraGanix Bokashi Compost Starter Kit, Essential Bucket + Base (4 gal)",
      url: "https://www.amazon.com/dp/B0B6GSN1ZP"
    },
    "teraganix-organko-2bin": {
      name: "TeraGanix Bokashi Compost Starter Kit, Essential Set (2×4 gal bins)",
      url: "https://www.amazon.com/dp/B0B6GTYTJ8"
    },

    /* ---------- biochar (biochar.html) ---------- */
    "charbliss-16qt": {
      name: "Char Bliss Organic Biochar, 16 qt (OMRI Listed)",
      url: "https://link.amazon/B05HoGiHz"
    },
    "foop-biochar-64oz": {
      name: "FOOP Organic Inoculated Biochar, 64 oz bag",
      url: "https://link.amazon/B0gi2slme"
    },
    "foop-biochar-5gal": {
      name: "FOOP Organic Inoculated Biochar, 5-gal pail (15 lb)",
      url: "https://link.amazon/B06xyFAIW"
    },
    "humichar-12lb": {
      name: "The Andersons HumiChar Biochar + Humic Acid, 12 lb",
      url: "https://link.amazon/B0fBIpDIp"
    },
    "humichar-40lb": {
      name: "The Andersons HumiChar Biochar, 40 lb",
      url: "https://link.amazon/B004EPyvG"
    },

    /* ---------- countertop electric composters (kitchen-composters.html) ---------- */
    "reencle-prime-14l": {
      name: "Reencle Prime 14L Countertop Composter",
      url: "https://link.amazon/B01V2VIQ3"
    },
    "lomi-1-bundle": {
      name: "Lomi 1 3L Countertop Composter (45-cycle bundle)",
      url: "https://link.amazon/B0h4cCtBG"
    },
    "growell-4l": {
      name: "Growell 4L Electric Food Waste Composter",
      url: "https://link.amazon/B0i6K6JHI"
    },
    "ouaken-4l": {
      name: "Ouaken 4L Electric Food Waste Composter",
      url: "https://link.amazon/B0fVWcwdy"
    },
    /* ---------- GEME partner store (non-Amazon affiliate, wired 2026-10-26) ----------
       GEME Bio brand-partner program: the tracking code is in the URL path,
       there is NO tag param — set tag: false so the Amazon tag is never added.
       These replace the Amazon listings for both GEME machines. */
    "geme-terra-2": {
      name: "GEME Terra 2 14L Electric Bio-Composter",
      url: "https://gemebio.com/Pia8j4",
      network: "gemebio",
      tag: false
    },
    "geme-pro-19l": {
      name: "GEME Pro 19L Electric Bio-Composter",
      url: "https://gemebio.com/esEn5r",
      network: "gemebio",
      tag: false
    },

    /* ---------- compost tools (compost-tools.html) ---------- */
    "ejwox-aerator": {
      name: "EJWOX Compost Aerator (stainless corkscrew)",
      url: "https://link.amazon/B07t8tESC"
    },
    // Compost tea page: FishKeeper air pump + airstone (ASIN B0GTD9MRY3),
    // wired 2026-10-26 from Newell's dashboard shortlink (tag embedded).
    "aquarium-air-pump": {
      name: "FishKeeper Aquarium Air Pump + Oxygen Stone (airstone), 5-gal bucket size",
      url: "https://link.amazon/B0bvBEp53",
      search: "aquarium air pump with air stone",
    },
    "yardbutler-ica36": {
      name: "Yard Butler Compost Aerator ICA-36",
      url: "https://link.amazon/B07DtYabz"
    },

    /* ---------- compost turners (best-compost-turners.html) ---------- */
    /* Plain dp URLs — ?tag=worldcomposti-20 appended at render. */
    "cultivator-3tine": {
      name: "3-Tine Long Handle Tiller Garden Cultivator",
      url: "https://www.amazon.com/dp/B0CSDN3B5H"
    },
    "fork-45in-4tine": {
      name: "45-Inch 4-Tine Spading/Compost Fork (wood handle)",
      url: "https://www.amazon.com/dp/B0B45HCHY3"
    },
    "truper-manure-fork-54": {
      name: "Truper Tru Pro 54-Inch 3-Tine Manure Fork",
      url: "https://www.amazon.com/dp/B002UVV9G6"
    },

    /* ---------- countertop composter review (non-Amazon partners, wired 2026-10-28) ----------
       Impact/CJ affiliate redirects (sjv.io / pxf.io) — the tracking is in the
       redirect itself, there is NO tag param. tag: false so the Amazon tag is
       never appended. FoodCycler is the review subject; The Mill is wired as
       the runner-up cross-link on the same page. */
    "foodcycler-eco": {
      name: "FoodCycler Eco (Eco 3 / Eco 5) countertop food waste recycler",
      url: "https://foodcyclesciencecorporation.sjv.io/dygDYQ",
      network: "foodcycler",
      tag: false
    },
    "mill-composter": {
      name: "The Mill countertop food waste composter",
      url: "https://mill.pxf.io/VOeWE6",
      network: "mill",
      tag: false
    },

    /* ---------- solar battery / portable power station roundup (non-Amazon partners, wired 2026-10-28) ----------
       Impact/CJ affiliate redirects — tag: false, no Amazon tag. */
    "udpower-pps": {
      name: "UDPOWER portable power station (S-Series / C-Series)",
      url: "https://shenzhenyoudianenergy.sjv.io/enXQmg",
      network: "udpower",
      tag: false
    },
    "jackery-pps": {
      name: "Jackery portable power station / solar generator",
      url: "https://jackery.sjv.io/bkeR6v",
      network: "jackery",
      tag: false
    },
    "bluetti-pps": {
      name: "BLUETTI portable power station (LiFePO4)",
      url: "https://bluettius.sjv.io/7XqG9d",
      network: "bluetti",
      tag: false
    },
    "renogy-pps": {
      name: "Renogy portable power station / solar kit",
      url: "https://renogy.sjv.io/DWGq4q",
      network: "renogy",
      tag: false
    },
    /* ---------- bagged compost (best-bagged-compost) ---------- */
    "michigan-peat-gm": {
      name: "Michigan Peat Garden Magic Compost &amp; Manure Blend (40 lb)",
      url: "https://link.amazon/B01tVW3ae"
    },
    "black-kow-35lb": {
      name: "Black Kow Composted Cow Manure (35 lb)",
      url: "https://link.amazon/B00lAzITU"
    },
    "rm-organics-10lb": {
      name: "R&amp;M Organics Compost Soil Amendment (10 lb)",
      url: "https://link.amazon/B02IZyL8D"
    },
    "btr-compost-1cf": {
      name: "Back to the Roots Organic Compost (1 cu ft)",
      url: "https://link.amazon/B02Gp7pwH"
    },
    "espoma-land-sea": {
      name: "Espoma Organic Land &amp; Sea Gourmet Compost (1 cu ft)",
      url: "https://link.amazon/B0cTv4maL"
    },
    "quoddy-2pack": {
      name: "Coast of Maine Quoddy Blend Compost (2 x 1 cu ft)",
      url: "https://link.amazon/B0fVJ9Apn"
    },
    "brut-cow-compost": {
      name: "Brut Organic Cow Compost, OMRI-Listed (1 cu ft)",
      url: "https://link.amazon/B03kXTK7n"
    },
    "ribbon-organics": {
      name: "Ribbon Organics OMRI Certified Compost (7.9 gal)",
      url: "https://link.amazon/B0gucWz4Z"
    },
    "bushel-peck-pelleted": {
      name: "Bushel &amp; Peck Pelleted Poultry Manure Compost (2 x 50 lb)",
      url: "https://link.amazon/B0cZZ2Hcj"
    }
  }
};
