// 6. Sınıf Almanca Eğitici Oyunlar Modülü (Memory Match, Spin Wheel, Clock Master, Speed Quiz)

class GermanGameHub {
  constructor() {
    this.activeGame = null;
    this.memoryCards = [];
    this.memoryFlipped = [];
    this.memoryMatched = 0;
    this.memoryMoves = 0;
    this.memoryLocked = false;

    // Wheel state
    this.wheelCanvas = null;
    this.wheelCtx = null;
    this.wheelAngle = 0;
    this.wheelSpeed = 0;
    this.isSpinning = false;
    this.wheelItems = [];

    // Clock state
    this.currentClockData = null;
    this.clockScore = 0;
    this.clockRound = 0;

    // Quiz state
    this.quizQuestions = [];
    this.quizIndex = 0;
    this.quizScore = 0;
    this.quizStreak = 0;
    this.quizTimer = null;
    this.quizTimeLeft = 15;
  }

  // ----------------------------------------------------
  // OYUN 1: HAFIZA KARTLARI (MEMORY MATCH)
  // ----------------------------------------------------
  initMemoryGame(unit = 0) {
    this.activeGame = 'memory';
    const container = document.getElementById('memory-grid');
    if (!container) return;

    this.memoryFlipped = [];
    this.memoryMatched = 0;
    this.memoryMoves = 0;
    this.memoryLocked = false;
    document.getElementById('memory-moves').textContent = '0';
    document.getElementById('memory-matches').textContent = '0 / 8';

    // Filter vocab by unit
    let pool = VOCABULARY_DATA;
    if (unit === 1) pool = VOCABULARY_DATA.filter(v => v.unit === 1);
    else if (unit === 2) pool = VOCABULARY_DATA.filter(v => v.unit === 2);

    // Pick 8 random words
    const shuffledPool = [...pool].sort(() => Math.random() - 0.5).slice(0, 8);

    // Build 16 cards (8 German, 8 Turkish)
    const cards = [];
    shuffledPool.forEach((item, idx) => {
      cards.push({
        pairId: idx,
        type: 'de',
        text: item.german,
        sub: item.article ? `(${item.article})` : '',
        speechText: item.german
      });
      cards.push({
        pairId: idx,
        type: 'tr',
        text: item.turkish,
        sub: 'Türkçe',
        speechText: item.german
      });
    });

    // Shuffle cards
    this.memoryCards = cards.sort(() => Math.random() - 0.5);

    // Render HTML
    container.innerHTML = '';
    this.memoryCards.forEach((card, i) => {
      const cardEl = document.createElement('div');
      cardEl.className = 'mem-card';
      cardEl.dataset.index = i;
      cardEl.innerHTML = `
        <div class="mem-card-inner">
          <div class="mem-card-front">
            <span class="mem-card-logo">🇩🇪</span>
            <span class="mem-card-q">?</span>
          </div>
          <div class="mem-card-back ${card.type}">
            <span class="mem-badge">${card.type === 'de' ? 'Almanca' : 'Türkçe'}</span>
            <div class="mem-text">${card.text}</div>
            ${card.sub ? `<div class="mem-sub">${card.sub}</div>` : ''}
          </div>
        </div>
      `;
      cardEl.onclick = () => this.flipMemoryCard(cardEl, i);
      container.appendChild(cardEl);
    });
  }

  flipMemoryCard(cardEl, index) {
    if (this.memoryLocked) return;
    if (cardEl.classList.contains('flipped') || cardEl.classList.contains('matched')) return;

    sounds.playCardFlip();
    cardEl.classList.add('flipped');
    this.memoryFlipped.push({ el: cardEl, card: this.memoryCards[index] });

    if (this.memoryFlipped.length === 2) {
      this.memoryMoves++;
      document.getElementById('memory-moves').textContent = this.memoryMoves;
      this.checkMemoryMatch();
    }
  }

