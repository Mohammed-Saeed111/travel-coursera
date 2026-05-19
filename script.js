/* ============================================================
   WANDERLUST — Main JavaScript
   ============================================================ */

/* ── Travel Data ─────────────────────────────────────────── */
const travelData = {

  beach: [
    {
      id: "b1",
      name: "Maldives Atolls",
      country: "Maldives",
      category: "Beach",
      description: "Overwater bungalows, crystal-clear lagoons, and coral reefs teeming with marine life. The Maldives is the definition of paradise — perfect for snorkeling, diving, and absolute relaxation.",
      image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=700&q=80",
      rating: 4.9,
      bestTime: "Nov – Apr",
      duration: "7–14 days",
      tags: ["Snorkeling", "Luxury", "Overwater Villas"],
      highlight: "Baa Atoll UNESCO Biosphere"
    },
    {
      id: "b2",
      name: "Whitehaven Beach",
      country: "Australia",
      category: "Beach",
      description: "Seven kilometres of pure white silica sand stretching through the Whitsunday Islands. The swirling turquoise waters of Hill Inlet create one of the world's most photographed landscapes.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=700&q=80",
      rating: 4.8,
      bestTime: "Jun – Oct",
      duration: "3–5 days",
      tags: ["Swimming", "Sailing", "Photography"],
      highlight: "Great Barrier Reef nearby"
    },
    {
      id: "b3",
      name: "Navagio Beach",
      country: "Greece",
      category: "Beach",
      description: "Also known as Shipwreck Beach, this iconic cove on Zakynthos is nestled between towering limestone cliffs. Accessible only by boat, it's one of the most dramatic beaches in the Mediterranean.",
      image: "https://images.unsplash.com/photo-1601581875039-e899893d520c?w=700&q=80",
      rating: 4.7,
      bestTime: "May – Sep",
      duration: "4–7 days",
      tags: ["Sea Caves", "Boat Tours", "Sunsets"],
      highlight: "Iconic WWII shipwreck"
    },
    {
      id: "b4",
      name: "Anse Source d'Argent",
      country: "Seychelles",
      category: "Beach",
      description: "Famous for its extraordinary granite boulders, pink-tinged sand, and shallow turquoise waters. Located on La Digue island, this beach is endlessly photogenic at any hour of the day.",
      image: "https://images.unsplash.com/photo-1544550581-1bcbbd0c02a2?w=700&q=80",
      rating: 4.9,
      bestTime: "Apr – May, Oct – Nov",
      duration: "5–10 days",
      tags: ["Photography", "Hiking", "Diving"],
      highlight: "Giant granite formations"
    }
  ],

  temple: [
    {
      id: "t1",
      name: "Angkor Wat",
      country: "Cambodia",
      category: "Temple",
      description: "The world's largest religious monument rises from the jungle like a stone mountain. Built in the 12th century by King Suryavarman II, Angkor Wat's towers are most breathtaking at sunrise.",
      image: "https://images.unsplash.com/photo-1582481725274-d63bdf929a90?w=700&q=80",
      rating: 4.9,
      bestTime: "Nov – Feb",
      duration: "3–5 days",
      tags: ["UNESCO Heritage", "Sunrise", "History"],
      highlight: "World's largest religious temple"
    },
    {
      id: "t2",
      name: "Bagan Temples",
      country: "Myanmar",
      category: "Temple",
      description: "Over 2,000 ancient Buddhist temples and stupas spread across a vast plain. The sight of hot-air balloons drifting past golden spires at dawn is simply unforgettable.",
      image: "https://images.unsplash.com/photo-1580655653885-65763b2597d0?w=700&q=80",
      rating: 4.8,
      bestTime: "Oct – Feb",
      duration: "3–4 days",
      tags: ["Hot Air Balloon", "UNESCO", "Buddhist Culture"],
      highlight: "2,000+ ancient temples"
    },
    {
      id: "t3",
      name: "Kinkaku-ji (Golden Pavilion)",
      country: "Japan",
      category: "Temple",
      description: "A Zen Buddhist temple covered in gold leaf that mirrors perfectly in the surrounding pond. Each season transforms the scene — cherry blossoms in spring, snow in winter.",
      image: "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=700&q=80",
      rating: 4.8,
      bestTime: "Mar – May, Oct – Dec",
      duration: "1 day",
      tags: ["Zen Garden", "Photography", "Kyoto"],
      highlight: "Gold leaf exterior"
    },
    {
      id: "t4",
      name: "Karnak Temple Complex",
      country: "Egypt",
      category: "Temple",
      description: "One of the most important ancient religious sites in the world. The Great Hypostyle Hall, with its 134 massive columns, stands as one of humanity's greatest architectural achievements.",
      image: "https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=700&q=80",
      rating: 4.7,
      bestTime: "Oct – Apr",
      duration: "Half day – 1 day",
      tags: ["Ancient Egypt", "Architecture", "History"],
      highlight: "134-column hypostyle hall"
    }
  ],

  egypt: [
    {
      id: "eg1",
      name: "The Great Pyramids",
      country: "Egypt",
      category: "Wonder",
      description: "The last surviving wonder of the ancient world. Standing at Giza for over 4,500 years, the pyramids of Khufu, Khafre, and Menkaure continue to astonish with their sheer scale and mathematical precision.",
      image: "https://images.unsplash.com/photo-1539768942893-daf853ebf11b?w=700&q=80",
      rating: 5.0,
      bestTime: "Oct – Apr",
      duration: "1 day",
      tags: ["Wonder of the World", "History", "Desert"],
      highlight: "4,500 years of history"
    },
    {
      id: "eg2",
      name: "Luxor — Valley of the Kings",
      country: "Egypt",
      category: "Heritage",
      description: "Home to the tombs of Egypt's most powerful pharaohs, including Tutankhamun. The wall paintings inside are vivid and extraordinary, preserved for millennia in the dry desert air.",
      image: "https://images.unsplash.com/photo-1541919329513-35f7af297129?w=700&q=80",
      rating: 4.8,
      bestTime: "Oct – Apr",
      duration: "2–3 days",
      tags: ["Pharaohs", "Archaeology", "UNESCO"],
      highlight: "Tomb of Tutankhamun"
    },
    {
      id: "eg3",
      name: "Abu Simbel",
      country: "Egypt",
      category: "Monument",
      description: "Two massive rock temples commissioned by Ramesses II. Every year on February 22 and October 22, sunlight illuminates the inner sanctuary — a feat of ancient astronomical engineering.",
      image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=700&q=80",
      rating: 4.9,
      bestTime: "Oct – Feb",
      duration: "1 day",
      tags: ["Ramesses II", "Engineering", "Desert"],
      highlight: "Solar alignment twice a year"
    }
  ],

  japan: [
    {
      id: "jp1",
      name: "Kyoto's Arashiyama",
      country: "Japan",
      category: "Nature & Culture",
      description: "Bamboo groves, Zen temples, geisha districts, and mountain monkeys. Arashiyama is Kyoto's most serene district — a walk through the towering bamboo path is a truly transcendent experience.",
      image: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=700&q=80",
      rating: 4.9,
      bestTime: "Mar – May, Sep – Nov",
      duration: "1–2 days",
      tags: ["Bamboo Forest", "Zen Temples", "Geisha"],
      highlight: "Bamboo grove walkway"
    },
    {
      id: "jp2",
      name: "Tokyo Skyline",
      country: "Japan",
      category: "City",
      description: "A city of infinite contrasts — ancient shrines nestled between glass skyscrapers, bustling markets beside tranquil gardens. Tokyo's energy is unlike anywhere else on Earth.",
      image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=700&q=80",
      rating: 4.8,
      bestTime: "Mar – May, Sep – Nov",
      duration: "5–7 days",
      tags: ["Food", "Technology", "Culture"],
      highlight: "Shibuya Crossing & Shinjuku"
    },
    {
      id: "jp3",
      name: "Mount Fuji & Hakone",
      country: "Japan",
      category: "Nature",
      description: "Japan's sacred peak rises 3,776 metres above sea level. From the ryokan hot springs of Hakone, you can watch the sun set behind Fuji's perfect volcanic cone — an iconic moment.",
      image: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=700&q=80",
      rating: 4.9,
      bestTime: "Jul – Aug (climbing), Oct – Feb (views)",
      duration: "2–3 days",
      tags: ["Hiking", "Onsen", "Iconic Views"],
      highlight: "Japan's highest peak"
    }
  ],

  italy: [
    {
      id: "it1",
      name: "Amalfi Coast",
      country: "Italy",
      category: "Coastal",
      description: "Pastel-painted villages cling to dramatic cliffs above shimmering turquoise water. Drive the winding coastal road, eat fresh seafood in Positano, and swim in crystal-clear coves.",
      image: "https://images.unsplash.com/photo-1612698093158-e07ac200d44e?w=700&q=80",
      rating: 4.8,
      bestTime: "May – Jun, Sep – Oct",
      duration: "4–7 days",
      tags: ["Cliffside Villages", "Seafood", "Scenic Drives"],
      highlight: "Positano & Ravello"
    },
    {
      id: "it2",
      name: "Rome — The Eternal City",
      country: "Italy",
      category: "History",
      description: "Every cobblestone tells a story. The Colosseum, Vatican, Trevi Fountain, and Pantheon — Rome layers 2,800 years of civilisation into one magnificent, living city.",
      image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=700&q=80",
      rating: 4.9,
      bestTime: "Apr – Jun, Sep – Oct",
      duration: "4–6 days",
      tags: ["History", "Food", "Art", "Architecture"],
      highlight: "Vatican & Colosseum"
    }
  ],

  france: [
    {
      id: "fr1",
      name: "Paris",
      country: "France",
      category: "City",
      description: "The city of light captivates with its art, cuisine, and romantic boulevards. From the Eiffel Tower at dusk to hidden bistros in the Marais, Paris rewards slow, deep exploration.",
      image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=700&q=80",
      rating: 4.8,
      bestTime: "Apr – Jun, Sep – Oct",
      duration: "4–6 days",
      tags: ["Art", "Fashion", "Cuisine", "Romance"],
      highlight: "Eiffel Tower & Louvre"
    },
    {
      id: "fr2",
      name: "Provence",
      country: "France",
      category: "Countryside",
      description: "Endless fields of lavender, perched medieval villages, and the finest rosé wine in the world. Provence in July is a multi-sensory dream of colour, fragrance, and flavour.",
      image: "https://images.unsplash.com/photo-1570375124484-ad82dc56c5be?w=700&q=80",
      rating: 4.7,
      bestTime: "Jun – Jul (lavender), May – Sep",
      duration: "5–7 days",
      tags: ["Lavender", "Wine", "Villages", "Cycling"],
      highlight: "Lavender fields of Valensole"
    }
  ],

  iceland: [
    {
      id: "is1",
      name: "Northern Lights",
      country: "Iceland",
      category: "Natural Wonder",
      description: "Dancing green and purple curtains of light across Arctic skies. Iceland offers the best Northern Lights viewing, combined with dramatic waterfalls, geysers, and geothermal pools.",
      image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=700&q=80",
      rating: 4.9,
      bestTime: "Sep – Mar",
      duration: "5–8 days",
      tags: ["Aurora Borealis", "Hot Springs", "Waterfalls"],
      highlight: "Aurora over black sand beaches"
    },
    {
      id: "is2",
      name: "Jökulsárlón Glacier Lagoon",
      country: "Iceland",
      category: "Nature",
      description: "Towering blue icebergs drift through a glacial lagoon before washing up on the 'Diamond Beach'. One of the most otherworldly and photogenic landscapes on the planet.",
      image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=700&q=80",
      rating: 4.8,
      bestTime: "Year-round",
      duration: "1–2 days",
      tags: ["Glaciers", "Photography", "Wildlife"],
      highlight: "Diamond Beach icebergs"
    }
  ],

  morocco: [
    {
      id: "ma1",
      name: "Marrakech Medina",
      country: "Morocco",
      category: "City",
      description: "A sensory labyrinth of souks, riads, and spice stalls around the famous Djemaa el-Fna square. After dark, the square comes alive with storytellers, musicians, and street food vendors.",
      image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=700&q=80",
      rating: 4.7,
      bestTime: "Mar – May, Sep – Nov",
      duration: "3–5 days",
      tags: ["Souks", "Riads", "Street Food"],
      highlight: "Djemaa el-Fna at night"
    },
    {
      id: "ma2",
      name: "Sahara Desert, Merzouga",
      country: "Morocco",
      category: "Desert",
      description: "Ride a camel into the Erg Chebbi dunes, spend a night in a desert camp watching the Milky Way, and witness a blood-orange sunrise over an endless sea of sand.",
      image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=700&q=80",
      rating: 4.9,
      bestTime: "Oct – Apr",
      duration: "2–3 days",
      tags: ["Camel Trek", "Stargazing", "Dunes"],
      highlight: "Erg Chebbi dunes at sunrise"
    }
  ],

  peru: [
    {
      id: "pe1",
      name: "Machu Picchu",
      country: "Peru",
      category: "Wonder",
      description: "The Lost City of the Incas perches on a ridge above the Sacred Valley, shrouded in cloud forest. Trek the Inca Trail or take the train to Aguas Calientes — either way, the reveal is staggering.",
      image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=700&q=80",
      rating: 5.0,
      bestTime: "May – Oct",
      duration: "3–5 days",
      tags: ["Inca Trail", "UNESCO", "Hiking"],
      highlight: "Sun Gate at dawn"
    }
  ],

  india: [
    {
      id: "in1",
      name: "Taj Mahal, Agra",
      country: "India",
      category: "Monument",
      description: "The world's greatest monument to love, built by Mughal Emperor Shah Jahan for his wife. The white marble changes colour with the light — from pink at dawn to warm gold at sunset.",
      image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=700&q=80",
      rating: 4.9,
      bestTime: "Oct – Mar",
      duration: "1–2 days",
      tags: ["UNESCO", "Architecture", "History"],
      highlight: "Sunrise reflection in the pool"
    },
    {
      id: "in2",
      name: "Kerala Backwaters",
      country: "India",
      category: "Nature",
      description: "A serene network of lagoons, rivers, and canals through lush green paddy fields. A houseboat journey through Kerala's backwaters is one of the most peaceful travel experiences in the world.",
      image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=700&q=80",
      rating: 4.7,
      bestTime: "Nov – Feb",
      duration: "3–5 days",
      tags: ["Houseboats", "Nature", "Ayurveda"],
      highlight: "Alleppey houseboat cruise"
    }
  ]
};

