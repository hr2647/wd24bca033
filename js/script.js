/* ============================================
   INKSPIRE - Where Stories Come Alive
   Main JavaScript File
   ============================================ */

// ============================================
// Book Data Store
// ============================================
const booksData = [
  {
    id: 1,
    title: "The Midnight Library",
    author: "Matt Haig",
    genre: "Fiction",
    rating: 4.5,
    cover: "images/midnight-library.png",
    snippet: "Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived.",
    fullReview: `"The Midnight Library" by Matt Haig is a beautifully crafted novel that explores the concept of regret and the choices we make in life. The story follows Nora Seed, who finds herself in a mystical library between life and death, where she gets to experience alternate versions of her life based on different decisions she could have made.\n\nMatt Haig writes with a gentle, compassionate voice that makes the philosophical questions at the heart of this book feel both profound and accessible. Each alternate life Nora visits is richly imagined, from being a glaciologist in the Arctic to an Olympic swimmer to a rock star.\n\nWhat makes this book truly special is how it transforms from what seems like a simple \"what if\" premise into a deep meditation on depression, gratitude, and the beauty of imperfect lives. Haig doesn't shy away from the darkness of Nora's mental state, but he also doesn't wallow in it.\n\nThe writing is warm, wise, and ultimately uplifting without being saccharine. By the end, readers will likely find themselves reconsidering their own regrets and appreciating the messy, unpredictable beauty of the lives they're actually living.\n\nThis is a book that reminds us that every life contains multitudes, and that sometimes the best life we can live is the one we already have.`,
    favorite: false
  },
  {
    id: 2,
    title: "The Notebook",
    author: "Nicholas Sparks",
    genre: "Romance",
    rating: 4,
    cover: "images/the-notebook.png",
    snippet: "A timeless tale of love and devotion that will stay with you long after you've turned the last page. A beautifully told story of enduring romance.",
    fullReview: `"The Notebook" by Nicholas Sparks is the quintessential love story that has captured hearts around the world. Set in the rural beauty of eastern North Carolina, the novel tells the story of Noah Calhoun and Allie Nelson, two young lovers separated by war and social expectations.\n\nSparks writes with an emotional honesty that cuts straight to the heart. The dual timeline — following the young lovers and then revisiting them in old age — creates a powerful narrative structure that elevates the story beyond a simple romance.\n\nWhat sets "The Notebook" apart from other love stories is its unflinching look at the realities of growing old together. The present-day scenes, where an elderly man reads from a notebook to a woman suffering from Alzheimer's disease, are heartbreaking and beautiful in equal measure.\n\nThe prose is simple but effective, allowing the emotional weight of the story to carry itself without overwrought descriptions. Every scene feels genuine and lived-in, from the summer boat rides to the quiet moments of recognition in a nursing home.\n\nThis is not just a book about falling in love — it's about staying in love, about the kind of devotion that transcends memory and time. It will make you believe in the power of love to endure all things.`,
    favorite: false
  },
  {
    id: 3,
    title: "Atomic Habits",
    author: "James Clear",
    genre: "Self-help",
    rating: 5,
    cover: "images/atomic-habits.png",
    snippet: "An easy and proven way to build good habits and break bad ones. Packed with practical strategies that teach you how to make small changes with remarkable results.",
    fullReview: `"Atomic Habits" by James Clear is one of the most practical and accessible books on behavior change ever written. Clear distills complex research from psychology, neuroscience, and biology into a simple framework that anyone can use to improve their daily habits.\n\nThe core idea is elegantly simple: habits are the compound interest of self-improvement. Getting 1% better every day may seem insignificant, but over the course of a year, those tiny improvements add up to remarkable transformation.\n\nClear's four laws of behavior change — Make it Obvious, Make it Attractive, Make it Easy, and Make it Satisfying — provide a clear roadmap for building good habits and breaking bad ones. Each law is supported by real-world examples and scientific research.\n\nWhat makes this book stand out is its emphasis on identity-based habits. Instead of focusing on outcomes, Clear argues that we should focus on becoming the type of person we want to be. This subtle shift in perspective is genuinely transformative.\n\nThe book is filled with practical strategies: habit stacking, environment design, the two-minute rule, and many more. These aren't abstract theories — they're actionable techniques you can implement immediately.\n\nWhether you're trying to build a writing habit, exercise more, or break free from phone addiction, "Atomic Habits" provides the blueprint for lasting change.`,
    favorite: false
  },
  {
    id: 4,
    title: "The Silent Patient",
    author: "Alex Michaelides",
    genre: "Mystery",
    rating: 4,
    cover: "images/silent-patient.png",
    snippet: "A shocking psychological thriller of a woman's act of violence against her husband — and of the therapist obsessed with uncovering her motive.",
    fullReview: `"The Silent Patient" by Alex Michaelides is a gripping psychological thriller that keeps you guessing until its jaw-dropping final pages. The story centers on Alicia Berenson, a famous painter who shoots her husband five times in the face and then never speaks another word.\n\nTheo Faber, a criminal psychotherapist, becomes obsessed with uncovering Alicia's motive. He takes a position at the secure forensic unit where she is held, determined to get her to talk and unravel the mystery of why she murdered the man she apparently loved.\n\nMichaelides constructs his narrative with the precision of a master watchmaker. Every detail, every conversation, every seemingly throwaway line serves a purpose. The dual perspectives — Theo's first-person narration and excerpts from Alicia's diary — create a mounting sense of unease that builds throughout the book.\n\nThe atmosphere is thick with tension. The Grove, where Alicia is held, feels claustrophobic and menacing. The other patients and staff members add layers of complexity and suspicion to an already intricate puzzle.\n\nThe twist at the end is genuinely shocking — not because it comes out of nowhere, but because Michaelides has been hiding the truth in plain sight all along. On a second reading, the clues are obvious, which is the mark of a truly well-crafted mystery.\n\nThis is a debut novel that reads like the work of a seasoned thriller writer. It's smart, unsettling, and utterly unputdownable.`,
    favorite: false
  },
  {
    id: 5,
    title: "The Alchemist",
    author: "Paulo Coelho",
    genre: "Fiction",
    rating: 4.5,
    cover: "images/the-alchemist.png",
    snippet: "A magical fable about following your dreams, listening to your heart, and reading the omens strewn along life's path. A timeless philosophical journey.",
    fullReview: `"The Alchemist" by Paulo Coelho is more than just a novel — it's a spiritual fable that speaks to the dreamer in everyone. The story follows Santiago, a young Andalusian shepherd boy who dreams of discovering a treasure hidden near the Egyptian pyramids.\n\nCoelho's prose has a deceptive simplicity that belies the depth of his message. Every sentence seems to contain a universe of meaning. The journey Santiago undertakes is both literal and metaphorical, representing the universal pursuit of one's Personal Legend.\n\nThe characters Santiago meets along the way — the King of Salem, the Englishman, Fatima, and the Alchemist himself — each represent different aspects of the spiritual journey. Their wisdom is presented in parables and aphorisms that have become famous in their own right.\n\nWhat makes "The Alchemist" enduringly powerful is its central message: that the universe conspires to help those who follow their dreams. This might sound naive, but Coelho presents it with such conviction that even the most cynical readers find themselves moved.\n\nThe desert setting is evocatively rendered, becoming a character itself — vast, dangerous, and full of hidden beauty. The alchemical metaphor that runs through the book adds a layer of mystical richness that elevates the story beyond simple self-help wisdom.\n\nThis is a book that should be read at different stages of life, as its meaning deepens and shifts with the reader's own experience.`,
    favorite: false
  },
  {
    id: 6,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    genre: "Romance",
    rating: 5,
    cover: "images/pride-prejudice.png",
    snippet: "One of the most universally loved novels in English literature. A witty and warm story of love, class, and understanding in Regency-era England.",
    fullReview: `"Pride and Prejudice" by Jane Austen is, quite simply, one of the greatest novels in the English language. Written over two hundred years ago, it remains as fresh, witty, and relevant as the day it was published.\n\nThe story of Elizabeth Bennet and Mr. Darcy's unlikely romance is a masterclass in character development. Austen crafts two protagonists who are both deeply flawed and deeply appealing, then sets them on a collision course that is by turns hilarious, frustrating, and deeply moving.\n\nAusten's wit is razor-sharp. Her opening line — \"It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife\" — sets the tone for a novel that is both a love story and a biting social commentary.\n\nThe supporting cast is equally memorable. Mrs. Bennet's nerves, Mr. Collins's obsequiousness, Lady Catherine de Bourgh's imperious condescension — each character is drawn with economy and precision, creating a world that feels both specific and universal.\n\nWhat elevates "Pride and Prejudice" above other romances is its insistence that love must be founded on mutual respect and genuine understanding. Elizabeth and Darcy don't simply fall in love — they grow into people capable of loving well, shedding their pride and prejudice in the process.\n\nThis is a novel that rewards multiple readings. Each time through, you notice new layers of irony, new depths of characterization, new reasons to marvel at Austen's genius.`,
    favorite: false
  },
  {
    id: 7,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    genre: "Fiction",
    rating: 4,
    cover: "images/great-gatsby.png",
    snippet: "A masterpiece of American literature capturing the decadence and idealism of the Jazz Age. A tale of wealth, love, and the American Dream.",
    fullReview: `"The Great Gatsby" by F. Scott Fitzgerald is arguably the definitive novel of the American experience. Set in the summer of 1922, it captures the Jazz Age in all its glittering excess and underlying emptiness.\n\nThe story is narrated by Nick Carraway, who moves to West Egg, Long Island, and becomes neighbor to the mysterious Jay Gatsby — a man who throws extravagant parties in pursuit of a dream that is at once deeply personal and quintessentially American.\n\nFitzgerald's prose is often cited as some of the most beautiful in American literature, and for good reason. His sentences are carefully sculpted, each word chosen for maximum effect. The famous description of the green light at the end of Daisy's dock has become one of literature's most enduring symbols.\n\nBeneath the surface glamour, Fitzgerald reveals the hollowness at the center of the American Dream. Gatsby's obsession with Daisy Buchanan is both romantic and tragic — a monument to the human capacity for hope and self-delusion.\n\nThe novel's brevity is one of its greatest strengths. At barely 180 pages, every scene, every character, every image serves the whole. There is no wasted word, no unnecessary subplot.\n\nReading "The Great Gatsby" today, one is struck by how little has changed. The gap between rich and poor, the corruption of idealism by money, the allure and emptiness of the high life — these themes resonate as powerfully now as they did a century ago.`,
    favorite: false
  },
  {
    id: 8,
    title: "Educated",
    author: "Tara Westover",
    genre: "Self-help",
    rating: 4.5,
    cover: "images/educated.png",
    snippet: "A remarkable memoir about a young woman who leaves her survivalist family and goes on to earn a PhD from Cambridge University. Inspiring and unforgettable.",
    fullReview: `"Educated" by Tara Westover is a memoir that reads like fiction — except that every astonishing detail is true. Born to survivalist parents in the mountains of Idaho, Tara never set foot in a classroom until she was seventeen. She went on to earn a PhD from Cambridge University.\n\nWestover writes with extraordinary clarity about an extraordinary life. Her childhood was marked by isolation, untreated injuries, and a father whose paranoia grew increasingly dangerous. Yet she presents her family not as villains but as complex, often loving people trapped in their own beliefs.\n\nThe transformation Tara undergoes — from a girl who has never heard of the Holocaust to a scholar studying at some of the world's finest universities — is breathtaking. But Westover is honest about the cost of this transformation. Education didn't simply expand her world; it also alienated her from the family she loved.\n\nThe writing is precise and evocative. Westover has an eye for the telling detail — the way light hits a mountain, the sound of metal being scrapped, the feel of opening a textbook for the first time. These details ground even the most dramatic scenes in physical reality.\n\nWhat makes "Educated" truly remarkable is its meditation on the nature of knowledge itself. What does it mean to be educated? Is it about facts and credentials, or about the ability to think critically about your own life and the world around you?\n\nThis is a book about family, resilience, and the transformative power of learning. It will stay with you long after you've turned the final page.`,
    favorite: false
  }
];

