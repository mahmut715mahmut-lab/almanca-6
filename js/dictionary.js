// Sözlük & Flaş Kart Modülü (Interactive Dictionary & Flashcards)

class GermanDictionary {
  constructor() {
    this.currentList = [...VOCABULARY_DATA];
    this.currentFilterUnit = 0;
    this.currentFilterCategory = 'all';
    this.searchTerm = '';
    this.viewMode = 'list'; // 'list' or 'flashcards'

    // Flashcard state
    this.flashcards = [];
    this.flashcardIndex = 0;
    this.knownCount = 0;
    this.reviewCount = 0;
  }

  init() {
    this.renderCategoryOptions();
    this.applyFilters();
  }

  renderCategoryOptions() {
    const select = document.getElementById('dict-category-filter');
    if (!select) return;

    const categories = ['all', ...new Set(VOCABULARY_DATA.map(v => v.category))];
    select.innerHTML = categories.map(cat => {
      const label = cat === 'all' ? 'Tüm Kategoriler' : cat;
      return `<option value="${cat}">${label}</option>`;
    }).join('');
  }

  applyFilters() {
    let filtered = VOCABULARY_DATA;

    if (this.currentFilterUnit > 0) {
      filtered = filtered.filter(v => v.unit === this.currentFilterUnit);
    }

    if (this.currentFilterCategory !== 'all') {
      filtered = filtered.filter(v => v.category === this.currentFilterCategory);
    }

    if (this.searchTerm.trim() !== '') {
      const q = this.searchTerm.toLowerCase().trim();
      filtered = filtered.filter(v => 
        v.german.toLowerCase().includes(q) ||
        v.turkish.toLowerCase().includes(q) ||
        (v.example && v.example.toLowerCase().includes(q))
      );
    }

    this.currentList = filtered;
    const countEl = document.getElementById('dict-result-count');
    if (countEl) countEl.textContent = `${this.currentList.length} kelime bulundu`;

    if (this.viewMode === 'list') {
      this.renderListView();
    } else {
      this.initFlashcards();
    }
  }

  setUnitFilter(unit) {
    sounds.playClick();
    this.currentFilterUnit = parseInt(unit);
    document.querySelectorAll('.dict-unit-pill').forEach(pill => {
      pill.classList.toggle('active', parseInt(pill.dataset.unit) === this.currentFilterUnit);
    });
    this.applyFilters();
  }

  setCategoryFilter(cat) {
    this.currentFilterCategory = cat;
    this.applyFilters();
  }

  setSearchTerm(term) {
    this.searchTerm = term;
    this.applyFilters();
  }

  setViewMode(mode) {
    sounds.playClick();
    this.viewMode = mode;
    document.getElementById('dict-mode-list-btn').classList.toggle('active', mode === 'list');
    document.getElementById('dict-mode-flash-btn').classList.toggle('active', mode === 'flashcards');
    
    document.getElementById('dict-list-container').style.display = mode === 'list' ? 'grid' : 'none';
    document.getElementById('dict-flashcard-container').style.display = mode === 'flashcards' ? 'flex' : 'none';

    if (mode === 'flashcards') {
      this.initFlashcards();
    } else {
      this.renderListView();
    }
  }