  checkMemoryMatch() {
    this.memoryLocked = true;
    const [c1, c2] = this.memoryFlipped;

    if (c1.card.pairId === c2.card.pairId) {
      // Match found!
      setTimeout(() => {
        sounds.playCorrect();
        c1.el.classList.add('matched');
        c2.el.classList.add('matched');
        this.memoryMatched++;
        document.getElementById('memory-matches').textContent = `${this.memoryMatched} / 8`;
        this.memoryFlipped = [];
        this.memoryLocked = false;

        // Speak German
        speakGerman(c1.card.speechText);

        if (this.memoryMatched === 8) {
          setTimeout(() => {
            sounds.playFanfare();
            confetti.fire(160);
            this.showGameVictoryModal('Tebrikler! Tüm Kartları Eşleştirdiniz!', `Toplam Hamle: ${this.memoryMoves}`);
          }, 400);
        }
      }, 500);
    } else {
      // Not matched
      setTimeout(() => {
        sounds.playWrong();
        c1.el.classList.remove('flipped');
        c2.el.classList.remove('flipped');
        this.memoryFlipped = [];
        this.memoryLocked = false;
      }, 900);
    }
  }

  // ----------------------------------------------------
  // OYUN 2: KELİME & ŞANS ÇARKI (SPIN THE WHEEL)
  // ----------------------------------------------------
  initWheelGame() {
    this.activeGame = 'wheel';
    this.wheelCanvas = document.getElementById('wheel-canvas');
    if (!this.wheelCanvas) return;
    this.wheelCtx = this.wheelCanvas.getContext('2d');

    // 10 key verbs & phrases
    this.wheelItems = [
      { text: "Fußball spielen", tr: "Futbol oynamak", task: "Bu fiille 'ich' (ben) öznesiyle bir cümle kur!" },
      { text: "Fahrrad fahren", tr: "Bisiklete binmek", task: "'Er' (o erkek) için fiili çekimle: Er fährt..." },
      { text: "frühstücken", tr: "Kahvaltı yapmak", task: "Saat kaçta kahvaltı yaptığını Almanca söyle!" },
      { text: "aufstehen", tr: "Yataktan kalkmak", task: "'Ich stehe um ... auf' cümlesini tamamla!" },
      { text: "Gitarre spielen", tr: "Gitar çalmak", task: "Arkadaşına severek gitar çalıp çalmadığını sor!" },
      { text: "fernsehen", tr: "Televizyon izlemek", task: "'Wir sehen am Abend fern' ne demektir?" },
      { text: "die Zähne putzen", tr: "Dişleri fırçalamak", task: "Bu ifadenin Türkçe anlamını tahtaya söyle!" },
      { text: "schwimmen", tr: "Yüzmek", task: "'Du' öznesine göre fiili çekimle: Du schwimmst!" },
      { text: "Bücher lesen", tr: "Kitap okumak", task: "'Kitap okumayı severim' cümlesini Almanca söyle!" },
      { text: "schlafen gehen", tr: "Uyumaya gitmek", task: "Saat kaçta yattığını Almanca ifade et!" }
    ];

    this.wheelAngle = 0;
    this.drawWheel();
  }

  drawWheel() {
    const ctx = this.wheelCtx;
    const w = this.wheelCanvas.width;
    const h = this.wheelCanvas.height;
    const center = w / 2;
    const radius = center - 16;
    const count = this.wheelItems.length;
    const arc = (Math.PI * 2) / count;

    ctx.clearRect(0, 0, w, h);

    const colors = [
      '#ef4444', '#f97316', '#f59e0b', '#10b981', '#06b6d4',
      '#3b82f6', '#6366f1', '#8b5cf6', '#ec4899', '#14b8a6'
    ];

    ctx.save();
    ctx.translate(center, center);
    ctx.rotate(this.wheelAngle);

    for (let i = 0; i < count; i++) {
      const angle = i * arc;
      // Slice background
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, radius, angle, angle + arc);
      ctx.fillStyle = colors[i % colors.length];
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      // Text
      ctx.save();
      ctx.rotate(angle + arc / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 15px Outfit, sans-serif';
      ctx.shadowColor = 'rgba(0,0,0,0.4)';
      ctx.shadowBlur = 4;
      ctx.fillText(this.wheelItems[i].text, radius - 20, 5);
      ctx.restore();
    }

    ctx.restore();

    // Center knob
    ctx.beginPath();
    ctx.arc(center, center, 28, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#f8fafc';
    ctx.stroke();

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 12px Outfit';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🇩🇪', center, center);
  }

