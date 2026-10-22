// Akıllı Tahta Sınıf Araçları (Classroom Timer, Random Student Selector, Team Scoreboard)

class ClassroomTools {
  constructor() {
    // Timer state
    this.timerInterval = null;
    this.timerTotalSeconds = 120;
    this.timerRemaining = 120;
    this.isTimerRunning = false;

    // Student Selector state
    this.students = [];
    this.isSelectingStudent = false;

    // Scoreboard state
    this.team1Score = 0;
    this.team2Score = 0;
    this.team1Name = "Takım Kırmızı 🔴";
    this.team2Name = "Takım Mavi 🔵";
  }

  // ----------------------------------------------------
  // 1. ZAMANLAYICI & KRONOMETRE
  // ----------------------------------------------------
  initTimer() {
    this.setTimerPreset(120);
  }

  setTimerPreset(seconds) {
    this.pauseTimer();
    this.timerTotalSeconds = seconds;
    this.timerRemaining = seconds;
    this.updateTimerDisplay();
  }

  toggleTimer() {
    if (this.isTimerRunning) {
      this.pauseTimer();
    } else {
      this.startTimer();
    }
  }

  startTimer() {
    if (this.isTimerRunning) return;
    sounds.playClick();
    this.isTimerRunning = true;
    document.getElementById('timer-start-btn').textContent = "Durdur";
    document.getElementById('timer-start-btn').classList.add('btn-pause');

    this.timerInterval = setInterval(() => {
      this.timerRemaining--;
      this.updateTimerDisplay();

      if (this.timerRemaining <= 0) {
        this.pauseTimer();
        sounds.playBell();
        confetti.fire(100);
        const disp = document.getElementById('timer-time-text');
        disp.classList.add('pulse-alarm');
        setTimeout(() => disp.classList.remove('pulse-alarm'), 3500);
      }
    }, 1000);
  }

  pauseTimer() {
    if (this.timerInterval) clearInterval(this.timerInterval);
    this.isTimerRunning = false;
    const btn = document.getElementById('timer-start-btn');
    if (btn) {
      btn.textContent = "Başlat";
      btn.classList.remove('btn-pause');
    }
  }

  resetTimer() {
    sounds.playClick();
    this.pauseTimer();
    this.timerRemaining = this.timerTotalSeconds;
    this.updateTimerDisplay();
  }

  updateTimerDisplay() {
    const mins = Math.floor(this.timerRemaining / 60).toString().padStart(2, '0');
    const secs = (this.timerRemaining % 60).toString().padStart(2, '0');
    const textEl = document.getElementById('timer-time-text');
    if (textEl) textEl.textContent = `${mins}:${secs}`;

    // SVG Ring progress
    const circle = document.getElementById('timer-ring-progress');
    if (circle) {
      const radius = circle.r.baseVal.value;
      const circumference = 2 * Math.PI * radius;
      circle.style.strokeDasharray = `${circumference} ${circumference}`;
      const offset = circumference - (this.timerRemaining / this.timerTotalSeconds) * circumference;
      circle.style.strokeDashoffset = offset;
    }
  }

  // ----------------------------------------------------
  // 2. RASTGELE ÖĞRENCİ SEÇİCİ (RANDOM STUDENT SELECTOR)
  // ----------------------------------------------------
  initStudentSelector() {
    const inputArea = document.getElementById('student-names-input');
    if (inputArea && !inputArea.value.trim()) {
      // Default 1 to 30 student numbers
      const defaultList = Array.from({ length: 30 }, (_, i) => `Öğrenci #${i + 1}`).join('\n');
      inputArea.value = defaultList;
    }
  }

  pickRandomStudent() {
    if (this.isSelectingStudent) return;
    const inputArea = document.getElementById('student-names-input');
    const names = inputArea.value
      .split('\n')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    if (names.length === 0) {
      alert("Lütfen öğrenci listesi girin!");
      return;
    }

    this.isSelectingStudent = true;
    sounds.playClick();
    const resultBox = document.getElementById('student-result-name');
    resultBox.classList.remove('winner');

    let rollCount = 0;
    const totalRolls = 25;
    const interval = 80;

    const rollTimer = setInterval(() => {
      rollCount++;
      const randomName = names[Math.floor(Math.random() * names.length)];
      resultBox.textContent = randomName;
      sounds.playTick();

      if (rollCount >= totalRolls) {
        clearInterval(rollTimer);
        const finalWinner = names[Math.floor(Math.random() * names.length)];
        resultBox.textContent = finalWinner;
        resultBox.classList.add('winner');
        sounds.playFanfare();
        confetti.fire(80);
        this.isSelectingStudent = false;
      }
    }, interval);
  }

  // ----------------------------------------------------
  // 3. TAKIM SKOR TABLOSU (SCOREBOARD)
  // ----------------------------------------------------
  initScoreboard() {
    this.updateScoreboardDisplay();
  }

  changeScore(team, delta) {
    sounds.playClick();
    if (team === 1) {
      this.team1Score = Math.max(0, this.team1Score + delta);
    } else {
      this.team2Score = Math.max(0, this.team2Score + delta);
    }
    this.updateScoreboardDisplay();
  }

  resetScoreboard() {
    sounds.playClick();
    this.team1Score = 0;
    this.team2Score = 0;
    this.updateScoreboardDisplay();
  }

  updateScoreboardDisplay() {
    const s1 = document.getElementById('team1-score');
    const s2 = document.getElementById('team2-score');
    if (s1) s1.textContent = this.team1Score;
    if (s2) s2.textContent = this.team2Score;
  }
}

const classroomTools = new ClassroomTools();
