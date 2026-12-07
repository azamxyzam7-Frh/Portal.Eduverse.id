(() => {
  const explanations = [
    'Perkalian 12 dengan 8 menghasilkan 96.',
    'Akar kuadrat 144 adalah 12 karena 12 × 12 = 144.',
    'Newton (N) adalah satuan gaya dalam Sistem Internasional.',
    'Cahaya di ruang hampa merambat sekitar 300.000 kilometer per detik.',
    'Mitokondria menghasilkan sebagian besar energi yang dapat digunakan sel melalui respirasi seluler.',
    'Na berasal dari nama Latin natrium, yaitu natrium.',
    'Proklamasi kemerdekaan Indonesia dibacakan pada 17 Agustus 1945.',
    'Menurut KBBI, bentuk bakunya adalah apotek.',
    'Kurangi kedua ruas dengan 5, sehingga 3x = 15 dan x = 5.',
    'Menurut teorema Pythagoras, sisi miring = √(6² + 8²) = 10.',
    'Luas persegi panjang = panjang × lebar = 9 × 4 = 36 cm².',
    'Energi kinetik dirumuskan sebagai ½mv², dengan m massa dan v kecepatan.',
    'Hukum Ohm menyatakan I = V/R, jadi 12/4 = 3 A.',
    'Setiap cabang paralel terhubung pada dua titik yang sama sehingga tegangannya sama.',
    'Usus halus memiliki vili yang memperluas permukaan penyerapan sari makanan.',
    'Fotosintesis menggunakan air, karbon dioksida, dan cahaya untuk menghasilkan glukosa dan oksigen.',
    'Persilangan Aa × Aa menghasilkan AA, Aa, Aa, dan aa; satu dari empat adalah aa.',
    'Nukleus mengandung materi genetik dan mengatur aktivitas sel.',
    'Larutan dengan pH kurang dari 7 bersifat asam.',
    'Satu molekul air terdiri atas dua atom hidrogen dan satu atom oksigen: H₂O.',
    'Na menyerahkan elektron kepada Cl sehingga terbentuk ion yang saling tarik-menarik.',
    'Fe adalah lambang besi, dari nama Latin ferrum.',
    'Teks eksposisi terdiri atas tesis, rangkaian argumentasi, dan penegasan ulang.',
    'Huruf kapital digunakan di awal kalimat dan pada nama kota Jakarta.',
    'Malas berlawanan makna dengan rajin.',
    'Bentuk baku menurut KBBI adalah risiko.',
    'Kutai dikenal sebagai kerajaan Hindu tertua di Indonesia berdasarkan prasasti Yupa.',
    'VOC atau Vereenigde Oostindische Compagnie didirikan pada tahun 1602.',
    'Gajah Mada mengucapkan Sumpah Palapa saat menjabat sebagai mahapatih Majapahit.',
    'Perang Diponegoro atau Perang Jawa berlangsung dari 1825 hingga 1830.',
    '4 × 500.000 cm = 2.000.000 cm, setara dengan 20 km.',
    'Ada tiga angka genap dari enam kemungkinan, sehingga peluangnya 3/6 = 1/2.',
    'Jumlah data 40 dibagi 5 menghasilkan mean 8.',
    'Suku ke-10 = 3 + (10 − 1) × 4 = 39.',
    'Kalor untuk perubahan suhu dihitung dengan Q = m × c × ΔT.',
    'Cepat rambat gelombang v = f × λ = 5 × 2 = 10 m/s.',
    'Bunyi membutuhkan medium sehingga tidak dapat merambat dalam ruang hampa.',
    'Tekanan hidrostatis bertambah dengan kedalaman: p = ρgh.',
    'Alveolus berdinding tipis dan dikelilingi kapiler untuk pertukaran oksigen dan karbon dioksida.',
    'Urutan takson dari luas ke khusus adalah Kingdom, Filum, Kelas, Ordo, Famili, Genus, Spesies.',
    'Kloroplas ditemukan pada sel tumbuhan dan menjadi tempat fotosintesis.',
    'Secara umum sekitar 10% energi berpindah ke tingkat trofik berikutnya.',
    'Satu mol mengandung sekitar 6,02 × 10²³ partikel, yaitu bilangan Avogadro.',
    'Jumlah mol = massa/Mr = 9/18 = 0,5 mol.',
    'Angka di depan H₂O pada persamaan setara tersebut adalah 2.',
    'Alkana rantai terbuka jenuh memiliki rumus umum CₙH₂ₙ₊₂.',
    'Teras berita merangkum informasi terpenting pada bagian awal berita.',
    'Personifikasi memberikan sifat manusia, seperti berbisik, kepada benda atau gejala alam.',
    'Teks prosedur menggunakan kata urutan untuk menjelaskan langkah-langkah.',
    'Amanat adalah pesan moral yang ingin disampaikan melalui cerita.',
    'Budi Utomo, didirikan pada 1908, sering disebut organisasi modern pertama di Indonesia.',
    'Hari Pahlawan diperingati setiap 10 November untuk mengenang Pertempuran Surabaya.',
    'Samudera Pasai lazim disebut sebagai salah satu kerajaan Islam paling awal di Nusantara.',
    'Perang Dunia II di Eropa dimulai pada 1939 ketika Jerman menginvasi Polandia.',
    'Merkurius adalah planet dengan orbit paling dekat ke Matahari.',
    'Energi Matahari berasal dari fusi inti hidrogen menjadi helium.',
    'Rotasi Bumi membuat suatu wilayah bergantian menghadap dan membelakangi Matahari.',
    'Gerhana Matahari terjadi saat Bulan berada di antara Matahari dan Bumi.',
    'Gravitasi permukaan Bulan sekitar seperenam gravitasi permukaan Bumi.',
    'Warna biru pada bintang menunjukkan suhu permukaan yang lebih tinggi daripada warna merah.',
    'Perbesaran teleskop = panjang fokus objektif dibagi panjang fokus okuler.',
    'Neil Armstrong menjadi orang pertama yang berjalan di Bulan pada 1969.',
    'Tahun cahaya adalah jarak yang ditempuh cahaya dalam satu tahun.',
    'Proposisi adalah kalimat deklaratif yang dapat dinilai benar atau salah.',
    'Implikasi P → Q hanya salah ketika P benar tetapi Q salah.',
    'Ad hominem menyerang pribadi pembicara alih-alih menanggapi argumennya.',
    'Filsafat berasal dari philosophia, yang berarti cinta kebijaksanaan.',
    'Biner 1011 = 1×8 + 0×4 + 1×2 + 1×1 = 11.',
    'Satu byte terdiri atas 8 bit.',
    'DNS menerjemahkan nama domain menjadi alamat IP.',
    'Dekomposisi membagi masalah kompleks menjadi bagian yang lebih kecil dan mudah dikelola.',
    'Akson menghantarkan impuls menjauhi badan sel menuju ujung neuron.',
    'Serebelum membantu mengatur koordinasi gerak dan keseimbangan.',
    'Neurotransmiter adalah zat pembawa pesan kimia yang dilepaskan pada sinaps.',
    'Spaced repetition mengulang materi dengan jeda yang semakin panjang untuk memperkuat ingatan.'
  ];
  const style = document.createElement('style');
  style.textContent = `.quiz-settings{margin:20px 0;padding:18px 20px;display:flex;align-items:center;justify-content:space-between;gap:16px}.quiz-settings label{font-weight:700}.quiz-settings select{max-width:200px}.quiz-history{margin-top:30px}.quiz-history-list{margin-top:12px}.quiz-history-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 0;border-top:1px solid var(--line)}.quiz-history-row small{display:block;color:var(--muted)}.quiz-history-score{font-size:20px;font-weight:800;color:var(--brand)}.quiz-explanation{margin:18px 0 0;padding:16px;border-radius:10px;background:var(--soft);color:var(--ink);line-height:1.6}.quiz-explanation p{margin:5px 0 0}.quiz-timer{font-weight:800;color:var(--brand);white-space:nowrap}.quiz-review{margin-top:16px}.quiz-review details{padding:16px 0;border-top:1px solid var(--line)}.quiz-review summary{cursor:pointer;font-weight:700}.quiz-review p{margin:8px 0 0;line-height:1.6}.quiz-feedback{display:flex;flex-wrap:wrap;gap:14px;justify-content:space-between;align-items:center;margin-top:16px}.quiz-saving{margin:12px 0 0}.quiz-menu .quiz-subject-grid{margin-bottom:8px}@media(max-width:560px){.quiz-settings{align-items:stretch;flex-direction:column}.quiz-settings select{max-width:none}.quiz-meta{flex-wrap:wrap}.quiz-feedback .btn{width:100%;justify-content:center}}`;
  document.head.append(style);

  const originalMenu = V.quiz;
  let history = [], historyState = 'loading', saveState = '', timer = null;
  const historyHTML = () => `<section class="card quiz-history" aria-labelledby="quiz-history-title"><div class="section-heading"><div><h3 id="quiz-history-title">Riwayat kuis</h3><p class="mut">Hasil tersimpan untuk browser ini, hingga 50 kuis terakhir.</p></div><button class="btn line sm" data-a="refreshQuizHistory">Muat ulang</button></div>${historyState === 'loading' ? '<p class="mut" role="status">Memuat riwayat...</p>' : historyState === 'error' ? '<p class="mut" role="status">Riwayat belum dapat dimuat. Coba muat ulang.</p>' : history.length ? `<div class="quiz-history-list">${history.map(item => `<div class="quiz-history-row"><div><b>${item.subject === -1 ? 'Soal campuran' : esc(SUB[item.subject]?.[0] || 'Mata pelajaran')}</b><small>${new Date(item.createdAt).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })} · ${item.correct}/${item.total} benar</small></div><span class="quiz-history-score">${item.score}%</span></div>`).join('')}</div>` : '<p class="mut">Belum ada riwayat. Selesaikan kuis pertamamu untuk melihat hasilnya di sini.</p>'}</section>`;
  async function fetchHistory() {
    historyState = 'loading';
    try {
      let response = await fetch('/api/quiz-history', { cache: 'no-store' });
      if (!response.ok) throw new Error('history unavailable');
      let data = await response.json();
      if (!data.sessionReady) {
        response = await fetch('/api/quiz-history', { cache: 'no-store' });
        if (!response.ok) throw new Error('history unavailable');
        data = await response.json();
        if (!data.sessionReady) throw new Error('cookies unavailable');
      }
      history = data.history;
      D.scores = [...legacyScores, ...history.map(item => item.score)];
      historyState = 'ready';
    } catch { historyState = 'error'; }
    if (D.page === 'quiz' && !Q.on) render();
  }
  A.refreshQuizHistory = () => { fetchHistory(); render(); };
  const showTime = () => {
    if (!Q.deadline) return '';
    const remaining = Math.max(0, Math.ceil((Q.deadline - Date.now()) / 1000));
    return `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}`;
  };
  async function saveResult() {
    saveState = 'Menyimpan hasil...';
    try {
      const response = await fetch('/api/quiz-history', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: Q.id, subject: QS, correct: Q.s, total: QZ.length }) });
      if (!response.ok) throw new Error('save unavailable');
      saveState = 'Hasil tersimpan di riwayat browser ini.';
      fetchHistory();
    } catch { saveState = 'Hasil belum tersimpan. Coba simpan lagi.'; }
    if (D.page === 'quiz' && Q.finished) render();
  }
  A.retryQuizSave = () => { saveResult(); render(); };
  function finish(expired = false) {
    if (Q.finished) return;
    clearInterval(timer);
    Q.finished = true;
    Q.expired = expired;
    Q.i = QZ.length;
    const score = Math.round(Q.s / QZ.length * 100);
    log('Kuis selesai', 'Skor ' + score + '%', 'quiz');
    saveResult();
    if (D.page === 'quiz') render();
  }
  A.start = subject => {
    if (subject !== undefined) QS = subject;
    const pool = BANK.filter(q => QS < 0 || q[0] === QS).slice();
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    QZ = pool.slice(0, 8);
    const minutes = Number(document.querySelector('#quiz-duration')?.value || 0);
    clearInterval(timer);
    Q = { i: 0, s: 0, a: null, on: 1, answers: [], id: crypto.randomUUID(), deadline: minutes ? Date.now() + minutes * 60000 : 0, finished: false };
    saveState = '';
    if (Q.deadline) timer = setInterval(() => { if (Date.now() >= Q.deadline) finish(true); else { const el = document.querySelector('#quiz-clock'); if (el) el.textContent = showTime(); } }, 250);
    render();
    scrollTo(0, 0);
  };
  A.next = () => { Q.i++; Q.a = null; if (Q.i >= QZ.length) finish(); else render(); };
  A.quizMenu = () => { clearInterval(timer); Q.on = 0; render(); fetchHistory(); scrollTo(0, 0); };
  V.quiz = () => {
    if (!Q.on) {
      const menu = originalMenu();
      const settings = `<section class="card quiz-settings"><div><label for="quiz-duration">Batas waktu opsional</label><p class="mut">Waktu habis? Kuis akan dinilai otomatis.</p></div><select id="quiz-duration"><option value="0">Tanpa batas waktu</option><option value="5">5 menit</option><option value="10">10 menit</option><option value="15">15 menit</option></select></section>`;
      return menu.replace('<section class="quiz-subjects"', `${settings}<section class="quiz-subjects"`).replace('</div></section></div>', `</div></section>${historyHTML()}</div>`);
    }
    if (Q.finished) {
      const percent = Math.round(Q.s / QZ.length * 100);
      return `<div class="quiz-wrap"><div class="card quiz-intro quiz-card"><span class="eyebrow">${Q.expired ? 'WAKTU HABIS' : 'KUIS SELESAI'}</span><div class="big">${percent}%</div><h2>${percent >= 75 ? 'Kerja bagus!' : 'Terus berlatih!'}</h2><p class="mut">${Q.expired ? 'Jawaban yang belum diisi dihitung salah.' : 'Pelajari pembahasan di bawah untuk memperkuat pemahamanmu.'}</p><div class="result-metrics"><div><b>${Q.s}</b><span>Jawaban benar</span></div><div><b>${QZ.length - Q.s}</b><span>Perlu dipelajari</span></div><div><b>${QZ.length}</b><span>Total soal</span></div></div><p class="mut quiz-saving" role="status">${saveState}</p>${saveState.startsWith('Hasil belum') ? '<button class="btn line sm" data-a="retryQuizSave">Coba simpan lagi</button>' : ''}<div class="row"><button class="btn" data-a="start">Ulangi kuis</button><button class="btn line" data-a="quizMenu">Pilih kuis &amp; riwayat</button></div></div><section class="card quiz-review"><h3>Pembahasan jawaban</h3><p class="mut">Tinjau kembali setiap soal dan jawabanmu.</p>${QZ.map((q, i) => `<details><summary>${i + 1}. ${esc(q[1])}</summary><p class="mut">Jawabanmu: ${Q.answers[i] === undefined ? 'Belum dijawab' : esc(q[2][Q.answers[i]])}</p><p><b>Jawaban benar:</b> ${esc(q[2][q[3]])}</p><p>${esc(explanations[BANK.indexOf(q)] || '')}</p></details>`).join('')}</section></div>`;
    }
    const q = QZ[Q.i];
    return `<div class="quiz-wrap"><div class="card quiz-card"><div class="quiz-meta"><span class="tag">${SUB[q[0]][0]}</span><span class="mut">Soal ${Q.i + 1} dari ${QZ.length}</span>${Q.deadline ? `<span class="quiz-timer" aria-label="Waktu tersisa"><span aria-hidden="true">${ic('clock',16)}</span> <span id="quiz-clock">${showTime()}</span></span>` : ''}</div><div class="bar" role="progressbar" aria-label="Progres kuis" aria-valuemin="0" aria-valuemax="${QZ.length}" aria-valuenow="${Q.i}"><span style="width:${Q.i / QZ.length * 100}%"></span></div><div class="quiz-question-label">PERTANYAAN ${Q.i + 1}</div><h2>${esc(q[1])}</h2><div class="quiz-options">${q[2].map((option, i) => `<button class="opt ${Q.a === null ? '' : i === q[3] ? 'ok' : i === Q.a ? 'no' : ''}" data-o="${i}" ${Q.a === null ? '' : 'disabled'}><span class="quiz-option-letter" aria-hidden="true">${String.fromCharCode(65 + i)}</span><span>${esc(option)}</span></button>`).join('')}</div>${Q.a !== null ? `<div class="quiz-explanation" role="status"><b>${Q.a === q[3] ? 'Benar!' : 'Belum tepat.'} Jawaban: ${esc(q[2][q[3]])}</b><p>${esc(explanations[BANK.indexOf(q)] || '')}</p></div><div class="quiz-feedback"><button class="btn" data-a="next">${Q.i + 1 === QZ.length ? 'Lihat hasil' : 'Lanjut'} ${ic('arr',16)}</button></div>` : ''}</div></div>`;
  };
  fetchHistory();
  if (D.page === 'quiz') { Q.on = 0; render(); }
})();