// ============================================
// Favorites Management (Local Storage)
// ============================================
function loadFavorites() {
  const saved = localStorage.getItem('inkspire-favorites');
  if (saved) {
    const favIds = JSON.parse(saved);
    booksData.forEach(book => {
      book.favorite = favIds.includes(book.id);
    });
  }
}

function saveFavorites() {
  const favIds = booksData.filter(b => b.favorite).map(b => b.id);
  localStorage.setItem('inkspire-favorites', JSON.stringify(favIds));
}

function toggleFavorite(bookId) {
  const book = booksData.find(b => b.id === bookId);
  if (book) {
    book.favorite = !book.favorite;
    saveFavorites();
  }
  return book ? book.favorite : false;
}

// ============================================
// Star Rating HTML Generator
// ============================================
function generateStarRating(rating, interactive = false, bookId = null) {
  let html = `<div class="star-rating ${interactive ? '' : 'star-rating-display'}" ${bookId ? `data-book-id="${bookId}"` : ''}>`;
  for (let i = 1; i <= 5; i++) {
    let starClass = '';
    if (i <= Math.floor(rating)) {
      starClass = 'filled';
    } else if (i === Math.ceil(rating) && rating % 1 !== 0) {
      starClass = 'half-filled';
    }
    html += `<i class="fa-solid fa-star star ${starClass}" data-value="${i}" ${interactive ? `onclick="setRating(${bookId}, ${i})"` : ''}></i>`;
  }
  html += `</div>`;
  return html;
}