/* ── Keyword Mappings ────────────────────────────────────── */
const keywordMap = {
  beach:    "beach",
  beaches:  "beach",
  sea:      "beach",
  ocean:    "beach",
  sand:     "beach",
  tropical: "beach",
  coast:    "beach",
  island:   "beach",
  maldives: "beach",
  temple:   "temple",
  temples:  "temple",
  shrine:   "temple",
  pagoda:   "temple",
  angkor:   "temple",
  ruins:    "temple",
  egypt:    "egypt",
  cairo:    "egypt",
  pyramids: "egypt",
  nile:     "egypt",
  luxor:    "egypt",
  japan:    "japan",
  tokyo:    "japan",
  kyoto:    "japan",
  fuji:     "japan",
  osaka:    "japan",
  italy:    "italy",
  rome:     "italy",
  amalfi:   "italy",
  venice:   "italy",
  florence: "italy",
  france:   "france",
  paris:    "france",
  provence: "france",
  iceland:  "iceland",
  aurora:   "iceland",
  "northern lights": "iceland",
  morocco:  "morocco",
  marrakech:"morocco",
  sahara:   "morocco",
  peru:     "peru",
  "machu picchu": "peru",
  inca:     "peru",
  india:    "india",
  taj:      "india",
  kerala:   "india",
  goa:      "beach"
};

