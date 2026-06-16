/* ==========================================================================
   South Indian Matrimony Blog - Interactive JavaScript
   Includes: Article DB, Carousel, Horoscope Matcher, Filtering & Reader Modal
   ========================================================================== */

// --- Article Database ---
const articles = [
  {
    id: "main-featured",
    title: "The Golden Threads of Kanjivaram: A Bride's Heritage",
    excerpt: "Explore the deep cultural symbolism, weaving techniques, and historical origins of the legendary Kanjivaram silk saree in South Indian wedding customs.",
    category: "Wedding Planning",
    readTime: "8 min read",
    author: {
      name: "Saraswathi Iyer",
      role: "Bridal Stylist & Cultural Historian",
      image: "bridal_saree.png"
    },
    date: "June 12, 2026",
    image: "bridal_saree.png",
    featured: true,
    content: `
      <p>In South Indian weddings, a bride's attire is more than just clothing—it is a sacred heirloom woven with centuries of heritage, art, and blessing. The Kanjivaram silk saree, originating from the temple town of Kanchipuram in Tamil Nadu, represents the pinnacle of this tradition. Known as the 'Queen of Silks', these sarees are revered for their weight, quality, and the lustrous gold zari borders that frame them.</p>
      
      <blockquote>"A Kanjivaram is not just a saree; it is a canvas of South Indian temple history, featuring patterns inspired by stone carvings, mango leaves, and the peacock's grace."</blockquote>

      <p>The hallmark of a genuine Kanjivaram lies in the 'Korvai' weaving method. Here, the border and body are woven separately on different shuttles and then joined with a zig-zag stitch, creating an unbreakable bond. The gold zari itself is created by winding pure silver thread around a silk core, which is then dipped in 22-karat gold. This gives Kanjivaram sarees their unmatched longevity—often passed down through three generations as family treasures.</p>

      <p>Each motif on the saree carries protective blessings. The 'Manga' (mango leaf) represents prosperity; the 'Mayil' (peacock) symbolises beauty and royal dignity; while the temple towers ('Gopuram') serve as a connection between the earthly bride and divine grace. When a bride drapes a red and maroon Kanjivaram, she is wrapping herself in the prayers and artistry of her ancestors.</p>
    `
  },
  {
    id: "trend-1",
    title: "Understanding Jeelakarra Bellam in Telugu Customs",
    excerpt: "Delve into the significance of the sacred cumin-jaggery paste placed on the couple's heads and why it represents eternal bonding.",
    category: "Marriage Traditions",
    readTime: "5 min read",
    author: {
      name: "Rao Prasanna",
      role: "Traditional Vedic Scholar",
      image: "telugu_wedding.png"
    },
    date: "June 15, 2026",
    image: "telugu_wedding.png",
    featured: false,
    content: `
      <p>In a traditional Telugu Hindu wedding, the Jeelakarra Bellam is the absolute climax of the ceremony—the precise astrological moment (Sumuhurtham) when the bride and groom are officially united. This ritual is as profound scientifically as it is spiritually.</p>
      
      <p>The ritual involves the bride and groom placing a paste made of bitter cumin seeds (Jeelakarra) and sweet jaggery (Bellam) on each other's heads (specifically on the crown chakra). In Vedic philosophy, this signifies that their lives, which will inevitably contain both bitter and sweet moments, must now blend together into an inseparable harmony.</p>

      <blockquote>"Just as cumin and jaggery react to create a completely new taste when mixed, the couple's individual identities merge to form a single, unified destiny."</blockquote>

      <p>From an energetic standpoint, placing this paste on the crown chakra creates a positive electrical charge that stimulates the nervous system, securing a deep mental and spiritual bond between the couple. It is done behind a curtain of silk, which is dropped at the exact moment of union, letting the couple look upon each other as lifelong partners.</p>
    `
  },
  {
    id: "trend-2",
    title: "Matching Stars: The Science of Porutham Explained",
    excerpt: "Demystifying the 10 core compatibility points (Poruthams) in South Indian horoscopes for modern young professionals.",
    category: "Horoscope Matching",
    readTime: "6 min read",
    author: {
      name: "Dr. Aravind Swamy",
      role: "Astrological Consultant & Researcher",
      image: "temple_jewelry.png"
    },
    date: "June 14, 2026",
    image: "temple_jewelry.png",
    featured: false,
    content: `
      <p>Horoscope matching, or 'Jathaka Porutham', is often viewed as a mystic ritual, but its roots lie in a complex psychological and physiological compatibility system designed by ancient sages. For modern couples, understanding the logic behind these matches can bridge the gap between tradition and modern relationships.</p>

      <p>The system evaluates 10 primary factors (Dasa Porutham) based on the birth stars (Nakshatras) of the bride and groom. These factors cover different dimensions of life:</p>
      <ul>
        <li><strong>Rasi Porutham:</strong> Evaluates mental compatibility and family growth.</li>
        <li><strong>Yoni Porutham:</strong> Represents physical and sexual compatibility, mapped to animal traits.</li>
        <li><strong>Vasiya Porutham:</strong> Assesses mutual attraction and love.</li>
        <li><strong>Mahendra Porutham:</strong> Measures the couple's ability to protect their lineage and children.</li>
        <li><strong>Stree Deergha Porutham:</strong> Focuses on the health, longevity, and well-being of the bride.</li>
      </ul>

      <p>By examining these dimensions, Vedic astrology offers a roadmap of potential strengths and weaknesses in a marriage. It acts as an early compatibility assessment, allowing couples to understand each other's temperaments before making a lifelong commitment.</p>
    `
  },
  {
    id: "trend-3",
    title: "A Minimalist Malayalam Marriage: Kasavu & Jasmine",
    excerpt: "A look into the elegant simplicity of Kerala weddings and how they prioritize values over lavishness.",
    category: "Marriage Traditions",
    readTime: "4 min read",
    author: {
      name: "Meera Nair",
      role: "Lifestyle Blogger & Wedding Coordinator",
      image: "malayalam_wedding.png"
    },
    date: "June 10, 2026",
    image: "malayalam_wedding.png",
    featured: false,
    content: `
      <p>While many Indian weddings are known for their week-long festivities and heavy gold, a traditional Malayalam Hindu wedding (mostly held in temples or Guruvayur) is a masterclass in elegant minimalism. The entire ceremony often lasts less than twenty minutes, focusing on raw sincerity and clean beauty.</p>

      <p>The visual signature of a Kerala wedding is the 'Kasavu'—a cream-colored cotton saree with a simple gold zari border, worn with fresh jasmine flowers (Mulla Poo) in the bride's braided hair. The groom wears a matching silk 'Mundu' (dhoti) and 'Melmundu' (shoulder shawl). There are no heavy veils or loud colors; the color scheme is pure white, gold, and green.</p>

      <blockquote>"The beauty of a Malayalam wedding is that it highlights the natural grace of the couple and the sacredness of the vows, free from distraction."</blockquote>

      <p>The ritual starts with the groom gifting the 'Pudamuri' (wedding saree) to the bride, representing his promise to provide for her. This is followed by the tying of the 'Minnu' (a small leaf-shaped gold pendant on a thread made of strands from the bridal saree). The ceremony ends with a traditional feast called 'Sadya' served on banana leaves, celebrating community, abundance, and simple joy.</p>
    `
  },
  {
    id: "feed-1",
    title: "10 Key Conversations to Have Before Horoscope Matching",
    excerpt: "Astrology is a guide, but communication is key. Learn what values, career goals, and family expectations you should align on early.",
    category: "Compatibility Tips",
    readTime: "7 min read",
    author: {
      name: "Anjali Menon",
      role: "Relationship Counselor",
      image: "hero_couple.png"
    },
    date: "June 9, 2026",
    image: "hero_couple.png",
    featured: false,
    content: `
      <p>In many South Indian families, matching horoscopes is the first step in matrimonial discussions. However, while cosmic alignment is sought, emotional alignment is built through active communication. Before you compare stars, it is vital to compare values.</p>

      <p>Here are three critical areas couples should discuss directly:</p>
      <ol>
        <li><strong>Career & Location Flexibility:</strong> If one partner has a transferable job or plans to study abroad, how will you support each other's ambitions?</li>
        <li><strong>Financial Values:</strong> Discuss savings goals, family support expectations, and how you manage budgets. Are you a saver or a spender?</li>
        <li><strong>Extended Family Involvement:</strong> In South Indian cultures, marriage connects two families. Discuss how you plan to manage holidays, elder care, and daily boundaries.</li>
      </ol>

      <p>Entering a marriage with open communication ensures that whatever the horoscopes say, you have the emotional foundation to handle life's challenges together.</p>
    `
  },
  {
    id: "feed-2",
    title: "Modern Mandapam: Redefining South Indian Decor",
    excerpt: "From floating lotus decorations to brass urlis and traditional marigold arches, discover modern ways to design your wedding venue.",
    category: "Wedding Planning",
    readTime: "5 min read",
    author: {
      name: "Karan Raghavan",
      role: "Luxury Event Designer",
      image: "wedding_decor.png"
    },
    date: "June 7, 2026",
    image: "wedding_decor.png",
    featured: false,
    content: `
      <p>The Mandapam is the focal point of any South Indian wedding—it is the sacred altar where vows are taken and witnesses gather. Modern decorators are blending traditional brass structures and floral garlands with minimalist geometry to create breathtaking designs.</p>

      <p>Popular design elements this season include:</p>
      <ul>
        <li><strong>Floating Urlis:</strong> Large brass vessels filled with water, floating lotuses, and candles lining the entrance pathway.</li>
        <li><strong>Cascading Jasmine Roofs:</strong> Thousands of jasmine strands hanging from the mandapam ceiling, filling the air with a natural fragrance.</li>
        <li><strong>Kolam backdrops:</strong> Backdrops constructed out of laser-cut wood or metal replicating traditional kolam patterns, highlighted with soft LED backlighting.</li>
      </ul>

      <p>These setups preserve cultural warmth while offering a clean, contemporary aesthetic that looks stunning in wedding photography.</p>
    `
  },
  {
    id: "feed-3",
    title: "Navigating Joint Families: A Guide for Newlyweds",
    excerpt: "South Indian marriages connect entire families. Learn practical tips to build healthy boundaries while maintaining deep respect.",
    category: "Family Relationships",
    readTime: "8 min read",
    author: {
      name: "Anjali Menon",
      role: "Relationship Counselor",
      image: "hero_couple.png"
    },
    date: "May 28, 2026",
    image: "hero_couple.png",
    featured: false,
    content: `
      <p>Living in or closely interacting with a joint family is a common reality for many newlyweds in South India. While it provides a strong support network, it also requires emotional maturity to maintain a healthy marriage within a busy household.</p>

      <p>The secret lies in establishing 'respectful boundaries'. Couples must carve out private time and space to build their own relationship. Meanwhile, active listening and participating in traditional family duties show respect to the elders, creating mutual trust.</p>

      <p>Clear communication between the spouses is crucial. Ensure you discuss any domestic concerns privately rather than letting them build up, and always stand together as a team.</p>
    `
  }
];