// Set rating for interactive stars
function setRating(bookId, value) {
  const book = booksData.find(b => b.id === bookId);
  if (book) {
    book.rating = value;
    // Re-render visible stars for this book
    const starContainers = document.querySelectorAll(`.star-rating[data-book-id="${bookId}"]`);
    starContainers.forEach(container => {
      const stars = container.querySelectorAll('.star');
      stars.forEach((star, index) => {
        star.classList.remove('filled', 'half-filled');
        if (index < value) {
          star.classList.add('filled');
        }
      });
    });
  }
}

// ============================================
// Navbar Scroll Effect
// ============================================
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// ============================================
// Scroll Fade-in Animation Observer
// ============================================
function initScrollAnimations() {
  const fadeElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');

  if (fadeElements.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Only animate once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  fadeElements.forEach(el => observer.observe(el));
}

// ============================================
// Back to Top Button
// ============================================
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ============================================
// Books Page: Render & Filter Logic
// ============================================
function initBooksPage() {
  const booksGrid = document.getElementById('booksGrid');
  if (!booksGrid) return; // Not on books page

  loadFavorites();
  renderBooks(booksData);

  // Search functionality
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      filterAndSort();
    });
  }

  // Genre filter buttons
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterAndSort();
    });
  });

  // Sort functionality
  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      filterAndSort();
    });
  }
}

