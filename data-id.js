// data-id.js
// All the Indonesian words on the site. The other language has the same parts in data-en.js.
// Want to change a sentence? This is the file to edit.

const indonesian = {
  // ---------- Interface text ----------
  // Words in {curly braces} are blanks that script.js fills in.
  uiText: {
    languageLabel: "Bahasa",
    title: "Kamu Hewan Kecil yang Mana Saat Menyayangi?",
    intro: "Setiap hati punya caranya sendiri untuk menyayangi. Jawab 15 pertanyaan ringan dan temui hewan kecilmu.",
    nameLabel: "Siapa namamu?",
    startButton: "Mulai",
    progress: "Pertanyaan {current} dari {total}",
    backButton: "Kembali",
    loading: "Mencari hewan kecilmu...",
    shareButton: "Bagikan hasilku",
    copied: "Tersalin!",
    storyButton: "Simpan untuk Stories",
    storyMaking: "Sedang melukis gambarmu...",
    storyTitle: "Gambarmu sudah jadi!",
    storyShareButton: "Bagikan gambar",
    storyDownloadButton: "Unduh gambar",
    storyCloseButton: "Tutup",
    storyError: "Gambarnya belum bisa dibuat di sini. Coba lagi di situs kuisnya, ya.",
    retakeButton: "Main lagi",
    footerNote: "Dibuat untuk seru-seruan dan refleksi diri. Ini bukan tes psikologi.",
    resultGreeting: "{name}, kamu adalah",
    resultTitleTop: "Si {animal}",
    resultTitleBottom: "Pembawa {item}",
    shareText: "Aku {result}! Kamu hewan kecil yang mana saat menyayangi?",
    resultAlt: "Seekor {animal} memegang {item}",
    strengthLabel: "Kekuatanmu",
    needLabel: "Yang kamu butuhkan",
    feelsLikeLoveLabel: "Terasa seperti cinta",
    reminderLabel: "Pengingat kecil",
  },

  // ---------- Questions ----------
  // Questions 1 to 8 score the animal, questions 9 to 15 score the item.
  // "type" is the animal or item that gets 1 point when the answer is chosen.
  questions: [
    {
      id: 1,
      group: "animal",
      text: "Kamu mengirim pesan ke seseorang yang kamu sayangi, dan sudah tiga jam belum dibalas. Apa yang terjadi di dalam hatimu?",
      answers: [
        { text: "Mungkin harinya sedang padat. Aku percaya dia akan membalas kalau sudah sempat.", type: "capybara" },
        { text: "Aku bolak-balik mengecek HP dan bertanya-tanya apa aku salah bicara.", type: "puppy" },
        { text: "Aku hampir nggak sadar, karena sedang asyik dengan duniaku sendiri.", type: "cat" },
        { text: "Sebenarnya aku kepikiran, tapi aku nggak mau dia tahu.", type: "hedgehog" },
      ],
    },
    {
      id: 2,
      group: "animal",
      text: "Setelah berselisih dengan orang yang kamu sayangi, apa yang paling alami buatmu?",
      answers: [
        { text: "Duduk bersama dan membicarakannya baik-baik.", type: "capybara" },
        { text: "Cepat-cepat berbaikan, karena berjarak itu menyakitkan.", type: "puppy" },
        { text: "Menyendiri dulu sampai aku siap bicara.", type: "cat" },
        { text: "Ingin sekali berbaikan, tapi entah kenapa malah makin menjauh.", type: "hedgehog" },
      ],
    },
    {
      id: 3,
      group: "animal",
      text: "Seseorang yang baru kamu kenal perlahan jadi penting buatmu. Bagaimana rasanya?",
      answers: [
        { text: "Hangat dan ringan, dan aku senang melihat ke mana arahnya.", type: "capybara" },
        { text: "Mendebarkan, walau sebagian diriku sudah takut kehilangan.", type: "puppy" },
        { text: "Menyenangkan, tapi aku mulai rindu ruang yang cuma milikku.", type: "cat" },
        { text: "Hari ini terasa indah, besoknya sedikit menakutkan.", type: "hedgehog" },
      ],
    },
    {
      id: 4,
      group: "animal",
      text: "Saat hidup terasa berat, apa yang biasanya kamu lakukan dengan perasaanmu?",
      answers: [
        { text: "Aku cerita ke orang yang kupercaya dan menerima dukungannya.", type: "capybara" },
        { text: "Aku langsung mencari seseorang, karena sendirian terasa lebih berat.", type: "puppy" },
        { text: "Aku menghadapinya sendiri, dan mungkin baru cerita belakangan.", type: "cat" },
        { text: "Aku hampir cerita, lalu memutuskan untuk menyimpannya sendiri.", type: "hedgehog" },
      ],
    },
    {
      id: 5,
      group: "animal",
      text: "Orang yang kamu sayangi akan pergi seminggu tanpamu. Apa yang ada di pikiranmu saat berpamitan?",
      answers: [
        { text: '"Selamat bersenang-senang, aku nggak sabar dengar ceritamu."', type: "capybara" },
        { text: '"Kabari aku terus, ya. Aku bakal kangen banget."', type: "puppy" },
        { text: '"Selamat jalan!" Dan diam-diam, aku menantikan suasana tenangnya.', type: "cat" },
        { text: '"Aku bakal baik-baik saja," padahal aku sendiri nggak sepenuhnya yakin.', type: "hedgehog" },
      ],
    },
    {
      id: 6,
      group: "animal",
      text: "Seseorang bilang dengan tulus betapa berartinya kamu baginya. Bagaimana kamu menerimanya?",
      answers: [
        { text: "Aku meresapinya, lalu bilang betapa berartinya dia juga buatku.", type: "capybara" },
        { text: "Aku bahagia sekali, dan berharap besok dia masih merasa begitu.", type: "puppy" },
        { text: "Aku tersentuh, tapi jadi agak kikuk dan mengganti topik.", type: "cat" },
        { text: "Aku ingin percaya, tapi ada suara kecil yang bertanya apa itu sungguhan.", type: "hedgehog" },
      ],
    },
    {
      id: 7,
      group: "animal",
      text: "Seseorang yang dekat denganmu hari ini lebih pendiam dari biasanya. Apa yang pertama kamu pikirkan?",
      answers: [
        { text: "Mungkin harinya melelahkan, jadi aku akan menanyakan kabarnya dengan lembut.", type: "capybara" },
        { text: "Jangan-jangan karena aku, dan aku ingin memperbaikinya.", type: "puppy" },
        { text: "Mungkin dia butuh ruang, jadi kubiarkan dulu.", type: "cat" },
        { text: "Aku khawatir ada yang salah, tapi takut untuk bertanya.", type: "hedgehog" },
      ],
    },
    {
      id: 8,
      group: "animal",
      text: "Saat membayangkan hubungan yang terasa seperti rumah, seperti apa bentuknya?",
      answers: [
        { text: "Dua orang yang tumbuh berdampingan, saat bersama maupun saat berjauhan.", type: "capybara" },
        { text: "Seseorang yang selalu dekat dan sering mengingatkan bahwa aku disayangi.", type: "puppy" },
        { text: "Seseorang yang menyayangiku dan tetap menghargai kemandirianku.", type: "cat" },
        { text: "Seseorang yang sabar menunggu selagi aku belajar percaya.", type: "hedgehog" },
      ],
    },
    {
      id: 9,
      group: "item",
      text: "Kamu pulang setelah hari yang panjang dan melelahkan. Apa yang paling menenangkanmu?",
      answers: [
        { text: 'Mendengar seseorang bilang, "Kamu hebat banget hari ini."', type: "letter" },
        { text: "Ada yang duduk di sampingku dan sekadar menemani.", type: "watch" },
        { text: "Menemukan camilan kesukaanku yang sengaja dipilihkan seseorang.", type: "gift" },
        { text: "Mendapati pekerjaan rumahku sudah dibereskan seseorang.", type: "lunchbox" },
        { text: "Dipeluk lama dan hangat.", type: "blanket" },
      ],
    },
    {
      id: 10,
      group: "item",
      text: "Hari ini ulang tahunmu. Momen mana yang akan paling lama tinggal di hatimu?",
      answers: [
        { text: "Membaca pesan tulus yang ditulis khusus untukku.", type: "letter" },
        { text: "Menghabiskan sepanjang hari dengan orang favoritku.", type: "watch" },
        { text: "Membuka kado yang terasa aku banget.", type: "gift" },
        { text: "Dia diam-diam menyiapkan semuanya agar aku bisa santai.", type: "lunchbox" },
        { text: "Didekap erat saat hari itu berakhir.", type: "blanket" },
      ],
    },
    {
      id: 11,
      group: "item",
      text: "Saat kamu sangat menyayangi seseorang, biasanya terlihat dari apa?",
      answers: [
        { text: "Aku bilang apa yang aku kagumi darinya.", type: "letter" },
        { text: "Aku meluangkan waktu untuknya, bahkan saat sedang sibuk.", type: "watch" },
        { text: "Aku membawakan hal-hal kecil yang mengingatkanku padanya.", type: "gift" },
        { text: "Aku membantu kebutuhannya, sering kali sebelum diminta.", type: "lunchbox" },
        { text: "Aku selalu ingin dekat, dengan pelukan atau genggaman tangan.", type: "blanket" },
      ],
    },
    {
      id: 12,
      group: "item",
      text: "Mana yang diam-diam paling menyakitimu?",
      answers: [
        { text: "Ucapan kasar atau asal dari orang yang kusayangi.", type: "letter" },
        { text: "Sedang bersama, tapi pikirannya di tempat lain.", type: "watch" },
        { text: "Hari yang penting buatku terlupakan begitu saja.", type: "gift" },
        { text: "Kesulitan sendiri tanpa ditawari bantuan.", type: "lunchbox" },
        { text: "Ingin memeluk, tapi ditolak.", type: "blanket" },
      ],
    },
    {
      id: 13,
      group: "item",
      text: "Momen kecil mana yang bikin hatimu meleleh?",
      answers: [
        { text: 'Mendengar seseorang bilang, "Aku bangga banget sama kamu."', type: "letter" },
        { text: "Mengobrol sampai larut malam tanpa sadar waktu.", type: "watch" },
        { text: 'Diberi sesuatu sambil dibilang, "Ini bikin aku ingat kamu."', type: "gift" },
        { text: "Dijemput saat hujan tanpa perlu meminta.", type: "lunchbox" },
        { text: "Bersandar di bahu seseorang dalam diam yang nyaman.", type: "blanket" },
      ],
    },
    {
      id: 14,
      group: "item",
      text: "Kamu dan orang yang kamu sayangi sudah lama nggak bertemu. Apa yang paling kamu nantikan?",
      answers: [
        { text: "Akhirnya mendengar dia bilang kangen padaku.", type: "letter" },
        { text: "Seharian penuh bersama tanpa harus ke mana-mana.", type: "watch" },
        { text: "Bertukar barang kecil yang sudah kami simpan.", type: "gift" },
        { text: "Memasak untuknya, atau dimasakkan olehnya.", type: "lunchbox" },
        { text: "Pelukan pertama saat kami bertemu lagi.", type: "blanket" },
      ],
    },
    {
      id: 15,
      group: "item",
      text: "Bertahun-tahun dari sekarang, apa yang paling ingin kamu ingat tentang rasanya disayangi?",
      answers: [
        { text: "Kata-kata baik yang menemaniku di hari-hari sulit.", type: "letter" },
        { text: "Waktu-waktu sederhana yang kami pilih untuk dilewati bersama.", type: "watch" },
        { text: "Kenang-kenangan kecil yang masing-masing punya cerita.", type: "gift" },
        { text: "Cara-cara diamnya untuk memudahkan hidupku.", type: "lunchbox" },
        { text: "Hangatnya selalu punya seseorang untuk dipeluk.", type: "blanket" },
      ],
    },
  ],

  // ---------- Animals (attachment style) ----------
  animals: {
    capybara: {
      name: "Kapibara",
      nickname: "Pelabuhan yang Teduh",
      attachmentStyle: "Aman",
      about: "Kamu menyayangi seperti air tenang memantulkan langit, damai dan tanpa menggenggam. Dekat terasa aman buatmu, begitu juga saat berjauhan. Orang-orang cenderung bernapas lebih lega di dekatmu.",
      strength: "Kamu tetap tenang dan jujur, bahkan saat obrolannya jadi sulit.",
      need: "Seseorang yang membalas keterbukaanmu dengan keterbukaannya sendiri.",
      reminder: "Kamu juga boleh bersandar pada orang lain, bukan cuma jadi tempat bersandar.",
    },
    puppy: {
      name: "Anak Anjing",
      nickname: "Hati yang Setia",
      attachmentStyle: "Cemas",
      about: "Kamu menyayangi dengan sepenuh hati dan peka pada perubahan terkecil dari orang-orang yang kamu pedulikan. Diam bisa terasa lebih nyaring buatmu daripada buat orang lain, karena hubunganmu sangat berarti.",
      strength: "Kamu hangat, penuh perhatian, dan nggak pernah pelit kasih sayang.",
      need: "Konsistensi, dan kepastian yang diberikan tanpa perlu diminta.",
      reminder: "Balasan yang terlambat bukan berarti perpisahan. Kamu boleh minta ditenangkan tanpa harus minta maaf.",
    },
    cat: {
      name: "Kucing",
      nickname: "Penjaga yang Tenang",
      attachmentStyle: "Menghindar",
      about: "Kamu menyayangi dengan lembut, dari sudut ruanganmu sendiri. Kemandirian sangat berharga buatmu, jadi membiarkan seseorang masuk ke ruangmu saja sudah merupakan pengakuan yang manis.",
      strength: "Kamu mandiri, penuh pertimbangan, dan tulus dalam memberi.",
      need: "Ruang untuk bernapas, dan seseorang yang nggak mengira diammu itu dingin.",
      reminder: 'Coba bilang, "Aku butuh waktu sebentar, tapi aku akan kembali." Dengan begitu, orang lain bisa menunggu tanpa khawatir.',
    },
    hedgehog: {
      name: "Landak",
      nickname: "Pelindung yang Lembut",
      attachmentStyle: "Takut-menghindar",
      about: "Kamu ingin didekap, tapi kedekatan bisa membuatmu meringkuk sebelum kamu tahu alasannya. Di balik duri yang berhati-hati itu, ada hati yang merasakan segalanya dengan dalam.",
      strength: "Kamu peka, dan lembut pada luka tersembunyi orang lain.",
      need: "Kesabaran, dan cinta yang berjalan mengikuti langkahmu.",
      reminder: "Kamu nggak harus membuka diri sekaligus. Satu kalimat kecil yang jujur sudah cukup untuk hari ini.",
    },
  },

  // ---------- Items (love language) ----------
  items: {
    letter: {
      name: "Surat",
      loveLanguage: "Kata-kata penuh kasih",
      text: 'Kamu membawa surat karena kata-kata selalu membekas di hatimu. Ucapan tulus "Aku bangga sama kamu" bisa menerangi seminggumu, dan kamu mengingat kalimat baik lama setelah diucapkan.',
      feelsLikeLove: "Pesan manis tanpa alasan khusus.",
    },
    watch: {
      name: "Jam Saku",
      loveLanguage: "Waktu berkualitas",
      text: "Kamu membawa jam saku karena waktu adalah hal paling berharga yang bisa diberikan seseorang padamu. Kamu nggak butuh rencana besar, cukup seseorang yang benar-benar hadir.",
      feelsLikeLove: "Sore yang santai dengan HP disimpan.",
    },
    gift: {
      name: "Kotak Kado",
      loveLanguage: "Menerima hadiah",
      text: "Kamu membawa kotak kado karena kamu melihat perhatian di balik setiap hal kecil. Ini bukan soal harga, tapi soal diingat.",
      feelsLikeLove: '"Aku lihat ini dan langsung ingat kamu."',
    },
    lunchbox: {
      name: "Kotak Bekal",
      loveLanguage: "Tindakan nyata",
      text: "Kamu membawa kotak bekal karena buatmu, peduli itu sesuatu yang dilakukan. Kamu menyadari setiap usaha kecil yang membuat hari terasa lebih ringan.",
      feelsLikeLove: "Bantuan yang datang sebelum kamu sempat meminta.",
    },
    blanket: {
      name: "Selimut",
      loveLanguage: "Sentuhan fisik",
      text: "Kamu membawa selimut karena kehangatan berbicara lebih jelas padamu daripada kata-kata. Satu genggaman tangan bisa menenangkan seluruh harimu.",
      feelsLikeLove: "Pelukan lama yang nggak terburu-buru.",
    },
  },
};