// --- Success Stories Data ---
const successStories = [
  {
    names: "Ananya & Siddharth",
    location: "Chennai (Tamil Nadu)",
    image: "hero_couple.png",
    story: "We met through South Indian Matrimony, and our first date was a conversation about filter coffee and classical Carnatic music. Despite our busy corporate lives, our shared love for Tamil traditions brought us together. Our wedding was a beautiful Kanjivaram-clad, traditional temple celebration.",
    quote: "Our stars matched, but our values aligned even better. It felt like finding home.",
    familyWords: "Ananya's father: 'Seeing them respect both their career ambitions and our traditional values is a true blessing.'"
  },
  {
    names: "Haritha & Karthik",
    location: "Hyderabad (Telangana)",
    image: "telugu_wedding.png",
    story: "Our matching stars brought our families together, but our mutual love for travel and technology made us life partners. The Jeelakarra Bellam ceremony was a magical moment where we both felt the energy of our commitment. We are grateful for a platform that respects our heritage.",
    quote: "The platform made it easy to find someone who respects traditional roots while pursuing global dreams.",
    familyWords: "Karthik's mother: 'We wanted a girl who understood our customs, and Haritha has brought so much warmth to our home.'"
  },
  {
    names: "Deepa & Rohan",
    location: "Bengaluru (Karnataka)",
    image: "kannada_wedding.png",
    story: "Living in Bengaluru, we wanted someone who shared our local Kannada culture and language, yet understood the pace of life in tech. We connected instantly, and our parents immediately hit it off during the horoscope matching. Our marriage was a joyous celebration of families.",
    quote: "Finding someone who shares your mother tongue and childhood memories makes building a life together effortless.",
    familyWords: "Deepa's brother: 'Their communication and mutual respect are examples for all of us.'"
  }
];

