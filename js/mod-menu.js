(function () {
  'use strict';

  var S = window.MyPolitikSave;
  if (!S || !S.loadPlayer || !S.updatePlayer) {
    console.error('[MOD MENU] MyPolitikSave tidak tersedia.');
    return;
  }

  if (document.getElementById('mod-cheat-button')) return;

  var css = document.createElement('style');
  css.textContent = `
    #mod-cheat-button {
      position:fixed;right:16px;bottom:85px;z-index:9998;
      background:#b58b35;color:#111;border:0;border-radius:30px;
      padding:13px 18px;font-weight:800;box-shadow:0 4px 18px #0006;
    }
    #mod-cheat-overlay {
      position:fixed;inset:0;z-index:9999;background:#000b;
      display:none;align-items:center;justify-content:center;padding:14px;
    }
    #mod-cheat-box {
      background:#171b24;color:#f5f5f5;width:100%;max-width:540px;
      max-height:85vh;overflow:auto;border:1px solid #a9853b;
      border-radius:15px;padding:18px;
    }
    #mod-cheat-box h2 {margin:0 0 14px;color:#e5bd65}
    .mod-tabs {display:flex;gap:7px;flex-wrap:wrap;margin-bottom:15px}
    .mod-tabs button,.mod-actions button {
      border:1px solid #777;background:#292f3b;color:white;
      border-radius:8px;padding:9px 12px;
    }
    .mod-tabs button.active {background:#a9853b;color:#111}
    .mod-fields {display:grid;grid-template-columns:1fr 1fr;gap:12px}
    .mod-field {display:flex;flex-direction:column;gap:5px}
    .mod-field label {font-size:13px;color:#ccc}
    .mod-field input {
      width:100%;box-sizing:border-box;padding:10px;
      border:1px solid #596171;border-radius:7px;
      background:#0e1219;color:white;
    }
    .mod-actions {display:flex;gap:9px;margin-top:18px;flex-wrap:wrap}
    .mod-actions .save {background:#b58b35;color:#111;font-weight:bold}
    .mod-note {font-size:12px;color:#aaa;margin-top:12px}
    @media(max-width:420px) {
      .mod-fields {grid-template-columns:1fr}
    }
  `;
  document.head.appendChild(css);

  var btn = document.createElement('button');
  btn.id = 'mod-cheat-button';
  btn.textContent = '⚙ CHEAT MENU';
  document.body.appendChild(btn);

  var overlay = document.createElement('div');
  overlay.id = 'mod-cheat-overlay';
  overlay.innerHTML = `
    <div id="mod-cheat-box" role="dialog" aria-modal="true">
      <h2>⚙ NUSA POLITIK — MOD MENU</h2>
      <div class="mod-tabs">
        <button class="active" data-tab="ekonomi">💰 Ekonomi</button>
        <button data-tab="profil">👤 Profil</button>
        <button data-tab="masa">📅 Masa</button>
      </div>

      <section data-panel="ekonomi">
        <div class="mod-fields">
          <div class="mod-field"><label>MYR</label><input type="number" min="0" data-key="myr"></div>
          <div class="mod-field"><label>Influence Points (IP)</label><input type="number" min="0" data-key="ip"></div>
          <div class="mod-field"><label>Action Points (AP)</label><input type="number" min="0" data-key="ap"></div>
          <div class="mod-field"><label>Reputasi (0–100)</label><input type="number" min="0" max="100" data-key="reputasi"></div>
        </div>
      </section>

      <section data-panel="profil" hidden>
        <div class="mod-fields">
          <div class="mod-field"><label>Nama pemain</label><input type="text" data-key="nama"></div>
          <div class="mod-field"><label>Umur</label><input type="number" min="18" max="100" data-key="umur"></div>
          <div class="mod-field"><label>Jawatan</label><input type="text" data-key="jawatan"></div>
          <div class="mod-field"><label>Parti</label><input type="text" data-key="parti"></div>
        </div>
      </section>

      <section data-panel="masa" hidden>
        <div class="mod-fields">
          <div class="mod-field"><label>Tahun</label><input type="number" min="1900" max="2200" data-key="tahun"></div>
          <div class="mod-field"><label>Bulan (1–12)</label><input type="number" min="1" max="12" data-key="bulan"></div>
        </div>
      </section>

      <div class="mod-actions">
        <button class="save" id="mod-save">💾 Simpan perubahan</button>
        <button id="mod-refresh">↻ Muat semula</button>
        <button id="mod-close">Tutup</button>
      </div>
      <p class="mod-note">Mod menu untuk salinan permainan sendiri. Perubahan disimpan pada profil semasa.</p>
      <p id="mod-status" role="status"></p>
    </div>
  `;
  document.body.appendChild(overlay);

  function profil() {
    return S.loadPlayer();
  }

  function muat() {
    var p = profil();
    if (!p) {
      document.getElementById('mod-status').textContent =
        'Tiada profil pemain. Cipta atau buka watak dahulu.';
      return;
    }

    var d = p.demografik || {};
    var values = {
      myr: p.myr, ip: p.ip, ap: p.ap, reputasi: p.reputasi,
      nama: p.nama, umur: d.umur, jawatan: p.jawatan,
      parti: p.parti, tahun: p.tahun, bulan: p.bulan
    };

    Object.keys(values).forEach(function (key) {
      var field = overlay.querySelector('[data-key="' + key + '"]');
      if (field) field.value = values[key] == null ? '' : values[key];
    });

    document.getElementById('mod-status').textContent =
      'Profil berjaya dimuatkan.';
  }

  btn.addEventListener('click', function () {
    overlay.style.display = 'flex';
    muat();
  });

  document.getElementById('mod-close').addEventListener('click', function () {
    overlay.style.display = 'none';
  });

  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) overlay.style.display = 'none';
  });

  overlay.querySelectorAll('[data-tab]').forEach(function (tab) {
    tab.addEventListener('click', function () {
      overlay.querySelectorAll('[data-tab]').forEach(function (b) {
        b.classList.toggle('active', b === tab);
      });
      overlay.querySelectorAll('[data-panel]').forEach(function (panel) {
        panel.hidden = panel.dataset.panel !== tab.dataset.tab;
      });
    });
  });

  document.getElementById('mod-refresh').addEventListener('click', muat);

  document.getElementById('mod-save').addEventListener('click', function () {
    var p = profil();
    if (!p) {
      document.getElementById('mod-status').textContent = 'Profil tidak dijumpai.';
      return;
    }

    function nilai(key) {
      var el = overlay.querySelector('[data-key="' + key + '"]');
      return el ? el.value.trim() : '';
    }

    function nombor(key, min, max) {
      var n = Number(nilai(key));
      if (!Number.isFinite(n) || nilai(key) === '') {
        throw new Error('Nilai ' + key + ' tidak sah.');
      }
      n = Math.round(n);
      if (n < min || n > max) {
        throw new Error(key + ' mesti antara ' + min + ' hingga ' + max + '.');
      }
      return n;
    }

    try {
      var demografik = Object.assign({}, p.demografik || {});
      demografik.umur = nombor('umur', 18, 100);

      var perubahan = {
        myr: nombor('myr', 0, Number.MAX_SAFE_INTEGER),
        ip: nombor('ip', 0, Number.MAX_SAFE_INTEGER),
        ap: nombor('ap', 0, Number.MAX_SAFE_INTEGER),
        reputasi: nombor('reputasi', 0, 100),
        nama: nilai('nama'),
        jawatan: nilai('jawatan'),
        parti: nilai('parti'),
        tahun: nombor('tahun', 1900, 2200),
        bulan: nombor('bulan', 1, 12),
        demografik: demografik
      };

      if (!perubahan.nama || !perubahan.jawatan || !perubahan.parti) {
        throw new Error('Nama, jawatan dan parti tidak boleh kosong.');
      }

      var result = S.updatePlayer(perubahan);

      if (!result || !result.ok) {
        throw new Error(result && result.ralat ? result.ralat : 'Gagal menyimpan.');
      }

      document.getElementById('mod-status').textContent =
        '✓ Perubahan berjaya disimpan. Muat semula halaman jika paparan belum berubah.';
    } catch (err) {
      document.getElementById('mod-status').textContent =
        'Ralat: ' + err.message;
    }
  });
})();
