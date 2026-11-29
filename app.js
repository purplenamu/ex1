// ==========================================================================
// Busan Compass - Frontend Logic (Pure Vanilla JavaScript)
// No build tool or web server needed. Runs directly via file://
// ==========================================================================

// State management
let currentLang = localStorage.getItem('busan_lang') || 'en';
let currentCategory = 'all';
let currentDistrict = 'all';
let searchQuery = '';
let savedPlaceIds = JSON.parse(localStorage.getItem('busan_saved_places') || '[]');

// DOM Elements
const placesGrid = document.getElementById('places-grid');
const spotsCount = document.getElementById('spots-count');
const noResults = document.getElementById('no-results');
const searchInput = document.getElementById('place-search');
const clearSearchBtn = document.getElementById('clear-search');
const savedBadge = document.getElementById('saved-count-badge');
const bookmarkBtn = document.getElementById('bookmark-btn');

// Initialize App on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  initLanguage();
  initEventListeners();
  renderPlaces();
  renderMiniPhrases();
  updateSavedBadge();
});

// --------------------------------------------------------------------------
// Multi-language support
// --------------------------------------------------------------------------
function initLanguage() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });
  applyLanguage(currentLang);
}

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('busan_lang', lang);

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  applyLanguage(lang);
  renderPlaces();
}

function applyLanguage(lang) {
  const i18n = BUSAN_DATA.i18n[lang] || BUSAN_DATA.i18n.en;

  // Header and Hero
  document.getElementById('hero-badge').textContent = i18n.hero_badge;
  document.getElementById('hero-title').textContent = i18n.hero_title;
  document.getElementById('hero-desc').textContent = i18n.hero_desc;
  searchInput.placeholder = i18n.search_placeholder;

  // Dynamic i18n tags
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (i18n[key]) {
      el.textContent = i18n[key];
    }
  });
}

// --------------------------------------------------------------------------
// Event Listeners
// --------------------------------------------------------------------------
function initEventListeners() {
  // Language button clicks
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setLanguage(btn.dataset.lang);
    });
  });

  // Category filter tabs
  document.querySelectorAll('.category-tabs .tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.category-tabs .tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.dataset.category;
      renderPlaces();
    });
  });

  // District / Zone filter chips
  document.querySelectorAll('#zone-chips .chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('#zone-chips .chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      currentDistrict = chip.dataset.district;
      renderPlaces();
    });
  });

  // Search Input Handler
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    clearSearchBtn.style.display = searchQuery ? 'block' : 'none';
    renderPlaces();
  });

  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchQuery = '';
    clearSearchBtn.style.display = 'none';
    renderPlaces();
  });

  // Bookmark / Saved button click
  bookmarkBtn.addEventListener('click', () => {
    openSavedModal();
  });

  // Close modals on backdrop click
  document.querySelectorAll('.modal-backdrop').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.style.display = 'none';
      }
    });
  });

  // Close modal on ESC key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop').forEach(modal => {
        modal.style.display = 'none';
      });
    }
  });
}