/* ── DOM References ──────────────────────────────────────── */
const searchInput  = document.getElementById("searchInput");
const searchBtn    = document.getElementById("searchBtn");
const resultsSection = document.getElementById("results-section");
const resultsContainer = document.getElementById("resultsContainer");
const resultsQuerySpan = document.getElementById("resultsQuery");

/* ── Navbar Scroll Behaviour ─────────────────────────────── */
function initNavbar() {
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;

  const isHome = document.body.classList.contains("page-home");

  function updateNav() {
    if (!isHome || window.scrollY > 60) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", updateNav);
  updateNav();

  // Hamburger toggle
  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (toggle && navLinks) {
    toggle.addEventListener("click", () => {
      toggle.classList.toggle("open");
      navLinks.classList.toggle("open");
    });
  }
}

/* ── Active Nav Link ─────────────────────────────────────── */
function setActiveNav() {
  const links = document.querySelectorAll(".nav-links a");
  const page  = window.location.pathname.split("/").pop() || "index.html";
  links.forEach(link => {
    const href = link.getAttribute("href");
    if (href === page || (page === "" && href === "index.html")) {
      link.classList.add("active");
    }
  });
}

/* ── Search Logic ────────────────────────────────────────── */
function resolveQuery(raw) {
  const q = raw.trim().toLowerCase();
  if (!q) return null;
  // Check direct match first
  if (travelData[q]) return q;
  // Check keyword map
  for (const [keyword, key] of Object.entries(keywordMap)) {
    if (q.includes(keyword)) return key;
  }
  // Fuzzy: check if any travelData key is contained in query
  for (const key of Object.keys(travelData)) {
    if (q.includes(key)) return key;
  }
  return "notfound";
}

function renderStars(rating) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(empty);
}

