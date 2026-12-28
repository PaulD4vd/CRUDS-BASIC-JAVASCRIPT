let total_produk = 0;

const validasi_kategori = ["makanan", "minuman", "bumbu"];

const readLine = require("readline");

const input = readLine.createInterface({
    input: process.stdin,
    output: process.stdout
});

const produk = [
    {
        id: 1, 
        nama: "indomie",
        detail: {
            kategori : "makanan",
            harga : 3000,
            stok: 10
        }
    },
    {
        id: 2,
        nama: "kecap",
        detail: {
            kategori: "bumbu",
            harga: 5000,
            stok: 25
        }
    },
    {
        id: 3,
        nama: "kopi gelas",
        detail: {
            kategori: "minuman",
            harga: 2000,
            stok: 30
        }
    }
];

// create
const buat_produk = () => {
  input.question("Masukkan nama produk:\t", (nama) => {
    if (typeof nama === "string" && nama.trim() !== "" && !validasi_kategori.includes(nama)) {
        input.question("Masukkan kategori:\t", (kategori) => {
            kategori = kategori.toLocaleLowerCase().trim();
            if (validasi_kategori.includes(kategori)) {
                input.question("Masukkan harga:\t", (harga) => {
                    harga = Number(harga);
                    if (!Number.isNaN(Number(harga)) || Number(harga) <= 0 ) {
                        input.question("Masukkan stok:\t", (stok) => {
                            if (Number.isInteger(Number(stok))) {
                                console.log("Input selesai");

                                const produk_baru = {
                                    id: produk.length + 1,
                                    nama: nama,
                                    detail: {
                                        kategori: kategori,
                                        harga: harga,
                                        stok: stok,
                                    }
                                };
                            
                                produk.push(produk_baru);

                                console.log("Produk berhasil ditambahkan");

                                // callback();
                            } else {
                                console.log("Harus berupa bilangan bulat !");
                            };
                        });
                    } else {
                        console.log("Harus berupa angka dan tidak boleh minus");
                        return buat_produk();
                    };
                });
           } else {
              console.log("kategori tidak tersedia !");
              return buat_produk();
            };
        });
    } else {
        console.log("nama harus berupa teks dan tidak boleh kosong serta tidak boleh sama dengan kategori");
        return buat_produk();
    };
  });  
    
};

// read 
const lihat_produk = (value) => {
    for (isi_produk of value) {
        total_produk += 1
        console.log(`
===========================
Id Produk\t: ${isi_produk.id}
Nama Produk\t: ${isi_produk.nama}
Kategori\t: ${isi_produk.detail.kategori}
Harga\t\t: ${isi_produk.detail.harga}
Total Stok\t: ${isi_produk.detail.stok}`);
console.log("===========================");    
    }
    return `Total produk ${total_produk}`;
    
    // callback();
}


console.log(lihat_produk(produk));

// const runtime_utama = (buat_produk, lihat_produk) => {
//     input.question("satu dan dua: ", (opsi) => {

//         if (opsi === "1") {
//             buat_produk(() => runtime_utama(buat_produk, lihat_produk));

//         } else if (opsi === "2") {
//             lihat_produk(produk);
//             runtime_utama(buat_produk, lihat_produk);

//         } else if (opsi === "3") {
//             input.close();
//         }

//     });
// };

// runtime_utama(buat_produk, lihat_produk);

// runtime_utama(buat_produk, lihat_produk);