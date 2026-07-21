const products = [
  { id:1, emoji:"🔦", title:"Tactical LED Flashlight Pro", category:"gadgets", categoryLabel:"Tech & Gadgets", desc:"Ultra-bright 3000 lumen rechargeable flashlight. Massive demand in US & Canada.", costPrice:"$4", sellPrice:"$29", margin:"86%", badge:"trending", badgeLabel:"🔥 Trending" },
  { id:2, emoji:"🧴", title:"Vitamin C Brightening Serum", category:"beauty", categoryLabel:"Beauty & Care", desc:"Viral TikTok skincare product. High repeat purchase rate, ideal for LTV.", costPrice:"$3.50", sellPrice:"$24", margin:"85%", badge:"hot", badgeLabel:"❤️ Hot" },
  { id:3, emoji:"🐕", title:"Self-Cleaning Pet Brush", category:"pets", categoryLabel:"Pet Products", desc:"One-click hair removal. Pet niche buyers spend freely. Low return rate.", costPrice:"$5", sellPrice:"$32", margin:"84%", badge:"new", badgeLabel:"✨ New" },
  { id:4, emoji:"🏋️", title:"Resistance Bands Set (11pc)", category:"fitness", categoryLabel:"Fitness", desc:"Home fitness is booming. Converts well with before/after video ads.", costPrice:"$6", sellPrice:"$38", margin:"84%", badge:"trending", badgeLabel:"🔥 Trending" },
  { id:5, emoji:"🏠", title:"Minimalist Floating Shelf Set", category:"home", categoryLabel:"Home & Living", desc:"Dominating Pinterest and Instagram. Easy to ship, low damage rate.", costPrice:"$7", sellPrice:"$42", margin:"83%", badge:"hot", badgeLabel:"❤️ Hot" },
  { id:6, emoji:"🧸", title:"Magnetic Tiles Building Set", category:"kids", categoryLabel:"Kids & Toys", desc:"Educational toy with massive gift-season spikes. High AOV and bundle potential.", costPrice:"$9", sellPrice:"$55", margin:"83%", badge:"new", badgeLabel:"✨ New" },
  { id:7, emoji:"⌚", title:"Smart Watch Fitness Tracker", category:"gadgets", categoryLabel:"Tech & Gadgets", desc:"Budget smartwatch. Great angle: same features, 80% cheaper than Apple Watch.", costPrice:"$12", sellPrice:"$59", margin:"79%", badge:"trending", badgeLabel:"🔥 Trending" },
  { id:8, emoji:"🍳", title:"Non-Stick Ceramic Pan Set", category:"home", categoryLabel:"Home & Living", desc:"Viral unboxing potential. Consistently high-performing in Facebook ads.", costPrice:"$14", sellPrice:"$69", margin:"79%", badge:"hot", badgeLabel:"❤️ Hot" },
  { id:9, emoji:"🐾", title:"GPS Pet Tracker Collar", category:"pets", categoryLabel:"Pet Products", desc:"Real-time location tracking. Emotional product — sells itself when targeted right.", costPrice:"$11", sellPrice:"$49", margin:"77%", badge:"new", badgeLabel:"✨ New" },
];

let currentFilter = "all";
let currentSort = "trending";

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  let list = currentFilter === "all" ? [...products] : products.filter(p => p.category === currentFilter);
  if (currentSort === "profit") list.sort((a,b) => parseFloat(b.margin) - parseFloat(a.margin));
  else if (currentSort === "newest") list.sort((a,b) => b.id - a.id);
  else list.sort((a,b) => a.badge === "trending" ? -1 : 1);

  if (!list.length) { grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px;color:#64748B;">No products in this category yet.</div>`; return; }

  grid.innerHTML = list.map(p => `
    <div class="product-card">
      <div class="card-image">${p.emoji}</div>
      <span class="card-badge ${p.badge}">${p.badgeLabel}</span>
      <div class="card-body">
        <span class="card-category">${p.categoryLabel}</span>
        <h3 class="card-title">${p.title}</h3>
        <p class="card-desc">${p.desc}</p>
        <div class="card-metrics">
          <div class="metric"><span class="metric-val">${p.costPrice}</span><span class="metric-label">Cost</span></div>
          <div class="metric"><span class="metric-val">${p.sellPrice}</span><span class="metric-label">Sell For</span></div>
          <div class="metric"><span class="metric-val green">${p.margin}</span><span class="metric-label">Margin</span></div>
        </div>
      </div>
      <div class="card-footer">
        <button class="card-btn" onclick="alert('📦 ${p.title}\\n\\nSupplier: AliExpress / CJ Dropshipping\\nAd Platform: Facebook & TikTok\\nMargin: ${p.margin}\\n\\n💡 Subscribe to get full supplier links!')">View Supplier + Ad Angle →</button>
      </div>
    </div>
  `).join("");

  document.querySelectorAll(".product-card").forEach(card => {
    card.style.opacity = "0"; card.style.transform = "translateY(20px)";
    card.style.transition = "opacity 0.4s ease, transform 0.4s ease, box-shadow 0.25s ease";
  });
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.style.opacity="1"; e.target.style.transform="translateY(0)"; observer.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll(".product-card").forEach(c => observer.observe(c));
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();

  document.querySelectorAll(".pill").forEach(pill => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      currentFilter = pill.dataset.filter;
      renderProducts();
    });
  });

  document.getElementById("sortSelect").addEventListener("change", e => { currentSort = e.target.value; renderProducts(); });

  const hamburger = document.getElementById("hamburger");
  const menu = document.getElementById("mobileMenu");
  hamburger.addEventListener("click", () => menu.classList.toggle("open"));
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));

  document.getElementById("nlSubmit").addEventListener("click", () => {
    const name = document.getElementById("nlName").value.trim();
    const email = document.getElementById("nlEmail").value.trim();
    if (!name) { alert("Please enter your name."); return; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { alert("Please enter a valid email."); return; }
    const btn = document.getElementById("nlSubmit");
    btn.textContent = "Subscribing..."; btn.disabled = true;
    setTimeout(() => {
      document.getElementById("nlSuccess").style.display = "block";
      btn.style.display = "none";
    }, 1200);
  });

  window.addEventListener("scroll", () => {
    document.querySelector(".navbar").style.boxShadow = window.scrollY > 10 ? "0 4px 24px rgba(0,0,0,0.3)" : "none";
  });
});
