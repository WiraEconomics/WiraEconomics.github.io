// Memastikan seluruh dokumen HTML dimuat sempurna sebelum mengeset fungsi
document.addEventListener("DOMContentLoaded", function () {
  /* ==========================================================================
     1. LOGIKA TAB MATERI (materi.html)
     ========================================================================== */
  var names = [
    "Pengertian Pasar",
    "Fungsi Pasar",
    "Aktivitas Ekonomi",
    "Harga & Harga Pasar",
  ];
  var tb = document.getElementById("tabs");
  var panes = document.querySelectorAll(".pane");

  if (tb && panes.length > 0) {
    tb.innerHTML = ""; // Membersihkan isi tab sebelum pembuatan ulang
    names.forEach(function (n, i) {
      var b = document.createElement("button");
      b.className = "tab" + (i === 0 ? " on" : "");
      b.textContent = n;
      b.onclick = function () {
        document.querySelectorAll(".tab").forEach(function (t, j) {
          t.classList.toggle("on", i === j);
          if (panes[j]) panes[j].classList.toggle("on", i === j);
        });
      };
      tb.appendChild(b);
    });
  }

  /* ==========================================================================
     2. LOGIKA SIMULASI PASAR (simulasi.html)
     ========================================================================== */
  var $ = function (i) {
    return document.getElementById(i);
  };

  if ($("sd") && $("ss") && $("sp") && $("ch") && $("res")) {
    function X(q) {
      return 40 + (q / 140) * 360;
    }
    function Y(p) {
      return 250 - (p / 60) * 230;
    }

    function line(f, c, d) {
      var pts = [];
      for (var q = 0; q <= 140; q += 2) {
        var p = f(q);
        if (p >= 0 && p <= 60)
          pts.push(X(q).toFixed(1) + "," + Y(p).toFixed(1));
      }
      return (
        '<polyline points="' +
        pts.join(" ") +
        '" fill="none" stroke="' +
        c +
        '" stroke-width="3" ' +
        (d ? 'stroke-dasharray="7 4"' : "") +
        "/>"
      );
    }

    function sim() {
      var sd = +$("sd").value,
        ss = +$("ss").value,
        pp = +$("sp").value;
      $("vd").textContent = (sd > 0 ? "+" : "") + sd;
      $("vs").textContent = (ss > 0 ? "+" : "") + ss;
      $("vp").textContent = "Rp" + (pp * 1000).toLocaleString("id-ID");

      var pe = (120 + sd - ss) / 4,
        qe = 2 * pe + ss;
      var qd = Math.max(0, 120 + sd - 2 * pp),
        qs = Math.max(0, 2 * pp + ss);
      var s = "";

      for (var i = 0; i <= 6; i++) {
        s +=
          '<line x1="40" x2="400" y1="' +
          Y(i * 10) +
          '" y2="' +
          Y(i * 10) +
          '" stroke="var(--line)"/><text x="34" y="' +
          (Y(i * 10) + 4) +
          '" text-anchor="end">' +
          i * 10 +
          "</text>";
      }
      for (var q = 0; q <= 140; q += 20) {
        s +=
          '<text x="' +
          X(q) +
          '" y="268" text-anchor="middle">' +
          q +
          "</text>";
      }

      s +=
        '<text x="220" y="285" text-anchor="middle">Jumlah (kg/hari)</text><text x="6" y="12">Harga (Rp ribu/kg)</text>';
      s +=
        line(
          function (q) {
            return (120 + sd - q) / 2;
          },
          "var(--ink)",
          true,
        ) +
        line(
          function (q) {
            return (q - ss) / 2;
          },
          "var(--pri)",
          false,
        );
      s +=
        '<line x1="40" x2="400" y1="' +
        Y(pp) +
        '" y2="' +
        Y(pp) +
        '" stroke="var(--mut)" stroke-dasharray="2 3"/>';

      if (pe >= 0 && pe <= 60 && qe >= 0 && qe <= 140) {
        s +=
          '<circle cx="' +
          X(qe) +
          '" cy="' +
          Y(pe) +
          '" r="7" fill="var(--pri)" stroke="var(--card)" stroke-width="2"/><text x="' +
          (X(qe) + 10) +
          '" y="' +
          (Y(pe) - 8) +
          '" style="font-weight:700;fill:var(--ink)">E</text>';
      }

      $("ch").innerHTML = s;

      var d = qs - qd;
      var k =
        Math.abs(pp - pe) < 1
          ? "Harga mendekati keseimbangan, pasar relatif stabil."
          : d > 0
            ? "Surplus " +
              d.toFixed(0) +
              " kg: barang tidak laku, harga cenderung turun."
            : "Kekurangan " +
              (-d).toFixed(0) +
              " kg: pembeli berebut, harga cenderung naik.";

      $("res").innerHTML =
        "<b>Harga keseimbangan: Rp" +
        Math.round(pe * 1000).toLocaleString("id-ID") +
        "/kg</b><br>Jumlah keseimbangan: " +
        qe.toFixed(0) +
        " kg/hari<br>Pada harga pilihanmu, diminta " +
        qd.toFixed(0) +
        " kg, ditawarkan " +
        qs.toFixed(0) +
        " kg.<br><i>" +
        k +
        "</i>";
    }

    ["sd", "ss", "sp"].forEach(function (i) {
      if ($(i)) $(i).oninput = sim;
    });

    document.querySelectorAll("[data-s]").forEach(function (b) {
      b.onclick = function () {
        var v = b.dataset.s.split(",");
        $("sd").value = v[0];
        $("ss").value = v[1];
        $("sp").value = 30;
        sim();
      };
    });

    sim();
  }

  /* ==========================================================================
     3. LOGIKA KUIS INTERAKTIF (kuis.html)
     ========================================================================== */
  var box = $("qz");
  if (box) {
    var Q1 = [
      [
        "Tempat bertemunya penjual dan pembeli untuk bertransaksi disebut ...",
        ["Pabrik", "Pasar", "Gudang", "Bank"],
        1,
        "Pasar adalah sarana bertemunya penjual dan pembeli, bisa fisik maupun online.",
      ],
      [
        "Jual beli lewat marketplace tanpa bertemu langsung termasuk ...",
        ["Pasar konkret", "Pasar abstrak", "Pasar gelap", "Pasar monopoli"],
        1,
        "Transaksi yang tidak mempertemukan barang dan pembeli secara langsung disebut pasar abstrak.",
      ],
      [
        "Menyalurkan barang dari produsen ke konsumen merupakan fungsi pasar sebagai ...",
        [
          "Pembentuk harga",
          "Sarana promosi",
          "Sarana distribusi",
          "Sumber informasi",
        ],
        2,
        "Fungsi distribusi memastikan barang sampai ke tangan konsumen.",
      ],
      [
        "Petani menanam cabai adalah contoh aktivitas ...",
        ["Konsumsi", "Distribusi", "Produksi", "Investasi"],
        2,
        "Menghasilkan barang atau jasa disebut produksi.",
      ],
      [
        "Jika harga naik dan jumlah barang yang diminta turun, ini menggambarkan ...",
        [
          "Hukum permintaan",
          "Hukum penawaran",
          "Harga keseimbangan",
          "Surplus",
        ],
        0,
        "Hukum permintaan: harga naik, jumlah diminta turun (ceteris paribus).",
      ],
      [
        "Harga keseimbangan terbentuk ketika ...",
        [
          "Penjual untung besar",
          "Jumlah diminta = jumlah ditawarkan",
          "Harga ditetapkan pemerintah",
          "Barang melimpah",
        ],
        1,
        "Titik temu permintaan dan penawaran menghasilkan harga dan jumlah keseimbangan.",
      ],
      [
        "Pada harga Rp40.000/kg diminta 40 kg dan ditawarkan 80 kg. Kondisi pasarnya ...",
        ["Kekurangan 40 kg", "Seimbang", "Surplus 40 kg", "Surplus 80 kg"],
        2,
        "Penawaran lebih besar dari permintaan sebesar 80 − 40 = 40 kg, sehingga surplus.",
      ],
      [
        "Saat panen raya, penawaran cabai naik. Dampaknya terhadap harga keseimbangan adalah ...",
        ["Harga naik", "Harga turun", "Harga tetap", "Permintaan hilang"],
        1,
        "Kurva penawaran bergeser ke kanan, titik keseimbangan bergeser ke harga lebih rendah dan jumlah lebih banyak.",
      ],
    ];

    var Q2 = [
      [
        "Pasar yang hanya buka pada hari pasaran tertentu disebut pasar ...",
        ["Harian", "Mingguan", "Musiman", "Tahunan"],
        1,
        "Pasar mingguan beroperasi pada hari pasaran tertentu, sedangkan pasar harian buka setiap hari.",
      ],
      [
        "Pasar Ramadan yang hanya ramai menjelang Idulfitri termasuk pasar berdasarkan waktu yaitu ...",
        ["Harian", "Mingguan", "Musiman", "Tahunan"],
        2,
        "Pasar musiman berlangsung pada masa atau momentum tertentu seperti bulan Ramadan.",
      ],
      [
        "Perdagangan kopi atau karet untuk kebutuhan ekspor lintas negara termasuk pasar ...",
        ["Lokal", "Regional", "Nasional", "Internasional"],
        3,
        "Pasar internasional melayani transaksi lintas negara seperti ekspor dan impor.",
      ],
      [
        "Struktur pasar dengan satu penjual dan tidak memiliki barang pengganti dekat adalah ...",
        ["Persaingan sempurna", "Monopoli", "Oligopoli", "Monopolistik"],
        1,
        "Contoh pasar monopoli adalah layanan listrik rumah tangga karena penjualnya tunggal.",
      ],
      [
        "Layanan seluler dan industri semen biasanya termasuk contoh pasar ...",
        ["Monopoli", "Oligopoli", "Persaingan sempurna", "Monopsoni"],
        1,
        "Oligopoli terdiri atas beberapa penjual besar yang saling memengaruhi harga.",
      ],
      [
        "Pasar yang banyak penjualnya menawarkan barang serupa namun berbeda merek/model (seperti pakaian) disebut ...",
        [
          "Persaingan sempurna",
          "Monopoli",
          "Persaingan monopolistik",
          "Oligopoli",
        ],
        2,
        "Persaingan monopolistik menjual produk serupa tapi punya ciri khas merek atau model.",
      ],
      [
        "Struktur pasar yang hanya memiliki satu pembeli disebut ...",
        ["Monopoli", "Oligopoli", "Monopsoni", "Abstrak"],
        2,
        "Monopsoni adalah keadaan pasar yang dikuasai oleh satu pembeli.",
      ],
      [
        "Salah satu kelebihan utama pasar digital (marketplace) dibandingkan pasar tradisional adalah ...",
        [
          "Barang bisa disentuh langsung",
          "Tawar-menawar tatap muka",
          "Jangkauan luas & mudah membandingkan harga",
          "Tidak ada ongkos kirim",
        ],
        2,
        "Marketplace memudahkan pembeli membandingkan harga dan ulasan dari banyak toko tanpa batas lokasi.",
      ],
    ];

    var activeQ = Q1;
    var activeKey = "wira_hs_quiz1";
    var qi = 0,
      sc = 0,
      dn = false;

    // Helper Simpan & Tampilkan Skor Terbaik (localStorage)
    function saveHighScore(key, pct) {
      var prev = Number(localStorage.getItem(key) || 0);
      if (pct > prev) {
        localStorage.setItem(key, String(pct));
        return true;
      }
      return false;
    }

    function setBadge(elId, storageKey) {
      var el = $(elId);
      var val = localStorage.getItem(storageKey);
      if (!el) return;
      if (val !== null) {
        el.textContent = "🏆 Skor Terbaik: " + val + "%";
        el.classList.add("done");
      } else {
        el.textContent = "Belum ada skor";
        el.classList.remove("done");
      }
    }

    function updateHighScores() {
      setBadge("hs-quiz-1", "wira_hs_quiz1");
      setBadge("hs-quiz-2", "wira_hs_quiz2");
      setBadge("hs-game-1", "wira_hs_game1");
    }

    updateHighScores();

    // Tombol Hapus / Reset Semua Skor Terbaik
    var resetHsBtn = $("reset-hs");
    if (resetHsBtn) {
      resetHsBtn.onclick = function () {
        if (confirm("Hapus semua skor terbaik kuis dan mini-game?")) {
          localStorage.removeItem("wira_hs_quiz1");
          localStorage.removeItem("wira_hs_quiz2");
          localStorage.removeItem("wira_hs_game1");
          updateHighScores();
        }
      };
    }

    function show() {
      if (qi >= activeQ.length) {
        var p = Math.round((sc / activeQ.length) * 100);
        var isNew = saveHighScore(activeKey, p);
        updateHighScores();
        box.innerHTML =
          '<h3 style="margin-top:0">Skor kamu: ' +
          sc +
          " / " +
          activeQ.length +
          " (" +
          p +
          "%)" +
          (isNew ? " — Rekor Baru! 🎉" : "") +
          "</h3><p>" +
          (p >= 75
            ? "Hebat! Kamu sudah paham materi ini dengan baik."
            : p >= 50
              ? "Cukup baik. Ulangi materi dan coba simulasi agar makin paham."
              : "Jangan menyerah. Baca ulang materi atau E-Modul PDF dulu.") +
          '</p><button class="btn" id="rs">Ulangi Kuis</button>';
        $("rs").onclick = function () {
          qi = 0;
          sc = 0;
          show();
        };
        return;
      }

      var q = activeQ[qi];
      dn = false;
      box.innerHTML =
        '<div class="bar"><i style="width:' +
        (qi / activeQ.length) * 100 +
        '%"></i></div><small>Soal ' +
        (qi + 1) +
        " dari " +
        activeQ.length +
        '</small><h3 style="margin:6px 0 10px">' +
        q[0] +
        '</h3><div id="op"></div><div class="fb" id="fb"></div><div id="nx"></div>';

      q[1].forEach(function (t, i) {
        var b = document.createElement("button");
        b.className = "opt";
        b.textContent = String.fromCharCode(65 + i) + ". " + t;
        b.onclick = function () {
          if (dn) return;
          dn = true;
          var all = $("op").children;
          for (var j = 0; j < all.length; j++) {
            all[j].disabled = true;
            if (j == q[2]) all[j].classList.add("ok");
          }
          if (i == q[2]) sc++;
          else b.classList.add("bad");

          $("fb").innerHTML =
            (i == q[2]
              ? "<b style='color:var(--ok)'>Benar!</b> "
              : "<b style='color:var(--bad)'>Kurang tepat.</b> ") + q[3];
          $("nx").innerHTML =
            '<button class="btn" style="margin-top:12px" id="nb">' +
            (qi == activeQ.length - 1 ? "Lihat Skor" : "Soal Berikutnya") +
            "</button>";
          $("nb").onclick = function () {
            qi++;
            show();
          };
        };
        $("op").appendChild(b);
      });
    }

    // Logika Menu Thumbnail <-> Kuis & Mini-Game
    var menu = $("quiz-menu");
    var qWrap = $("quiz-wrapper");
    var gWrap = $("game-wrapper");
    var gmBox = $("gm");
    var timerInt = null;

    function backToMenu() {
      clearInterval(timerInt);
      if (qWrap) qWrap.style.display = "none";
      if (gWrap) gWrap.style.display = "none";
      if (menu) menu.style.display = "grid";
      if ($("reset-wrap")) $("reset-wrap").style.display = "block";
      updateHighScores();
    }

    function openQuiz(questions, storageKey) {
      activeQ = questions;
      activeKey = storageKey;
      qi = 0;
      sc = 0;
      menu.style.display = "none";
      gWrap.style.display = "none";
      qWrap.style.display = "block";
      if ($("reset-wrap")) $("reset-wrap").style.display = "none";
      show();
    }

    document.querySelectorAll(".back-menu").forEach(function (b) {
      b.onclick = backToMenu;
    });

    if ($("start-quiz-1")) {
      $("start-quiz-1").onclick = function () {
        openQuiz(Q1, "wira_hs_quiz1");
      };
    }

    if ($("start-quiz-2")) {
      $("start-quiz-2").onclick = function () {
        openQuiz(Q2, "wira_hs_quiz2");
      };
    }

    /* ---------- MINI-GAME: TEBAK SURPLUS / KEKURANGAN ---------- */
    if ($("start-game-1") && gmBox) {
      var gScenarios = [
        {
          p: "Rp20.000",
          d: 100,
          s: 20,
          ans: "shortage",
          note: "Diminta (100) > Ditawarkan (20) → Kekurangan 80 kg.",
        },
        {
          p: "Rp25.000",
          d: 80,
          s: 40,
          ans: "shortage",
          note: "Diminta (80) > Ditawarkan (40) → Kekurangan 40 kg.",
        },
        {
          p: "Rp30.000",
          d: 60,
          s: 60,
          ans: "eq",
          note: "Diminta (60) = Ditawarkan (60) → Harga Seimbang.",
        },
        {
          p: "Rp35.000",
          d: 40,
          s: 80,
          ans: "surplus",
          note: "Ditawarkan (80) > Diminta (40) → Surplus 40 kg.",
        },
        {
          p: "Rp40.000",
          d: 20,
          s: 100,
          ans: "surplus",
          note: "Ditawarkan (100) > Diminta (20) → Surplus 80 kg.",
        },
        {
          p: "Rp15.000",
          d: 120,
          s: 50,
          ans: "shortage",
          note: "Diminta (120) > Ditawarkan (50) → Kekurangan 70 kg.",
        },
        {
          p: "Rp50.000",
          d: 10,
          s: 90,
          ans: "surplus",
          note: "Ditawarkan (90) > Diminta (10) → Surplus 80 kg.",
        },
      ];

      var gIdx = 0,
        gScore = 0,
        gTime = 10,
        gLocked = false;

      function startGame() {
        gIdx = 0;
        gScore = 0;
        gScenarios.sort(function () {
          return Math.random() - 0.5;
        });
        renderGame();
      }

      function renderGame() {
        clearInterval(timerInt);
        if (gIdx >= gScenarios.length) {
          var pct = Math.round((gScore / gScenarios.length) * 100);
          var isNew = saveHighScore("wira_hs_game1", pct);
          updateHighScores();
          gmBox.innerHTML =
            '<h3 style="margin-top:0">Permainan Selesai!</h3>' +
            "<p>Skor kamu: <b>" +
            gScore +
            " / " +
            gScenarios.length +
            " (" +
            pct +
            "%)</b>" +
            (isNew
              ? ' <span style="color:var(--ok);font-weight:700">· Rekor Baru! 🎉</span>'
              : "") +
            '</p><button class="btn" id="g-retry">Main Lagi</button>';
          $("g-retry").onclick = startGame;
          return;
        }

        var item = gScenarios[gIdx];
        gTime = 10;
        gLocked = false;

        gmBox.innerHTML =
          '<div class="game-head">' +
          "<span>Ronde " +
          (gIdx + 1) +
          " / " +
          gScenarios.length +
          "</span>" +
          '<span class="timer-badge" id="g-timer">⏱ ' +
          gTime +
          "d</span>" +
          "</div>" +
          '<h3 style="margin:6px 0">Pada harga ' +
          item.p +
          "/kg, kondisi pasar adalah...</h3>" +
          '<div class="game-stats">' +
          '<div class="game-stat-box"><small>Permintaan (Diminta)</small><b>' +
          item.d +
          " kg</b></div>" +
          '<div class="game-stat-box"><small>Penawaran (Ditawarkan)</small><b>' +
          item.s +
          " kg</b></div>" +
          "</div>" +
          '<div class="game-actions">' +
          '<button class="opt" data-a="shortage" style="text-align:center">Kekurangan</button>' +
          '<button class="opt" data-a="eq" style="text-align:center">Seimbang</button>' +
          '<button class="opt" data-a="surplus" style="text-align:center">Surplus</button>' +
          "</div>" +
          '<div class="fb" id="g-fb"></div>' +
          '<div id="g-nx"></div>';

        timerInt = setInterval(function () {
          gTime--;
          var tEl = $("g-timer");
          if (tEl) {
            tEl.textContent = "⏱ " + gTime + "d";
            if (gTime <= 3) tEl.classList.add("urgent");
          }
          if (gTime <= 0) {
            clearInterval(timerInt);
            finishRound(null, item);
          }
        }, 1000);

        gmBox.querySelectorAll("[data-a]").forEach(function (btn) {
          btn.onclick = function () {
            if (gLocked) return;
            clearInterval(timerInt);
            finishRound(btn.dataset.a, item);
          };
        });
      }

      function finishRound(choice, item) {
        gLocked = true;
        gmBox.querySelectorAll("[data-a]").forEach(function (b) {
          b.disabled = true;
          if (b.dataset.a === item.ans) b.classList.add("ok");
          else if (b.dataset.a === choice) b.classList.add("bad");
        });

        var msg = "";
        if (choice === item.ans) {
          gScore++;
          msg = "<b style='color:var(--ok)'>Benar!</b> " + item.note;
        } else if (choice === null) {
          msg = "<b style='color:var(--bad)'>Waktu habis!</b> " + item.note;
        } else {
          msg = "<b style='color:var(--bad)'>Kurang tepat.</b> " + item.note;
        }

        $("g-fb").innerHTML = msg;
        $("g-nx").innerHTML =
          '<button class="btn" style="margin-top:12px" id="g-next">' +
          (gIdx === gScenarios.length - 1 ? "Lihat Skor" : "Lanjut") +
          "</button>";
        $("g-next").onclick = function () {
          gIdx++;
          renderGame();
        };
      }

      $("start-game-1").onclick = function () {
        menu.style.display = "none";
        qWrap.style.display = "none";
        gWrap.style.display = "block";
        startGame();
        if ($("reset-wrap")) $("reset-wrap").style.display = "none";
      };
    }
  }
});
