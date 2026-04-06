// Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js"
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js"

// CONFIG FIREBASE
const firebaseConfig = {
  apiKey: "AIzaSyDf84tuPbEIrQ4b2jcU0MeXjg4OY3kE-yU",
  authDomain: "insancemerlang-7c3fb.firebaseapp.com",
  projectId: "insancemerlang-7c3fb",
  storageBucket: "insancemerlang-7c3fb.firebasestorage.app",
  messagingSenderId: "775357332019",
  appId: "1:775357332019:web:25b794ac39eceb84f00146",
  measurementId: "G-2T6Q5VM932"
}

// INIT
const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

// COLLECTION
const tanamanCollection = collection(db, "tanaman")

// ======================
// TAMPILKAN DATA
// ======================
export async function daftartanaman() {
  const snapshot = await getDocs(tanamanCollection)
  const tabel = document.getElementById("tabelData")

  if (!tabel) return

  tabel.innerHTML = ""

  let nomor = 1

  snapshot.forEach((d) => {
    const data = d.data()
    const id = d.id

    const baris = document.createElement("tr")

    // NO
    const no = document.createElement("td")
    no.textContent = nomor++

    // DATA
    const nama = document.createElement("td")
    nama.textContent = data.nama_tanaman

    const warna = document.createElement("td")
    warna.textContent = data.warna

    const jenis = document.createElement("td")
    jenis.textContent = data.jenis

    // AKSI
    const aksi = document.createElement("td")

    const tombolEdit = document.createElement("a")
    tombolEdit.textContent = "Edit"
    tombolEdit.href = "edit.html?id=" + id

    const tombolHapus = document.createElement("button")
    tombolHapus.textContent = "Hapus"
    tombolHapus.onclick = async () => {
      if (confirm("Yakin mau hapus data?")) {
        await hapustanaman(id)
      }
    }

    aksi.appendChild(tombolEdit)
    aksi.appendChild(tombolHapus)

    // MASUKKAN KE BARIS
    baris.appendChild(no)
    baris.appendChild(nama)
    baris.appendChild(warna)
    baris.appendChild(jenis)
    baris.appendChild(aksi)

    tabel.appendChild(baris)
  })
}

// ======================
// TAMBAH DATA
// ======================
export async function tambahtanaman() {
  const nama_tanaman = document.getElementById("nama_tanaman").value
  const warna = document.getElementById("warna").value
  const jenis = document.getElementById("jenis").value

  await addDoc(tanamanCollection, {
    nama_tanaman,
    warna,
    jenis
  })

  window.location.href = "daftar.html"
}

// ======================
// HAPUS DATA
// ======================
export async function hapustanaman(id) {
  await deleteDoc(doc(db, "tanaman", id))
  await daftartanaman()
}

// ======================
// AMBIL DATA (EDIT)
// ======================
export async function ambildatatanaman(id) {
  const snap = await getDoc(doc(db, "tanaman", id))
  return snap.data()
  tombolEdit.href = "edit.html?id=" + id
}





// ======================
// UPDATE DATA
// ======================
export async function ubahtanaman(id) {
  const nama_tanaman = document.getElementById("nama_tanaman").value
  const warna = document.getElementById("warna").value
  const jenis = document.getElementById("jenis").value

  await updateDoc(doc(db, "tanaman", id), {
    nama_tanaman,
    warna,
    jenis
  })

  window.location.href = "daftar.html"
}