// --------------------------------------------------------------------------
// Places Rendering & Filtering
// --------------------------------------------------------------------------
function renderPlaces() {
  const filtered = BUSAN_DATA.places.filter(place => {
    // Category match
    const categoryMatch = currentCategory === 'all' || place.category === currentCategory;
    
    // District match
    const districtMatch = currentDistrict === 'all' || place.district === currentDistrict;

    // Search query match across names, description, and metro
    let searchMatch = true;
    if (searchQuery) {
      const nameEn = (place.name.en || '').toLowerCase();
      const nameKo = (place.name.ko || '').toLowerCase();
      const descEn = (place.description.en || '').toLowerCase();
      const metro = (place.metro || '').toLowerCase();
      const district = (place.district || '').toLowerCase();

      searchMatch = nameEn.includes(searchQuery) ||
                    nameKo.includes(searchQuery) ||
                    descEn.includes(searchQuery) ||
                    metro.includes(searchQuery) ||
                    district.includes(searchQuery);
    }

    return categoryMatch && districtMatch && searchMatch;
  });

  spotsCount.textContent = `(${filtered.length})`;

  if (filtered.length === 0) {
    placesGrid.innerHTML = '';
    noResults.style.display = 'block';
    return;
  }

  noResults.style.display = 'none';

  const i18n = BUSAN_DATA.i18n[currentLang] || BUSAN_DATA.i18n.en;

  placesGrid.innerHTML = filtered.map(place => {
    const isSaved = savedPlaceIds.includes(place.id);
    const placeName = place.name[currentLang] || place.name.en;
    const placeDesc = place.description[currentLang] || place.description.en;

    return `
      <div class="place-card" onclick="openDetailModal('${place.id}')">
        <div class="card-img-wrapper">
          <img src="${place.image}" alt="${placeName}" class="card-img" loading="lazy">
          <div class="card-badges">
            <span class="tag-badge">${place.district}</span>
          </div>
          <button class="card-fav-btn ${isSaved ? 'active' : ''}" 
                  onclick="event.stopPropagation(); toggleSavePlace('${place.id}')"
                  title="Bookmark Spot">
            <i class="fa-${isSaved ? 'solid' : 'regular'} fa-heart"></i>
          </button>
        </div>

        <div class="card-body">
          <div class="card-title-row">
            <h3 class="place-name">${placeName}</h3>
            <span class="place-name-ko">${place.name.ko}</span>
          </div>
          <p class="place-desc">${placeDesc}</p>

          <div class="card-meta-chips">
            <div class="meta-row">
              <i class="fa-solid fa-train-subway"></i>
              <span>${place.metro}</span>
            </div>
            <div class="meta-row">
              <i class="fa-solid fa-clock"></i>
              <span>${place.hours}</span>
            </div>
          </div>

          <div class="card-actions">
            <button class="btn-card-detail" onclick="event.stopPropagation(); openDetailModal('${place.id}')">
              <i class="fa-solid fa-circle-info"></i> ${i18n.view_details}
            </button>
            <a href="${place.naverMapUrl}" target="_blank" rel="noopener" class="btn-card-map" onclick="event.stopPropagation()">
              <i class="fa-solid fa-diamond-turn-right"></i> ${i18n.open_map}
            </a>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// --------------------------------------------------------------------------
// Detail Modal
// --------------------------------------------------------------------------
function openDetailModal(placeId) {
  const place = BUSAN_DATA.places.find(p => p.id === placeId);
  if (!place) return;

  const i18n = BUSAN_DATA.i18n[currentLang] || BUSAN_DATA.i18n.en;
  const placeName = place.name[currentLang] || place.name.en;
  const placeDesc = place.description[currentLang] || place.description.en;
  const foreignerTip = place.foreignerTip[currentLang] || place.foreignerTip.en;
  const isSaved = savedPlaceIds.includes(place.id);

  const modalBody = document.getElementById('modal-body-content');
  modalBody.innerHTML = `
    <img src="${place.image}" alt="${placeName}" class="modal-cover-img">
    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem;">
      <div>
        <h2 style="font-size: 1.6rem; font-weight: 800; color: #0f172a;">${placeName}</h2>
        <span style="font-size: 1.1rem; color: #0284c7; font-weight: 600;">${place.name.ko}</span>
      </div>
      <button class="card-fav-btn ${isSaved ? 'active' : ''}" style="position: static;" onclick="toggleSavePlace('${place.id}'); openDetailModal('${place.id}');">
        <i class="fa-${isSaved ? 'solid' : 'regular'} fa-heart"></i>
      </button>
    </div>

    <p style="color: #475569; font-size: 0.95rem; margin-bottom: 1.25rem;">${placeDesc}</p>

    <!-- Meta Grid -->
    <div class="modal-meta-grid">
      <div class="modal-meta-item">
        <i class="fa-solid fa-train-subway"></i>
        <div>
          <strong>${i18n.metro_station}</strong>
          <span>${place.metro}</span>
        </div>
      </div>
      <div class="modal-meta-item">
        <i class="fa-solid fa-clock"></i>
        <div>
          <strong>${i18n.hours_title}</strong>
          <span>${place.hours}</span>
        </div>
      </div>
      <div class="modal-meta-item">
        <i class="fa-solid fa-ticket"></i>
        <div>
          <strong>${i18n.admission_title}</strong>
          <span>${place.admission}</span>
        </div>
      </div>
    </div>

    <!-- Foreigner Insider Tip Box -->
    <div class="foreigner-tip-box">
      <h4><i class="fa-solid fa-lightbulb"></i> ${i18n.foreigner_tips_title}</h4>
      <p>${foreignerTip}</p>
    </div>

    <!-- Taxi Flashcard Box -->
    <div class="taxi-card-box">
      <h4><i class="fa-solid fa-taxi"></i> ${i18n.taxi_card_title}</h4>
      <p>Show this screen to your taxi driver or listen to the Korean TTS voice:</p>
      <div class="taxi-korean-card">
        <span class="taxi-korean-text">${place.taxiCard}</span>
        <button class="btn-speak-taxi" onclick="speakKorean('${place.taxiCard.replace(/'/g, "\\'")}')">
          <i class="fa-solid fa-volume-high"></i> Pronounce
        </button>
      </div>
    </div>

    <!-- Actions -->
    <div class="modal-nav-actions">
      <a href="${place.naverMapUrl}" target="_blank" rel="noopener" class="btn-naver-full">
        <i class="fa-solid fa-map-location-dot"></i> Open in Naver Map for Step-by-Step Directions
      </a>
    </div>
  `;

  document.getElementById('detail-modal').style.display = 'flex';
}

function closeModal(modalId) {
  document.getElementById(modalId).style.display = 'none';
}

// --------------------------------------------------------------------------
// Bookmark / Saved Places Management
// --------------------------------------------------------------------------
function toggleSavePlace(placeId) {
  if (savedPlaceIds.includes(placeId)) {
    savedPlaceIds = savedPlaceIds.filter(id => id !== placeId);
  } else {
    savedPlaceIds.push(placeId);
  }

  localStorage.setItem('busan_saved_places', JSON.stringify(savedPlaceIds));
  updateSavedBadge();
  renderPlaces();
}

function updateSavedBadge() {
  savedBadge.textContent = savedPlaceIds.length;
}

function openSavedModal() {
  const container = document.getElementById('saved-places-list');
  const i18n = BUSAN_DATA.i18n[currentLang] || BUSAN_DATA.i18n.en;

  if (savedPlaceIds.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 2rem 1rem; color: #64748b;">
        <i class="fa-regular fa-heart" style="font-size: 2.5rem; color: #cbd5e1; margin-bottom: 0.75rem;"></i>
        <p>${i18n.no_saved_places}</p>
      </div>
    `;
  } else {
    const savedPlaces = BUSAN_DATA.places.filter(p => savedPlaceIds.includes(p.id));
    container.innerHTML = savedPlaces.map(place => {
      const placeName = place.name[currentLang] || place.name.en;
      return `
        <div class="saved-item-row">
          <img src="${place.image}" alt="${placeName}" class="saved-thumb">
          <div class="saved-info" onclick="closeModal('saved-modal'); openDetailModal('${place.id}')" style="cursor: pointer;">
            <div class="saved-title">${placeName}</div>
            <div class="saved-sub">${place.name.ko} • ${place.district}</div>
          </div>
          <button class="saved-del-btn" onclick="toggleSavePlace('${place.id}'); openSavedModal();" title="Remove">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      `;
    }).join('');
  }

  document.getElementById('saved-modal').style.display = 'flex';
}

