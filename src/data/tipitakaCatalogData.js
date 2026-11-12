/**
 * TIPITAKA CATALOG DATA
 * Struktur Hierarki Kanonik Tipitaka (Kanon Tipitaka Pāḷi Chaṭṭha Saṅgāyana / tipitaka.app)
 * Terdiri dari 3 Piṭaka: Vinaya Piṭaka, Sutta Piṭaka, dan Abhidhamma Piṭaka.
 */

export const PITAKA_LIST = [
  {
    id: 'sutta',
    name: 'Sutta Piṭaka',
    paliName: 'Suttapiṭaka',
    badge: 'Khotbah & Sabda',
    subtitle: 'Kumpulan Khotbah, Dialog, dan Sabda Pencerahan Sang Buddha Gotama',
    desc: 'Memuat ribuan wacana, perumpamaan, dialog filosofis, serta khotbah praktis yang disampaikan oleh Sang Buddha dan para siswa utama kepada para bhikkhu, samanera, raja, cendekiawan, dan umat awam.',
    icon: 'BookOpen',
    themeColor: 'amber',
    booksCount: 5,
    bgGradient: 'from-amber-500/10 via-amber-600/5 to-transparent',
    borderAccent: 'border-amber-400',
    primaryColor: 'text-amber-800',
    activeBadge: 'bg-amber-600 text-white shadow-amber-600/30'
  },
  {
    id: 'vinaya',
    name: 'Vinaya Piṭaka',
    paliName: 'Vinayapiṭaka',
    badge: 'Disiplin Monastik',
    subtitle: 'Aturan Disiplin, Kode Etik, dan Tata Cara Komunitas Sangha',
    desc: 'Memuat peraturan moral monastik (Pātimokkha) untuk Bhikkhu dan Bhikkhunī, asal-usul ditetapkannya setiap aturan moral oleh Sang Buddha, tata cara upasampada, vassa, pavarana, dan resolusi silang pendapat.',
    icon: 'Shield',
    themeColor: 'red',
    booksCount: 3,
    bgGradient: 'from-red-500/10 via-red-600/5 to-transparent',
    borderAccent: 'border-red-400',
    primaryColor: 'text-red-800',
    activeBadge: 'bg-red-600 text-white shadow-red-600/30'
  },
  {
    id: 'abhidhamma',
    name: 'Abhidhamma Piṭaka',
    paliName: 'Abhidhammapiṭaka',
    badge: 'Ajaran Tertinggi',
    subtitle: 'Analisis Psikologis, Filosofis, dan Fenomenologi Realitas Hakiki (Paramattha)',
    desc: 'Memuat pemaparan sistematis mengenai hakikat realitas sejati tanpa konsep konvensional diri; menganalisis 4 realitas mutlak: Kesadaran (Citta), Faktor Mental (Cetasika), Materi (Rūpa), dan Pembebasan Mutlak (Nibbāna).',
    icon: 'Brain',
    themeColor: 'emerald',
    booksCount: 7,
    bgGradient: 'from-emerald-500/10 via-emerald-600/5 to-transparent',
    borderAccent: 'border-emerald-400',
    primaryColor: 'text-emerald-800',
    activeBadge: 'bg-emerald-600 text-white shadow-emerald-600/30'
  }
];