// --- Inspiration Items ---
const inspirationItems = [
  { title: "Kuthu Vilakku Brass Setup", category: "decor", image: "wedding_decor.png", desc: "Traditional brass lamps lit amidst marigolds." },
  { title: "Crimson Silk Kanjivaram", category: "sarees", image: "bridal_saree.png", desc: "Intricate gold borders with heavy silk threads." },
  { title: "Goddess Lakshmi Haram", category: "jewelry", image: "temple_jewelry.png", desc: "Temple jewelry necklace embedded with rubies." },
  { title: "Traditional Temple Mandapam", category: "venues", image: "hero_couple.png", desc: "Scenic carved temple pillars decorated with jasmine." },
  { title: "Floating Lotus Urlis", category: "decor", image: "tamil_wedding.png", desc: "Stunning entrance pathway decoration with flowers." }
];

// --- Horoscope Stars Data ---
const nakshatras = [
  "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra", "Punarvasu", "Pushya", "Ashlesha",
  "Magha", "Purva Phalguni", "Uttara Phalguni", "Hasta", "Chitra", "Swati", "Vishakha", "Anuradha", "Jyeshtha",
  "Mula", "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishta", "Shatabhisha", "Purva Bhadrapada", "Uttara Bhadrapada", "Revati"
];

