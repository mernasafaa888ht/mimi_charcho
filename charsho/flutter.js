document.addEventListener('DOMContentLoaded', () => {
  // 1. Category Filter Logic
  const filterButtons = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      // Update active button state
      filterButtons.forEach((btn) => {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
      });
      button.classList.add('active');
      button.setAttribute('aria-selected', 'true');

      const selectedCategory = button.dataset.filter;

      // Filter product cards
      productCards.forEach((card) => {
        const cardCategory = card.dataset.category;
        const shouldShow =
          selectedCategory === 'all' || cardCategory === selectedCategory;

        card.classList.toggle('is-hidden', !shouldShow);
      });
    });
  });

  // 2. Lightbox Preview Logic
  const lightbox = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const closeLightbox = document.getElementById('closeLightbox');
  const inquireSimilarBtn = document.getElementById('inquireSimilarBtn');
  const orderNotes = document.getElementById('orderNotes');

  productCards.forEach((card) => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      const title = card.querySelector('.product-title').textContent;

      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxTitle.textContent = title;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  const hideModal = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  };

  closeLightbox.addEventListener('click', hideModal);

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      hideModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox.classList.contains('open')) {
      hideModal();
    }
  });

  // Pre-fill custom order form when clicking "Ask About a Similar Piece"
  inquireSimilarBtn.addEventListener('click', () => {
    const selectedPiece = lightboxTitle.textContent;
    orderNotes.value = `Hi MiMi! I would love to ask about a custom piece inspired by "${selectedPiece}".`;
    hideModal();
  });

  // 3. Custom Order Form Submission Feedback
  const customOrderForm = document.getElementById('customOrderForm');
  const formFeedback = document.getElementById('formFeedback');

  customOrderForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const clientName = document.getElementById('clientName').value.trim();

    formFeedback.textContent = `Thank you, ${clientName}! Your custom crochet inquiry has been received.`;
    customOrderForm.reset();
  });
});