  spinWheel() {
    if (this.isSpinning) return;
    this.isSpinning = true;
    sounds.playClick();

    // Random rotations + target slice
    const extraTurns = 5 + Math.random() * 4;
    const targetAngle = extraTurns * Math.PI * 2 + Math.random() * Math.PI * 2;
    const duration = 4000;
    const start = performance.now();
    const initialAngle = this.wheelAngle;
    let lastTickAngle = this.wheelAngle;

    const animateWheel = (time) => {
      const elapsed = time - start;
      const progress = Math.min(1, elapsed / duration);
      // Ease out cubic
      const easeOut = 1 - Math.pow(1 - progress, 3);
      this.wheelAngle = initialAngle + targetAngle * easeOut;

      // Tick sound every slice edge (approx every arc)
      const arc = (Math.PI * 2) / this.wheelItems.length;
      if (Math.abs(this.wheelAngle - lastTickAngle) >= arc) {
        sounds.playTick();
        lastTickAngle = this.wheelAngle;
      }

      this.drawWheel();

      if (progress < 1) {
        requestAnimationFrame(animateWheel);
      } else {
        this.isSpinning = false;
        sounds.playFanfare();
        confetti.fire(60);
        this.resolveWheelLanding();
      }
    };

    requestAnimationFrame(animateWheel);
  }

  resolveWheelLanding() {
    const count = this.wheelItems.length;
    const arc = (Math.PI * 2) / count;
    // Pointer is at right (0 rad) or top (3*PI/2)
    // Canvas pointer is at top (3*PI/2)
    const normalizedAngle = (3 * Math.PI / 2 - (this.wheelAngle % (Math.PI * 2)) + Math.PI * 4) % (Math.PI * 2);
    const index = Math.floor(normalizedAngle / arc) % count;
    const item = this.wheelItems[index];

    // Speak it
    speakGerman(item.text);

    // Show challenge card
    const resultBox = document.getElementById('wheel-result-box');
    if (resultBox) {
      resultBox.innerHTML = `
        <div class="wheel-card">
          <div class="wheel-card-header">
            <span class="badge">Seçilen Kelime</span>
            <button class="speaker-btn" onclick="speakGerman('${item.text}')" title="Seslendir">🔊</button>
          </div>
          <h2 class="wheel-de-text">${item.text}</h2>
          <p class="wheel-tr-text">🇹🇷 ${item.tr}</p>
          <div class="wheel-task">
            <strong>🎯 Sınıf Görevi:</strong> ${item.task}
          </div>
        </div>
      `;
    }
  }

  // ----------------------------------------------------
  // OYUN 3: SAAT USTASI (UHRZEITEN MASTER QUIZ)
  // ----------------------------------------------------
  initClockGame() {
    this.activeGame = 'clock';
    this.clockScore = 0;
    this.clockRound = 0;
    document.getElementById('clock-score').textContent = '0';
    this.nextClockQuestion();
  }

  nextClockQuestion() {
    this.clockRound++;
    document.getElementById('clock-round').textContent = `${this.clockRound} / 10`;

    // Clock presets based on Grade 6 German curriculum
    const timeOptions = [
      { h: 8, m: 0, text: "Es ist acht Uhr.", tr: "Saat sekiz." },
      { h: 3, m: 0, text: "Es ist drei Uhr.", tr: "Saat üç." },
      { h: 7, m: 30, text: "Es ist halb acht.", tr: "Saat yedi buçuk." },
      { h: 1, m: 30, text: "Es ist halb zwei.", tr: "Saat bir buçuk." },
      { h: 9, m: 30, text: "Es ist halb zehn.", tr: "Saat dokuz buçuk." },
      { h: 10, m: 15, text: "Es ist Viertel nach zehn.", tr: "Saat onu çeyrek geçiyor." },
      { h: 4, m: 15, text: "Es ist Viertel nach vier.", tr: "Saat dördü çeyrek geçiyor." },
      { h: 8, m: 45, text: "Es ist Viertel vor neun.", tr: "Saat dokuza çeyrek var." },
      { h: 10, m: 45, text: "Es ist Viertel vor elf.", tr: "Saat on bire çeyrek var." },
      { h: 6, m: 45, text: "Es ist Viertel vor sieben.", tr: "Saat yediye çeyrek var." },
      { h: 2, m: 10, text: "Es ist zehn nach zwei.", tr: "Saat ikiyi on geçiyor." },
      { h: 5, m: 50, text: "Es ist zehn vor sechs.", tr: "Saat altıya on var." }
    ];

    const current = timeOptions[Math.floor(Math.random() * timeOptions.length)];
    this.currentClockData = current;

    // Draw Clock
    this.drawAnalogClock(current.h, current.m);

    // Pick 3 wrong options
    const distractors = timeOptions
      .filter(t => t.text !== current.text)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);