function filterAndSort() {
  const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || '';
  const activeGenre = document.querySelector('.filter-btn.active')?.dataset.genre || 'all';
  const sortBy = document.getElementById('sortSelect')?.value || 'default';

  let filtered = booksData.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm) ||
                          book.author.toLowerCase().includes(searchTerm);
    const matchesGenre = activeGenre === 'all' || book.genre === activeGenre;
    return matchesSearch && matchesGenre;
  });

  // Sort
  switch (sortBy) {
    case 'rating-high':
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    case 'rating-low':
      filtered.sort((a, b) => a.rating - b.rating);
      break;
    case 'title-az':
      filtered.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'title-za':
      filtered.sort((a, b) => b.title.localeCompare(a.title));
      break;
  }

  renderBooks(filtered);
}

function renderBooks(books) {
  const booksGrid = document.getElementById('booksGrid');
  if (!booksGrid) return;

  if (books.length === 0) {
    booksGrid.innerHTML = `
      <div class="col-12 no-results">
        <i class="fa-solid fa-book-open"></i>
        <h4>No books found</h4>
        <p>Try adjusting your search or filters</p>
      </div>
    `;
    return;
  }

  booksGrid.innerHTML = books.map((book, index) => `
    <div class="col-lg-3 col-md-4 col-sm-6 mb-4 fade-in delay-${(index % 4) + 1}">
      <div class="book-card">
        <div class="card-img-wrapper">
          <img src="${book.cover}" alt="${book.title}" loading="lazy">
          <span class="genre-badge">${book.genre}</span>
          <button class="fav-btn ${book.favorite ? 'active' : ''}" onclick="handleFavorite(${book.id}, this)" title="Add to favorites">
            <i class="fa-${book.favorite ? 'solid' : 'regular'} fa-heart"></i>
          </button>
        </div>
        <div class="card-body">
          <h5 class="card-title">${book.title}</h5>
          <p class="card-author"><i class="fa-solid fa-feather-pointed me-1"></i>${book.author}</p>
          <p class="card-text">${book.snippet.substring(0, 100)}...</p>
          <div class="card-footer-custom">
            ${generateStarRating(book.rating, true, book.id)}
            <a href="review.html?id=${book.id}" class="btn btn-sm btn-outline-custom">Read More</a>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  // Re-initialize scroll animations for newly rendered cards
  initScrollAnimations();
}

// Handle favorite toggle from book cards
function handleFavorite(bookId, btn) {
  const isFav = toggleFavorite(bookId);
  btn.classList.toggle('active', isFav);
  const icon = btn.querySelector('i');
  icon.className = `fa-${isFav ? 'solid' : 'regular'} fa-heart`;
}

// ============================================
// Home Page: Featured Books
// ============================================
function initHomePage() {
  const featuredGrid = document.getElementById('featuredBooks');
  if (!featuredGrid) return;

  loadFavorites();

  // Show top 4 rated books as featured
  const featured = [...booksData].sort((a, b) => b.rating - a.rating).slice(0, 4);

  featuredGrid.innerHTML = featured.map((book, index) => `
    <div class="col-lg-3 col-md-6 mb-4 fade-in delay-${index + 1}">
      <div class="book-card">
        <div class="card-img-wrapper">
          <img src="${book.cover}" alt="${book.title}" loading="lazy">
          <span class="genre-badge">${book.genre}</span>
          <button class="fav-btn ${book.favorite ? 'active' : ''}" onclick="handleFavorite(${book.id}, this)" title="Add to favorites">
            <i class="fa-${book.favorite ? 'solid' : 'regular'} fa-heart"></i>
          </button>
        </div>
        <div class="card-body">
          <h5 class="card-title">${book.title}</h5>
          <p class="card-author"><i class="fa-solid fa-feather-pointed me-1"></i>${book.author}</p>
          <p class="card-text">${book.snippet.substring(0, 90)}...</p>
          <div class="card-footer-custom">
            ${generateStarRating(book.rating)}
            <a href="review.html?id=${book.id}" class="btn btn-sm btn-outline-custom">Read More</a>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  // Re-initialize scroll animations for dynamically rendered cards
  initScrollAnimations();
}

// ============================================
// Review Page: Load Book Details
// ============================================
function initReviewPage() {
  const reviewContainer = document.getElementById('reviewContainer');
  if (!reviewContainer) return;

  // Get book ID from URL
  const urlParams = new URLSearchParams(window.location.search);
  const bookId = parseInt(urlParams.get('id'));

  if (!bookId) {
    reviewContainer.innerHTML = `
      <div class="text-center py-5">
        <i class="fa-solid fa-book-open fa-3x text-gold mb-3"></i>
        <h3>No book selected</h3>
        <p class="text-muted">Please select a book from our collection.</p>
        <a href="books.html" class="btn btn-primary-custom mt-2">Browse Books</a>
      </div>
    `;
    return;
  }

  loadFavorites();
  const book = booksData.find(b => b.id === bookId);

  if (!book) {
    reviewContainer.innerHTML = `
      <div class="text-center py-5">
        <i class="fa-solid fa-triangle-exclamation fa-3x text-gold mb-3"></i>
        <h3>Book not found</h3>
        <p class="text-muted">The requested book could not be found.</p>
        <a href="books.html" class="btn btn-primary-custom mt-2">Browse Books</a>
      </div>
    `;
    return;
  }

  // Update page title
  document.title = `${book.title} — Inkspire Review`;

  // Render review
  reviewContainer.innerHTML = `
    <!-- Review Hero -->
    <section class="review-hero">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-md-4 text-center fade-in-left">
            <img src="${book.cover}" alt="${book.title}" class="review-cover">
          </div>
          <div class="col-md-8 fade-in-right">
            <span class="genre-badge d-inline-block mb-3" style="background: rgba(92,64,51,0.85); color: white; padding: 6px 18px; border-radius: 50px; font-size: 0.8rem;">${book.genre}</span>
            <h1 style="font-family: var(--font-heading); font-size: 2.8rem; color: var(--dark-brown);">${book.title}</h1>
            <p style="font-size: 1.1rem; color: var(--text-light); margin-bottom: 1rem;">by ${book.author}</p>
            <div class="star-rating star-rating-lg star-rating-display mb-3">
              ${generateStarRatingHTML(book.rating)}
            </div>
            <div class="review-meta">
              <div class="review-meta-item">
                <i class="fa-solid fa-star"></i>
                <span>${book.rating} / 5 Rating</span>
              </div>
              <div class="review-meta-item">
                <i class="fa-solid fa-bookmark"></i>
                <span>${book.genre}</span>
              </div>
              <div class="review-meta-item">
                <i class="fa-solid fa-pen-fancy"></i>
                <span>${book.author}</span>
              </div>
            </div>
            <button class="btn ${book.favorite ? 'btn-gold' : 'btn-outline-custom'}" onclick="toggleReviewFavorite(${book.id}, this)">
              <i class="fa-${book.favorite ? 'solid' : 'regular'} fa-heart me-1"></i>
              ${book.favorite ? 'Favorited' : 'Add to Favorites'}
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Review Content -->
    <section class="review-content">
      <div class="container">
        <div class="row">
          <div class="col-lg-8 fade-in">
            <h2 style="font-family: var(--font-heading); color: var(--dark-brown); margin-bottom: 1.5rem;">Our Review</h2>
            <div class="review-text-wrapper review-collapsed" id="reviewText">
              <div class="review-text">
                ${book.fullReview.split('\n\n').map(p => `<p>${p}</p>`).join('')}
              </div>
            </div>
            <button class="expand-btn mt-2" id="expandBtn" onclick="toggleReviewExpand()">
              <i class="fa-solid fa-chevron-down me-1"></i> Read Full Review
            </button>
          </div>
          <div class="col-lg-4 fade-in delay-2">
            <!-- Author Box -->
            <div class="author-box mb-4">
              <h5 style="font-family: var(--font-heading); color: var(--dark-brown); margin-bottom: 1rem;">
                <i class="fa-solid fa-pen-fancy text-gold me-2"></i>About the Author
              </h5>
              <h6 style="color: var(--dark-brown);">${book.author}</h6>
              <p style="font-size: 0.9rem; color: var(--text-medium);">
                ${getAuthorBio(book.author)}
              </p>
            </div>
            <!-- Similar Books -->
            <div class="author-box">
              <h5 style="font-family: var(--font-heading); color: var(--dark-brown); margin-bottom: 1rem;">
                <i class="fa-solid fa-book text-gold me-2"></i>You Might Also Like
              </h5>
              ${getSimilarBooks(book).map(sb => `
                <a href="review.html?id=${sb.id}" class="d-flex align-items-center gap-3 mb-3 text-decoration-none" style="padding: 0.5rem; border-radius: 8px; transition: background 0.2s;" onmouseover="this.style.background='var(--cream)'" onmouseout="this.style.background='transparent'">
                  <img src="${sb.cover}" alt="${sb.title}" style="width: 50px; height: 70px; object-fit: cover; border-radius: 6px;">
                  <div>
                    <h6 style="font-size: 0.9rem; color: var(--dark-brown); margin-bottom: 2px;">${sb.title}</h6>
                    <small style="color: var(--text-light);">${sb.author}</small>
                  </div>
                </a>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  // Initialize scroll animations for review page
  initScrollAnimations();
}

// Generate star HTML directly (no wrapper)
function generateStarRatingHTML(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    let starClass = '';
    if (i <= Math.floor(rating)) {
      starClass = 'filled';
    } else if (i === Math.ceil(rating) && rating % 1 !== 0) {
      starClass = 'half-filled';
    }
    html += `<i class="fa-solid fa-star star ${starClass}"></i>`;
  }
  return html;
}

