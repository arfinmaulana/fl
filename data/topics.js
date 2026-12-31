export const topics={
 pelumasan:{
  name:'Sistem pelumasan', brief:'Label dan ketinggian oli',
  goal:'Kamu akan membedakan informasi pada label oli dan membaca posisi jejak oli pada batang pengukur.',
  sections:[
   ['Ke mana oli mengalir?',
    'Oli membantu mengurangi gesekan antara bagian mesin yang bergerak. Pada sistem pelumasan bertekanan, pompa mengalirkan oli dari bak melalui jalur pelumasan. Saringan membantu menahan kotoran. Setelah melumasi komponen, oli kembali ke bak.',
    ['pelumasan','Tutup pengisian di kiri atas dan gagang batang pengukur di kanan. Pompa dan saringan berada di atas bak oli.','Skema komponen. Letaknya bisa berbeda pada mesin praktik.'],
    'Tutup pengisian menutup tempat masuknya oli. Batang pengukur atau dipstick menunjukkan ketinggian oli di bak. Temukan keduanya pada gambar.'],
   ['Membaca dua kode pada kemasan',
    ['label','Kedua kemasan bertuliskan SAE 10W-30. Kemasan kiri API SN dan kanan API SP.','Contoh label untuk latihan membaca kode.'],
    'SAE 10W-30 menunjukkan kelas kekentalan. Bagian 10W berkaitan dengan sifat alir pada suhu rendah. Angka 30 menunjukkan kelas viskositas pada suhu tinggi.',
    'API SP adalah kategori layanan oli untuk mesin bensin. Pada gambar, kelas kekentalan kedua oli sama, tetapi kategori layanannya berbeda. Cocokkan kedua informasi itu dengan persyaratan di buku manual kendaraan.'],
   ['Membaca jejak oli',
    'Amati cara demonstrator menyiapkan mesin sesuai petunjuk unit. Perhatikan saat batang pengukur dibersihkan, dimasukkan kembali hingga duduk pada posisinya, lalu ditarik untuk dibaca.',
    ['jejak','Jejak kuning dari ujung kiri batang melewati tanda bawah dan berhenti sebelum tanda atas.','Skema batang pengukur. Bandingkan ujung jejak oli dengan kedua tanda batas.']]
  ],
  summary:'Label kemasan membantu memilih oli. Jejak pada batang pengukur menunjukkan ketinggian oli. Pemeriksaan ketinggian saja belum memberi tahu apakah oli masih layak digunakan.'
 },
 pendinginan:{
  name:'Sistem pendinginan', brief:'Sistem dan tutup radiator',
  goal:'Kamu akan membedakan pemeriksaan kebocoran sistem dari pemeriksaan tutup radiator serta mengenali dasar pemilihan cairan pendingin.',
  safety:'Jangan membuka tutup radiator saat mesin panas atau sistem masih bertekanan. Amati demonstrasi guru. Gunakan alat hanya saat praktik dengan pengawasan dan petunjuk yang sesuai.',
  sections:[
   ['Mengapa ada dua pemeriksaan?',
    ['pendinginan','Radiator dan tutupnya di kiri, terhubung ke mesin melalui selang. Termostat di jalur atas dan pompa di sisi mesin.','Skema sistem pendinginan. Letak komponen bisa berbeda pada unit praktik.'],
    'Cairan pendingin membawa panas dari mesin ke radiator. Panas dilepas ke udara melalui radiator. Pompa membantu mengedarkan cairan, selang menjadi jalur penghubung, dan termostat mengatur aliran sesuai suhu kerja. Katup tekanan pada tutup radiator membuka sesuai karakteristik tutup untuk membatasi tekanan sistem.'],
   ['Memilih cairan pendingin',
    'Dua cairan dengan warna serupa bisa memiliki spesifikasi berbeda. Cari spesifikasi yang diminta pabrikan kendaraan dan cocokkan dengan informasi produk.',
    ['cairan','Contoh letak kode spesifikasi pabrikan pada baris pertama dan jenis siap pakai di bawahnya.','Skema label. Cari kode yang sesuai di kemasan sebenarnya.'],
    'Periksa juga apakah cairan siap digunakan atau berupa konsentrat. Ikuti petunjuk produk dan kendaraan untuk penggunaannya.'],
   ['Memeriksa sistem','Alat dihubungkan ke sistem pendingin. Perhatikan posisi jarum, satuan, dan lamanya pengamatan. Bandingkan pembacaan awal dengan pembacaan akhir. Jika tekanan turun, sambungan alat juga perlu diperiksa sebelum menyimpulkan asal kebocoran.'],
   ['Memeriksa tutup radiator','Tutup radiator dipasang terpisah pada adaptor. Perhatikan penandaan tutup dan bacaan alat saat katup mulai membuka. Bandingkan hasil dengan rentang acuan untuk tutup yang diperiksa dalam satuan yang sama.']
  ],
  summary:'Uji sistem mengamati kemampuan sistem mempertahankan tekanan selama pengamatan. Uji tutup memeriksa kerja katup pada tutup. Hasil satu pengujian tidak menggantikan pengujian lainnya.'
 }
}