    const choices = [current, ...distractors].sort(() => Math.random() - 0.5);

    const choiceContainer = document.getElementById('clock-choices');
    choiceContainer.innerHTML = '';
    const feedbackBox = document.getElementById('clock-feedback');
    feedbackBox.innerHTML = '';

    choices.forEach(ch => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt-btn';
      btn.textContent = ch.text;
      btn.onclick = () => this.handleClockAnswer(ch, btn);
      choiceContainer.appendChild(btn);
    });
  }

  drawAnalogClock(h, m) {
    const svg = document.getElementById('analog-clock-svg');
    if (!svg) return;
    const cx = 150;
    const cy = 150;
    const r = 130;

    let svgHtml = `
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="#1e293b" stroke-width="8" />
      <circle cx="${cx}" cy="${cy}" r="${r - 8}" fill="#f8fafc" />
    `;

    // Hour numbers 1 to 12
    for (let i = 1; i <= 12; i++) {
      const angle = (i * 30 - 90) * (Math.PI / 180);
      const nx = cx + (r - 28) * Math.cos(angle);
      const ny = cy + (r - 28) * Math.sin(angle);
      svgHtml += `<text x="${nx}" y="${ny + 6}" font-size="20" font-weight="800" fill="#0f172a" text-anchor="middle">${i}</text>`;
    }

    // Minute marks
    for (let m = 0; m < 60; m++) {
      if (m % 5 === 0) continue;
      const a = (m * 6 - 90) * (Math.PI / 180);
      const x1 = cx + (r - 12) * Math.cos(a);
      const y1 = cy + (r - 12) * Math.sin(a);
      const x2 = cx + (r - 18) * Math.cos(a);
      const y2 = cy + (r - 18) * Math.sin(a);
      svgHtml += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#94a3b8" stroke-width="2" />`;
    }

    // Calculations for hands
    const minuteAngle = m * 6; // 360 / 60
    const hourAngle = (h % 12) * 30 + m * 0.5; // 360 / 12 + minute fraction

    // Hour Hand
    svgHtml += `
      <line x1="${cx}" y1="${cy}" x2="${cx + 62 * Math.cos((hourAngle - 90) * Math.PI / 180)}" y2="${cy + 62 * Math.sin((hourAngle - 90) * Math.PI / 180)}" stroke="#0f172a" stroke-width="7" stroke-linecap="round" />
    `;

    // Minute Hand
    svgHtml += `
      <line x1="${cx}" y1="${cy}" x2="${cx + 94 * Math.cos((minuteAngle - 90) * Math.PI / 180)}" y2="${cy + 94 * Math.sin((minuteAngle - 90) * Math.PI / 180)}" stroke="#dc2626" stroke-width="4.5" stroke-linecap="round" />
    `;

    // Center Pin
    svgHtml += `
      <circle cx="${cx}" cy="${cy}" r="7" fill="#dc2626" stroke="#ffffff" stroke-width="2" />
    `;

    svg.innerHTML = svgHtml;
  }

  handleClockAnswer(choice, btnEl) {
    const feedbackBox = document.getElementById('clock-feedback');
    const buttons = document.querySelectorAll('#clock-choices .quiz-opt-btn');
    buttons.forEach(b => b.disabled = true);

    if (choice.text === this.currentClockData.text) {
      sounds.playCorrect();
      btnEl.classList.add('correct');
      this.clockScore += 10;
      document.getElementById('clock-score').textContent = this.clockScore;
      feedbackBox.innerHTML = `
        <div class="feedback-badge success">
          ✅ Harika! Doğru Cevap: <strong>${choice.text}</strong> (${choice.tr})
        </div>
      `;
      speakGerman(choice.text);
      confetti.fire(40);
    } else {
      sounds.playWrong();
      btnEl.classList.add('wrong');
      // Highlight correct one
      buttons.forEach(b => {
        if (b.textContent === this.currentClockData.text) b.classList.add('correct');
      });
      feedbackBox.innerHTML = `
        <div class="feedback-badge error">
          ❌ Doğru Cevap: <strong>${this.currentClockData.text}</strong> (${this.currentClockData.tr})
        </div>
      `;
    }

    setTimeout(() => {
      if (this.clockRound < 10) {
        this.nextClockQuestion();
      } else {
        sounds.playFanfare();
        confetti.fire(120);
        this.showGameVictoryModal('Saat Ustası Tamamlandı!', `Toplam Puan: ${this.clockScore} / 100`);
      }
    }, 2200);
  }

  // ----------------------------------------------------
  // OYUN 4: HIZLI TEST / QUIZ ARENASI
  // ----------------------------------------------------
  initSpeedQuiz() {
    this.activeGame = 'quiz';
    this.quizScore = 0;
    this.quizStreak = 0;
    this.quizIndex = 0;

    // Generate 10 curated questions
    this.quizQuestions = [
      {
        q: "Almancada 'Yüzmek' anlamına gelen fiil hangisidir?",
        opts: ["schwimmen", "singen", "tanzen", "kochen"],
        a: "schwimmen",
        exp: "schwimmen = yüzmek demektir."
      },
      {
        q: "'Spielst du gern Fußball?' sorusuna olumlu cevap hangisidir?",
        opts: ["Ja, sehr gern!", "Nein, ich koche gern.", "Ich heiße Ali.", "Es ist halb acht."],
        a: "Ja, sehr gern!",
        exp: "'Ja, sehr gern!' (Evet, çok severek!) doğru yanıttır."
      },
      {
        q: "Saat 07:30 Almancada nasıl söylenir?",
        opts: ["Es ist halb acht.", "Es ist halb sieben.", "Es ist Viertel nach sieben.", "Es ist sieben Uhr."],
        a: "Es ist halb acht.",
        exp: "Almancada 'halb' ifadesinde bir sonraki saat söylenir: 07:30 = halb acht!"
      },
      {
        q: "'Fahrrad fahren' ifadesinin Türkçe karşılığı nedir?",
        opts: ["Bisiklete binmek", "Paten kaymak", "Kayak yapmak", "Koşu yapmak"],
        a: "Bisiklete binmek",
        exp: "das Fahrrad (bisiklet) + fahren (sürmek)."
      },
      {
        q: "'aufstehen' fiilinin anlamı nedir?",
        opts: ["Yataktan kalkmak", "Okula gitmek", "Diş fırçalamak", "Televizyon izlemek"],
        a: "Yataktan kalkmak",
        exp: "aufstehen ayrılabilir bir fiildir ve yataktan kalkmak demektir."
      },
      {
        q: "'Saat kaçta?' sorusu Almancada hangisidir?",
        opts: ["Um wie viel Uhr?", "Wann?", "Wie spät?", "Wer ist das?"],
        a: "Um wie viel Uhr?",
        exp: "'Um wie viel Uhr?' saat kaçta demektir."
      },
      {
        q: "Hangi gün haftanın ÇARŞAMBA günüdür?",
        opts: ["Mittwoch", "Montag", "Dienstag", "Donnerstag"],
        a: "Mittwoch",
        exp: "Mittwoch (Mitte der Woche) = Çarşamba."
      },
      {
        q: "'Gitarre ...' boşluğa hangi fiil gelir?",
        opts: ["spielen", "schwimmen", "fahren", "kochen"],
        a: "spielen",
        exp: "Müzik aletleri için 'spielen' (çalmak) fiili kullanılır."
      },
      {
        q: "Saat 10:15 Almancada nasıl ifade edilir?",
        opts: ["Es ist Viertel nach zehn.", "Es ist Viertel vor zehn.", "Es ist halb elf.", "Es ist zehn Uhr."],
        a: "Es ist Viertel nach zehn.",
        exp: "Viertel nach = çeyrek geçiyor (10:15)."
      },
      {
        q: "'Ich ... jeden Morgen die Zähne.' boşluğa hangisi gelir?",
        opts: ["putze", "spiele", "gehe", "trinke"],
        a: "putze",
        exp: "die Zähne putzen = dişleri fırçalamak -> Ich putze."
      }
    ].sort(() => Math.random() - 0.5);

    this.renderQuizQuestion();
  }

  renderQuizQuestion() {
    if (this.quizTimer) clearInterval(this.quizTimer);

    if (this.quizIndex >= this.quizQuestions.length) {
      sounds.playFanfare();
      confetti.fire(150);
      this.showGameVictoryModal('Test Tamamlandı!', `Toplam Puan: ${this.quizScore} | Seri Çarpanı: x${this.quizStreak}`);
      return;
    }

    const current = this.quizQuestions[this.quizIndex];
    document.getElementById('quiz-num').textContent = `Soru ${this.quizIndex + 1} / ${this.quizQuestions.length}`;
    document.getElementById('quiz-score-val').textContent = this.quizScore;
    document.getElementById('quiz-streak-val').textContent = `x${this.quizStreak}`;
    document.getElementById('quiz-question-text').textContent = current.q;

    const optContainer = document.getElementById('quiz-options-grid');
    optContainer.innerHTML = '';

    current.opts.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt-btn';
      btn.textContent = opt;
      btn.onclick = () => this.handleQuizAnswer(opt, btn, current);
      optContainer.appendChild(btn);
    });

    // Start 15s Timer
    this.quizTimeLeft = 15;
    this.updateQuizProgressBar(100);
    this.quizTimer = setInterval(() => {
      this.quizTimeLeft--;
      this.updateQuizProgressBar((this.quizTimeLeft / 15) * 100);
      if (this.quizTimeLeft <= 0) {
        clearInterval(this.quizTimer);
        sounds.playWrong();
        this.quizStreak = 0;
        this.quizIndex++;
        this.renderQuizQuestion();
      }
    }, 1000);
  }

  updateQuizProgressBar(pct) {
    const bar = document.getElementById('quiz-timer-bar');
    if (bar) bar.style.width = `${pct}%`;
  }

  handleQuizAnswer(selected, btnEl, question) {
    if (this.quizTimer) clearInterval(this.quizTimer);
    const buttons = document.querySelectorAll('#quiz-options-grid .quiz-opt-btn');
    buttons.forEach(b => b.disabled = true);

    if (selected === question.a) {
      sounds.playCorrect();
      btnEl.classList.add('correct');
      this.quizStreak++;
      const multiplier = Math.min(4, Math.floor(this.quizStreak / 2) + 1);
      const points = 10 * multiplier;
      this.quizScore += points;
      confetti.fire(35);
    } else {
      sounds.playWrong();
      btnEl.classList.add('wrong');
      this.quizStreak = 0;
      buttons.forEach(b => {
        if (b.textContent === question.a) b.classList.add('correct');
      });
    }

    setTimeout(() => {
      this.quizIndex++;
      this.renderQuizQuestion();
    }, 1800);
  }

  showGameVictoryModal(title, subtitle) {
    const modal = document.getElementById('game-victory-modal');
    if (!modal) return;
    document.getElementById('victory-title').textContent = title;
    document.getElementById('victory-sub').textContent = subtitle;
    modal.classList.add('active');
  }

  closeVictoryModal() {
    const modal = document.getElementById('game-victory-modal');
    if (modal) modal.classList.remove('active');
  }
}

const gameHub = new GermanGameHub();