export const TIPITAKA_BOOKS = {
  sutta: [
    {
      id: 'kn-dhp',
      uid: 'dhp',
      nikaya: 'Khuddaka Nikāya',
      titlePali: 'Dhammapada',
      titleId: 'Bait-Bait Kalimat Kebajikan',
      desc: 'Kitab paling populer dan dicintai di dunia Buddhis, memuat 423 bait syair mutiara etika moral, kebijaksanaan, pengendalian pikiran, dan kedamaian batin dalam 26 bab.',
      vaggasCount: 26,
      versesCount: 423,
      isAvailableLocally: true,
      hasFullIndo: true,
      badge: 'Lengkap 26 Vagga',
      coverTag: 'Populer & Esensial',
      sections: [
        { id: 'dhp-v1', number: 1, titlePali: 'Yamakavagga', titleId: 'Bait Berpasangan', verses: '1–20' },
        { id: 'dhp-v2', number: 2, titlePali: 'Appamādavagga', titleId: 'Kewaspadaan Batin', verses: '21–32' },
        { id: 'dhp-v3', number: 3, titlePali: 'Cittavagga', titleId: 'Karakteristik Pikiran', verses: '33–43' },
        { id: 'dhp-v4', number: 4, titlePali: 'Pupphavagga', titleId: 'Bunga Kehidupan', verses: '44–59' },
        { id: 'dhp-v5', number: 5, titlePali: 'Bālavagga', titleId: 'Orang Bodoh / Lengah', verses: '60–75' },
        { id: 'dhp-v6', number: 6, titlePali: 'Paṇḍitavagga', titleId: 'Orang Bijaksana', verses: '76–89' },
        { id: 'dhp-v7', number: 7, titlePali: 'Arahantavagga', titleId: 'Sosok Suci Yang Bebas', verses: '90–99' },
        { id: 'dhp-v8', number: 8, titlePali: 'Sahassavagga', titleId: 'Kebaikan Ribuan Kata', verses: '100–115' },
        { id: 'dhp-v9', number: 9, titlePali: 'Pāpavagga', titleId: 'Kejahatan & Dampaknya', verses: '116–128' },
        { id: 'dhp-v10', number: 10, titlePali: 'Daṇḍavagga', titleId: 'Hukuman & Kekerasan', verses: '129–145' },
        { id: 'dhp-v11', number: 11, titlePali: 'Jarāvagga', titleId: 'Kerapuhan Usia Tua', verses: '146–156' },
        { id: 'dhp-v12', number: 12, titlePali: 'Attavagga', titleId: 'Menaklukkan Diri Sendiri', verses: '157–166' },
        { id: 'dhp-v13', number: 13, titlePali: 'Lokavagga', titleId: 'Dunia & Keterikatan', verses: '167–178' },
        { id: 'dhp-v14', number: 14, titlePali: 'Buddhavagga', titleId: 'Kualitas Sang Buddha', verses: '179–196' },
        { id: 'dhp-v15', number: 15, titlePali: 'Sukhavagga', titleId: 'Kebahagiaan Sejati', verses: '197–208' },
        { id: 'dhp-v16', number: 16, titlePali: 'Piyavagga', titleId: 'Kecintaan & Kemelekatan', verses: '209–220' },
        { id: 'dhp-v17', number: 17, titlePali: 'Kodhavagga', titleId: 'Kemarahan & Kebencian', verses: '221–234' },
        { id: 'dhp-v18', number: 18, titlePali: 'Malavagga', titleId: 'Noda & Kekotoran Batin', verses: '235–255' },
        { id: 'dhp-v19', number: 19, titlePali: 'Dhammaṭṭhavagga', titleId: 'Tegak di Atas Dharma', verses: '256–272' },
        { id: 'dhp-v20', number: 20, titlePali: 'Maggavagga', titleId: 'Jalan Mulia Berunsur Delapan', verses: '273–289' },
        { id: 'dhp-v21', number: 21, titlePali: 'Pakiṇṇakavagga', titleId: 'Untaian Renungan Beragam', verses: '290–305' },
        { id: 'dhp-v22', number: 22, titlePali: 'Nirayavagga', titleId: 'Kondisi Alam Runtuh / Neraka', verses: '306–319' },
        { id: 'dhp-v23', number: 23, titlePali: 'Nāgavagga', titleId: 'Kekuatan Bagaikan Gajah Luhur', verses: '320–333' },
        { id: 'dhp-v24', number: 24, titlePali: 'Taṇhāvagga', titleId: 'Jerat Keinginan Rendahan', verses: '334–359' },
        { id: 'dhp-v25', number: 25, titlePali: 'Bhikkhuvagga', titleId: 'Sang Petapa Sejati', verses: '360–382' },
        { id: 'dhp-v26', number: 26, titlePali: 'Brāhmaṇavagga', titleId: 'Insan Suci Brahmana Sejati', verses: '383–423' }
      ]
    },
    {
      id: 'kn-paritta',
      uid: 'paritta',
      nikaya: 'Khuddaka & Saṁyutta Nikāya',
      titlePali: 'Mahā Paritta & Sutta Utama',
      titleId: 'Syair Perlindungan & Khotbah Fondasi',
      desc: 'Untaian sutta agung yang senantiasa dilantunkan dalam tradisi kebaktian Buddhis: Maṅgala Sutta (Berkah Utama), Ratana Sutta (Tiga Permata), Karaṇīya Mettā Sutta (Cinta Kasih), serta Khotbah Pemutaran Roda Dhamma pertama kali.',
      vaggasCount: 5,
      versesCount: 75,
      isAvailableLocally: true,
      hasFullIndo: true,
      badge: 'Paritta Utama',
      coverTag: 'Kebaktian & Perlindungan',
      sections: [
        { id: 'paritta-manggala', number: 1, titlePali: 'Maṅgala Sutta (Khp 5 / Sn 2.4)', titleId: '38 Berkah Kebajikan Tertinggi', verses: '12 Bait' },
        { id: 'paritta-ratana', number: 2, titlePali: 'Ratana Sutta (Khp 6 / Sn 2.1)', titleId: 'Permata Suci Buddha, Dhamma, Saṅgha', verses: '17 Bait' },
        { id: 'paritta-metta', number: 3, titlePali: 'Karaṇīya Mettā Sutta (Khp 9 / Sn 1.8)', titleId: 'Kasih Sayang Universal Tanpa Batas', verses: '10 Bait' },
        { id: 'sutta-dhammacakka', number: 4, titlePali: 'Dhammacakkappavattana Sutta (SN 56.11)', titleId: 'Pemutaran Roda Dhamma (4 Kesunyataan Mulia)', verses: 'Khotbah Pertama' },
        { id: 'sutta-anattalakkhana', number: 5, titlePali: 'Anattalakkhaṇa Sutta (SN 22.59)', titleId: 'Karakteristik Tanpa Diri (Anatta)', verses: 'Khotbah Kedua' },
        { id: 'sutta-kalama', number: 6, titlePali: 'Kālāma Sutta / Kesamutti (AN 3.65)', titleId: 'Kebebasan Menyelidiki Kebenaran', verses: 'Panduan Dogma' }
      ]
    },
    {
      id: 'dn',
      uid: 'dn',
      nikaya: 'Sutta Piṭaka',
      titlePali: 'Dīgha Nikāya',
      titleId: 'Kumpulan Khotbah Panjang',
      desc: 'Terdiri dari 34 khotbah panjang terbagi dalam 3 divisi (Sīlakkhandhavagga, Mahāvagga, Pāthikavagga). Memuat Brahmajāla Sutta (62 pandangan salah), Sāmaññaphala Sutta (buah kehidupan suci), Mahāparinibbāna Sutta (hari-hari terakhir Sang Buddha), dan Sigālovāda Sutta.',
      vaggasCount: 3,
      suttasCount: 34,
      isAvailableLocally: false,
      hasFullIndo: true,
      badge: '34 Sutta Panjang',
      coverTag: 'Khotbah Utama',
      sampleSuttas: [
        { uid: 'dn1', titlePali: 'Brahmajālasutta', titleId: 'Jaring Sang Mahabrahma (62 Pandangan Spekulatif)' },
        { uid: 'dn2', titlePali: 'Sāmaññaphalasutta', titleId: 'Buah-Buah Kehidupan Bertapa' },
        { uid: 'dn16', titlePali: 'Mahāparinibbānasutta', titleId: 'Wafatnya Sang Buddha & Nasihat Terakhir' },
        { uid: 'dn22', titlePali: 'Mahāsatipaṭṭhānasutta', titleId: 'Empat Landasan Perhatian Murni Agung' },
        { uid: 'dn31', titlePali: 'Sigālovādasutta', titleId: 'Nasihat Etika & Enam Arah bagi Umat Awam' }
      ]
    },
    {
      id: 'mn',
      uid: 'mn',
      nikaya: 'Sutta Piṭaka',
      titlePali: 'Majjhima Nikāya',
      titleId: 'Kumpulan Khotbah Menengah',
      desc: 'Terdiri dari 152 khotbah dengan panjang sedang dalam 15 vagga, menjadi rujukan utama meditasi vipassanā dan samatha, memuat Satipaṭṭhāna Sutta, Ānāpānasati Sutta (napas sadar), Kakacūpama Sutta (perumpamaan gergaji sabar), dan Sallekha Sutta.',
      vaggasCount: 15,
      suttasCount: 152,
      isAvailableLocally: false,
      hasFullIndo: true,
      badge: '152 Sutta Menengah',
      coverTag: 'Panduan Praktik',
      sampleSuttas: [
        { uid: 'mn1', titlePali: 'Mūlapariyāyasutta', titleId: 'Akar Semua Fenomena' },
        { uid: 'mn10', titlePali: 'Satipaṭṭhānasutta', titleId: 'Empat Landasan Perhatian Murni' },
        { uid: 'mn21', titlePali: 'Kakacūpamasutta', titleId: 'Perumpamaan Gergaji (Kesabaran Luar Biasa)' },
        { uid: 'mn63', titlePali: 'Cūḷamālukyasutta', titleId: 'Perumpamaan Panah Beracun' },
        { uid: 'mn118', titlePali: 'Ānāpānasatisutta', titleId: 'Perhatian Penuh pada Keluar Masuk Napas' }
      ]
    },
    {
      id: 'sn',
      uid: 'sn',
      nikaya: 'Sutta Piṭaka',
      titlePali: 'Saṁyutta Nikāya',
      titleId: 'Kumpulan Khotbah Bertema / Berkelompok',
      desc: 'Terdiri dari 56 kelompok tematik (saṁyutta) dengan ribuan khotbah singkat, terbagi menjadi 5 vagga: Sagāthāvagga, Nidānavagga, Khandhavagga, Saḷāyatanavagga, dan Mahāvagga (jalan mulia, kesadaran agung, pencerahan).',
      vaggasCount: 5,
      suttasCount: 2889,
      isAvailableLocally: false,
      hasFullIndo: true,
      badge: '56 Kelompok Tematik',
      coverTag: 'Doktrin & Fenomena',
      sampleSuttas: [
        { uid: 'sn12.1', titlePali: 'Paṭiccasamuppādasutta', titleId: 'Hukum Sebab-Musabab yang Saling Bergantungan' },
        { uid: 'sn22.59', titlePali: 'Anattalakkhaṇasutta', titleId: 'Karakteristik Tanpa-Diri (Pencerahan 5 Bhikkhu)' },
        { uid: 'sn35.28', titlePali: 'Ādittapariyāyasutta', titleId: 'Khotbah Api (Segalanya Sedang Terbakar)' },
        { uid: 'sn56.11', titlePali: 'Dhammacakkappavattanasutta', titleId: 'Pemutaran Roda Dhamma Perdana di Isipatana' }
      ]
    },
    {
      id: 'an',
      uid: 'an',
      nikaya: 'Sutta Piṭaka',
      titlePali: 'Aṅguttara Nikāya',
      titleId: 'Kumpulan Khotbah Bernomor / Bertahap',
      desc: 'Disusun berdasarkan urutan jumlah faktor numerik dari 1 hingga 11 (Buku Satu hingga Buku Sebelas). Sangat praktis untuk pedoman hidup harian, kepemimpinan, persahabatan sejati, dan pemurnian pikiran.',
      vaggasCount: 11,
      suttasCount: 2308,
      isAvailableLocally: false,
      hasFullIndo: true,
      badge: '11 Buku Bertahap',
      coverTag: 'Pedoman Praktis',
      sampleSuttas: [
        { uid: 'an1.1-10', titlePali: 'Rūpādivagga', titleId: 'Daya Tarik Objek Indrawi terhadap Batin' },
        { uid: 'an3.65', titlePali: 'Kesamuttisutta (Kālāma)', titleId: 'Pedoman Menimbang Ajaran Bebas Fanatisme' },
        { uid: 'an4.77', titlePali: 'Acinteyyasutta', titleId: 'Empat Hal di Luar Nalar yang Tak Terbayangkan' },
        { uid: 'an8.54', titlePali: 'Dīghajāṇusutta (Vyagghapajja)', titleId: 'Empat Syarat Keberhasilan Hidup Umat Awam' }
      ]
    }
  ],
  vinaya: [
    {
      id: 'vin-sutta-vibhanga',
      uid: 'suttavibhanga',
      nikaya: 'Vinaya Piṭaka',
      titlePali: 'Suttavibhaṅga',
      titleId: 'Analisis Aturan Pātimokkha',
      desc: 'Analisis mendalam mengenai setiap aturan tata tertib Bhikkhu (Mahāvibhaṅga - 227 peraturan) dan Bhikkhunī (Bhikkhunīvibhaṅga - 311 peraturan), dilengkapi dengan riwayat kejadian mula pertama (nidāna) dan penjelasan pengecualian.',
      vaggasCount: 2,
      isAvailableLocally: false,
      hasFullIndo: true,
      badge: 'Aturan Pātimokkha',
      coverTag: 'Disiplin Moral',
      sections: [
        { id: 'vin-parajika', number: 1, titlePali: 'Pārājika Pāḷi', titleId: 'Aturan Pelanggaran Berat yang Menggugurkan Kebhikkhuan' },
        { id: 'vin-pacittiya', number: 2, titlePali: 'Pācittiya Pāḷi', titleId: 'Aturan Pelanggaran Sedang yang Menuntut Pengakuan Dosa' }
      ]
    },
    {
      id: 'vin-khandhaka',
      uid: 'khandhaka',
      nikaya: 'Vinaya Piṭaka',
      titlePali: 'Khandhaka (Mahāvagga & Cullavagga)',
      titleId: 'Buku Bagian Prosedur Sangha',
      desc: 'Mengatur prosedur penahbisan (upasampada), pembacaan patimokkha (uposatha), masa retret musim hujan (vassa), upacara pavarana, serta etika berjubah, obat-obatan, dan pembagian warisan vihara.',
      vaggasCount: 2,
      isAvailableLocally: false,
      hasFullIndo: true,
      badge: 'Mahāvagga & Cullavagga',
      coverTag: 'Tata Cara Sangha',
      sections: [
        { id: 'vin-mahavagga', number: 1, titlePali: 'Mahāvagga Pāḷi', titleId: 'Bagian Besar: Penahbisan, Uposatha, Vassa, Pavāraṇā' },
        { id: 'vin-cullavagga', number: 2, titlePali: 'Cullavagga Pāḷi', titleId: 'Bagian Kecil: Tata Tertib Harian & Konsili Pertama-Kedua' }
      ]
    },
    {
      id: 'vin-parivara',
      uid: 'parivara',
      nikaya: 'Vinaya Piṭaka',
      titlePali: 'Parivāra',
      titleId: 'Ikhtisar & Panduan Ujian Aturan',
      desc: 'Buku rekapitulasi, ikhtisar tanya-jawab, dan manual pengajaran vinaya yang disusun sebagai bantuan metodis bagi para guru vinaya dan mahathera penegak disiplin.',
      vaggasCount: 19,
      isAvailableLocally: false,
      hasFullIndo: true,
      badge: '19 Bab Manual',
      coverTag: 'Ikhtisar Hukum',
      sections: [
        { id: 'vin-parivara-sum', number: 1, titlePali: 'Parivāra Pāḷi', titleId: 'Ikhtisar Pedoman Penegakan Hukum Monastik' }
      ]
    }
  ],
  abhidhamma: [
    {
      id: 'abh-dhs',
      uid: 'ap-dhs',
      nikaya: 'Abhidhamma Piṭaka',
      titlePali: 'Dhammasaṅgaṇīpāḷi',
      titleId: 'Penggolongan Fenomena Batin & Materi',
      desc: 'Kitab pertama Abhidhamma yang membedah dan mengklasifikasikan seluruh fenomena batin (citta, cetasika) dan jasmani (rūpa) berdasarkan sifat etisnya: bajik (kusala), tak bajik (akusala), dan netral (abyākata). Memuat Matriks Induk (Mātikā) fondasi seluruh doktrin Abhidhamma.',
      vaggasCount: 5,
      isAvailableLocally: true,
      hasFullIndo: true,
      badge: 'Matriks Induk 22 Tika',
      coverTag: 'Psikologi Buddhis',
      sections: [
        { id: 'abh-dhs-matika', number: 1, titlePali: 'Mātikā (Tikamātikā & Dukamātikā)', titleId: '22 Matriks Triad & Dyad Induk Abhidhamma', verses: 'Lengkap Offline' },
        { id: 'ap-dhs-1', number: 2, titlePali: 'Cittuppādakaṇḍa', titleId: 'Klasifikasi Timbulnya Kesadaran (Kusala, Akusala, Abyākata)', verses: 'Bab 1' },
        { id: 'ap-dhs-2', number: 3, titlePali: 'Rūpakaṇḍa', titleId: 'Pembedahan & Klasifikasi Materi Jasmani', verses: 'Bab 2' },
        { id: 'ap-dhs-3', number: 4, titlePali: 'Nikkhepakaṇḍa', titleId: 'Penguraian Matriks Triad & Dyad Doktrinal', verses: 'Bab 3' },
        { id: 'ap-dhs-4', number: 5, titlePali: 'Aṭṭhakathākaṇḍa', titleId: 'Ikhtisar Komprehensif Seluruh Fenomena', verses: 'Bab 4' }
      ]
    },
    {
      id: 'abh-vbh',
      uid: 'ap-vbh',
      nikaya: 'Abhidhamma Piṭaka',
      titlePali: 'Vibhaṅgapāḷi',
      titleId: 'Buku Pembeda & Analisis 18 Topik Doktrinal',
      desc: 'Menganalisis 18 pokok ajaran secara metodis (Metode Sutta, Metode Abhidhamma, dan Tanya Jawab), termasuk Khandha (Kelompok Unsur), Āyatana (Landasan Indra), Dhātu (Unsur), dan Paṭiccasamuppāda.',
      vaggasCount: 18,
      isAvailableLocally: true,
      hasFullIndo: true,
      badge: '18 Analisis Pembeda',
      coverTag: 'Pembeda Fenomena',
      sections: [
        { id: 'abh-vbh-khandha', number: 1, titlePali: '1. Khandhavibhaṅgo', titleId: 'Pembedahan Lima Agregat Kehidupan', verses: 'Lengkap Offline' },
        { id: 'ap-vbh-2', number: 2, titlePali: '2. Āyatanavibhaṅgo', titleId: 'Pembedahan 12 Landasan Indra', verses: 'Bab 2' },
        { id: 'ap-vbh-3', number: 3, titlePali: '3. Dhātuvibhaṅgo', titleId: 'Pembedahan 18 Unsur Fenomena', verses: 'Bab 3' },
        { id: 'ap-vbh-4', number: 4, titlePali: '4. Saccavibhaṅgo', titleId: 'Pembedahan Empat Kesunyataan Mulia', verses: 'Bab 4' },
        { id: 'ap-vbh-5', number: 5, titlePali: '5. Indriyavibhaṅgo', titleId: 'Pembedahan 22 Kemampuan Pengendali Batin', verses: 'Bab 5' },
        { id: 'ap-vbh-6', number: 6, titlePali: '6. Paccayākāravibhaṅgo', titleId: 'Pembedahan Sebab-Musabab Paṭiccasamuppāda', verses: 'Bab 6' },
        { id: 'ap-vbh-7', number: 7, titlePali: '7. Satipaṭṭhānavibhaṅgo', titleId: 'Pembedahan Empat Landasan Perhatian Murni', verses: 'Bab 7' },
        { id: 'ap-vbh-8', number: 8, titlePali: '8. Sammappadhānavibhaṅgo', titleId: 'Pembedahan Empat Upaya Benar Luhur', verses: 'Bab 8' },
        { id: 'ap-vbh-9', number: 9, titlePali: '9. Iddhipādavibhaṅgo', titleId: 'Pembedahan Empat Landasan Kekuatan Batin', verses: 'Bab 9' },
        { id: 'ap-vbh-10', number: 10, titlePali: '10. Bojjhaṅgavibhaṅgo', titleId: 'Pembedahan Tujuh Faktor Pencerahan', verses: 'Bab 10' },
        { id: 'ap-vbh-11', number: 11, titlePali: '11. Maggavibhaṅgo', titleId: 'Pembedahan Jalan Mulia Berunsur Delapan', verses: 'Bab 11' },
        { id: 'ap-vbh-12', number: 12, titlePali: '12. Jhānavibhaṅgo', titleId: 'Pembedahan Penyerapan Meditatif Jhāna', verses: 'Bab 12' },
        { id: 'ap-vbh-13', number: 13, titlePali: '13. Appamaññāvibhaṅgo', titleId: 'Empat Kediaman Luhur Kasih Sayang (Brahma-vihāra)', verses: 'Bab 13' },
        { id: 'ap-vbh-14', number: 14, titlePali: '14. Sikkhāpadavibhaṅgo', titleId: 'Pembedahan Lima Sila Moralitas Umat', verses: 'Bab 14' },
        { id: 'ap-vbh-15', number: 15, titlePali: '15. Paṭisambhidāvibhaṅgo', titleId: 'Pembedahan Empat Pengetahuan Analitis', verses: 'Bab 15' },
        { id: 'ap-vbh-16', number: 16, titlePali: '16. Ñāṇavibhaṅgo', titleId: 'Pembedahan Ragam Tingkatan Pengetahuan', verses: 'Bab 16' },
        { id: 'ap-vbh-17', number: 17, titlePali: '17. Khuddakavatthuvibhaṅgo', titleId: 'Pembedahan Noda-Noda Halus Kekotoran Batin', verses: 'Bab 17' },
        { id: 'ap-vbh-18', number: 18, titlePali: '18. Dhammahadayavibhaṅgo', titleId: 'Intisari Jantung Hakikat Dhamma', verses: 'Bab 18' }
      ]
    },
    {
      id: 'abh-dhk',
      uid: 'ap-dhk',
      nikaya: 'Abhidhamma Piṭaka',
      titlePali: 'Dhātukathāpāḷi',
      titleId: 'Uraian Analitis Mengenai Unsur-Unsur',
      desc: 'Uraian matematis terstruktur mengenai apakah suatu fenomena batin tergolong, terkandung, atau berasosiasi dalam Khandha, Āyatana, atau Dhātu tertentu melalui 14 metode analitis.',
      vaggasCount: 14,
      isAvailableLocally: true,
      hasFullIndo: true,
      badge: '14 Metode Analitis',
      coverTag: 'Korelasi Unsur',
      sections: [
        { id: 'abh-dhk-matika', number: 1, titlePali: 'Uddeso (Nayamātikā & Abbhantaramātikā)', titleId: 'Matriks Induk 14 Metode Analisis Unsur', verses: 'Lengkap Offline' },
        { id: 'ap-dhk-1', number: 2, titlePali: '1. Saṅgahāsaṅgaha Niddeso', titleId: 'Unsur yang Terkandung & Tidak Terkandung', verses: 'Metode 1' },
        { id: 'ap-dhk-2', number: 3, titlePali: '2. Sampayoga-Vippayoga Niddeso', titleId: 'Asosiasi & Disosiasi Faktor Mental', verses: 'Metode 2' },
        { id: 'ap-dhk-3', number: 4, titlePali: '3. Niddesa Lanjutan', titleId: 'Sintesis Asosiasi Unsur-Unsur Batin', verses: 'Metode 3–14' }
      ]
    },
    {
      id: 'abh-pug',
      uid: 'ap-pug',
      nikaya: 'Abhidhamma Piṭaka',
      titlePali: 'Puggalapaññattipāḷi',
      titleId: 'Penetapan Konseptual Tipe-Tipe Manusia',
      desc: 'Meskipun Abhidhamma berbicara pada tataran hakiki (paramattha), kitab ini menguraikan manusia secara konvensional dari manusia yang masih diliputi noda hingga insan suci yang telah terbebas sempurna.',
      vaggasCount: 10,
      isAvailableLocally: true,
      hasFullIndo: true,
      badge: '10 Kelompok Karakter',
      coverTag: 'Tipologi Kepribadian',
      sections: [
        { id: 'abh-pug-matika', number: 1, titlePali: 'Mātikā & Catukkapuggala', titleId: '6 Konvensi & Empat Tipe Manusia Menuju Terang', verses: 'Lengkap Offline' },
        { id: 'ap-pug-1', number: 2, titlePali: 'Ekakapuggala & Dukapuggala', titleId: 'Karakter Pribadi Tunggal & Berpasangan', verses: 'Bab 1–2' },
        { id: 'ap-pug-3', number: 3, titlePali: 'Tikapuggala & Catukkapuggala', titleId: 'Tipologi Pribadi Tiga & Empat Faktor', verses: 'Bab 3–4' },
        { id: 'ap-pug-5', number: 4, titlePali: 'Pañcaka s/d Dasakapuggala', titleId: 'Tipologi Pribadi Lima hingga Sepuluh Faktor', verses: 'Bab 5–10' }
      ]
    },
    {
      id: 'abh-kvu',
      uid: 'ap-kvu',
      nikaya: 'Abhidhamma Piṭaka',
      titlePali: 'Kathāvatthupāḷi',
      titleId: 'Poin-Poin Perdebatan Doktrinal & Sanggahan 216 Pandangan',
      desc: 'Disusun oleh Yang Mulia Moggaliputta Tissa Thera pada Konsili Buddhis Ketiga di Pāṭaliputta atas prakarsa Raja Asoka untuk menyangkal 216 pandangan sesat dan menegakkan ajaran murni Theravāda.',
      vaggasCount: 23,
      isAvailableLocally: true,
      hasFullIndo: true,
      badge: '216 Sanggahan Doktrin',
      coverTag: 'Pertahanan Doktrin',
      sections: [
        { id: 'abh-kvu-puggala', number: 1, titlePali: 'Mahāvagga: Puggalakathā', titleId: 'Sanggahan Filosofis Terhadap Eksistensi Jiwa / Diri Kekal', verses: 'Lengkap Offline' },
        { id: 'ap-kvu-2', number: 2, titlePali: 'Parihānakathā & Brahmacariyākathā', titleId: 'Perdebatan Status Arahant & Kehidupan Suci', verses: 'Vagga 1.2' },
        { id: 'ap-kvu-3', number: 3, titlePali: 'Dutiyavagga s/d Tevīsatimavagga', titleId: 'Rangkaian 216 Poin Sanggahan Doktrinal', verses: 'Vagga 2–23' }
      ]
    },
    {
      id: 'abh-yam',
      uid: 'ap-yam',
      nikaya: 'Abhidhamma Piṭaka',
      titlePali: 'Yamakapāḷi (3 Jilid)',
      titleId: 'Kitab Pertanyaan Berpasangan (Dialektika & Logika)',
      desc: 'Buku logika deduktif dan dialektika Buddhis yang menggunakan metode tanya jawab berpasangan (tesis dan antitesis) untuk memastikan tidak ada kerancuan istilah doktrinal dalam 10 topik pembahasan.',
      vaggasCount: 10,
      isAvailableLocally: true,
      hasFullIndo: true,
      badge: '10 Pasangan Dialektika',
      coverTag: 'Logika & Dialektika',
      sections: [
        { id: 'abh-yam-mula', number: 1, titlePali: 'Yamakapāḷi-1: 1. Mūlayamakaṃ', titleId: 'Pasangan Dialektika Akar Batin (Kusala & Akusala)', verses: 'Lengkap Offline' },
        { id: 'ap-yam-1', number: 2, titlePali: 'Yamakapāḷi-1 (Khandha, Āyatana, Dhātu, Sacca)', titleId: 'Pertanyaan Berpasangan Agregat, Indra, Unsur, Kebenaran', verses: 'Jilid 1' },
        { id: 'ap-yam-2', number: 3, titlePali: 'Yamakapāḷi-2 (Saṅkhāra, Anusaya, Citta)', titleId: 'Pertanyaan Berpasangan Bentukan Batin, Laten, Pikiran', verses: 'Jilid 2' },
        { id: 'ap-yam-3', number: 4, titlePali: 'Yamakapāḷi-3 (Dhamma & Indriya)', titleId: 'Pertanyaan Berpasangan Seluruh Fenomena & Kemampuan', verses: 'Jilid 3' }
      ]
    },
    {
      id: 'abh-pat',
      uid: 'ap-pat',
      nikaya: 'Abhidhamma Piṭaka',
      titlePali: 'Paṭṭhānapāḷi (Mahāpakaraṇa - 5 Jilid)',
      titleId: 'Kitab Agung Hubungan Kausalitas (24 Kondisi Relasi Paccaya)',
      desc: 'Puncak tertinggi filsafat Abhidhamma (Mahāpakaraṇa), merumuskan 24 kondisi kondisionalitas (paccaya) yang menautkan dan menggerakkan setiap fenomena fisik dan batin di seluruh alam semesta.',
      vaggasCount: 24,
      isAvailableLocally: true,
      hasFullIndo: true,
      badge: '24 Relasi Paccaya Semesta',
      coverTag: 'Mahāpakaraṇa Luhur',
      sections: [
        { id: 'abh-pat-paccaya', number: 1, titlePali: 'Paccayaniddeso (24 Paccaya Lengkap)', titleId: '24 Kondisi Kausalitas Pengkondisian Semesta', verses: 'Lengkap Offline' },
        { id: 'ap-pat-1', number: 2, titlePali: 'Paṭṭhānapāḷi-1: Dhammānuloma (Tika & Duka)', titleId: 'Hubungan Kausalitas Maju Matriks Triad & Dyad', verses: 'Jilid 1' },
        { id: 'ap-pat-2', number: 3, titlePali: 'Paṭṭhānapāḷi-2: Duka-tika & Tika-duka', titleId: 'Hubungan Silang Kausalitas Matriks', verses: 'Jilid 2' },
        { id: 'ap-pat-3', number: 4, titlePali: 'Paṭṭhānapāḷi-3: Tika-tika & Duka-duka', titleId: 'Hubungan Kombinasi Ganda Kausalitas', verses: 'Jilid 3' },
        { id: 'ap-pat-4', number: 5, titlePali: 'Paṭṭhānapāḷi-4: Dhammapaccanīya', titleId: 'Hubungan Kausalitas Kondisionalitas Negatif', verses: 'Jilid 4' },
        { id: 'ap-pat-5', number: 6, titlePali: 'Paṭṭhānapāḷi-5: Dhammapaccanīyānuloma', titleId: 'Kombinasi Relasi Negatif dan Positif Semesta', verses: 'Jilid 5' }
      ]
    }
  ]
};