  renderListView() {
    const container = document.getElementById('dict-list-container');
    if (!container) return;

    if (this.currentList.length === 0) {
      container.innerHTML = `
        <div class="dict-empty-state">
          <p>🔍 Aradığınız kriterlere uygun kelime bulunamadı.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = this.currentList.map(item => {
      const articleBadge = item.article ? `<span class="dict-article-badge ${item.article}">${item.article}</span>` : '';
      return `
        <div class="dict-card">
          <div class="dict-card-top">
            <div class="dict-german-wrap">
              ${articleBadge}
              <span class="dict-german">${item.german}</span>
            </div>
            <button class="speaker-btn" onclick="speakGerman('${item.german}')" title="Dinle">
              🔊
            </button>
          </div>
          <div class="dict-turkish">${item.turkish}</div>
          ${item.example ? `
            <div class="dict-example-box">
              <div class="dict-ex-de">🇩🇪 ${item.example}</div>
              <div class="dict-ex-tr">🇹🇷 ${item.exampleTr}</div>
            </div>
          ` : ''}
          <div class="dict-card-footer">
            <span class="dict-unit-tag">Ünite ${item.unit}</span>
            <span class="dict-cat-tag">${item.category}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  // Flashcards Mode
  initFlashcards() {
    this.flashcards = [...this.currentList].sort(() => Math.random() - 0.5);
    this.flashcardIndex = 0;
    this.knownCount = 0;
    this.reviewCount = 0;
    this.renderCurrentFlashcard();
  }

  renderCurrentFlashcard() {
    const cardEl = document.getElementById('active-flashcard');
    const progressEl = document.getElementById('flashcard-progress-text');
    if (!cardEl) return;

    if (this.flashcards.length === 0) {
      cardEl.innerHTML = `<div class="flashcard-face">Kelime bulunamadı</div>`;
      return;
    }

    if (this.flashcardIndex >= this.flashcards.length) {
      // Completed all cards
      sounds.playFanfare();
      confetti.fire(120);
      cardEl.classList.remove('is-flipped');
      cardEl.innerHTML = `
        <div class="flashcard-face flashcard-done">
          <h3>🎉 Flaş Kart Çalışması Bitti!</h3>
          <p>Bildiğin Kelimeler: <strong>${this.knownCount}</strong></p>
          <p>Tekrar Edilecek: <strong>${this.reviewCount}</strong></p>
          <button class="btn btn-primary" onclick="dictApp.initFlashcards()" style="margin-top: 15px;">Tekrar Başla</button>
        </div>
      `;
      progressEl.textContent = `${this.flashcards.length} / ${this.flashcards.length}`;
      return;
    }

    const item = this.flashcards[this.flashcardIndex];
    progressEl.textContent = `${this.flashcardIndex + 1} / ${this.flashcards.length}`;

    // Reset flip
    cardEl.classList.remove('is-flipped');

    cardEl.innerHTML = `
      <!-- FRONT -->
      <div class="flashcard-front">
        <span class="dict-unit-tag" style="position: absolute; top: 16px; left: 16px;">Ünite ${item.unit}</span>
        <span class="badge" style="background:#2563eb;">Almanca</span>
        <div class="flashcard-word">${item.german}</div>
        ${item.article ? `<div class="flashcard-sub">Artikel: <strong style="color:#60a5fa;">${item.article}</strong></div>` : ''}
        <button class="speaker-btn" style="width: auto; padding: 6px 14px; gap: 6px;" onclick="event.stopPropagation(); speakGerman('${item.german}')">
          🔊 Telaffuz Dinle
        </button>
        <div class="flashcard-hint">Türkçesini görmek için kartı çevir 🔄</div>
      </div>
      <!-- BACK -->
      <div class="flashcard-back">
        <span class="dict-unit-tag" style="position: absolute; top: 16px; left: 16px;">Ünite ${item.unit}</span>
        <span class="badge" style="background:#10b981;">Türkçe Karşılığı</span>
        <div class="flashcard-word" style="color:#34d399;">${item.turkish}</div>
        ${item.example ? `
          <div class="dict-example-box" style="width: 100%; text-align: left; margin-top: 6px;">
            <div class="dict-ex-de">🇩🇪 ${item.example}</div>
            <div class="dict-ex-tr">🇹🇷 ${item.exampleTr}</div>
          </div>
        ` : ''}
        <div class="flashcard-hint">Almancaya dönmek için tıkla 🔄</div>
      </div>
    `;

    cardEl.onclick = () => {
      sounds.playCardFlip();
      cardEl.classList.toggle('is-flipped');
    };
  }

  markFlashcard(known) {
    if (this.flashcardIndex >= this.flashcards.length) return;
    if (known) {
      sounds.playCorrect();
      this.knownCount++;
    } else {
      sounds.playWrong();
      this.reviewCount++;
    }
    this.flashcardIndex++;
    this.renderCurrentFlashcard();
  }
}

const dictApp = new GermanDictionary();