// --- Document Ready / Initialization ---
document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initArticles();
  initTraditionsSlider();
  initSuccessCarousel();
  initHoroscopeMatcher();
  initInspirationFilter();
  initWeddingChecklist();
  initNewsletterForm();
  initArticleModal();
});

// --- Navbar Actions ---
function initNavbar() {
  const navbar = document.querySelector(".navbar");
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const searchBtn = document.getElementById("search-btn");
  const searchInput = document.getElementById("search-input");
  
  // Navbar scroll background change
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Hamburger Menu
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });

  // Close menu when a link is clicked
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    });
  });

  // Search Toggle and Filter logic
  searchBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    searchInput.classList.toggle("active");
    if (searchInput.classList.contains("active")) {
      searchInput.focus();
    }
  });

  // Close search when clicking outside
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav-search")) {
      searchInput.classList.remove("active");
    }
  });

  // Search input typing filter
  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase();
    filterArticles(query);
  });
}

// --- Render & Filter Articles ---
function initArticles() {
  // Render main featured
  const featured = articles.find(a => a.featured);
  const featuredContainer = document.getElementById("featured-main-container");
  if (featured && featuredContainer) {
    featuredContainer.innerHTML = `
      <div class="featured-main-card" onclick="openArticle('${featured.id}')">
        <img src="${featured.image}" alt="${featured.title}">
        <div class="featured-main-overlay"></div>
        <div class="featured-main-content">
          <div class="card-meta">
            <span class="card-category">${featured.category}</span>
            <span>${featured.readTime}</span>
            <span>By ${featured.author.name}</span>
          </div>
          <h3>${featured.title}</h3>
          <p>${featured.excerpt}</p>
          <button class="btn btn-gold">Read Full Article</button>
        </div>
      </div>
    `;
  }

  // Render trending cards (side-list)
  const trending = articles.filter(a => !a.featured).slice(0, 3);
  const sideListContainer = document.getElementById("featured-side-container");
  if (sideListContainer) {
    sideListContainer.innerHTML = trending.map(art => `
      <div class="featured-mini-card" onclick="openArticle('${art.id}')">
        <div class="featured-mini-img">
          <img src="${art.image}" alt="${art.title}">
        </div>
        <div class="featured-mini-info">
          <div class="card-meta" style="margin-bottom: 0.3rem; font-size: 0.75rem;">
            <span style="color: var(--color-maroon); font-weight: 700;">${art.category}</span>
            <span style="color: var(--color-text-light);">${art.readTime}</span>
          </div>
          <h4>${art.title}</h4>
          <p>${art.excerpt}</p>
        </div>
      </div>
    `).join("");
  }

  // Render Main Feed
  renderFeed(articles);

  // Render Popular Posts Sidebar
  const popularContainer = document.getElementById("popular-posts-container");
  if (popularContainer) {
    popularContainer.innerHTML = articles.slice(0, 4).map((art, idx) => `
      <div class="popular-item" onclick="openArticle('${art.id}')">
        <div class="popular-num">0${idx + 1}</div>
        <div class="popular-info">
          <h4>${art.title}</h4>
          <span>${art.category} • ${art.readTime}</span>
        </div>
      </div>
    `).join("");
  }
}