function createCard(dest, delay = 0) {
  const card = document.createElement("div");
  card.className = "destination-card";
  card.style.animationDelay = delay + "s";
  card.innerHTML = `
    <div class="card-img-wrap">
      <img
        src="${dest.image}"
        alt="${dest.name}"
        loading="lazy"
        onerror="this.src='https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=700&q=80'"
      />
      <span class="card-badge">${dest.category}</span>
      <span class="card-rating">
        <span class="stars">${renderStars(dest.rating)}</span>
        ${dest.rating}
      </span>
    </div>
    <div class="card-body">
      <p class="card-country">📍 ${dest.country}</p>
      <h3 class="card-title">${dest.name}</h3>
      <p class="card-desc">${dest.description}</p>
      <div class="card-tags">
        ${dest.tags.map(t => `<span class="tag">${t}</span>`).join("")}
      </div>
      <div class="card-footer">
        <div class="card-info">
          <strong>Best Time:</strong> ${dest.bestTime}
          <br>
          <strong>Stay:</strong> ${dest.duration}
        </div>
        <button class="btn-explore" onclick="showHighlight('${dest.name}', '${dest.highlight}')">
          Explore →
        </button>
      </div>
    </div>
  `;
  return card;
}

function showHighlight(name, highlight) {
  alert(`✨ ${name}\n\n📌 Highlight: ${highlight}\n\nAdd this to your bucket list!`);
}

