// 6. Sınıf Almanca - Deutschreise Neue Wege (Lektion 1 & 2) Kapsamlı Sözlük Veritabanı
const VOCABULARY_DATA = [
  // --- ÜNİTE 1: MEINE HOBBYS (Hobiler ve Aktiviteler) ---
  {
    id: 1,
    unit: 1,
    german: "das Hobby",
    plural: "die Hobbys",
    turkish: "hobi",
    category: "Hobbys",
    example: "Was ist dein Hobby?",
    exampleTr: "Senin hobin nedir?",
    article: "das"
  },
  {
    id: 2,
    unit: 1,
    german: "schwimmen",
    plural: "-",
    turkish: "yüzmek",
    category: "Verben",
    example: "Ich schwimme sehr gern im Sommer.",
    exampleTr: "Yazın çok severek yüzerim.",
    article: ""
  },
  {
    id: 3,
    unit: 1,
    german: "Fußball spielen",
    plural: "-",
    turkish: "futbol oynamak",
    category: "Hobbys",
    example: "Er spielt am Wochenende Fußball.",
    exampleTr: "O hafta sonu futbol oynar.",
    article: ""
  },
  {
    id: 4,
    unit: 1,
    german: "Basketball spielen",
    plural: "-",
    turkish: "basketbol oynamak",
    category: "Hobbys",
    example: "Wir spielen gern Basketball.",
    exampleTr: "Biz severek basketbol oynarız.",
    article: ""
  },
  {
    id: 5,
    unit: 1,
    german: "Gitarre spielen",
    plural: "-",
    turkish: "gitar çalmak",
    category: "Hobbys",
    example: "Spielst du gern Gitarre?",
    exampleTr: "Severek gitar çalar mısın?",
    article: ""
  },
  {
    id: 6,
    unit: 1,
    german: "Klavier spielen",
    plural: "-",
    turkish: "piyano çalmak",
    category: "Hobbys",
    example: "Meine Schwester spielt Klavier.",
    exampleTr: "Kız kardeşim piyano çalıyor.",
    article: ""
  },
  {
    id: 7,
    unit: 1,
    german: "Flöte spielen",
    plural: "-",
    turkish: "flüt çalmak",
    category: "Hobbys",
    example: "Im Musikunterricht spiele ich Flöte.",
    exampleTr: "Müzik dersinde flüt çalarım.",
    article: ""
  },
  {
    id: 8,
    unit: 1,
    german: "malen",
    plural: "-",
    turkish: "resim yapmak / boyamak",
    category: "Verben",
    example: "Ich male ein schönes Bild.",
    exampleTr: "Güzel bir resim yapıyorum.",
    article: ""
  },
  {
    id: 9,
    unit: 1,
    german: "kochen",
    plural: "-",
    turkish: "yemek pişirmek",
    category: "Verben",
    example: "Mein Vater kocht sehr gut.",
    exampleTr: "Babam çok güzel yemek pişirir.",
    article: ""
  },
  {
    id: 10,
    unit: 1,
    german: "tanzen",
    plural: "-",
    turkish: "dans etmek",
    category: "Verben",
    example: "Sie tanzt gern Hip-Hop.",
    exampleTr: "O severek hip-hop dansı yapar.",
    article: ""
  },
  {
    id: 11,
    unit: 1,
    german: "singen",
    plural: "-",
    turkish: "şarkı söylemek",
    category: "Verben",
    example: "Wir singen deutsche Lieder.",
    exampleTr: "Almanca şarkılar söylüyoruz.",
    article: ""
  },
  {
    id: 12,
    unit: 1,
    german: "Musik hören",
    plural: "-",
    turkish: "müzik dinlemek",
    category: "Hobbys",
    example: "Ich höre gern Popmusik.",
    exampleTr: "Severek pop müzik dinlerim.",
    article: ""
  },
  {
    id: 13,
    unit: 1,
    german: "Bücher lesen",
    plural: "-",
    turkish: "kitap okumak",
    category: "Hobbys",
    example: "Liest du gern Bücher?",
    exampleTr: "Severek kitap okur musun?",
    article: ""
  },
  {
    id: 14,
    unit: 1,
    german: "Fahrrad fahren",
    plural: "-",
    turkish: "bisiklete binmek",
    category: "Hobbys",
    example: "Er fährt jeden Tag Fahrrad.",
    exampleTr: "O her gün bisiklete biner.",
    article: ""
  },
  {
    id: 15,
    unit: 1,
    german: "Rollschuh fahren",
    plural: "-",
    turkish: "paten kaymak",
    category: "Hobbys",
    example: "Im Park fahre ich Rollschuh.",
    exampleTr: "Parkta paten kayarım.",
    article: ""
  },
  {
    id: 16,
    unit: 1,
    german: "Ski fahren",
    plural: "-",
    turkish: "kayak yapmak",
    category: "Hobbys",
    example: "Im Winter fahren wir Ski.",
    exampleTr: "Kışın kayak yaparız.",
    article: ""
  },
  {
    id: 17,
    unit: 1,
    german: "reiten",
    plural: "-",
    turkish: "ata binmek",
    category: "Verben",
    example: "Reitest du gern?",
    exampleTr: "Severek ata biner misin?",
    article: ""
  },
  {
    id: 18,
    unit: 1,
    german: "joggen",
    plural: "-",
    turkish: "koşu yapmak / tempolu koşmak",
    category: "Verben",
    example: "Morgens jogge ich im Wald.",
    exampleTr: "Sabahları ormanda koşu yaparım.",
    article: ""
  },
  {
    id: 19,
    unit: 1,
    german: "turnen",
    plural: "-",
    turkish: "jimnastik yapmak",
    category: "Verben",
    example: "In der Schule turnen wir gern.",
    exampleTr: "Okulda severek jimnastik yaparız.",
    article: ""
  },
  {
    id: 20,
    unit: 1,
    german: "Computerspiele spielen",
    plural: "-",
    turkish: "bilgisayar oyunları oynamak",
    category: "Hobbys",
    example: "Ich spiele gern Computerspiele.",
    exampleTr: "Severek bilgisayar oyunları oynarım.",
    article: ""
  },
  {
    id: 21,
    unit: 1,
    german: "Schach spielen",
    plural: "-",
    turkish: "satranç oynamak",
    category: "Hobbys",
    example: "Schach spielen macht klug.",
    exampleTr: "Satranç oynamak zeka geliştirir.",
    article: ""
  },
  {
    id: 22,
    unit: 1,
    german: "gern",
    plural: "-",
    turkish: "severek / isteyerek",
    category: "İfadeler",
    example: "Ich schwimme sehr gern.",
    exampleTr: "Çok severek yüzerim.",
    article: ""
  },
  {
    id: 23,
    unit: 1,
    german: "nicht gern",
    plural: "-",
    turkish: "severek değil / hoşlanmayarak",
    category: "İfadeler",
    example: "Ich koche nicht gern.",
    exampleTr: "Severek yemek yapmam.",
    article: ""
  },
  {
    id: 24,
    unit: 1,
    german: "der Ball",
    plural: "die Bälle",
    turkish: "top",
    category: "Kelimeler",
    example: "Das ist mein neuer Ball.",
    exampleTr: "Bu benim yeni topum.",
    article: "der"
  },
  {
    id: 25,
    unit: 1,
    german: "das Buch",
    plural: "die Bücher",
    turkish: "kitap",
    category: "Kelimeler",
    example: "Das Buch ist sehr spannend.",
    exampleTr: "Kitap çok heyecanlı.",
    article: "das"
  },
  {
    id: 26,
    unit: 1,
    german: "das Fahrrad",
    plural: "die Fahrräder",
    turkish: "bisiklet",
    category: "Kelimeler",
    example: "Mein Fahrrad ist blau.",
    exampleTr: "Bisikletim mavidir.",
    article: "das"
  },

  // --- ÜNİTE 2: MEIN TAG (Günlük Yaşam & Zamanlar) ---
  {
    id: 27,
    unit: 2,
    german: "aufstehen",
    plural: "-",
    turkish: "yataktan kalkmak",
    category: "Tagesablauf",
    example: "Ich stehe um sieben Uhr auf.",
    exampleTr: "Saat yedide kalkarım.",
    article: ""
  },
  {
    id: 28,
    unit: 2,
    german: "aufwachen",
    plural: "-",
    turkish: "uyanmak",
    category: "Tagesablauf",
    example: "Ich wache früh auf.",
    exampleTr: "Erken uyanırım.",
    article: ""
  },
  {
    id: 29,
    unit: 2,
    german: "die Zähne putzen",
    plural: "-",
    turkish: "dişleri fırçalamak",
    category: "Tagesablauf",
    example: "Ich putze mir die Zähne.",
    exampleTr: "Dişlerimi fırçalarım.",
    article: ""
  },
  {
    id: 30,
    unit: 2,
    german: "das Gesicht waschen",
    plural: "-",
    turkish: "yüzü yıkamak",
    category: "Tagesablauf",
    example: "Am Morgen wasche ich mein Gesicht.",
    exampleTr: "Sabahleyin yüzümü yıkarım.",
    article: ""
  },
  {
    id: 31,
    unit: 2,
    german: "duschen",
    plural: "-",
    turkish: "duş almak",
    category: "Tagesablauf",
    example: "Er duscht jeden Abend.",
    exampleTr: "O her akşam duş alır.",
    article: ""
  },
  {
    id: 32,
    unit: 2,
    german: "sich anziehen",
    plural: "-",
    turkish: "üstünü giyinmek",
    category: "Tagesablauf",
    example: "Ich ziehe mich schnell an.",
    exampleTr: "Hızlıca giyinirim.",
    article: ""
  },
  {
    id: 33,
    unit: 2,
    german: "frühstücken",
    plural: "-",
    turkish: "kahvaltı yapmak",
    category: "Tagesablauf",
    example: "Wir frühstücken um halb acht.",
    exampleTr: "Yedi buçukta kahvaltı yaparız.",
    article: ""
  },
  {
    id: 34,
    unit: 2,
    german: "das Frühstück",
    plural: "-",
    turkish: "kahvaltı",
    category: "Kelimeler",
    example: "Das Frühstück ist sehr lecker.",
    exampleTr: "Kahvaltı çok lezzetli.",
    article: "das"
  },
  {
    id: 35,
    unit: 2,
    german: "zur Schule gehen",
    plural: "-",
    turkish: "okula gitmek",
    category: "Tagesablauf",
    example: "Ich gehe um acht Uhr zur Schule.",
    exampleTr: "Saat sekizde okula giderim.",
    article: ""
  },
  {
    id: 36,
    unit: 2,
    german: "der Unterricht",
    plural: "-",
    turkish: "ders",
    category: "Kelimeler",
    example: "Der Unterricht beginnt um 08:30 Uhr.",
    exampleTr: "Ders saat 08:30'da başlar.",
    article: "der"
  },
  {
    id: 37,
    unit: 2,
    german: "zu Mittag essen",
    plural: "-",
    turkish: "öğle yemeği yemek",
    category: "Tagesablauf",
    example: "In der Schule esse ich zu Mittag.",
    exampleTr: "Okulda öğle yemeği yerim.",
    article: ""
  },
  {
    id: 38,
    unit: 2,
    german: "nach Hause kommen",
    plural: "-",
    turkish: "eve gelmek / dönmek",
    category: "Tagesablauf",
    example: "Ich komme um vier Uhr nach Hause.",
    exampleTr: "Saat dörtte eve dönerim.",
    article: ""
  },
  {
    id: 39,
    unit: 2,
    german: "Hausaufgaben machen",
    plural: "-",
    turkish: "ev ödevi yapmak",
    category: "Tagesablauf",
    example: "Am Nachmittag mache ich Hausaufgaben.",
    exampleTr: "Öğleden sonra ödev yaparım.",
    article: ""
  },
  {
    id: 40,
    unit: 2,
    german: "zu Abend essen",
    plural: "-",
    turkish: "akşam yemeği yemek",
    category: "Tagesablauf",
    example: "Wir essen um 19:00 Uhr zu Abend.",
    exampleTr: "Saat 19:00'da akşam yemeği yeriz.",
    article: ""
  },
  {
    id: 41,
    unit: 2,
    german: "fernsehen",
    plural: "-",
    turkish: "televizyon izlemek",
    category: "Tagesablauf",
    example: "Am Abend sehe ich fern.",
    exampleTr: "Akşamları televizyon izlerim.",
    article: ""
  },
  {
    id: 42,
    unit: 2,
    german: "schlafen gehen",
    plural: "-",
    turkish: "uyumaya gitmek",
    category: "Tagesablauf",
    example: "Ich gehe um 22:00 Uhr schlafen.",
    exampleTr: "Saat 22:00'de uyumaya giderim.",
    article: ""
  },
  {
    id: 43,
    unit: 2,
    german: "der Morgen",
    plural: "-",
    turkish: "sabah (am Morgen: sabahleyin)",
    category: "Tageszeiten",
    example: "Guten Morgen! Es ist schönes Wetter.",
    exampleTr: "Günaydın! Hava çok güzel.",
    article: "der"
  },
  {
    id: 44,
    unit: 2,
    german: "der Vormittag",
    plural: "-",
    turkish: "öğleden önce",
    category: "Tageszeiten",
    example: "Am Vormittag haben wir Deutsch.",
    exampleTr: "Öğleden önce Almanca dersimiz var.",
    article: "der"
  },
  {
    id: 45,
    unit: 2,
    german: "der Mittag",
    plural: "-",
    turkish: "öğle vakti",
    category: "Tageszeiten",
    example: "Am Mittag esse ich mit Freunden.",
    exampleTr: "Öğleyin arkadaşlarımla yemek yerim.",
    article: "der"
  },
  {
    id: 46,
    unit: 2,
    german: "der Nachmittag",
    plural: "-",
    turkish: "öğleden sonra",
    category: "Tageszeiten",
    example: "Am Nachmittag spiele ich im Park.",
    exampleTr: "Öğleden sonra parkta oynarım.",
    article: "der"
  },
  {
    id: 47,
    unit: 2,
    german: "der Abend",
    plural: "-",
    turkish: "akşam (am Abend: akşamleyin)",
    category: "Tageszeiten",
    example: "Guten Abend! Was machst du heute?",
    exampleTr: "İyi akşamlar! Bugün ne yapıyorsun?",
    article: "der"
  },
  {
    id: 48,
    unit: 2,
    german: "die Nacht",
    plural: "die Nächte",
    turkish: "gece (in der Nacht: geceleyin)",
    category: "Tageszeiten",
    example: "Gute Nacht und schlaf gut!",
    exampleTr: "İyi geceler ve tatlı rüyalar!",
    article: "die"
  },
  {
    id: 49,
    unit: 2,
    german: "Wie spät ist es?",
    plural: "-",
    turkish: "Saat kaç?",
    category: "Uhrzeiten",
    example: "Wie spät ist es jetzt? - Es ist zehn Uhr.",
    exampleTr: "Şimdi saat kaç? - Saat on.",
    article: ""
  },
  {
    id: 50,
    unit: 2,
    german: "Wie viel Uhr ist es?",
    plural: "-",
    turkish: "Saat kaç?",
    category: "Uhrzeiten",
    example: "Wie viel Uhr ist es? - Es ist halb zwei.",
    exampleTr: "Saat kaç? - Saat bir buçuk.",
    article: ""
  },
  {
    id: 51,
    unit: 2,
    german: "halb",
    plural: "-",
    turkish: "buçuk (Almancada sonraki saat söylenir)",
    category: "Uhrzeiten",
    example: "Es ist halb acht (07:30).",
    exampleTr: "Saat yedi buçuk.",
    article: ""
  },
  {
    id: 52,
    unit: 2,
    german: "Viertel nach",
    plural: "-",
    turkish: "çeyrek geçiyor",
    category: "Uhrzeiten",
    example: "Es ist Viertel nach neun (09:15).",
    exampleTr: "Saat dokuzu çeyrek geçiyor.",
    article: ""
  },
  {
    id: 53,
    unit: 2,
    german: "Viertel vor",
    plural: "-",
    turkish: "çeyrek var",
    category: "Uhrzeiten",
    example: "Es ist Viertel vor elf (10:45).",
    exampleTr: "Saat on bire çeyrek var.",
    article: ""
  },
  {
    id: 54,
    unit: 2,
    german: "der Montag",
    plural: "-",
    turkish: "Pazartesi",
    category: "Wochentage",
    example: "Am Montag fängt die Schule an.",
    exampleTr: "Pazartesi günü okul başlar.",
    article: "der"
  },
  {
    id: 55,
    unit: 2,
    german: "der Dienstag",
    plural: "-",
    turkish: "Salı",
    category: "Wochentage",
    example: "Am Dienstag habe ich Sport.",
    exampleTr: "Salı günü beden eğitimi dersim var.",
    article: "der"
  },
  {
    id: 56,
    unit: 2,
    german: "der Mittwoch",
    plural: "-",
    turkish: "Çarşamba",
    category: "Wochentage",
    example: "Mittwoch ist die Mitte der Woche.",
    exampleTr: "Çarşamba haftanın ortasıdır.",
    article: "der"
  },
  {
    id: 57,
    unit: 2,
    german: "der Donnerstag",
    plural: "-",
    turkish: "Perşembe",
    category: "Wochentage",
    example: "Am Donnerstag lerne ich Deutsch.",
    exampleTr: "Perşembe günü Almanca öğreniyorum.",
    article: "der"
  },
  {
    id: 58,
    unit: 2,
    german: "der Freitag",
    plural: "-",
    turkish: "Cuma",
    category: "Wochentage",
    example: "Freitag ist mein Lieblingstag.",
    exampleTr: "Cuma en sevdiğim gündür.",
    article: "der"
  },
  {
    id: 59,
    unit: 2,
    german: "der Samstag",
    plural: "-",
    turkish: "Cumartesi",
    category: "Wochentage",
    example: "Am Samstag schlafe ich lange.",
    exampleTr: "Cumartesi uzun uyurum.",
    article: "der"
  },
  {
    id: 60,
    unit: 2,
    german: "der Sonntag",
    plural: "-",
    turkish: "Pazar",
    category: "Wochentage",
    example: "Am Sonntag machen wir ein Picknick.",
    exampleTr: "Pazar günü piknik yaparız.",
    article: "der"
  },
  {
    id: 61,
    unit: 2,
    german: "das Wochenende",
    plural: "-",
    turkish: "hafta sonu",
    category: "Wochentage",
    example: "Schönes Wochenende!",
    exampleTr: "İyi hafta sonları!",
    article: "das"
  },
  {
    id: 62,
    unit: 2,
    german: "Wann?",
    plural: "-",
    turkish: "Ne zaman?",
    category: "Fragewörter",
    example: "Wann stehst du auf?",
    exampleTr: "Ne zaman kalkarsın?",
    article: ""
  },
  {
    id: 63,
    unit: 2,
    german: "Um wie viel Uhr?",
    plural: "-",
    turkish: "Saat kaçta?",
    category: "Fragewörter",
    example: "Um wie viel Uhr beginnt der Film?",
    exampleTr: "Film saat kaçta başlıyor?",
    article: ""
  }
];

// Pronunciation Helper using SpeechSynthesis
function speakGerman(text, rate = 0.9) {
  if (!('speechSynthesis' in window)) {
    console.warn("SpeechSynthesis not supported.");
    return;
  }
  window.speechSynthesis.cancel(); // Stop any pending speech
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'de-DE';
  utterance.rate = rate; // slightly slower for language learners
  
  // Prefer German voice if installed
  const voices = window.speechSynthesis.getVoices();
  const deVoice = voices.find(v => v.lang.startsWith('de') || v.lang === 'de-DE');
  if (deVoice) utterance.voice = deVoice;

  window.speechSynthesis.speak(utterance);
}