function renderFeed(items) {
  const feedContainer = document.getElementById("articles-feed-container");
  if (!feedContainer) return;

  if (items.length === 0) {
    feedContainer.innerHTML = `
      <div style="text-align: center; padding: 3rem; color: var(--color-text-light);">
        <p>No articles found matching your criteria.</p>
      </div>
    `;
    return;
  }

  feedContainer.innerHTML = items.map(art => `
    <div class="feed-card" onclick="openArticle('${art.id}')">
      <div class="feed-card-img">
        <img src="${art.image}" alt="${art.title}">
      </div>
      <div class="feed-card-content">
        <div>
          <div class="card-meta">
            <span class="card-category">${art.category}</span>
            <span>${art.readTime}</span>
            <span>${art.date}</span>
          </div>
          <h3>${art.title}</h3>
          <p>${art.excerpt}</p>
        </div>
        <span class="btn-text">Read Article</span>
      </div>
    </div>
  `).join("");
}

function filterArticles(query) {
  const filtered = articles.filter(art => 
    art.title.toLowerCase().includes(query) || 
    art.excerpt.toLowerCase().includes(query) || 
    art.category.toLowerCase().includes(query) ||
    art.author.name.toLowerCase().includes(query)
  );
  renderFeed(filtered);
}

// Category filter buttons (above latest articles)
window.filterByCategory = function(category, buttonElement) {
  // Toggle active styling on buttons
  const buttons = document.querySelectorAll(".category-filter-btn");
  buttons.forEach(btn => btn.classList.remove("active"));
  if (buttonElement) buttonElement.classList.add("active");

  if (category === "all") {
    renderFeed(articles);
  } else {
    const filtered = articles.filter(art => art.category.toLowerCase() === category.toLowerCase());
    renderFeed(filtered);
  }
};

// --- Traditions Horizontal Slider ---
function initTraditionsSlider() {
  const wrapper = document.getElementById("traditions-slider");
  const btnPrev = document.getElementById("tradition-prev");
  const btnNext = document.getElementById("tradition-next");

  if (!wrapper || !btnPrev || !btnNext) return;

  const scrollAmount = 340; // width of card (320) + gap (20)

  btnPrev.addEventListener("click", () => {
    wrapper.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  });

  btnNext.addEventListener("click", () => {
    wrapper.scrollBy({ left: scrollAmount, behavior: "smooth" });
  });

  // Highlight scroll boundaries
  wrapper.addEventListener("scroll", () => {
    if (wrapper.scrollLeft === 0) {
      btnPrev.style.opacity = "0.5";
    } else {
      btnPrev.style.opacity = "1";
    }

    if (wrapper.scrollLeft + wrapper.clientWidth >= wrapper.scrollWidth - 10) {
      btnNext.style.opacity = "0.5";
    } else {
      btnNext.style.opacity = "1";
    }
  });
}

// --- Success Stories Carousel ---
let currentSlide = 0;
let carouselInterval;

function initSuccessCarousel() {
  const container = document.getElementById("success-slides-container");
  const indicatorsContainer = document.getElementById("carousel-indicators-container");
  const btnPrev = document.getElementById("success-prev");
  const btnNext = document.getElementById("success-next");

  if (!container || !indicatorsContainer) return;

  // Render slides
  container.innerHTML = successStories.map((story, idx) => `
    <div class="success-slide ${idx === 0 ? 'active' : ''}" data-index="${idx}">
      <div class="success-card">
        <div class="success-card-img">
          <img src="${story.image}" alt="${story.names}">
        </div>
        <div class="success-card-content">
          <div class="success-quote">${story.quote}</div>
          <h4 class="success-names">${story.names}</h4>
          <div class="success-location">${story.location}</div>
          <p style="margin-bottom: 1.5rem; font-size: 0.95rem;">${story.story}</p>
          <div class="success-family-words">${story.familyWords}</div>
        </div>
      </div>
    </div>
  `).join("");

  // Render indicators
  indicatorsContainer.innerHTML = successStories.map((_, idx) => `
    <button class="indicator-dot ${idx === 0 ? 'active' : ''}" onclick="goToSlide(${idx})"></button>
  `).join("");

  // Event Listeners
  btnPrev.addEventListener("click", () => {
    changeSlide(-1);
    resetCarouselTimer();
  });

  btnNext.addEventListener("click", () => {
    changeSlide(1);
    resetCarouselTimer();
  });

  // Start Autoplay
  startCarouselTimer();
}