// --------------------------------------------------------------------------
// Speech Synthesis (Audio Pronunciation for Taxi & Phrases)
// --------------------------------------------------------------------------
function speakKorean(text) {
  if (!('speechSynthesis' in window)) {
    alert("Audio speech synthesis is not supported on your browser.");
    return;
  }

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const cleanText = text.split('(')[0].trim(); // Extract only Korean characters before parenthesis
  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = 'ko-KR';
  utterance.rate = 0.85; // Slightly slower for clear foreigner comprehension
  window.speechSynthesis.speak(utterance);
}

// --------------------------------------------------------------------------
// Phrases & Toolkit Modals
// --------------------------------------------------------------------------
function renderMiniPhrases() {
  const miniContainer = document.getElementById('mini-phrase-list');
  const miniList = BUSAN_DATA.phrases.slice(0, 3);

  miniContainer.innerHTML = miniList.map(item => `
    <div class="phrase-item-mini">
      <div>
        <strong>${item.korean}</strong>
        <span style="color: #64748b; font-size: 0.75rem; margin-left: 6px;">(${item.phonetic})</span>
      </div>
      <button class="phrase-speak-btn" onclick="speakKorean('${item.korean}')" title="Listen Pronunciation">
        <i class="fa-solid fa-volume-high"></i>
      </button>
    </div>
  `).join('');
}

let currentPhraseCategory = 'all';

function openPhraseModal() {
  renderPhraseTable();

  // Attach category filter listeners
  document.querySelectorAll('.phrase-cat-btn').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('.phrase-cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentPhraseCategory = btn.dataset.pcat;
      renderPhraseTable();
    };
  });

  document.getElementById('phrase-modal').style.display = 'flex';
}

function renderPhraseTable() {
  const table = document.getElementById('phrase-table');
  const filtered = BUSAN_DATA.phrases.filter(p => {
    return currentPhraseCategory === 'all' || p.category === currentPhraseCategory;
  });

  table.innerHTML = filtered.map(item => {
    const translatedMeaning = currentLang === 'ja' ? item.ja :
                              currentLang === 'zh' ? item.zh :
                              item.english;

    return `
      <div class="phrase-row">
        <div class="phrase-texts">
          <div class="phrase-kr">${item.korean}</div>
          <div class="phrase-pronun"><i class="fa-solid fa-ear-listen" style="font-size: 0.75rem;"></i> ${item.phonetic}</div>
          <div class="phrase-meaning">${translatedMeaning}</div>
        </div>
        <button class="phrase-action-btn" onclick="speakKorean('${item.korean}')" title="Listen">
          <i class="fa-solid fa-volume-high"></i>
        </button>
      </div>
    `;
  }).join('');
}

function openTransitModal() {
  document.getElementById('transit-modal').style.display = 'flex';
}