// Get author bio
function getAuthorBio(author) {
  const bios = {
    "Matt Haig": "Matt Haig is a British author known for his novels and non-fiction works on mental health. His books have been translated into over 40 languages.",
    "Nicholas Sparks": "Nicholas Sparks is one of the world's most beloved storytellers, with over 100 million copies of his books sold worldwide.",
    "James Clear": "James Clear is an author and speaker focused on habits, decision-making, and continuous improvement. His work has appeared in the New York Times and Time magazine.",
    "Alex Michaelides": "Alex Michaelides is a British-Cypriot author and screenwriter. The Silent Patient was his debut novel and became an instant bestseller.",
    "Paulo Coelho": "Paulo Coelho is a Brazilian lyricist and novelist, best known for The Alchemist. He has sold over 225 million copies worldwide.",
    "Jane Austen": "Jane Austen was an English novelist known primarily for her six major novels, which interpret and critique the British landed gentry at the end of the 18th century.",
    "F. Scott Fitzgerald": "F. Scott Fitzgerald was an American novelist, essayist, and short story writer, widely regarded as one of the greatest American writers of the 20th century.",
    "Tara Westover": "Tara Westover is an American author and historian. She earned her PhD from Cambridge University after having no formal education until age 17."
  };
  return bios[author] || "A celebrated author with numerous published works.";
}

