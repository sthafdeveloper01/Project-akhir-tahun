const activities = [
  "Rapikan folder Downloads yang isinya campur aduk sejak tahun lalu.",
  "Bikin 1 komponen UI kecil lalu push ke GitHub.",
  "Stretching 5 menit karena duduk terlalu lama.",
  "Catat 3 hal random yang bikin hari ini lumayan.",
  "Dengerin satu album penuh dari awal sampai akhir tanpa skip."
];

const excuses = [
  "Maaf, koneksi lagi kurang bersahabat.",
  "Sebentar, lagi sinkronisasi pikiran sama semesta.",
  "Tadi ketiduran 5 menit yang berubah jadi setengah jam.",
  "Lagi fokus menatap langit-langit kamar.",
  "Jadwal padat: rebahan terencana."
];

const outputText = document.getElementById("output-text");
const subText = document.getElementById("sub-text");
const modeBadge = document.getElementById("mode-badge");

function pickRandom(list, excludeText) {
  const candidates = list.filter((item) => item !== excludeText);
  const pool = candidates.length > 0 ? candidates : list;
  return pool[Math.floor(Math.random() * pool.length)];
}

document.getElementById("btn-activity").addEventListener("click", () => {
  outputText.textContent = pickRandom(activities, outputText.textContent);
  modeBadge.textContent = "IDE AKTIVITAS";
  subText.textContent = "Pilih satu yang paling gampang dikerjakan sekarang.";
});

document.getElementById("btn-excuse").addEventListener("click", () => {
  outputText.textContent = pickRandom(excuses, outputText.textContent);
  modeBadge.textContent = "ALASAN KLASIK";
  subText.textContent = "Gunakan dengan bijak (atau seperlunya saja).";
});

document.getElementById("btn-copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(outputText.textContent);
    const prev = subText.textContent;
    subText.textContent = "Teks berhasil disalin ke clipboard.";
    setTimeout(() => {
      subText.textContent = prev;
    }, 1500);
  } catch {
    subText.textContent = "Gagal menyalin otomatis di browser ini.";
  }
});