function performSearch(query) {
  if (!resultsSection || !resultsContainer) return;

  // Show section
  resultsSection.classList.add("visible");

  // Update header
  if (resultsQuerySpan) {
    resultsQuerySpan.textContent = `"${query}"`;
  }

  // Scroll to results
  setTimeout(() => {
    resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 100);

  // Show loading
  resultsContainer.innerHTML = `
    <div class="loading-wrap">
      <div class="spinner"></div>
      <p class="loading-text">Discovering destinations…</p>
    </div>
  `;

  // Simulate async (UX enhancement)
  setTimeout(() => {
    const key = resolveQuery(query);
    resultsContainer.innerHTML = "";

    if (key === "notfound" || !travelData[key]) {
      resultsContainer.innerHTML = `
        <div class="no-results">
          <div class="no-results-icon">🌍</div>
          <p>No destinations found for <em>"${query}"</em></p>
          <span>Try searching: beach, temple, Egypt, Japan, Italy, Iceland, Morocco…</span>
        </div>
      `;
      return;
    }

    const destinations = travelData[key];
    destinations.forEach((dest, i) => {
      const card = createCard(dest, i * 0.07);
      resultsContainer.appendChild(card);
    });
  }, 800);
}

function initSearch() {
  if (!searchBtn || !searchInput) return;

  searchBtn.addEventListener("click", () => {
    const q = searchInput.value.trim();
    if (q) performSearch(q);
  });

  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const q = searchInput.value.trim();
      if (q) performSearch(q);
    }
  });

  // Hint tags
  document.querySelectorAll(".hint-tag").forEach(tag => {
    tag.addEventListener("click", () => {
      const term = tag.dataset.term;
      searchInput.value = term;
      performSearch(term);
    });
  });
}

/* ── Contact Form Validation ─────────────────────────────── */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const formWrap    = document.querySelector(".contact-form-wrap");
  const successMsg  = document.getElementById("formSuccess");

  function showError(fieldId, msg) {
    const input = document.getElementById(fieldId);
    const err   = document.getElementById(fieldId + "Err");
    if (input) input.classList.add("error");
    if (err) { err.textContent = msg; err.classList.add("visible"); }
    return false;
  }

  function clearError(fieldId) {
    const input = document.getElementById(fieldId);
    const err   = document.getElementById(fieldId + "Err");
    if (input) input.classList.remove("error");
    if (err) err.classList.remove("visible");
  }

  // Live clear errors on input
  ["name", "email", "subject", "message"].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("input", () => clearError(id));
      el.addEventListener("change", () => clearError(id));
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const name    = document.getElementById("name");
    const email   = document.getElementById("email");
    const subject = document.getElementById("subject");
    const message = document.getElementById("message");

    // Validate name
    if (!name || name.value.trim().length < 2) {
      showError("name", "Please enter your full name (at least 2 characters).");
      valid = false;
    }

    // Validate email
    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRx.test(email.value.trim())) {
      showError("email", "Please enter a valid email address.");
      valid = false;
    }

    // Validate subject (optional field, skip if not present)
    if (subject && !subject.value) {
      showError("subject", "Please select a subject.");
      valid = false;
    }

    // Validate message
    if (!message || message.value.trim().length < 10) {
      showError("message", "Your message must be at least 10 characters.");
      valid = false;
    }

    if (!valid) return;

    // Simulate submission
    const btn = form.querySelector(".submit-btn");
    btn.disabled = true;
    btn.innerHTML = `<span class="spinner" style="width:18px;height:18px;border-width:2px;border-color:rgba(255,255,255,0.3);border-top-color:#fff"></span> Sending…`;

    setTimeout(() => {
      form.style.display = "none";
      if (successMsg) successMsg.classList.add("visible");
    }, 1500);
  });
}

/* ── Scroll Animations ───────────────────────────────────── */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

  document.querySelectorAll(
    ".feat-card, .stat-item, .cat-card, .value-card, .team-card, .contact-item"
  ).forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });
}

/* ── Counter Animation ───────────────────────────────────── */
function initCounters() {
  const counters = document.querySelectorAll(".stat-num[data-count]");
  if (!counters.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.dataset.count);
        const suffix = el.dataset.suffix || "";
        let current  = 0;
        const step   = Math.ceil(target / 60);
        const timer  = setInterval(() => {
          current = Math.min(current + step, target);
          el.textContent = current.toLocaleString() + suffix;
          if (current >= target) clearInterval(timer);
        }, 22);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => obs.observe(c));
}

/* ── Category Cards (Home) ───────────────────────────────── */
function initCategoryCards() {
  document.querySelectorAll(".cat-card[data-search]").forEach(card => {
    card.addEventListener("click", () => {
      const term = card.dataset.search;
      if (searchInput) {
        searchInput.value = term;
        performSearch(term);
      } else {
        // Redirect to home with query
        window.location.href = `index.html?q=${encodeURIComponent(term)}`;
      }
    });
  });
}

/* ── Handle URL Query Param ──────────────────────────────── */
function handleURLQuery() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get("q");
  if (q && searchInput) {
    searchInput.value = q;
    performSearch(q);
  }
}

/* ── Init All ────────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  setActiveNav();
  initSearch();
  initContactForm();
  initScrollAnimations();
  initCounters();
  initCategoryCards();
  handleURLQuery();
});
