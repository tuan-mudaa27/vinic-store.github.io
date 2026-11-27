const rupiah = (rp) => "Rp " + rp.toLocaleString("id-ID");
const elemen = (id) => document.getElementById(id);

// array produk
const listproduk = [
  { id: "r100", robux: 100, price: 15000 },
  { id: "r500", robux: 500, price: 70000 },
  { id: "r1000", robux: 1000, price: 135000, best: true },
  { id: "r2000", robux: 2000, price: 265000 },
  { id: "r5000", robux: 5000, price: 650000 },
  { id: "r10000", robux: 10000, price: 1280000 },
];

// array testi
const listtesti = [
  {username: "Windah Basudara", rinci: "Youtuber", pesan: "Prosesnya cepet dan adminnya juga ramah. Robux masuk sesuai harga."},
  {username: "Conor3D", rinci: "Star Creator", pesan: "The price is clear from the start, there are no unexpected additional fees."},
  {username: "UdinGanteng", rinci: "Pemain Fish It", pesan: "Nggak diminta password, jadi lebih aman. Pasti beli lagi deh, tapi minta duit mama dulu."},
];

// testimoni
elemen("testimn").innerHTML = listtesti.map((t) => `
    <div class="testi">
        <p>"${t.pesan}"</p>
        <div class="siapa">
            ${t.username}<small>${t.rinci}</small>
        </div>
    </div>`,
).join("");

// daftar harga
elemen("produk").innerHTML = listproduk.map((p) => `
    <div class="card ${p.best ? "best" : ""}">
        ${p.best ? '<span class="tag">Terlaris</span>' : ""}
        <div class="jumlah">
            <img src="images/robux.png" alt="robux"/>
            ${p.robux.toLocaleString("id-ID")}<small> Robux</small>
        </div>

        <p class="keterangan">± ${rupiah(Math.round((p.price / p.robux) * 100))} per 100 Robux</p>

        <div class="harga">${rupiah(p.price)}</div>
        <button class="btn" data-add="${p.id}">Tambahkan ke keranjang</button>
    </div>`,
).join("");

let cart = {};
const cariProduk = (id) => listproduk.find((p) => p.id === id);

// notifikasi
function toast(pesan) {
    const t = elemen("toast");

    t.textContent = pesan;
    t.classList.add("show");

    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => {
        t.classList.remove("show");
    }, 2000);
}

// menampilkan isi keranjang
function renderCart() {
    const ids = Object.keys(cart);

    // menghitung jumlah paket
    const jumlah = ids.reduce(
        (sum, id) => sum + cart[id], 0);

    elemen("count").textContent = jumlah;

    // menampilkan produk
    elemen("items").innerHTML = ids.length ? ids.map((id) => {
    const p = cariProduk(id);
    return `
        <div class="item">
            <div>
                <strong>${p.robux.toLocaleString("id-ID")} Robux × ${cart[id]}</strong>
                    <button data-del="${id}">Hapus</button>
            </div>

            <strong>${rupiah(p.price * cart[id])}</strong>
        </div>`;
    }).join("") : "<p>Keranjang masih kosong.</p>";

    // total Robux
    const totalRobux = ids.reduce(
        (sum, id) => sum + cariProduk(id).robux * cart[id], 0);

    // total harga
    const totalHarga = ids.reduce(
        (sum, id) => sum + cariProduk(id).price * cart[id], 0);

    elemen("totalRobux").textContent =
        totalRobux.toLocaleString("id-ID") + " Robux";

    elemen("total").textContent = rupiah(totalHarga);
}

// tombol tambah dan hapus
document.addEventListener("click", function(e) {
    const tambah = e.target.closest("[data-add]");
    const hapus = e.target.closest("[data-del]");

    // tambahkan produk
    if (tambah) {
        const id = tambah.dataset.add;
        cart[id] = (cart[id] || 0) + 1;
        renderCart();
        toast("Robux berhasil ditambahkan");
    }

    // hapus produk
    if (hapus) {
        const id = hapus.dataset.del;
        delete cart[id];
        renderCart();
        toast("Robux berhasil dihapus");
    }
});

// buka dan tutup keranjang
function toggleCart(buka) {
    elemen("laci").classList.toggle("show", buka);
    elemen("overlay").classList.toggle("show", buka);
}

elemen("openCart").onclick = () => toggleCart(true);
elemen("closeCart").onclick = () => toggleCart(false);
elemen("overlay").onclick = () => toggleCart(false);

// popup notif
elemen("checkout").onclick = () => {
    const username = elemen("uname").value.trim();
    const ids = Object.keys(cart);
    if (!ids.length) {
        return toast("Keranjang masih kosong");
    }

    if (!username) {
        return toast("Masukkan username Roblox kamu");
    }

    toast("Pesanan berhasil disiapkan");
};

renderCart();