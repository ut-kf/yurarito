// =========================
// AOS
// =========================
AOS.init({
  duration: 800,
  easing: 'ease-out-quart',
  offset: 120,
  once: true
});


// =========================
// ハンバーガーメニュー
// =========================
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
  menu.classList.toggle("hidden");
});


// =========================
// Heroスライダー
// =========================
const slider = document.getElementById('heroSlider');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

if (slider && prevBtn && nextBtn) {
  let index = 0;
  const total = 3; // スライド数

  function updateSlider() {
    slider.style.transform = `translateX(-${index * 100}vw)`;
  }

  updateSlider();

  nextBtn.addEventListener('click', () => {
    index = (index + 1) % total;
    updateSlider();
  });

  prevBtn.addEventListener('click', () => {
    index = (index - 1 + total) % total;
    updateSlider();
  });
}


// =========================
// stay.html（宿一覧）
// =========================

// 宿データ
const inns = [
  {
    id: 1,
    name: "季節の料理が楽しめる宿",
    area: "関東",
    price: 18000,
    rating: 4.8,
    img: "../assets/images/plan1.jpg",
    tags: ["地元食材", "和食"],
    desc: "地元食材を使った料理と、落ち着いた和の空間でゆったりと過ごせます。"
  },
  {
    id: 2,
    name: "景色が美しい宿",
    area: "中部",
    price: 19500,
    rating: 4.9,
    img: "../assets/images/plan2.jpg",
    tags: ["四季の景色", "眺望"],
    desc: "朝夕で表情を変える眺望が、窓いっぱいに広がる景色としてご覧いただけます。"
  },
  {
    id: 3,
    name: "露天風呂付き客室の宿",
    area: "東北",
    price: 22000,
    rating: 4.7,
    img: "../assets/images/plan3.jpg",
    tags: ["露天風呂", "絶景"],
    desc: "山々を望む露天風呂で、心ほどけるひとときを楽しめます。"
  }
];

// 宿一覧表示
const innList = document.getElementById("innList");

if (innList) {
  function renderList(list) {
    innList.innerHTML = "";
    list.forEach(inn => {
      innList.innerHTML += `
        <a href="./reserve.html" class="block border rounded-lg shadow hover:shadow-xl transition bg-white overflow-hidden">
          <div class="md:flex">
            <img src="${inn.img}" class="w-full md:w-1/3 h-64 object-cover">
            <div class="p-6 md:w-2/3 relative">
              <!-- 地域 -->
              <p class="text-sm text-gray-500 mb-3">${inn.area}</p>
              <!-- 宿名 -->
              <h3 class="text-2xl font-bold mb-1">${inn.name}</h3>
              <!-- タグ -->
              <div class="flex gap-2 mb-4">
                ${inn.tags.map(t => `<span class="px-3 py-1 bg-ppBrown/10 text-ppBrown text-sm rounded">${t}</span>`).join("")}
              </div>
              <!-- 説明 -->
              <p class="text-gray-700 mb-4">${inn.desc}</p>
              <!-- 評価 -->
              <p class="absolute top-3 right-3 text-xs font-bold bg-ppBrown/10 text-ppBrown px-2 py-1 rounded border border-ppBrown/20">
                ★${inn.rating}
              </p>
              <!-- 料金 -->
              <p class="text-xl font-bold text-ppBrown mb-4">¥${inn.price.toLocaleString()}〜 / 1泊</p>
            </div>
          </div>
        </a>
      `;
    });
  }

  // 初期表示（安い順）
  renderList([...inns].sort((a, b) => a.price - b.price));


  // -------------------------
  // 並び替え
  // -------------------------
  document.querySelectorAll(".sort-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const type = btn.dataset.sort;
      let sorted = [...inns];

      if (type === "price-asc") sorted.sort((a, b) => a.price - b.price);
      if (type === "price-desc") sorted.sort((a, b) => b.price - a.price);
      if (type === "rating-desc") sorted.sort((a, b) => b.rating - a.rating);

      renderList(sorted);
    });
  });


  // -------------------------
  // 検索（地域）
  // -------------------------
  const searchBtn = document.getElementById("search-btn");
  const searchArea = document.getElementById("search-area");

  if (searchBtn && searchArea) {
    searchBtn.addEventListener("click", () => {
      const area = searchArea.value;

      const filtered = inns.filter(inn => {
        if (!area) return true;
        return inn.area === area;
      });

      renderList(filtered);
    });
  }
}


  // -------------------------
  // 予約確定
  // -------------------------
const reserveBtn = document.getElementById("reserveBtn");

if (reserveBtn) {
  reserveBtn.addEventListener("click", () => {
    console.log("予約ボタン反応OK");
    window.location.href = "./complete.html";
  });
}