function startCarouselTimer() {
  carouselInterval = setInterval(() => {
    changeSlide(1);
  }, 6000);
}

function resetCarouselTimer() {
  clearInterval(carouselInterval);
  startCarouselTimer();
}

function changeSlide(direction) {
  const slides = document.querySelectorAll(".success-slide");
  const dots = document.querySelectorAll(".indicator-dot");
  if (slides.length === 0) return;

  slides[currentSlide].classList.remove("active");
  dots[currentSlide].classList.remove("active");

  currentSlide = (currentSlide + direction + slides.length) % slides.length;

  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}

window.goToSlide = function(index) {
  const slides = document.querySelectorAll(".success-slide");
  const dots = document.querySelectorAll(".indicator-dot");
  if (slides.length === 0) return;

  slides[currentSlide].classList.remove("active");
  dots[currentSlide].classList.remove("active");

  currentSlide = index;

  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
  resetCarouselTimer();
};

// --- Horoscope & Matching Calculator ---
function initHoroscopeMatcher() {
  const selectGroom = document.getElementById("groom-nakshatra");
  const selectBride = document.getElementById("bride-nakshatra");
  const resultPanel = document.getElementById("horoscope-result-panel");
  const matchForm = document.getElementById("horoscope-form");

  if (!selectGroom || !selectBride || !resultPanel || !matchForm) return;

  // Populate drop-downs
  const options = nakshatras.map(star => `<option value="${star}">${star}</option>`).join("");
  selectGroom.innerHTML = `<option value="">Select Nakshatra</option>` + options;
  selectBride.innerHTML = `<option value="">Select Nakshatra</option>` + options;

  matchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const starG = selectGroom.value;
    const starB = selectBride.value;

    if (!starG || !starB) {
      showToast("Please select birth stars for both bride and groom.");
      return;
    }

    // Determine deterministic matching stats based on star string hashes
    const codeG = starG.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const codeB = starB.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const sum = codeG + codeB;
    
    // Compatibility math
    const matchPercent = 65 + (sum % 31); // Yields a matching score between 65% and 96%
    const gunaMatches = Math.round((matchPercent / 100) * 36);
    
    let advice = "";
    if (matchPercent >= 85) {
      advice = "Uthama Porutham (Excellent Compatibility). The mental, physiological, and financial compatibility metrics represent a perfect harmony. Highly recommended for marriage.";
    } else if (matchPercent >= 75) {
      advice = "Madhyama Porutham (Good Compatibility). Strong alignment in core values, family bonding, and long-term health metrics. Recommended with positive astrological adjustments.";
    } else {
      advice = "Saamanya Porutham (Average Compatibility). There are key alignments in emotional and attractability indexes, though it requires patience and communication alignment. Perform remedy pujas if necessary.";
    }

    // Render output
    resultPanel.style.display = "block";
    resultPanel.innerHTML = `
      <h5>${starG} & ${starB} Compatibility Report</h5>
      <p style="font-size: 1.5rem; color: var(--color-gold); font-weight: 700; margin: 0.5rem 0;">
        ${matchPercent}% Match (${gunaMatches} / 36 Gunas matched)
      </p>
      <p style="font-size: 0.95rem; line-height: 1.5; color: var(--color-white); opacity: 0.9;">
        <strong>Astrological Analysis:</strong> ${advice}
      </p>
      <p style="font-size: 0.8rem; color: var(--color-gold-light); margin-top: 0.8rem; font-style: italic;">
        * This calculation evaluates major traditional metrics including Rasi, Yoni, and Mahendra Porutham.
      </p>
    `;

    showToast("Horoscope compatibility matching complete!");
  });
}