/**
 * Teks Rekomendasi Utama yang Langsung Dapat Dibaca Seketika
 */
export const POPULAR_RECOMMENDED_TEXTS = [
  {
    pitakaId: 'sutta',
    bookId: 'kn-dhp',
    chapterId: 'dhp-v1',
    title: 'Dhammapada: Yamakavagga',
    subtitle: 'Bait 1–20 (Bait Berpasangan: Kekuatan Pikiran & Kebajikan)',
    tag: 'Teks Inti',
    badge: 'Offline Tersedia',
    color: 'amber'
  },
  {
    pitakaId: 'abhidhamma',
    bookId: 'abh-dhs',
    chapterId: 'abh-dhs-matika',
    title: 'Dhammasaṅgaṇī: Mātikā',
    subtitle: '22 Triad (Tikamātikā) Fondasi Realitas Batin Abhidhamma',
    tag: 'Matriks Induk',
    badge: 'Offline Tersedia',
    color: 'emerald'
  },
  {
    pitakaId: 'abhidhamma',
    bookId: 'abh-pat',
    chapterId: 'abh-pat-paccaya',
    title: 'Paṭṭhāna: 24 Paccaya',
    subtitle: 'Puncak Mahāpakaraṇa: 24 Relasi Pengkondisian Alam Semesta',
    tag: 'Mahāpakaraṇa',
    badge: 'Offline Tersedia',
    color: 'purple'
  },
  {
    pitakaId: 'abhidhamma',
    bookId: 'abh-vbh',
    chapterId: 'abh-vbh-khandha',
    title: 'Vibhaṅga: Khandhavibhaṅgo',
    subtitle: 'Analisis Pembeda 5 Agregat Pembentuk Kehidupan',
    tag: 'Analisis Pembeda',
    badge: 'Offline Tersedia',
    color: 'blue'
  },
  {
    pitakaId: 'sutta',
    bookId: 'kn-paritta',
    chapterId: 'paritta-manggala',
    title: 'Maṅgala Sutta',
    subtitle: '38 Berkah Hidup Tertinggi dalam Tradisi Kebaktian',
    tag: 'Paritta Utama',
    badge: 'Offline Tersedia',
    color: 'amber'
  },
  {
    pitakaId: 'sutta',
    bookId: 'kn-paritta',
    chapterId: 'paritta-ratana',
    title: 'Ratana Sutta',
    subtitle: 'Kemuliaan Tiga Permata untuk Perlindungan Segala Makhluk',
    tag: 'Perlindungan',
    badge: 'Offline Tersedia',
    color: 'emerald'
  },
  {
    pitakaId: 'sutta',
    bookId: 'kn-paritta',
    chapterId: 'paritta-metta',
    title: 'Karaṇīya Mettā Sutta',
    subtitle: 'Pancaran Cinta Kasih Universal Tak Berhingga',
    tag: 'Kasih Sayang',
    badge: 'Offline Tersedia',
    color: 'red'
  },
  {
    pitakaId: 'sutta',
    bookId: 'kn-paritta',
    chapterId: 'sutta-dhammacakka',
    title: 'Dhammacakkappavattana Sutta',
    subtitle: 'Khotbah Pertama: Pemutaran Roda Dhamma & 4 Kesunyataan Mulia',
    tag: 'Khotbah Pertama',
    badge: 'Offline Tersedia',
    color: 'blue'
  }
];
