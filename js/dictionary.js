// ====================================================
// Sözlük & Flaş Kart Modülü (Interactive Dictionary & Flashcards)
// Web Speech API + Online Fallback German Pronunciation Engine
// ====================================================

class GermanSpeechSynthesizer {
  constructor() {
    this.voices = [];
    this.audioFallback = new Audio();
    this.initVoices();
  }

  initVoices() {
    if (!('speechSynthesis' in window)) return;
    const update = () => {
      try {
        const allVoices = window.speechSynthesis.getVoices();
        this.voices = allVoices.filter(v =>
          v.lang.toLowerCase().startsWith('de') ||
          v.lang.toLowerCase().includes('de-de') ||
          v.name.toLowerCase().includes('german') ||
          v.name.toLowerCase().includes('deutsch')
        );
      } catch (e) {
        console.warn('Voice update error:', e);
      }
    };
    update();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = update;
    }
  }

  speak(text, triggerBtn = null) {
    if (!text) return;

    // Clean text for pronunciation (remove slashes, brackets)
    const clean = text
      .replace(/[\/\(\)]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    // Visual pulse feedback on button
    const btn = triggerBtn || (typeof event !== 'undefined' && event ? event.currentTarget : null);
    if (btn && btn.classList) {
      btn.classList.add('speaking-pulse');
      setTimeout(() => btn.classList.remove('speaking-pulse'), 1000);
    }

    // 1. Web Speech API
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }

        const utter = new SpeechSynthesisUtterance(clean);
        utter.lang = 'de-DE';
        utter.rate = 0.88; // Clear, pedagogical pace
        utter.pitch = 1.0;

        if (!this.voices.length) {
          this.initVoices();
        }

        if (this.voices.length > 0) {
          const preferred = this.voices.find(v =>
            v.name.includes('Natural') ||
            v.name.includes('Google') ||
            v.name.includes('Hedda') ||
            v.name.includes('Stefan') ||
            v.name.includes('Katja')
          ) || this.voices[0];
          utter.voice = preferred;
        }

        let started = false;
        utter.onstart = () => { started = true; };
        utter.onerror = () => {
          this.playFallbackAudio(clean);
        };

        window.speechSynthesis.speak(utter);

        // Fallback watchdog: if speech doesn't trigger within 500ms, use online fallback
        setTimeout(() => {
          if (!started && !window.speechSynthesis.speaking) {
            this.playFallbackAudio(clean);
          }
        }, 500);

        return;
      } catch (err) {
        console.warn('SpeechSynthesis failed, trying fallback:', err);
      }
    }

    // 2. Online German TTS Fallback
    this.playFallbackAudio(clean);
  }

  playFallbackAudio(text) {
    try {
      this.audioFallback.src = `https://translate.google.com/translate_tts?ie=UTF-8&tl=de&client=tw-ob&q=${encodeURIComponent(text)}`;
      this.audioFallback.play().catch(e => console.warn('Fallback audio playback error:', e));
    } catch (e) {
      console.warn('Fallback audio error:', e);
    }
  }
}

const speechEngine = new GermanSpeechSynthesizer();

function speakGerman(text, btn = null) {
  speechEngine.speak(text, btn);
}

window.speechEngine = speechEngine;
window.speakGerman = speakGerman;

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

  speakById(id, e = null) {
    if (e && e.stopPropagation) e.stopPropagation();
    const item = VOCABULARY_DATA.find(v => v.id === id);
    if (item) {
      const btn = e && e.currentTarget ? e.currentTarget : null;
      speakGerman(item.german, btn);
    }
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
    if (typeof sounds !== 'undefined') sounds.playClick();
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
    if (typeof sounds !== 'undefined') sounds.playClick();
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
        <div class="dict-empty-state" style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-muted);">
          <p style="font-size: 1.1rem;">🔍 Aradığınız kriterlere uygun kelime bulunamadı.</p>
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
            <button class="speaker-btn" onclick="dictApp.speakById(${item.id}, event)" title="Telaffuz Dinle">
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
      if (typeof sounds !== 'undefined') sounds.playFanfare();
      if (typeof confetti !== 'undefined') confetti.fire(120);
      cardEl.classList.remove('is-flipped');
      cardEl.innerHTML = `
        <div class="flashcard-face flashcard-done">
          <h3>🎉 Flaş Kart Çalışması Bitti!</h3>
          <p>Bildiğin Kelimeler: <strong style="color:#10b981;">${this.knownCount}</strong></p>
          <p>Tekrar Edilecek: <strong style="color:#f59e0b;">${this.reviewCount}</strong></p>
          <button class="btn btn-primary" onclick="dictApp.initFlashcards()" style="margin-top: 15px;">Tekrar Başla</button>
        </div>
      `;
      if (progressEl) progressEl.textContent = `${this.flashcards.length} / ${this.flashcards.length}`;
      return;
    }

    const item = this.flashcards[this.flashcardIndex];
    if (progressEl) progressEl.textContent = `${this.flashcardIndex + 1} / ${this.flashcards.length}`;

    // Reset flip
    cardEl.classList.remove('is-flipped');

    cardEl.innerHTML = `
      <!-- FRONT -->
      <div class="flashcard-front">
        <span class="dict-unit-tag" style="position: absolute; top: 16px; left: 16px;">Ünite ${item.unit}</span>
        <span class="badge" style="background:#2563eb;">Almanca</span>
        <div class="flashcard-word">${item.german}</div>
        ${item.article ? `<div class="flashcard-sub">Artikel: <strong style="color:#60a5fa;">${item.article}</strong></div>` : ''}
        <button class="speaker-btn" style="width: auto; padding: 8px 16px; gap: 8px; border-radius: 20px; font-weight: 600;" onclick="dictApp.speakById(${item.id}, event)">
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
      if (typeof sounds !== 'undefined') sounds.playCardFlip();
      cardEl.classList.toggle('is-flipped');
    };
  }

  markFlashcard(known) {
    if (this.flashcardIndex >= this.flashcards.length) return;
    if (known) {
      if (typeof sounds !== 'undefined') sounds.playCorrect();
      this.knownCount++;
    } else {
      if (typeof sounds !== 'undefined') sounds.playWrong();
      this.reviewCount++;
    }
    this.flashcardIndex++;
    this.renderCurrentFlashcard();
  }
}

const dictApp = new GermanDictionary();
window.dictApp = dictApp;
