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

                                utama();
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
    }
    console.log(`Total produk ${total_produk}`);
    utama();
};


// update 
const update = (value) => {
    console.log("============ UPDATE STOK ===========")
    for (let i = 0; i < value.length; i++) {
        let akses_id = `[${value[i].id}] ${value[i].nama}\tHarga: ${value[i].detail.harga} Stok: ${value[i].detail.stok}`;

        console.log(akses_id);
    }
    input.question("\nMasukkan ID yang ingin diubah:\t", (perubahan_id) => {
        let index = Number(perubahan_id) - 1;
        if (!Number.isNaN(Number(perubahan_id)) && Number(perubahan_id) >= 1 && Number(perubahan_id) <= value.length){
            
            console.log(`Ubah Produk: ${value[index].nama} | Harga: ${value[index].detail.harga} | Stok: ${value[index].detail.stok}`)
        } else {
            console.log("ID Tidak valid");
            return;
        }

        input.question("Masukkan Harga Baru: ", (harga_baru) => {
            if (Number.isNaN(Number(harga_baru)) && Number(harga_baru) >= 1) {
                console.log("Harga Tidak Valid")
                return;
            };

            input.question("Masukkan Stok Baru: ", (stok_baru) => {
                if (Number.isNaN(Number(stok_baru)) && Number(stok_baru) >= 1) {
                    console.log("Stok Tidak Valid")
                    return;
                };
                console.log("==================================")
                console.log(`Harga Baru: ${harga_baru}`);
                console.log(`Stok Baru: ${stok_baru}`);

                const kirim_data = (harga_baru, stok_baru) => {
                    value[index].detail.harga = harga_baru;
                    value[index].detail.stok = stok_baru;

                    console.log(`\n[${value[i].id}] Harga baru: ${value[index].nama} | Harga: ${value[index].detail.harga} | Stok: ${value[index].detail.stok}`)
                }
                

                utama();
            });
        });
    });
};

const delete_product = (value) => {
    console.log("============ HAPUS PRODUK ===========")
    for (let i = 0; i < value.length; i++) {
        let akses_id = `[${value[i].id}] ${value[i].nama}\tHarga: ${value[i].detail.harga} Stok: ${value[i].detail.stok}`;

        console.log(akses_id); };

        input.question("\nMasukkan ID Produk yang ingin dihapus: ", (hapus) =>{
            let index = Number(hapus) - 1;
            if (!Number.isNaN(Number(hapus)) && Number(hapus) >= 1 && Number(hapus) <= value.length){
            
                console.log(`Hapus Produk: ${value[index].nama} | Kategori: ${value[index].detail.kategori} | Harga: ${value[index].detail.harga} | Stok: ${value[index].detail.stok}`);
                
                input.question("Konfirmasi Penghapusan (y/n)?: ", (konfirmasi) =>{
                    konfirmasi = konfirmasi.toLowerCase();

                    if (konfirmasi == "y") {
                        

                        console.log(`Berhasil hapus [${value[index].id}]. ${value[index].nama}`);
                        produk.splice(index, 1); // hapus produk

                        console.log("============ SISA PRODUK ============");
                        for(let j = 0; j < value.length; j++) {
                            console.log(`[${value[j].id}] ${value[j].nama}\tHarga: ${value[j].detail.harga} Stok: ${value[j].detail.stok}`)
                        }
                        
                        utama();
                        
                    } else {
                        console.log("Produk tidak jadi dihapus\n");
                        
                        utama();
                    }

                    
                });
            } else {
                console.log("ID Tidak valid");
                return;
            };

        });
    };

const cari_produk = (value) => {

    console.log("======== CARI PRODUK =======");
    input.question("Masukkan ID Produk: ", (cari) => {
        id_cari = Number(cari) 
        
        if (cari > 0 && cari < value.length) {
            for (let i = 0; i < value.length; i++) {
                if (value[i].id === id_cari) {
                    console.log(`${value[i].nama} | Kategori: ${value[i].detail.kategori} | Harga: ${value[i].detail.harga} | Stok: ${value[i].detail.stok}`);
                    break;
                    
                } 
            } 

            utama();
        } else {
            console.log("ID tidak valid")
        }
    });
    
}

const utama = () => {
    const teks_produk = (`
========== SISTEM KASIR WARUNG MAS AMBA =========
[1]. Baca Stok
[2]. Tambah Produk
[3]. Update Produk
[4]. Hapus Produk
[5]. Cari Produk
[6]. Keluar`)
    
    console.log(teks_produk);
    input.question("Pilih menu: ", (pilihan) => {
        if (pilihan === "1") {
            lihat_produk(produk);
        } else if (pilihan === "2") {
            buat_produk();
        } else if (pilihan === "3"){
            update(produk);
        } else if (pilihan === "4"){
            delete_product(produk);
        } else if (pilihan === "5"){
            cari_produk(produk);
        } else {
            input.close()
        }
    });
}

utama();