// Get similar books (same genre, excluding current)
function getSimilarBooks(currentBook) {
  const similar = booksData.filter(b => b.id !== currentBook.id && b.genre === currentBook.genre);
  if (similar.length < 2) {
    // Add some from other genres
    const others = booksData.filter(b => b.id !== currentBook.id && b.genre !== currentBook.genre);
    return [...similar, ...others].slice(0, 3);
  }
  return similar.slice(0, 3);
}

// Toggle review expand/collapse
function toggleReviewExpand() {
  const reviewText = document.getElementById('reviewText');
  const expandBtn = document.getElementById('expandBtn');
  if (!reviewText || !expandBtn) return;

  if (reviewText.classList.contains('review-collapsed')) {
    reviewText.classList.remove('review-collapsed');
    reviewText.classList.add('review-expanded');
    expandBtn.innerHTML = '<i class="fa-solid fa-chevron-up me-1"></i> Show Less';
  } else {
    reviewText.classList.remove('review-expanded');
    reviewText.classList.add('review-collapsed');
    expandBtn.innerHTML = '<i class="fa-solid fa-chevron-down me-1"></i> Read Full Review';
    // Scroll back to review section
    reviewText.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// Toggle favorite on review page
function toggleReviewFavorite(bookId, btn) {
  const isFav = toggleFavorite(bookId);
  btn.classList.toggle('btn-gold', isFav);
  btn.classList.toggle('btn-outline-custom', !isFav);
  const icon = btn.querySelector('i');
  icon.className = `fa-${isFav ? 'solid' : 'regular'} fa-heart me-1`;
  btn.innerHTML = `<i class="fa-${isFav ? 'solid' : 'regular'} fa-heart me-1"></i> ${isFav ? 'Favorited' : 'Add to Favorites'}`;
}

// ============================================
// Contact Form Validation
// ============================================
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('contactName');
    const email = document.getElementById('contactEmail');
    const message = document.getElementById('contactMessage');
    let isValid = true;

    // Reset previous validation states
    [name, email, message].forEach(field => {
      field.classList.remove('is-invalid', 'is-valid');
    });

    // Validate Name
    if (!name.value.trim() || name.value.trim().length < 2) {
      name.classList.add('is-invalid');
      isValid = false;
    } else {
      name.classList.add('is-valid');
    }

    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailRegex.test(email.value.trim())) {
      email.classList.add('is-invalid');
      isValid = false;
    } else {
      email.classList.add('is-valid');
    }

    // Validate Message
    if (!message.value.trim() || message.value.trim().length < 10) {
      message.classList.add('is-invalid');
      isValid = false;
    } else {
      message.classList.add('is-valid');
    }

    // If valid, show success
    if (isValid) {
      showToast('Message sent successfully! We\'ll get back to you soon. 📚');
      form.reset();
      [name, email, message].forEach(field => {
        field.classList.remove('is-valid');
      });
    }
  });
}

// ============================================
// Toast Notification
// ============================================
function showToast(message) {
  // Remove existing toast
  const existingToast = document.querySelector('.success-toast');
  if (existingToast) existingToast.remove();

  const toast = document.createElement('div');
  toast.className = 'success-toast';
  toast.innerHTML = `<i class="fa-solid fa-circle-check me-2"></i>${message}`;
  document.body.appendChild(toast);

  // Trigger animation
  setTimeout(() => toast.classList.add('show'), 100);

  // Remove after 4 seconds
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 500);
  }, 4000);
}

// ============================================
// Initialize Everything on DOM Ready
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  initScrollAnimations();
  initBackToTop();
  initHomePage();
  initBooksPage();
  initReviewPage();
  initContactForm();

  // Set active nav link based on current page
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
});