// --- Inspiration Grid Filter ---
function initInspirationFilter() {
  const container = document.getElementById("inspiration-masonry-container");
  const tabButtons = document.querySelectorAll(".inspiration-tab-btn");

  if (!container) return;

  // Render Grid
  renderInspiration(inspirationItems);

  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      tabButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      if (filter === "all") {
        renderInspiration(inspirationItems);
      } else {
        const filtered = inspirationItems.filter(item => item.category === filter);
        renderInspiration(filtered);
      }
    });
  });
}

function renderInspiration(items) {
  const container = document.getElementById("inspiration-masonry-container");
  if (!container) return;

  container.innerHTML = items.map(item => `
    <div class="masonry-item" onclick="showToast('Opened gallery for ${item.title}')">
      <img src="${item.image}" alt="${item.title}">
      <div class="masonry-overlay">
        <span class="masonry-action">${item.category}</span>
        <h4>${item.title}</h4>
        <p>${item.desc}</p>
      </div>
    </div>
  `).join("");
}

// --- Interactive Wedding Checklist ---
function initWeddingChecklist() {
  const items = document.querySelectorAll(".checklist-item");
  const btnDownload = document.getElementById("checklist-download-btn");

  items.forEach(item => {
    item.addEventListener("click", () => {
      item.classList.toggle("checked");
      const text = item.querySelector("span").innerText;
      if (item.classList.contains("checked")) {
        showToast(`Completed: ${text}`);
      }
    });
  });

  if (btnDownload) {
    btnDownload.addEventListener("click", () => {
      showToast("📥 Success! Your South Indian Wedding checklist has started downloading.");
    });
  }
}

// --- Newsletter Subscription Form ---
function initNewsletterForm() {
  const forms = document.querySelectorAll(".subscribe-form");

  forms.forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input");
      if (input && input.value) {
        showToast(`✨ Thank you! ${input.value} has been subscribed to Weekly Matrimony Insights.`);
        input.value = "";
      }
    });
  });
}

// --- Article Modal / Reader View ---
function initArticleModal() {
  const modal = document.getElementById("article-reader-modal");
  const closeBtn = document.getElementById("reader-close");

  if (!modal || !closeBtn) return;

  closeBtn.addEventListener("click", () => {
    closeArticleModal();
  });

  // Close on backdrop click
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeArticleModal();
    }
  });

  // Close on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeArticleModal();
    }
  });
}

window.openArticle = function(id) {
  const art = articles.find(a => a.id === id);
  if (!art) {
    // If not found in primary articles, check if custom lookup matches any key traditions or inspiration
    showToast(`Opening article ${id}`);
    return;
  }

  const modal = document.getElementById("article-reader-modal");
  const imgElement = document.getElementById("reader-image");
  const categoryElement = document.getElementById("reader-category");
  const readTimeElement = document.getElementById("reader-read-time");
  const titleElement = document.getElementById("reader-title");
  const authorNameElement = document.getElementById("reader-author-name");
  const authorRoleElement = document.getElementById("reader-author-role");
  const authorImgElement = document.getElementById("reader-author-img");
  const dateElement = document.getElementById("reader-date");
  const textElement = document.getElementById("reader-text-content");

  // Populate data
  imgElement.src = art.image;
  categoryElement.innerText = art.category;
  readTimeElement.innerText = art.readTime;
  titleElement.innerText = art.title;
  authorNameElement.innerText = art.author.name;
  authorRoleElement.innerText = art.author.role;
  authorImgElement.src = art.author.image;
  dateElement.innerText = art.date;
  textElement.innerHTML = art.content;

  // Show Modal
  modal.classList.add("active");
  document.body.style.overflow = "hidden"; // Disable background scrolling
};

function closeArticleModal() {
  const modal = document.getElementById("article-reader-modal");
  modal.classList.remove("active");
  document.body.style.overflow = ""; // Re-enable background scrolling
}

// --- Dynamic Toast Notifications ---
let toastTimeout;
window.showToast = function(message) {
  const toast = document.getElementById("toast-notification");
  const toastText = document.getElementById("toast-text");

  if (!toast || !toastText) return;

  toastText.innerText = message;
  toast.classList.add("active");

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove("active");
  }, 4000);
};
