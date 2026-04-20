// ===== ROUTING =====
function goHome() {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-home').classList.add('active');
  window.scrollTo(0, 0);
}
function goPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}

// ===== SUB ITEM: tampilkan detail & tandai kartu aktif =====
function showSub(page, sub) {
  // sembunyikan semua detail di halaman ini
  document.querySelectorAll('#page-' + page + ' .detail-area').forEach(d => d.classList.remove('active'));
  // hapus active dari semua sub-card di halaman ini
  document.querySelectorAll('#page-' + page + ' .sub-card').forEach(c => c.classList.remove('active'));
  // tampilkan detail yang dipilih
  const detail = document.getElementById('detail-' + page + '-' + sub);
  if (detail) {
    detail.classList.add('active');
    setTimeout(() => detail.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
  }
  // tandai kartu aktif
  const card = document.getElementById('sub-' + sub);
  if (card) card.classList.add('active');
}

// ===== TAB SWITCHER =====
function switchTab(sub, tab) {
  // cari parent detail-area
  const btnActive = document.getElementById('tbtn-' + sub + '-' + tab);
  if (!btnActive) return;
  const area = btnActive.closest('.detail-area');
  area.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  area.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
  btnActive.classList.add('active');
  document.getElementById('tpane-' + sub + '-' + tab).classList.add('active');
}

// ===== LIGHTBOX =====
function openLightbox(img) {
  document.getElementById('lightbox-img').src = img.src;
  document.getElementById('lightbox').classList.add('open');
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });