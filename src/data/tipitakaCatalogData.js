/**
 * TIPITAKA CATALOG DATA
 * Struktur Hierarki Kanonik Lengkap Tipiṭaka Chaṭṭha Saṅgāyana (tipitaka.app/latn)
 * Mengadopsi 100% dari 4 Koleksi Agung Tipiṭaka:
 * 1. Mūla: Teks Pokok Kanon Tipiṭaka (Vinaya, Sutta, Abhidhamma)
 * 2. Aṭṭhakathā: Kitab Komentar Penjelas Resmi Tradisi Theravāda Klasik
 * 3. Ṭīkā: Kitab Sub-Komentar Penjelasan Tingkat Dua
 * 4. Añña: Naskah Pasca-Kanonika & Klasik Agung (Visuddhimagga, Saṅgāyana, Kronik, dll.)
 */

export const STRATA_LIST = [
  {
    "id": "mula",
    "name": "Mūla",
    "paliName": "Mūla (Teks Utama Tipiṭaka)",
    "dotColor": "#b83a1b",
    "badge": "Kanon Pokok",
    "desc": "Teks Kanon Utama Chaṭṭha Saṅgāyana: Vinaya, Sutta, dan Abhidhamma Piṭaka",
    "defaultPitaka": "sutta",
    "collections": [
      "vinaya",
      "sutta",
      "abhidhamma"
    ]
  },
  {
    "id": "atthakatha",
    "name": "Aṭṭhakathā",
    "paliName": "Aṭṭhakathā (Kitab Komentar Theravāda)",
    "dotColor": "#3b5998",
    "badge": "Tafsir Eksegetis",
    "desc": "Kitab Tafsir & Komentar Resmi Penjelas Teks Pokok oleh Para Ācariya Agung (Buddhaghosa, Dhammapāla)",
    "defaultPitaka": "atta-sp",
    "collections": [
      "atta-vp",
      "atta-sp",
      "atta-ap"
    ]
  },
  {
    "id": "tika",
    "name": "Ṭīkā",
    "paliName": "Ṭīkā (Kitab Sub-Komentar)",
    "dotColor": "#2e7d32",
    "badge": "Sub-Komentar",
    "desc": "Kitab Penjelasan Sub-Komentar Generasi Kedua untuk Menguraikan Istilah Rumit Aṭṭhakathā",
    "defaultPitaka": "tika-sp",
    "collections": [
      "tika-vp",
      "tika-sp",
      "tika-ap"
    ]
  },
  {
    "id": "anya",
    "name": "Añña",
    "paliName": "Añña (Klasik & Pasca-Kanonika)",
    "dotColor": "#8e24aa",
    "badge": "Naskah Klasik",
    "desc": "Karya Klasik Agung: Visuddhimagga (Jalan Pemurnian), Tanya Jawab Konsili Saṅgāyana, Kronik Vaṃsa, dan Tata Bahasa",
    "defaultPitaka": "anya-visuddhimagga",
    "collections": [
      "anya-visuddhimagga",
      "anya-sangayana",
      "anya-vamsa",
      "anya-ledi",
      "anya-byakarana",
      "anya-niti"
    ]
  }
];

export const COLLECTION_METADATA = {
  "vinaya": {
    "id": "vinaya",
    "stratumId": "mula",
    "name": "Vinaya Piṭaka",
    "paliName": "Vinayapiṭaka (Mūla)",
    "badge": "Disiplin Monastik",
    "icon": "Shield",
    "desc": "Aturan Disiplin, Kode Etik Moral, dan Tata Tertib Komunitas Saṅgha (5 Kitab Pokok)",
    "themeColor": "red"
  },
  "sutta": {
    "id": "sutta",
    "stratumId": "mula",
    "name": "Sutta Piṭaka",
    "paliName": "Suttapiṭaka (Mūla)",
    "badge": "Khotbah & Sabda",
    "icon": "BookOpen",
    "desc": "Kumpulan Khotbah, Dialog Filosofis, dan Sabda Pencerahan Sang Buddha Gotama (5 Nikāya)",
    "themeColor": "amber"
  },
  "abhidhamma": {
    "id": "abhidhamma",
    "stratumId": "mula",
    "name": "Abhidhamma Piṭaka",
    "paliName": "Abhidhammapiṭaka (Mūla)",
    "badge": "Ajaran Tertinggi",
    "icon": "Brain",
    "desc": "Analisis Psikologis, Filosofis, dan Fenomenologi Realitas Hakiki (Paramattha) dalam 7 Kitab Agung",
    "themeColor": "emerald"
  },
  "atta-vp": {
    "id": "atta-vp",
    "stratumId": "atthakatha",
    "name": "Vinayapiṭaka (Aṭṭhakathā)",
    "paliName": "Vinayapiṭaka-aṭṭhakathā",
    "badge": "Komentar Vinaya",
    "icon": "Shield",
    "desc": "Tafsir Kitab Vinaya: Samantapāsādikā dan Kaṅkhāvitaraṇī karya Ācariya Buddhaghosa",
    "themeColor": "red"
  },
  "atta-sp": {
    "id": "atta-sp",
    "stratumId": "atthakatha",
    "name": "Suttapiṭaka (Aṭṭhakathā)",
    "paliName": "Suttapiṭaka-aṭṭhakathā",
    "badge": "Komentar Sutta",
    "icon": "BookOpen",
    "desc": "Kitab Komentar 5 Nikāya: Sumaṅgalavilāsinī, Papañcasūdanī, Sāratthappakāsinī, Manorathapūraṇī, Paramatthajotikā",
    "themeColor": "amber"
  },
  "atta-ap": {
    "id": "atta-ap",
    "stratumId": "atthakatha",
    "name": "Abhidhammapiṭaka (Aṭṭhakathā)",
    "paliName": "Abhidhammapiṭaka-aṭṭhakathā",
    "badge": "Komentar Abhidhamma",
    "icon": "Brain",
    "desc": "Tafsir Abhidhamma: Aṭṭhasālinī, Sammohavinodanī, dan Pañcapakaraṇa-aṭṭhakathā",
    "themeColor": "emerald"
  },
  "tika-vp": {
    "id": "tika-vp",
    "stratumId": "tika",
    "name": "Vinayapiṭaka (Ṭīkā)",
    "paliName": "Vinayapiṭaka-ṭīkā",
    "badge": "Sub-Komentar Vinaya",
    "icon": "Shield",
    "desc": "Kitab Sub-Komentar Vinaya: Vajirabuddhi-ṭīkā, Sāratthadīpanī, dan Vimativinodanī",
    "themeColor": "red"
  },
  "tika-sp": {
    "id": "tika-sp",
    "stratumId": "tika",
    "name": "Suttapiṭaka (Ṭīkā)",
    "paliName": "Suttapiṭaka-ṭīkā",
    "badge": "Sub-Komentar Sutta",
    "icon": "BookOpen",
    "desc": "Kitab Sub-Komentar 5 Nikāya karya Ācariya Dhammapāla dan para mahathera",
    "themeColor": "amber"
  },
  "tika-ap": {
    "id": "tika-ap",
    "stratumId": "tika",
    "name": "Abhidhammapiṭaka (Ṭīkā)",
    "paliName": "Abhidhammapiṭaka-ṭīkā",
    "badge": "Sub-Komentar Abhidhamma",
    "icon": "Brain",
    "desc": "Sub-Komentar Mūlaṭīkā karya Ācariya Ānanda dan Abhidhammatthasaṅgaha",
    "themeColor": "emerald"
  },
  "anya-visuddhimagga": {
    "id": "anya-visuddhimagga",
    "stratumId": "anya",
    "name": "Visuddhimagga",
    "paliName": "Visuddhimagga (Jalan Pemurnian)",
    "badge": "Jalan Pemurnian",
    "icon": "Sparkles",
    "desc": "Karya agung terlengkap ensiklopedia meditasi dan filsafat Theravāda (Sīla, Samādhi, Paññā)",
    "themeColor": "purple"
  },
  "anya-sangayana": {
    "id": "anya-sangayana",
    "stratumId": "anya",
    "name": "Saṅgāyana-pucchā",
    "paliName": "Saṅgāyana-pucchā vissajjanā",
    "badge": "Tanya Jawab Konsili",
    "icon": "Layers",
    "desc": "Risalah dokumentasi tanya jawab otentik para Arahat pada Konsili Agung Chaṭṭha Saṅgāyana",
    "themeColor": "indigo"
  },
  "anya-vamsa": {
    "id": "anya-vamsa",
    "stratumId": "anya",
    "name": "Vaṃsa-gantha",
    "paliName": "Vaṃsa-gantha-saṅgaho",
    "badge": "Kronik Sejarah",
    "icon": "BookMarked",
    "desc": "Historiografi Buddhis klasik: Cūḷaganthavaṃsa, Mahāvaṃsa, dan Sāsanavaṃsa",
    "themeColor": "blue"
  },
  "anya-ledi": {
    "id": "anya-ledi",
    "stratumId": "anya",
    "name": "Leḍī sayāḍo",
    "paliName": "Leḍī sayāḍo gantha-saṅgaho",
    "badge": "Karya Sayadaw",
    "icon": "BookOpen",
    "desc": "Karya risalah mendalam Yang Mulia Ledi Sayadaw (Niruttidīpanī, Paramatthadīpanī, Paṭṭhānuddesa)",
    "themeColor": "teal"
  },
  "anya-byakarana": {
    "id": "anya-byakarana",
    "stratumId": "anya",
    "name": "Byākaraṇa",
    "paliName": "Byākaraṇa gantha-saṅgaho",
    "badge": "Tata Bahasa Pāḷi",
    "icon": "Type",
    "desc": "Kitab tata bahasa baku Pāḷi klasik: Kaccāyana, Moggallāna, dan Saddanīti",
    "themeColor": "rose"
  },
  "anya-niti": {
    "id": "anya-niti",
    "stratumId": "anya",
    "name": "Nīti-gantha",
    "paliName": "Nīti-gantha-saṅgaho",
    "badge": "Sastra Moral Etika",
    "icon": "Compass",
    "desc": "Kumpulan aforisma etika dan kebijaksanaan hidup: Lokanīti, Dhammanīti, Mahārahanīti",
    "themeColor": "amber"
  }
};

export const PITAKA_LIST = [
  {
    "id": "sutta",
    "name": "Sutta Piṭaka",
    "paliName": "Suttapiṭaka (Mūla)",
    "badge": "Khotbah & Sabda",
    "subtitle": "Kumpulan Khotbah, Dialog Filosofis, dan Sabda Pencerahan Sang Buddha Gotama",
    "desc": "Memuat ribuan wacana kanonika yang disampaikan Sang Buddha dan para siswa utama: Dīgha Nikāya (34 Sutta), Majjhima Nikāya (152 Sutta), Saṁyutta Nikāya (56 Saṁyutta), Aṅguttara Nikāya (11 Nipāta), Khuddaka Nikāya (20 Kitab), serta Dhammapada 26 Vagga dan Paritta Utama.",
    "icon": "BookOpen",
    "themeColor": "amber",
    "booksCount": 7,
    "bgGradient": "from-amber-500/10 via-amber-600/5 to-transparent",
    "borderAccent": "border-amber-400",
    "primaryColor": "text-amber-800",
    "activeBadge": "bg-amber-600 text-white shadow-amber-600/30"
  },
  {
    "id": "vinaya",
    "name": "Vinaya Piṭaka",
    "paliName": "Vinayapiṭaka (Mūla)",
    "badge": "Disiplin Monastik",
    "subtitle": "Aturan Disiplin, Kode Etik Moral, dan Tata Tertib Komunitas Saṅgha",
    "desc": "Memuat peraturan moral monastik (Pātimokkha) untuk Bhikkhu dan Bhikkhunī, asal-usul ditetapkannya setiap aturan moral oleh Sang Buddha, tata cara upasampada, vassa, pavarana, dan resolusi silang pendapat dalam 5 Kitab Pokok.",
    "icon": "Shield",
    "themeColor": "red",
    "booksCount": 5,
    "bgGradient": "from-red-500/10 via-red-600/5 to-transparent",
    "borderAccent": "border-red-400",
    "primaryColor": "text-red-800",
    "activeBadge": "bg-red-600 text-white shadow-red-600/30"
  },
  {
    "id": "abhidhamma",
    "name": "Abhidhamma Piṭaka",
    "paliName": "Abhidhammapiṭaka (Mūla)",
    "badge": "Ajaran Tertinggi",
    "subtitle": "Analisis Psikologis, Filosofis, dan Fenomenologi Realitas Hakiki (Paramattha)",
    "desc": "Memuat pemaparan sistematis mengenai hakikat realitas sejati tanpa konsep konvensional diri; menganalisis 4 realitas mutlak: Kesadaran (Citta), Faktor Mental (Cetasika), Materi (Rūpa), dan Pembebasan Mutlak (Nibbāna) dalam 7 Kitab Agung.",
    "icon": "Brain",
    "themeColor": "emerald",
    "booksCount": 7,
    "bgGradient": "from-emerald-500/10 via-emerald-600/5 to-transparent",
    "borderAccent": "border-emerald-400",
    "primaryColor": "text-emerald-800",
    "activeBadge": "bg-emerald-600 text-white shadow-emerald-600/30"
  },
  {
    "id": "atthakatha",
    "name": "Aṭṭhakathā",
    "paliName": "Aṭṭhakathā (Komentar)",
    "badge": "Tafsir Kanonika",
    "subtitle": "Kitab Komentar Penjelas Resmi Tradisi Theravāda Klasik",
    "desc": "Kitab tafsir dan penjelasan eksegetis klasik oleh Yang Mulia Bhadantācariya Buddhaghosa, Dhammapāla, dan para mahathera terkemuka yang menguraikan makna etimologis bahasa Pāḷi, latar belakang kisah historis, serta kedalaman filosofis seluruh bagian Kanon Tipiṭaka.",
    "icon": "Sparkles",
    "themeColor": "purple",
    "booksCount": 7,
    "bgGradient": "from-purple-500/10 via-purple-600/5 to-transparent",
    "borderAccent": "border-purple-400",
    "primaryColor": "text-purple-800",
    "activeBadge": "bg-purple-600 text-white shadow-purple-600/30"
  },
  {
    "id": "tika-anya",
    "name": "Ṭīkā & Añña",
    "paliName": "Ṭīkā & Añña (Klasik)",
    "badge": "Sub-Komentar & Klasik",
    "subtitle": "Kitab Sub-Komentar Penjelas Tambahan, Visuddhimagga, dan Karya Klasik Pāḷi",
    "desc": "Memuat karya agung Jalan Pemurnian (Visuddhimagga) karya Ācariya Buddhaghosa, rekaman tanya jawab Konsili Buddhis (Saṅgāyana-pucchā), kitab sub-komentar (Ṭīkā) Vinaya, Sutta, Abhidhamma, serta risalah tata bahasa dan sastra etika moral Pāḷi.",
    "icon": "Layers",
    "themeColor": "indigo",
    "booksCount": 10,
    "bgGradient": "from-indigo-500/10 via-indigo-600/5 to-transparent",
    "borderAccent": "border-indigo-400",
    "primaryColor": "text-indigo-800",
    "activeBadge": "bg-indigo-600 text-white shadow-indigo-600/30"
  }
];

export const TIPITAKA_BOOKS = {
  "sutta": [
    {
      "id": "kn-dhp",
      "uid": "dhp",
      "nikaya": "Khuddaka Nikāya",
      "titlePali": "Dhammapada",
      "titleId": "Bait-Bait Kalimat Kebajikan",
      "desc": "Kitab paling populer dan dicintai di dunia Buddhis, memuat 423 bait syair mutiara etika moral, kebijaksanaan, pengendalian pikiran, dan kedamaian batin dalam 26 bab.",
      "vaggasCount": 26,
      "versesCount": 423,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "Lengkap 26 Vagga",
      "coverTag": "Populer & Esensial",
      "sections": [
        {
          "id": "dhp-v1",
          "number": 1,
          "titlePali": "Yamakavagga",
          "titleId": "Bait Berpasangan",
          "verses": "1–20"
        },
        {
          "id": "dhp-v2",
          "number": 2,
          "titlePali": "Appamādavagga",
          "titleId": "Kewaspadaan Batin",
          "verses": "21–32"
        },
        {
          "id": "dhp-v3",
          "number": 3,
          "titlePali": "Cittavagga",
          "titleId": "Karakteristik Pikiran",
          "verses": "33–43"
        },
        {
          "id": "dhp-v4",
          "number": 4,
          "titlePali": "Pupphavagga",
          "titleId": "Bunga Kehidupan",
          "verses": "44–59"
        },
        {
          "id": "dhp-v5",
          "number": 5,
          "titlePali": "Bālavagga",
          "titleId": "Orang Bodoh / Lengah",
          "verses": "60–75"
        },
        {
          "id": "dhp-v6",
          "number": 6,
          "titlePali": "Paṇḍitavagga",
          "titleId": "Orang Bijaksana",
          "verses": "76–89"
        },
        {
          "id": "dhp-v7",
          "number": 7,
          "titlePali": "Arahantavagga",
          "titleId": "Sosok Suci Yang Bebas",
          "verses": "90–99"
        },
        {
          "id": "dhp-v8",
          "number": 8,
          "titlePali": "Sahassavagga",
          "titleId": "Kebaikan Ribuan Kata",
          "verses": "100–115"
        },
        {
          "id": "dhp-v9",
          "number": 9,
          "titlePali": "Pāpavagga",
          "titleId": "Kejahatan & Dampaknya",
          "verses": "116–128"
        },
        {
          "id": "dhp-v10",
          "number": 10,
          "titlePali": "Daṇḍavagga",
          "titleId": "Hukuman & Kekerasan",
          "verses": "129–145"
        },
        {
          "id": "dhp-v11",
          "number": 11,
          "titlePali": "Jarāvagga",
          "titleId": "Kerapuhan Usia Tua",
          "verses": "146–156"
        },
        {
          "id": "dhp-v12",
          "number": 12,
          "titlePali": "Attavagga",
          "titleId": "Menaklukkan Diri Sendiri",
          "verses": "157–166"
        },
        {
          "id": "dhp-v13",
          "number": 13,
          "titlePali": "Lokavagga",
          "titleId": "Dunia & Keterikatan",
          "verses": "167–178"
        },
        {
          "id": "dhp-v14",
          "number": 14,
          "titlePali": "Buddhavagga",
          "titleId": "Kualitas Sang Buddha",
          "verses": "179–196"
        },
        {
          "id": "dhp-v15",
          "number": 15,
          "titlePali": "Sukhavagga",
          "titleId": "Kebahagiaan Sejati",
          "verses": "197–208"
        },
        {
          "id": "dhp-v16",
          "number": 16,
          "titlePali": "Piyavagga",
          "titleId": "Kecintaan & Kemelekatan",
          "verses": "209–220"
        },
        {
          "id": "dhp-v17",
          "number": 17,
          "titlePali": "Kodhavagga",
          "titleId": "Kemarahan & Kebencian",
          "verses": "221–234"
        },
        {
          "id": "dhp-v18",
          "number": 18,
          "titlePali": "Malavagga",
          "titleId": "Noda & Kekotoran Batin",
          "verses": "235–255"
        },
        {
          "id": "dhp-v19",
          "number": 19,
          "titlePali": "Dhammaṭṭhavagga",
          "titleId": "Tegak di Atas Dharma",
          "verses": "256–272"
        },
        {
          "id": "dhp-v20",
          "number": 20,
          "titlePali": "Maggavagga",
          "titleId": "Jalan Mulia Berunsur Delapan",
          "verses": "273–289"
        },
        {
          "id": "dhp-v21",
          "number": 21,
          "titlePali": "Pakiṇṇakavagga",
          "titleId": "Untaian Renungan Beragam",
          "verses": "290–305"
        },
        {
          "id": "dhp-v22",
          "number": 22,
          "titlePali": "Nirayavagga",
          "titleId": "Kondisi Alam Runtuh / Neraka",
          "verses": "306–319"
        },
        {
          "id": "dhp-v23",
          "number": 23,
          "titlePali": "Nāgavagga",
          "titleId": "Kekuatan Bagaikan Gajah Luhur",
          "verses": "320–333"
        },
        {
          "id": "dhp-v24",
          "number": 24,
          "titlePali": "Taṇhāvagga",
          "titleId": "Jerat Keinginan Rendahan",
          "verses": "334–359"
        },
        {
          "id": "dhp-v25",
          "number": 25,
          "titlePali": "Bhikkhuvagga",
          "titleId": "Sang Petapa Sejati",
          "verses": "360–382"
        },
        {
          "id": "dhp-v26",
          "number": 26,
          "titlePali": "Brāhmaṇavagga",
          "titleId": "Insan Suci Brahmana Sejati",
          "verses": "383–423"
        }
      ]
    },
    {
      "id": "kn-paritta",
      "uid": "paritta",
      "nikaya": "Khuddaka & Saṁyutta Nikāya",
      "titlePali": "Mahā Paritta & Sutta Utama",
      "titleId": "Syair Perlindungan & Khotbah Fondasi",
      "desc": "Untaian sutta agung yang senantiasa dilantunkan dalam tradisi kebaktian Buddhis: Maṅgala Sutta (Berkah Utama), Ratana Sutta (Tiga Permata), Karaṇīya Mettā Sutta (Cinta Kasih), serta Khotbah Pemutaran Roda Dhamma pertama kali.",
      "vaggasCount": 5,
      "versesCount": 75,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "Paritta Utama",
      "coverTag": "Kebaktian & Perlindungan",
      "sections": [
        {
          "id": "paritta-manggala",
          "number": 1,
          "titlePali": "Maṅgala Sutta (Khp 5 / Sn 2.4)",
          "titleId": "38 Berkah Kebajikan Tertinggi",
          "verses": "12 Bait"
        },
        {
          "id": "paritta-ratana",
          "number": 2,
          "titlePali": "Ratana Sutta (Khp 6 / Sn 2.1)",
          "titleId": "Permata Suci Buddha, Dhamma, Saṅgha",
          "verses": "17 Bait"
        },
        {
          "id": "paritta-metta",
          "number": 3,
          "titlePali": "Karaṇīya Mettā Sutta (Khp 9 / Sn 1.8)",
          "titleId": "Kasih Sayang Universal Tanpa Batas",
          "verses": "10 Bait"
        },
        {
          "id": "sutta-dhammacakka",
          "number": 4,
          "titlePali": "Dhammacakkappavattana Sutta (SN 56.11)",
          "titleId": "Pemutaran Roda Dhamma (4 Kesunyataan Mulia)",
          "verses": "Khotbah Pertama"
        },
        {
          "id": "sutta-anattalakkhana",
          "number": 5,
          "titlePali": "Anattalakkhaṇa Sutta (SN 22.59)",
          "titleId": "Karakteristik Tanpa Diri (Anatta)",
          "verses": "Khotbah Kedua"
        },
        {
          "id": "sutta-kalama",
          "number": 6,
          "titlePali": "Kālāma Sutta / Kesamutti (AN 3.65)",
          "titleId": "Kebebasan Menyelidiki Kebenaran",
          "verses": "Panduan Dogma"
        }
      ]
    },
    {
      "id": "sp-dn",
      "uid": "dn",
      "nikaya": "Dīgha Nikāya",
      "titlePali": "Dīghanikāyapāḷi",
      "titleId": "Kumpulan 34 Khotbah Panjang",
      "desc": "Memuat 34 wacana panjang ajaran Sang Buddha dalam 3 kitab vagga utama: Sīlakkhandhavagga (moralitas kebajikan), Mahāvagga (khotbah agung Mahāparinibbāna & Mahāsatipaṭṭhāna), dan Pāthikavagga (pedoman etika Sigālovāda).",
      "vaggasCount": 3,
      "suttasCount": 34,
      "isAvailableLocally": false,
      "hasFullIndo": true,
      "badge": "Lengkap 3 Vagga (DN 1–34)",
      "coverTag": "Khotbah Panjang",
      "sections": [
        {
          "id": "dn-1",
          "number": 1,
          "titlePali": "Sīlakkhandhavaggapāḷi (DN 1–13)",
          "titleId": "Bagian Moralitas: Brahmajāla, Sāmaññaphala, Ambaṭṭha, dll",
          "verses": "13 Sutta"
        },
        {
          "id": "dn-2",
          "number": 2,
          "titlePali": "Mahāvaggapāḷi (DN 14–23)",
          "titleId": "Bagian Agung: Mahāparinibbāna, Mahāsatipaṭṭhāna, dll",
          "verses": "10 Sutta"
        },
        {
          "id": "dn-3",
          "number": 3,
          "titlePali": "Pāthikavaggapāḷi (DN 24–34)",
          "titleId": "Bagian Pāthika: Cakkavatti, Aggañña, Sigālovāda, dll",
          "verses": "11 Sutta"
        }
      ]
    },
    {
      "id": "sp-mn",
      "uid": "mn",
      "nikaya": "Majjhima Nikāya",
      "titlePali": "Majjhimanikāyapāḷi",
      "titleId": "Kumpulan 152 Khotbah Menengah",
      "desc": "Kitab fondasi utama praktik meditasi Buddhis, memuat 152 khotbah sedang dalam 3 divisi 50 khotbah (Paṇṇāsa). Berisi Satipaṭṭhāna Sutta, Ānāpānasati Sutta, Sallekha Sutta, Kakacūpama Sutta, dan Rathavinīta Sutta.",
      "vaggasCount": 15,
      "suttasCount": 152,
      "isAvailableLocally": false,
      "hasFullIndo": true,
      "badge": "Lengkap 3 Paṇṇāsa (MN 1–152)",
      "coverTag": "Khotbah Menengah",
      "sections": [
        {
          "id": "mn-1",
          "number": 1,
          "titlePali": "Mūlapaṇṇāsapāḷi (MN 1–50)",
          "titleId": "Lima Puluh Sutta Pertama: Mūlapariyāya, Sabbāsava, Satipaṭṭhāna, Kakacūpama",
          "verses": "50 Sutta"
        },
        {
          "id": "mn-2",
          "number": 2,
          "titlePali": "Majjhimapaṇṇāsapāḷi (MN 51–100)",
          "titleId": "Lima Puluh Sutta Kedua: Cūḷamālukya, Raṭṭhapāla, Makhādeva, Subha",
          "verses": "50 Sutta"
        },
        {
          "id": "mn-3",
          "number": 3,
          "titlePali": "Uparipaṇṇāsapāḷi (MN 101–152)",
          "titleId": "Lima Puluh Sutta Terakhir: Ānāpānasati, Kāyagatāsati, Cūḷasuññata",
          "verses": "52 Sutta"
        }
      ]
    },
    {
      "id": "sp-sn",
      "uid": "sn",
      "nikaya": "Saṁyutta Nikāya",
      "titlePali": "Saṃyuttanikāyapāḷi",
      "titleId": "Kumpulan Khotbah Tematik Teruntai (56 Saṁyutta)",
      "desc": "Mengelompokkan ribuan khotbah singkat berdasarkan topik doktrinal mendalam dalam 5 bagian agung (Vagga), mulai dari dialog dengan para dewa, hukum Paṭiccasamuppāda, hingga Pemutaran Roda Dhamma pertama kali di Isipatana.",
      "vaggasCount": 5,
      "suttasCount": 2889,
      "isAvailableLocally": false,
      "hasFullIndo": true,
      "badge": "Lengkap 5 Vagga (SN 1–56)",
      "coverTag": "Khotbah Tematik",
      "sections": [
        {
          "id": "sn-1",
          "number": 1,
          "titlePali": "Sagāthāvaggapāḷi (SN 1–11)",
          "titleId": "Bagian Bersyair: Devatā, Devaputta, Kosala, Māra, Bhikkhunī, Sakka",
          "verses": "11 Saṁyutta"
        },
        {
          "id": "sn-2",
          "number": 2,
          "titlePali": "Nidānavaggapāḷi (SN 12–21)",
          "titleId": "Bagian Kausalitas: Paṭiccasamuppāda, Dhātu, Kassapa, Rāhula",
          "verses": "10 Saṁyutta"
        },
        {
          "id": "sn-3",
          "number": 3,
          "titlePali": "Khandhavaggapāḷi (SN 22–34)",
          "titleId": "Bagian Agregat: 5 Gugusan Kehidupan, Anattalakkhaṇa, Diṭṭhi",
          "verses": "13 Saṁyutta"
        },
        {
          "id": "sn-4",
          "number": 4,
          "titlePali": "Saḷāyatanavaggapāḷi (SN 35–44)",
          "titleId": "Bagian Enam Landasan: Enam Indra, Khotbah Api Āditta, Perasaan Vedanā",
          "verses": "10 Saṁyutta"
        },
        {
          "id": "sn-5",
          "number": 5,
          "titlePali": "Mahāvaggapāḷi (SN 45–56)",
          "titleId": "Bagian Agung Pencerahan: Jalan Mulia Delapan Unsur, 7 Bojjhaṅga, Dhammacakkappavattana",
          "verses": "12 Saṁyutta"
        }
      ]
    },
    {
      "id": "atta-sn",
      "uid": "atta-sn-1",
      "nikaya": "Saṁyutta Nikāya (Aṭṭhakathā)",
      "titlePali": "Saṃyuttanikāya-aṭṭhakathā",
      "titleId": "Kitab Komentar Saṁyutta Nikāya (Sāratthappakāsinī)",
      "desc": "Karya agung Yang Mulia Bhadantācariya Buddhaghosa yang menguraikan secara mendalam latar belakang historis, makna filosofis batiniah, penjelasan tata bahasa Pāḷi, dan rincian doktrinal atas 56 Saṁyutta dalam 5 Vagga Kanonika.",
      "vaggasCount": 5,
      "sectionsCount": 63,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "Aṭṭhakathā Lengkap (58 Saṁyutta)",
      "coverTag": "Komentar Eksegetis",
      "sections": [
        {
          "id": "atta-sn-1",
          "number": 1,
          "titlePali": "[Vagga 1] Sagāthāvagga-aṭṭhakathā",
          "titleId": "Teks Lengkap Bagian Bersyair (11 Saṁyutta & Prolog) (Aṭṭhakathā)",
          "verses": "Vagga 1"
        },
        {
          "id": "atta-sn-1-0",
          "number": 2,
          "titlePali": "Ganthārambhakathā",
          "titleId": "Komentar Penjelas Ganthārambhakathā (Sagāthāvagga-aṭṭhakathā)",
          "verses": "Vagga 1"
        },
        {
          "id": "atta-sn-1-1",
          "number": 3,
          "titlePali": "1. Devatāsaṃyuttaṃ",
          "titleId": "Komentar Penjelas Devatāsaṃyuttaṃ (Sagāthāvagga-aṭṭhakathā)",
          "verses": "Vagga 1"
        },
        {
          "id": "atta-sn-1-2",
          "number": 4,
          "titlePali": "2. Devaputtasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Devaputtasaṃyuttaṃ (Sagāthāvagga-aṭṭhakathā)",
          "verses": "Vagga 1"
        },
        {
          "id": "atta-sn-1-3",
          "number": 5,
          "titlePali": "3. Kosalasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Kosalasaṃyuttaṃ (Sagāthāvagga-aṭṭhakathā)",
          "verses": "Vagga 1"
        },
        {
          "id": "atta-sn-1-4",
          "number": 6,
          "titlePali": "4. Mārasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Mārasaṃyuttaṃ (Sagāthāvagga-aṭṭhakathā)",
          "verses": "Vagga 1"
        },
        {
          "id": "atta-sn-1-5",
          "number": 7,
          "titlePali": "5. Bhikkhunīsaṃyuttaṃ",
          "titleId": "Komentar Penjelas Bhikkhunīsaṃyuttaṃ (Sagāthāvagga-aṭṭhakathā)",
          "verses": "Vagga 1"
        },
        {
          "id": "atta-sn-1-6",
          "number": 8,
          "titlePali": "6. Brahmasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Brahmasaṃyuttaṃ (Sagāthāvagga-aṭṭhakathā)",
          "verses": "Vagga 1"
        },
        {
          "id": "atta-sn-1-7",
          "number": 9,
          "titlePali": "7. Brāhmaṇasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Brāhmaṇasaṃyuttaṃ (Sagāthāvagga-aṭṭhakathā)",
          "verses": "Vagga 1"
        },
        {
          "id": "atta-sn-1-8",
          "number": 10,
          "titlePali": "8. Vaṅgīsasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Vaṅgīsasaṃyuttaṃ (Sagāthāvagga-aṭṭhakathā)",
          "verses": "Vagga 1"
        },
        {
          "id": "atta-sn-1-9",
          "number": 11,
          "titlePali": "9. Vanasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Vanasaṃyuttaṃ (Sagāthāvagga-aṭṭhakathā)",
          "verses": "Vagga 1"
        },
        {
          "id": "atta-sn-1-10",
          "number": 12,
          "titlePali": "10. Yakkhasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Yakkhasaṃyuttaṃ (Sagāthāvagga-aṭṭhakathā)",
          "verses": "Vagga 1"
        },
        {
          "id": "atta-sn-1-11",
          "number": 13,
          "titlePali": "11. Sakkasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Sakkasaṃyuttaṃ (Sagāthāvagga-aṭṭhakathā)",
          "verses": "Vagga 1"
        },
        {
          "id": "atta-sn-2",
          "number": 14,
          "titlePali": "[Vagga 2] Nidānavagga-aṭṭhakathā",
          "titleId": "Teks Lengkap Bagian Kausalitas Paṭiccasamuppāda (10 Saṁyutta) (Aṭṭhakathā)",
          "verses": "Vagga 2"
        },
        {
          "id": "atta-sn-2-1",
          "number": 15,
          "titlePali": "1. Nidānasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Nidānasaṃyuttaṃ (Nidānavagga-aṭṭhakathā)",
          "verses": "Vagga 2"
        },
        {
          "id": "atta-sn-2-2",
          "number": 16,
          "titlePali": "2. Abhisamayasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Abhisamayasaṃyuttaṃ (Nidānavagga-aṭṭhakathā)",
          "verses": "Vagga 2"
        },
        {
          "id": "atta-sn-2-3",
          "number": 17,
          "titlePali": "3. Dhātusaṃyuttaṃ",
          "titleId": "Komentar Penjelas Dhātusaṃyuttaṃ (Nidānavagga-aṭṭhakathā)",
          "verses": "Vagga 2"
        },
        {
          "id": "atta-sn-2-4",
          "number": 18,
          "titlePali": "4. Anamataggasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Anamataggasaṃyuttaṃ (Nidānavagga-aṭṭhakathā)",
          "verses": "Vagga 2"
        },
        {
          "id": "atta-sn-2-5",
          "number": 19,
          "titlePali": "5. Kassapasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Kassapasaṃyuttaṃ (Nidānavagga-aṭṭhakathā)",
          "verses": "Vagga 2"
        },
        {
          "id": "atta-sn-2-6",
          "number": 20,
          "titlePali": "6. Lābhasakkārasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Lābhasakkārasaṃyuttaṃ (Nidānavagga-aṭṭhakathā)",
          "verses": "Vagga 2"
        },
        {
          "id": "atta-sn-2-7",
          "number": 21,
          "titlePali": "7. Rāhulasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Rāhulasaṃyuttaṃ (Nidānavagga-aṭṭhakathā)",
          "verses": "Vagga 2"
        },
        {
          "id": "atta-sn-2-8",
          "number": 22,
          "titlePali": "8. Lakkhaṇasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Lakkhaṇasaṃyuttaṃ (Nidānavagga-aṭṭhakathā)",
          "verses": "Vagga 2"
        },
        {
          "id": "atta-sn-2-9",
          "number": 23,
          "titlePali": "9. Opammasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Opammasaṃyuttaṃ (Nidānavagga-aṭṭhakathā)",
          "verses": "Vagga 2"
        },
        {
          "id": "atta-sn-2-10",
          "number": 24,
          "titlePali": "10. Bhikkhusaṃyuttaṃ",
          "titleId": "Komentar Penjelas Bhikkhusaṃyuttaṃ (Nidānavagga-aṭṭhakathā)",
          "verses": "Vagga 2"
        },
        {
          "id": "atta-sn-3",
          "number": 25,
          "titlePali": "[Vagga 3] Khandhavagga-aṭṭhakathā",
          "titleId": "Teks Lengkap Bagian Lima Agregat Kehidupan (13 Saṁyutta) (Aṭṭhakathā)",
          "verses": "Vagga 3"
        },
        {
          "id": "atta-sn-3-1",
          "number": 26,
          "titlePali": "1. Khandhasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Khandhasaṃyuttaṃ (Khandhavagga-aṭṭhakathā)",
          "verses": "Vagga 3"
        },
        {
          "id": "atta-sn-3-2",
          "number": 27,
          "titlePali": "2. Rādhasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Rādhasaṃyuttaṃ (Khandhavagga-aṭṭhakathā)",
          "verses": "Vagga 3"
        },
        {
          "id": "atta-sn-3-3",
          "number": 28,
          "titlePali": "3. Diṭṭhisaṃyuttaṃ",
          "titleId": "Komentar Penjelas Diṭṭhisaṃyuttaṃ (Khandhavagga-aṭṭhakathā)",
          "verses": "Vagga 3"
        },
        {
          "id": "atta-sn-3-4",
          "number": 29,
          "titlePali": "4. Okkantasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Okkantasaṃyuttaṃ (Khandhavagga-aṭṭhakathā)",
          "verses": "Vagga 3"
        },
        {
          "id": "atta-sn-3-5",
          "number": 30,
          "titlePali": "5. Uppādasaṃyuttavaṇṇanā",
          "titleId": "Komentar Penjelas Uppādasaṃyuttavaṇṇanā (Khandhavagga-aṭṭhakathā)",
          "verses": "Vagga 3"
        },
        {
          "id": "atta-sn-3-6",
          "number": 31,
          "titlePali": "6. Kilesasaṃyuttavaṇṇanā",
          "titleId": "Komentar Penjelas Kilesasaṃyuttavaṇṇanā (Khandhavagga-aṭṭhakathā)",
          "verses": "Vagga 3"
        },
        {
          "id": "atta-sn-3-7",
          "number": 32,
          "titlePali": "7. Sāriputtasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Sāriputtasaṃyuttaṃ (Khandhavagga-aṭṭhakathā)",
          "verses": "Vagga 3"
        },
        {
          "id": "atta-sn-3-8",
          "number": 33,
          "titlePali": "8. Nāgasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Nāgasaṃyuttaṃ (Khandhavagga-aṭṭhakathā)",
          "verses": "Vagga 3"
        },
        {
          "id": "atta-sn-3-9",
          "number": 34,
          "titlePali": "9. Supaṇṇasaṃyuttavaṇṇanā",
          "titleId": "Komentar Penjelas Supaṇṇasaṃyuttavaṇṇanā (Khandhavagga-aṭṭhakathā)",
          "verses": "Vagga 3"
        },
        {
          "id": "atta-sn-3-10",
          "number": 35,
          "titlePali": "10. Gandhabbakāyasaṃyuttavaṇṇanā",
          "titleId": "Komentar Penjelas Gandhabbakāyasaṃyuttavaṇṇanā (Khandhavagga-aṭṭhakathā)",
          "verses": "Vagga 3"
        },
        {
          "id": "atta-sn-3-11",
          "number": 36,
          "titlePali": "11. Valāhakasaṃyuttavaṇṇanā",
          "titleId": "Komentar Penjelas Valāhakasaṃyuttavaṇṇanā (Khandhavagga-aṭṭhakathā)",
          "verses": "Vagga 3"
        },
        {
          "id": "atta-sn-3-12",
          "number": 37,
          "titlePali": "12. Vacchagottasaṃyuttavaṇṇanā",
          "titleId": "Komentar Penjelas Vacchagottasaṃyuttavaṇṇanā (Khandhavagga-aṭṭhakathā)",
          "verses": "Vagga 3"
        },
        {
          "id": "atta-sn-3-13",
          "number": 38,
          "titlePali": "13. Jhānasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Jhānasaṃyuttaṃ (Khandhavagga-aṭṭhakathā)",
          "verses": "Vagga 3"
        },
        {
          "id": "atta-sn-4",
          "number": 39,
          "titlePali": "[Vagga 4] Saḷāyatanavagga-aṭṭhakathā",
          "titleId": "Teks Lengkap Bagian Enam Landasan Indra (10 Saṁyutta) (Aṭṭhakathā)",
          "verses": "Vagga 4"
        },
        {
          "id": "atta-sn-4-1",
          "number": 40,
          "titlePali": "1. Saḷāyatanasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Saḷāyatanasaṃyuttaṃ (Saḷāyatanavagga-aṭṭhakathā)",
          "verses": "Vagga 4"
        },
        {
          "id": "atta-sn-4-2",
          "number": 41,
          "titlePali": "2. Vedanāsaṃyuttaṃ",
          "titleId": "Komentar Penjelas Vedanāsaṃyuttaṃ (Saḷāyatanavagga-aṭṭhakathā)",
          "verses": "Vagga 4"
        },
        {
          "id": "atta-sn-4-3",
          "number": 42,
          "titlePali": "3. Mātugāmasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Mātugāmasaṃyuttaṃ (Saḷāyatanavagga-aṭṭhakathā)",
          "verses": "Vagga 4"
        },
        {
          "id": "atta-sn-4-4",
          "number": 43,
          "titlePali": "4. Jambukhādakasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Jambukhādakasaṃyuttaṃ (Saḷāyatanavagga-aṭṭhakathā)",
          "verses": "Vagga 4"
        },
        {
          "id": "atta-sn-4-5",
          "number": 44,
          "titlePali": "5. Sāmaṇḍakasaṃyuttavaṇṇanā",
          "titleId": "Komentar Penjelas Sāmaṇḍakasaṃyuttavaṇṇanā (Saḷāyatanavagga-aṭṭhakathā)",
          "verses": "Vagga 4"
        },
        {
          "id": "atta-sn-4-6",
          "number": 45,
          "titlePali": "6. Moggallānasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Moggallānasaṃyuttaṃ (Saḷāyatanavagga-aṭṭhakathā)",
          "verses": "Vagga 4"
        },
        {
          "id": "atta-sn-4-7",
          "number": 46,
          "titlePali": "7. Cittasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Cittasaṃyuttaṃ (Saḷāyatanavagga-aṭṭhakathā)",
          "verses": "Vagga 4"
        },
        {
          "id": "atta-sn-4-8",
          "number": 47,
          "titlePali": "8. Gāmaṇisaṃyuttaṃ",
          "titleId": "Komentar Penjelas Gāmaṇisaṃyuttaṃ (Saḷāyatanavagga-aṭṭhakathā)",
          "verses": "Vagga 4"
        },
        {
          "id": "atta-sn-4-9",
          "number": 48,
          "titlePali": "9. Asaṅkhatasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Asaṅkhatasaṃyuttaṃ (Saḷāyatanavagga-aṭṭhakathā)",
          "verses": "Vagga 4"
        },
        {
          "id": "atta-sn-4-10",
          "number": 49,
          "titlePali": "10. Abyākatasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Abyākatasaṃyuttaṃ (Saḷāyatanavagga-aṭṭhakathā)",
          "verses": "Vagga 4"
        },
        {
          "id": "atta-sn-5",
          "number": 50,
          "titlePali": "[Vagga 5] Mahāvagga-aṭṭhakathā",
          "titleId": "Teks Lengkap Bagian Agung Jalan Pencerahan (12 Saṁyutta & Epilog) (Aṭṭhakathā)",
          "verses": "Vagga 5"
        },
        {
          "id": "atta-sn-5-1",
          "number": 51,
          "titlePali": "1. Maggasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Maggasaṃyuttaṃ (Mahāvagga-aṭṭhakathā)",
          "verses": "Vagga 5"
        },
        {
          "id": "atta-sn-5-2",
          "number": 52,
          "titlePali": "2. Bojjhaṅgasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Bojjhaṅgasaṃyuttaṃ (Mahāvagga-aṭṭhakathā)",
          "verses": "Vagga 5"
        },
        {
          "id": "atta-sn-5-3",
          "number": 53,
          "titlePali": "3. Satipaṭṭhānasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Satipaṭṭhānasaṃyuttaṃ (Mahāvagga-aṭṭhakathā)",
          "verses": "Vagga 5"
        },
        {
          "id": "atta-sn-5-4",
          "number": 54,
          "titlePali": "4. Indriyasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Indriyasaṃyuttaṃ (Mahāvagga-aṭṭhakathā)",
          "verses": "Vagga 5"
        },
        {
          "id": "atta-sn-5-5",
          "number": 55,
          "titlePali": "5. Sammappadhānasaṃyuttavaṇṇanā",
          "titleId": "Komentar Penjelas Sammappadhānasaṃyuttavaṇṇanā (Mahāvagga-aṭṭhakathā)",
          "verses": "Vagga 5"
        },
        {
          "id": "atta-sn-5-6",
          "number": 56,
          "titlePali": "6. Balasaṃyuttavaṇṇanā",
          "titleId": "Komentar Penjelas Balasaṃyuttavaṇṇanā (Mahāvagga-aṭṭhakathā)",
          "verses": "Vagga 5"
        },
        {
          "id": "atta-sn-5-7",
          "number": 57,
          "titlePali": "7. Iddhipādasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Iddhipādasaṃyuttaṃ (Mahāvagga-aṭṭhakathā)",
          "verses": "Vagga 5"
        },
        {
          "id": "atta-sn-5-8",
          "number": 58,
          "titlePali": "8. Anuruddhasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Anuruddhasaṃyuttaṃ (Mahāvagga-aṭṭhakathā)",
          "verses": "Vagga 5"
        },
        {
          "id": "atta-sn-5-9",
          "number": 59,
          "titlePali": "9. Jhānasaṃyuttavaṇṇanā",
          "titleId": "Komentar Penjelas Jhānasaṃyuttavaṇṇanā (Mahāvagga-aṭṭhakathā)",
          "verses": "Vagga 5"
        },
        {
          "id": "atta-sn-5-10",
          "number": 60,
          "titlePali": "10. Ānāpānasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Ānāpānasaṃyuttaṃ (Mahāvagga-aṭṭhakathā)",
          "verses": "Vagga 5"
        },
        {
          "id": "atta-sn-5-11",
          "number": 61,
          "titlePali": "11. Sotāpattisaṃyuttaṃ",
          "titleId": "Komentar Penjelas Sotāpattisaṃyuttaṃ (Mahāvagga-aṭṭhakathā)",
          "verses": "Vagga 5"
        },
        {
          "id": "atta-sn-5-12",
          "number": 62,
          "titlePali": "12. Saccasaṃyuttaṃ",
          "titleId": "Komentar Penjelas Saccasaṃyuttaṃ (Mahāvagga-aṭṭhakathā)",
          "verses": "Vagga 5"
        },
        {
          "id": "atta-sn-5-13",
          "number": 63,
          "titlePali": "Nigamanakathā",
          "titleId": "Komentar Penjelas Nigamanakathā (Mahāvagga-aṭṭhakathā)",
          "verses": "Vagga 5"
        }
      ]
    },
    {
      "id": "sp-an",
      "uid": "an",
      "nikaya": "Aṅguttara Nikāya",
      "titlePali": "Aṅguttaranikāyapāḷi",
      "titleId": "Kumpulan Khotbah Bertahap Numerik (1–11 Faktor)",
      "desc": "Disusun secara berurutan berdasarkan kelipatan nomor dari Kitab Satu (Ekakanipāta) hingga Kitab Sebelas (Ekādasakanipāta). Berisi pedoman etika harian, kepemimpinan bijak, pengelolaan rezeki, persahabatan sejati, dan pemurnian pikiran.",
      "vaggasCount": 11,
      "suttasCount": 2308,
      "isAvailableLocally": false,
      "hasFullIndo": true,
      "badge": "Lengkap 11 Nipāta (AN 1–11)",
      "coverTag": "Khotbah Numerik",
      "sections": [
        {
          "id": "an-1",
          "number": 1,
          "titlePali": "Ekakanipātapāḷi",
          "titleId": "Kitab Satu Faktor: Pengendalian Pikiran & Objek Batin Tunggal",
          "verses": "Nipāta 1"
        },
        {
          "id": "an-2",
          "number": 2,
          "titlePali": "Dukanipātapāḷi",
          "titleId": "Kitab Dua Faktor: Hiri & Ottappa (Dua Pelindung Dunia), Kamma",
          "verses": "Nipāta 2"
        },
        {
          "id": "an-3",
          "number": 3,
          "titlePali": "Tikanipātapāḷi",
          "titleId": "Kitab Tiga Faktor: Tiga Akar Perbuatan, Kālāma / Kesamutti Sutta",
          "verses": "Nipāta 3"
        },
        {
          "id": "an-4",
          "number": 4,
          "titlePali": "Catukkanipātapāḷi",
          "titleId": "Kitab Empat Faktor: Empat Usaha Benar, Acinteyya Sutta",
          "verses": "Nipāta 4"
        },
        {
          "id": "an-5",
          "number": 5,
          "titlePali": "Pañcakanipātapāḷi",
          "titleId": "Kitab Lima Faktor: Lima Kekuatan Batin (Bala), Lima Rintangan Nīvaraṇa",
          "verses": "Nipāta 5"
        },
        {
          "id": "an-6",
          "number": 6,
          "titlePali": "Chakkanipātapāḷi",
          "titleId": "Kitab Enam Faktor: Enam Kualitas Kerukunan Hidup Harmonis",
          "verses": "Nipāta 6"
        },
        {
          "id": "an-7",
          "number": 7,
          "titlePali": "Sattakanipātapāḷi",
          "titleId": "Kitab Tujuh Faktor: Tujuh Harta Kebajikan Mulia (Ariyadhana)",
          "verses": "Nipāta 7"
        },
        {
          "id": "an-8",
          "number": 8,
          "titlePali": "Aṭṭhakanipātapāḷi",
          "titleId": "Kitab Delapan Faktor: Delapan Kondisi Duniawi (Lokadhamma), Dīghajāṇu Sutta",
          "verses": "Nipāta 8"
        },
        {
          "id": "an-9",
          "number": 9,
          "titlePali": "Navakanipātapāḷi",
          "titleId": "Kitab Sembilan Faktor: Sembilan Kediaman Meditatif Bertahap",
          "verses": "Nipāta 9"
        },
        {
          "id": "an-10",
          "number": 10,
          "titlePali": "Dasakanipātapāḷi",
          "titleId": "Kitab Sepuluh Faktor: Sepuluh Kualitas Pelindung Batin (Nāthakaraṇa)",
          "verses": "Nipāta 10"
        },
        {
          "id": "an-11",
          "number": 11,
          "titlePali": "Ekādasakanipātapāḷi",
          "titleId": "Kitab Sebelas Faktor: Sebelas Manfaat Pancaran Cinta Kasih (Mettā)",
          "verses": "Nipāta 11"
        }
      ]
    },
    {
      "id": "sp-kn",
      "uid": "kn",
      "nikaya": "Khuddaka Nikāya",
      "titlePali": "Khuddakanikāyapāḷi",
      "titleId": "Koleksi 20 Kitab Kanonika Sastra & Kebijaksanaan",
      "desc": "Koleksi kanonika terluas yang memuat bait syair luhur, puisi pencerahan para Arahat, kumpulan perumpamaan, serta karya alegoris kebijaksanaan Buddhis: Khuddakapāṭha, Dhammapada, Udāna, Itivuttaka, Sutta Nipāta, Theragāthā, Therīgāthā, Jātaka, dan Milindapañha.",
      "vaggasCount": 20,
      "isAvailableLocally": false,
      "hasFullIndo": true,
      "badge": "Lengkap 20 Kitab Kanonika",
      "coverTag": "Kanonika Sastra",
      "sections": [
        {
          "id": "kn-khp",
          "number": 1,
          "titlePali": "Khuddakapāṭhapāḷi",
          "titleId": "Kitab 1: 9 Bacaan Liturgi Pokok (Saraṇagamana, Maṅgala, Ratana, Mettā, Tirokuḍḍa)",
          "verses": "9 Teks"
        },
        {
          "id": "kn-dhp",
          "number": 2,
          "titlePali": "Dhammapadapāḷi",
          "titleId": "Kitab 2: Lengkap 26 Bab / 423 Bait Mutiara Kebijaksanaan & Pengendalian Batin",
          "verses": "26 Vagga"
        },
        {
          "id": "kn-ud",
          "number": 3,
          "titlePali": "Udānapāḷi",
          "titleId": "Kitab 3: 8 Vagga Sabda Sukacita Pencerahan Sang Buddha di Bawah Pohon Bodhi",
          "verses": "8 Vagga"
        },
        {
          "id": "kn-iti",
          "number": 4,
          "titlePali": "Itivuttakapāḷi",
          "titleId": "Kitab 4: 112 Sabda Penegasan Sang Buddha (\"Demikianlah yang Telah Disabdakan\")",
          "verses": "4 Nipāta"
        },
        {
          "id": "kn-snp",
          "number": 5,
          "titlePali": "Suttanipātapāḷi",
          "titleId": "Kitab 5: 5 Vagga Syair Filosofis Kuno (Uragavagga, Aṭṭhakavagga, Pārāyanavagga)",
          "verses": "5 Vagga"
        },
        {
          "id": "kn-vv",
          "number": 6,
          "titlePali": "Vimānavatthupāḷi",
          "titleId": "Kitab 6: 2 Vagga Riwayat Karma Baik Menikmati Kediaman Istana Surgawi",
          "verses": "2 Vagga"
        },
        {
          "id": "kn-pv",
          "number": 7,
          "titlePali": "Petavatthupāḷi",
          "titleId": "Kitab 7: 4 Vagga Riwayat Karma Buruk Menjadi Hantu Kelaparan (Peta)",
          "verses": "4 Vagga"
        },
        {
          "id": "kn-thag",
          "number": 8,
          "titlePali": "Theragāthāpāḷi",
          "titleId": "Kitab 8: 264 Puisi Kemenangan & Kebahagiaan Pencerahan Para Bhikkhu Arahant",
          "verses": "22 Nipāta"
        },
        {
          "id": "kn-thig",
          "number": 9,
          "titlePali": "Therīgāthāpāḷi",
          "titleId": "Kitab 9: 73 Syair Kemerdekaan Batin Para Bhikkhunī Therī Arahant",
          "verses": "16 Nipāta"
        },
        {
          "id": "kn-ap",
          "number": 10,
          "titlePali": "Therāpadānapāḷi",
          "titleId": "Kitab 10: 55 Vagga Catatan Riwayat Kebajikan Lampau Para Bhikkhu Arahant",
          "verses": "55 Vagga"
        },
        {
          "id": "kn-thiap",
          "number": 11,
          "titlePali": "Therīapadānapāḷi",
          "titleId": "Kitab 11: 4 Vagga Riwayat Kebajikan Lampau Para Bhikkhunī Arahant",
          "verses": "4 Vagga"
        },
        {
          "id": "kn-bv",
          "number": 12,
          "titlePali": "Buddhavaṃsapāḷi",
          "titleId": "Kitab 12: 29 Bab Silsilah 24 Buddha Masa Lampau & Riwayat Gotama Buddha",
          "verses": "29 Bab"
        },
        {
          "id": "kn-cp",
          "number": 13,
          "titlePali": "Cariyāpiṭakapāḷi",
          "titleId": "Kitab 13: 3 Vagga Penyempurnaan 10 Kebajikan Luhur (Pāramī) Sang Bodhisatta",
          "verses": "3 Vagga"
        },
        {
          "id": "kn-jat",
          "number": 14,
          "titlePali": "Jātakapāḷi",
          "titleId": "Kitab 14: 22 Nipāta / 547 Kisah Kelahiran Lampau Teladan Sang Bodhisatta",
          "verses": "22 Nipāta"
        },
        {
          "id": "kn-mn",
          "number": 15,
          "titlePali": "Mahāniddesapāḷi",
          "titleId": "Kitab 15: Komentar Kanonika Kuno Penjelasan Mendalam Aṭṭhakavagga",
          "verses": "17 Bab"
        },
        {
          "id": "kn-nc",
          "number": 16,
          "titlePali": "Cūḷaniddesapāḷi",
          "titleId": "Kitab 16: Komentar Kanonika Kuno Pārāyanavagga & Khaggavisāna Sutta",
          "verses": "22 Bab"
        },
        {
          "id": "kn-ps",
          "number": 17,
          "titlePali": "Paṭisambhidāmaggapāḷi",
          "titleId": "Kitab 17: 3 Vagga Analisis Sistematis Empat Pengetahuan Penembusan Analitis",
          "verses": "3 Vagga"
        },
        {
          "id": "kn-mil",
          "number": 18,
          "titlePali": "Milindapañhapāḷi",
          "titleId": "Kitab 18: Tanya Jawab Filsafat Mendalam Raja Milinda & Y.M. Nāgasena",
          "verses": "5 Vagga"
        },
        {
          "id": "kn-nett",
          "number": 19,
          "titlePali": "Nettippakaraṇapāḷi",
          "titleId": "Kitab 19: Pedoman Hermeneutika Penafsiran Teks Kanonika",
          "verses": "6 Bab"
        },
        {
          "id": "kn-petk",
          "number": 20,
          "titlePali": "Peṭakopadesapāḷi",
          "titleId": "Kitab 20: Metodologi Pengajaran Intisari Struktur Tipiṭaka",
          "verses": "8 Bab"
        }
      ]
    }
  ],
  "vinaya": [
    {
      "id": "vp-prj",
      "uid": "vp-prj",
      "nikaya": "Vinaya Piṭaka",
      "titlePali": "Pārājikapāḷi",
      "titleId": "Aturan Pelanggaran Berat yang Menggugurkan Kebhikkhuan (Mahāvibhaṅga 1)",
      "desc": "Memuat aturan moral tertinggi bagi para bhikkhu, mencakup 4 Pārājika (pembunuhan, pencurian, pelanggaran selibat, klaim palsu kemampuan adimanusia), 13 Saṅghādisesa, 2 Aniyata, dan 30 Nissaggiya Pācittiya.",
      "vaggasCount": 4,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "4 Pārājika & Saṅghādisesa",
      "coverTag": "Disiplin Moral Utama",
      "sections": [
        {
          "id": "vp-prj",
          "number": 1,
          "titlePali": "Pārājikapāḷi Lengkap (Chaṭṭha Saṅgāyana)",
          "titleId": "Teks Lengkap 4 Pārājika, Saṅghādisesa & Nissaggiya Pācittiya",
          "verses": "Kanonika"
        },
        {
          "id": "vin-parajika",
          "number": 2,
          "titlePali": "4 Pārājika Pokok (Offline)",
          "titleId": "Empat Larangan Mutlak Kebhikkhuan",
          "verses": "Ringkasan"
        }
      ]
    },
    {
      "id": "vp-pct",
      "uid": "vp-pct",
      "nikaya": "Vinaya Piṭaka",
      "titlePali": "Pācittiyapāḷi",
      "titleId": "Aturan Pelanggaran Sedang & Tata Tertib Bhikkhunī (Mahāvibhaṅga 2)",
      "desc": "Memuat 92 aturan Pācittiya (pelanggaran yang menuntut pengakuan kesalahan), 4 Pāṭidesanīya, 75 Sekhiya (etika kesopanan harian dan tata busana), 7 Adhikaraṇasamatha (resolusi sengketa monastik), serta Bhikkhunīvibhaṅga.",
      "vaggasCount": 5,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "92 Pācittiya & Sekhiya",
      "coverTag": "Etika Komunitas",
      "sections": [
        {
          "id": "vp-pct",
          "number": 1,
          "titlePali": "Pācittiyapāḷi Lengkap (Chaṭṭha Saṅgāyana)",
          "titleId": "Teks Lengkap 92 Pācittiya, Sekhiya & Bhikkhunīvibhaṅga",
          "verses": "Kanonika"
        },
        {
          "id": "vin-pacittiya",
          "number": 2,
          "titlePali": "Pācittiya Pokok (Offline)",
          "titleId": "Aturan Pengakuan Dosa Disiplin",
          "verses": "Ringkasan"
        }
      ]
    },
    {
      "id": "vp-mv",
      "uid": "vp-mv",
      "nikaya": "Vinaya Piṭaka",
      "titlePali": "Mahāvaggapāḷi",
      "titleId": "Bagian Besar: Penahbisan, Uposatha, Vassa, Pavāraṇā (Khandhaka 1)",
      "desc": "Memuat 10 Khandhaka besar yang mengatur prosedur penahbisan upasampada, pembacaan pātimokkha saat hari uposatha, retret musim hujan vassa, upacara pavāraṇā, etika obat-obatan (bhesajja), dan jubah kathina.",
      "vaggasCount": 10,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "10 Mahākhandhaka",
      "coverTag": "Prosedur Komunitas",
      "sections": [
        {
          "id": "vp-mv",
          "number": 1,
          "titlePali": "Mahāvaggapāḷi Lengkap (Chaṭṭha Saṅgāyana)",
          "titleId": "Teks Lengkap 10 Khandhaka Besar Komunitas Sangha",
          "verses": "Kanonika"
        },
        {
          "id": "vin-mahavagga",
          "number": 2,
          "titlePali": "Mahāvagga Pokok (Offline)",
          "titleId": "Prosedur Penahbisan & Vassa",
          "verses": "Ringkasan"
        }
      ]
    },
    {
      "id": "vp-cv",
      "uid": "vp-cv",
      "nikaya": "Vinaya Piṭaka",
      "titlePali": "Cullavaggapāḷi",
      "titleId": "Bagian Kecil: Tata Tertib Harian, Tempat Tinggal & Konsili (Khandhaka 2)",
      "desc": "Memuat 12 Khandhaka lanjutan: tata cara penegakan disiplin komunal sangha, resolusi perselisihan, tata tertib tempat tinggal (senāsana), pendirian Sangha Bhikkhunī, serta sejarah otentik Konsili Buddhis Pertama di Rājagaha dan Kedua di Vesālī.",
      "vaggasCount": 12,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "12 Cullakhandhaka",
      "coverTag": "Tata Tertib & Sejarah",
      "sections": [
        {
          "id": "vp-cv",
          "number": 1,
          "titlePali": "Cullavaggapāḷi Lengkap (Chaṭṭha Saṅgāyana)",
          "titleId": "Teks Lengkap 12 Khandhaka & Konsili Pertama-Kedua",
          "verses": "Kanonika"
        },
        {
          "id": "vin-cullavagga",
          "number": 2,
          "titlePali": "Cullavagga Pokok (Offline)",
          "titleId": "Tata Tertib Harian & Sejarah Konsili",
          "verses": "Ringkasan"
        }
      ]
    },
    {
      "id": "vp-pv",
      "uid": "vp-pv",
      "nikaya": "Vinaya Piṭaka",
      "titlePali": "Parivārapāḷi",
      "titleId": "Manual & Rekapitulasi Hukum Disiplin Monastik",
      "desc": "Disusun sebagai manual studi, kompendium tanya-jawab analitis, pedoman pengujian vinaya, dan rekapitulasi seluruh kaidah hukum monastik bagi para master penegak disiplin.",
      "vaggasCount": 19,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "19 Bab Manual Hukum",
      "coverTag": "Ikhtisar Hukum",
      "sections": [
        {
          "id": "vp-pv",
          "number": 1,
          "titlePali": "Parivārapāḷi Lengkap (Chaṭṭha Saṅgāyana)",
          "titleId": "Teks Lengkap 19 Bab Manual & Ujian Disiplin",
          "verses": "Kanonika"
        },
        {
          "id": "vin-parivara-sum",
          "number": 2,
          "titlePali": "Parivāra Pokok (Offline)",
          "titleId": "Ikhtisar Penegakan Disiplin",
          "verses": "Ringkasan"
        }
      ]
    }
  ],
  "abhidhamma": [
    {
      "id": "abh-dhs",
      "uid": "ap-dhs",
      "nikaya": "Abhidhamma Piṭaka",
      "titlePali": "Dhammasaṅgaṇīpāḷi",
      "titleId": "Penggolongan Fenomena Batin & Materi",
      "desc": "Kitab pertama Abhidhamma yang membedah dan mengklasifikasikan seluruh fenomena batin (citta, cetasika) dan jasmani (rūpa) berdasarkan sifat etisnya: bajik (kusala), tak bajik (akusala), dan netral (abyākata). Memuat Matriks Induk (Mātikā) fondasi seluruh doktrin Abhidhamma.",
      "vaggasCount": 5,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "Matriks Induk 22 Tika",
      "coverTag": "Psikologi Buddhis",
      "sections": [
        {
          "id": "abh-dhs-matika",
          "number": 1,
          "titlePali": "Mātikā (Tikamātikā & Dukamātikā)",
          "titleId": "22 Matriks Triad & Dyad Induk Abhidhamma",
          "verses": "Lengkap Offline"
        },
        {
          "id": "ap-dhs-1",
          "number": 2,
          "titlePali": "Cittuppādakaṇḍa",
          "titleId": "Klasifikasi Timbulnya Kesadaran (Kusala, Akusala, Abyākata)",
          "verses": "Bab 1"
        },
        {
          "id": "ap-dhs-2",
          "number": 3,
          "titlePali": "Rūpakaṇḍa",
          "titleId": "Pembedahan & Klasifikasi Materi Jasmani",
          "verses": "Bab 2"
        },
        {
          "id": "ap-dhs-3",
          "number": 4,
          "titlePali": "Nikkhepakaṇḍa",
          "titleId": "Penguraian Matriks Triad & Dyad Doktrinal",
          "verses": "Bab 3"
        },
        {
          "id": "ap-dhs-4",
          "number": 5,
          "titlePali": "Aṭṭhakathākaṇḍa",
          "titleId": "Ikhtisar Komprehensif Seluruh Fenomena",
          "verses": "Bab 4"
        }
      ]
    },
    {
      "id": "abh-vbh",
      "uid": "ap-vbh",
      "nikaya": "Abhidhamma Piṭaka",
      "titlePali": "Vibhaṅgapāḷi",
      "titleId": "Buku Pembeda & Analisis 18 Topik Doktrinal",
      "desc": "Menganalisis 18 pokok ajaran secara metodis (Metode Sutta, Metode Abhidhamma, dan Tanya Jawab), termasuk Khandha (Kelompok Unsur), Āyatana (Landasan Indra), Dhātu (Unsur), dan Paṭiccasamuppāda.",
      "vaggasCount": 18,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "18 Analisis Pembeda",
      "coverTag": "Pembeda Fenomena",
      "sections": [
        {
          "id": "abh-vbh-khandha",
          "number": 1,
          "titlePali": "1. Khandhavibhaṅgo",
          "titleId": "Pembedahan Lima Agregat Kehidupan",
          "verses": "Lengkap Offline"
        },
        {
          "id": "ap-vbh-2",
          "number": 2,
          "titlePali": "2. Āyatanavibhaṅgo",
          "titleId": "Pembedahan 12 Landasan Indra",
          "verses": "Bab 2"
        },
        {
          "id": "ap-vbh-3",
          "number": 3,
          "titlePali": "3. Dhātuvibhaṅgo",
          "titleId": "Pembedahan 18 Unsur Fenomena",
          "verses": "Bab 3"
        },
        {
          "id": "ap-vbh-4",
          "number": 4,
          "titlePali": "4. Saccavibhaṅgo",
          "titleId": "Pembedahan Empat Kesunyataan Mulia",
          "verses": "Bab 4"
        },
        {
          "id": "ap-vbh-5",
          "number": 5,
          "titlePali": "5. Indriyavibhaṅgo",
          "titleId": "Pembedahan 22 Kemampuan Pengendali Batin",
          "verses": "Bab 5"
        },
        {
          "id": "ap-vbh-6",
          "number": 6,
          "titlePali": "6. Paccayākāravibhaṅgo",
          "titleId": "Pembedahan Sebab-Musabab Paṭiccasamuppāda",
          "verses": "Bab 6"
        },
        {
          "id": "ap-vbh-7",
          "number": 7,
          "titlePali": "7. Satipaṭṭhānavibhaṅgo",
          "titleId": "Pembedahan Empat Landasan Perhatian Murni",
          "verses": "Bab 7"
        },
        {
          "id": "ap-vbh-8",
          "number": 8,
          "titlePali": "8. Sammappadhānavibhaṅgo",
          "titleId": "Pembedahan Empat Upaya Benar Luhur",
          "verses": "Bab 8"
        },
        {
          "id": "ap-vbh-9",
          "number": 9,
          "titlePali": "9. Iddhipādavibhaṅgo",
          "titleId": "Pembedahan Empat Landasan Kekuatan Batin",
          "verses": "Bab 9"
        },
        {
          "id": "ap-vbh-10",
          "number": 10,
          "titlePali": "10. Bojjhaṅgavibhaṅgo",
          "titleId": "Pembedahan Tujuh Faktor Pencerahan",
          "verses": "Bab 10"
        },
        {
          "id": "ap-vbh-11",
          "number": 11,
          "titlePali": "11. Maggavibhaṅgo",
          "titleId": "Pembedahan Jalan Mulia Berunsur Delapan",
          "verses": "Bab 11"
        },
        {
          "id": "ap-vbh-12",
          "number": 12,
          "titlePali": "12. Jhānavibhaṅgo",
          "titleId": "Pembedahan Penyerapan Meditatif Jhāna",
          "verses": "Bab 12"
        },
        {
          "id": "ap-vbh-13",
          "number": 13,
          "titlePali": "13. Appamaññāvibhaṅgo",
          "titleId": "Empat Kediaman Luhur Kasih Sayang (Brahma-vihāra)",
          "verses": "Bab 13"
        },
        {
          "id": "ap-vbh-14",
          "number": 14,
          "titlePali": "14. Sikkhāpadavibhaṅgo",
          "titleId": "Pembedahan Lima Sila Moralitas Umat",
          "verses": "Bab 14"
        },
        {
          "id": "ap-vbh-15",
          "number": 15,
          "titlePali": "15. Paṭisambhidāvibhaṅgo",
          "titleId": "Pembedahan Empat Pengetahuan Analitis",
          "verses": "Bab 15"
        },
        {
          "id": "ap-vbh-16",
          "number": 16,
          "titlePali": "16. Ñāṇavibhaṅgo",
          "titleId": "Pembedahan Ragam Tingkatan Pengetahuan",
          "verses": "Bab 16"
        },
        {
          "id": "ap-vbh-17",
          "number": 17,
          "titlePali": "17. Khuddakavatthuvibhaṅgo",
          "titleId": "Pembedahan Noda-Noda Halus Kekotoran Batin",
          "verses": "Bab 17"
        },
        {
          "id": "ap-vbh-18",
          "number": 18,
          "titlePali": "18. Dhammahadayavibhaṅgo",
          "titleId": "Intisari Jantung Hakikat Dhamma",
          "verses": "Bab 18"
        }
      ]
    },
    {
      "id": "abh-dhk",
      "uid": "ap-dhk",
      "nikaya": "Abhidhamma Piṭaka",
      "titlePali": "Dhātukathāpāḷi",
      "titleId": "Uraian Analitis Mengenai Unsur-Unsur",
      "desc": "Uraian matematis terstruktur mengenai apakah suatu fenomena batin tergolong, terkandung, atau berasosiasi dalam Khandha, Āyatana, atau Dhātu tertentu melalui 14 metode analitis.",
      "vaggasCount": 14,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "14 Metode Analitis",
      "coverTag": "Korelasi Unsur",
      "sections": [
        {
          "id": "abh-dhk-matika",
          "number": 1,
          "titlePali": "Uddeso (Nayamātikā & Abbhantaramātikā)",
          "titleId": "Matriks Induk 14 Metode Analisis Unsur",
          "verses": "Lengkap Offline"
        },
        {
          "id": "ap-dhk-1",
          "number": 2,
          "titlePali": "1. Saṅgahāsaṅgaha Niddeso",
          "titleId": "Unsur yang Terkandung & Tidak Terkandung",
          "verses": "Metode 1"
        },
        {
          "id": "ap-dhk-2",
          "number": 3,
          "titlePali": "2. Sampayoga-Vippayoga Niddeso",
          "titleId": "Asosiasi & Disosiasi Faktor Mental",
          "verses": "Metode 2"
        },
        {
          "id": "ap-dhk-3",
          "number": 4,
          "titlePali": "3. Niddesa Lanjutan",
          "titleId": "Sintesis Asosiasi Unsur-Unsur Batin",
          "verses": "Metode 3–14"
        }
      ]
    },
    {
      "id": "abh-pug",
      "uid": "ap-pug",
      "nikaya": "Abhidhamma Piṭaka",
      "titlePali": "Puggalapaññattipāḷi",
      "titleId": "Penetapan Konseptual Tipe-Tipe Manusia",
      "desc": "Meskipun Abhidhamma berbicara pada tataran hakiki (paramattha), kitab ini menguraikan manusia secara konvensional dari manusia yang masih diliputi noda hingga insan suci yang telah terbebas sempurna.",
      "vaggasCount": 10,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "10 Kelompok Karakter",
      "coverTag": "Tipologi Kepribadian",
      "sections": [
        {
          "id": "abh-pug-matika",
          "number": 1,
          "titlePali": "Mātikā & Catukkapuggala",
          "titleId": "6 Konvensi & Empat Tipe Manusia Menuju Terang",
          "verses": "Lengkap Offline"
        },
        {
          "id": "ap-pug-1",
          "number": 2,
          "titlePali": "Ekakapuggala & Dukapuggala",
          "titleId": "Karakter Pribadi Tunggal & Berpasangan",
          "verses": "Bab 1–2"
        },
        {
          "id": "ap-pug-3",
          "number": 3,
          "titlePali": "Tikapuggala & Catukkapuggala",
          "titleId": "Tipologi Pribadi Tiga & Empat Faktor",
          "verses": "Bab 3–4"
        },
        {
          "id": "ap-pug-5",
          "number": 4,
          "titlePali": "Pañcaka s/d Dasakapuggala",
          "titleId": "Tipologi Pribadi Lima hingga Sepuluh Faktor",
          "verses": "Bab 5–10"
        }
      ]
    },
    {
      "id": "abh-kvu",
      "uid": "ap-kvu",
      "nikaya": "Abhidhamma Piṭaka",
      "titlePali": "Kathāvatthupāḷi",
      "titleId": "Poin-Poin Perdebatan Doktrinal & Sanggahan 216 Pandangan",
      "desc": "Disusun oleh Yang Mulia Moggaliputta Tissa Thera pada Konsili Buddhis Ketiga di Pāṭaliputta atas prakarsa Raja Asoka untuk menyangkal 216 pandangan sesat dan menegakkan ajaran murni Theravāda.",
      "vaggasCount": 23,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "216 Sanggahan Doktrin",
      "coverTag": "Pertahanan Doktrin",
      "sections": [
        {
          "id": "abh-kvu-puggala",
          "number": 1,
          "titlePali": "Mahāvagga: Puggalakathā",
          "titleId": "Sanggahan Filosofis Terhadap Eksistensi Jiwa / Diri Kekal",
          "verses": "Lengkap Offline"
        },
        {
          "id": "ap-kvu-2",
          "number": 2,
          "titlePali": "Parihānakathā & Brahmacariyākathā",
          "titleId": "Perdebatan Status Arahant & Kehidupan Suci",
          "verses": "Vagga 1.2"
        },
        {
          "id": "ap-kvu-3",
          "number": 3,
          "titlePali": "Dutiyavagga s/d Tevīsatimavagga",
          "titleId": "Rangkaian 216 Poin Sanggahan Doktrinal",
          "verses": "Vagga 2–23"
        }
      ]
    },
    {
      "id": "abh-yam",
      "uid": "ap-yam",
      "nikaya": "Abhidhamma Piṭaka",
      "titlePali": "Yamakapāḷi (3 Jilid)",
      "titleId": "Kitab Pertanyaan Berpasangan (Dialektika & Logika)",
      "desc": "Buku logika deduktif dan dialektika Buddhis yang menggunakan metode tanya jawab berpasangan (tesis dan antitesis) untuk memastikan tidak ada kerancuan istilah doktrinal dalam 10 topik pembahasan.",
      "vaggasCount": 10,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "10 Pasangan Dialektika",
      "coverTag": "Logika & Dialektika",
      "sections": [
        {
          "id": "abh-yam-mula",
          "number": 1,
          "titlePali": "Yamakapāḷi-1: 1. Mūlayamakaṃ",
          "titleId": "Pasangan Dialektika Akar Batin (Kusala & Akusala)",
          "verses": "Lengkap Offline"
        },
        {
          "id": "ap-yam-1",
          "number": 2,
          "titlePali": "Yamakapāḷi-1 (Khandha, Āyatana, Dhātu, Sacca)",
          "titleId": "Pertanyaan Berpasangan Agregat, Indra, Unsur, Kebenaran",
          "verses": "Jilid 1"
        },
        {
          "id": "ap-yam-2",
          "number": 3,
          "titlePali": "Yamakapāḷi-2 (Saṅkhāra, Anusaya, Citta)",
          "titleId": "Pertanyaan Berpasangan Bentukan Batin, Laten, Pikiran",
          "verses": "Jilid 2"
        },
        {
          "id": "ap-yam-3",
          "number": 4,
          "titlePali": "Yamakapāḷi-3 (Dhamma & Indriya)",
          "titleId": "Pertanyaan Berpasangan Seluruh Fenomena & Kemampuan",
          "verses": "Jilid 3"
        }
      ]
    },
    {
      "id": "abh-pat",
      "uid": "ap-pat",
      "nikaya": "Abhidhamma Piṭaka",
      "titlePali": "Paṭṭhānapāḷi (Mahāpakaraṇa - 5 Jilid)",
      "titleId": "Kitab Agung Hubungan Kausalitas (24 Kondisi Relasi Paccaya)",
      "desc": "Puncak tertinggi filsafat Abhidhamma (Mahāpakaraṇa), merumuskan 24 kondisi kondisionalitas (paccaya) yang menautkan dan menggerakkan setiap fenomena fisik dan batin di seluruh alam semesta.",
      "vaggasCount": 24,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "24 Relasi Paccaya Semesta",
      "coverTag": "Mahāpakaraṇa Luhur",
      "sections": [
        {
          "id": "abh-pat-paccaya",
          "number": 1,
          "titlePali": "Paccayaniddeso (24 Paccaya Lengkap)",
          "titleId": "24 Kondisi Kausalitas Pengkondisian Semesta",
          "verses": "Lengkap Offline"
        },
        {
          "id": "ap-pat-1",
          "number": 2,
          "titlePali": "Paṭṭhānapāḷi-1: Dhammānuloma (Tika & Duka)",
          "titleId": "Hubungan Kausalitas Maju Matriks Triad & Dyad",
          "verses": "Jilid 1"
        },
        {
          "id": "ap-pat-2",
          "number": 3,
          "titlePali": "Paṭṭhānapāḷi-2: Duka-tika & Tika-duka",
          "titleId": "Hubungan Silang Kausalitas Matriks",
          "verses": "Jilid 2"
        },
        {
          "id": "ap-pat-3",
          "number": 4,
          "titlePali": "Paṭṭhānapāḷi-3: Tika-tika & Duka-duka",
          "titleId": "Hubungan Kombinasi Ganda Kausalitas",
          "verses": "Jilid 3"
        },
        {
          "id": "ap-pat-4",
          "number": 5,
          "titlePali": "Paṭṭhānapāḷi-4: Dhammapaccanīya",
          "titleId": "Hubungan Kausalitas Kondisionalitas Negatif",
          "verses": "Jilid 4"
        },
        {
          "id": "ap-pat-5",
          "number": 6,
          "titlePali": "Paṭṭhānapāḷi-5: Dhammapaccanīyānuloma",
          "titleId": "Kombinasi Relasi Negatif dan Positif Semesta",
          "verses": "Jilid 5"
        }
      ]
    }
  ],
  "atta-vp": [
    {
      "id": "atta-vp",
      "uid": "atta-vp-prj",
      "nikaya": "Aṭṭhakathā (Kitab Komentar)",
      "titlePali": "Vinayapiṭaka (Aṭṭhakathā)",
      "titleId": "Komentar Disiplin Monastik (Samantapāsādikā)",
      "desc": "Kitab komentar hukum monastik Saṅgha oleh Ācariya Buddhaghosa.",
      "vaggasCount": 5,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "5 Kitab Komentar",
      "coverTag": "Komentar Vinaya",
      "sections": [
        {
          "id": "atta-vp-prj",
          "number": 1,
          "titlePali": "Pārājikakaṇḍa-aṭṭhakathā",
          "titleId": "Komentar Pārājikakaṇḍa-aṭṭhakathā",
          "verses": "Bagian 1"
        },
        {
          "id": "atta-vp-pct",
          "number": 2,
          "titlePali": "Pācittiya-aṭṭhakathā",
          "titleId": "Komentar Pācittiya-aṭṭhakathā",
          "verses": "Bagian 2"
        },
        {
          "id": "atta-vp-mv",
          "number": 3,
          "titlePali": "Mahāvagga-aṭṭhakathā",
          "titleId": "Komentar Mahāvagga-aṭṭhakathā",
          "verses": "Bagian 3"
        },
        {
          "id": "atta-vp-cv",
          "number": 4,
          "titlePali": "Cūḷavagga-aṭṭhakathā",
          "titleId": "Komentar Cūḷavagga-aṭṭhakathā",
          "verses": "Bagian 4"
        },
        {
          "id": "atta-vp-pv",
          "number": 5,
          "titlePali": "Parivāra-aṭṭhakathā",
          "titleId": "Komentar Parivāra-aṭṭhakathā",
          "verses": "Bagian 5"
        }
      ]
    }
  ],
  "atta-sp": [
    {
      "id": "atta-dn",
      "uid": "atta-dn-1",
      "nikaya": "Aṭṭhakathā (Kitab Komentar)",
      "titlePali": "Dīghanikāya (Aṭṭhakathā)",
      "titleId": "Komentar Khotbah Panjang (Sumaṅgalavilāsinī)",
      "desc": "Komentar atas 34 Sutta panjang Dīgha Nikāya.",
      "vaggasCount": 3,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "3 Vagga Lengkap",
      "coverTag": "Komentar Dīgha",
      "sections": [
        {
          "id": "atta-dn-1",
          "number": 1,
          "titlePali": "Sīlakkhandhavaggaṭṭhakathā",
          "titleId": "Komentar Sīlakkhandhavaggaṭṭhakathā",
          "verses": "Bagian 1"
        },
        {
          "id": "atta-dn-2",
          "number": 2,
          "titlePali": "Mahāvaggaṭṭhakathā",
          "titleId": "Komentar Mahāvaggaṭṭhakathā",
          "verses": "Bagian 2"
        },
        {
          "id": "atta-dn-3",
          "number": 3,
          "titlePali": "Pāthikavaggaṭṭhakathā",
          "titleId": "Komentar Pāthikavaggaṭṭhakathā",
          "verses": "Bagian 3"
        }
      ]
    },
    {
      "id": "atta-mn",
      "uid": "atta-mn-1",
      "nikaya": "Aṭṭhakathā (Kitab Komentar)",
      "titlePali": "Majjhimanikāya (Aṭṭhakathā)",
      "titleId": "Komentar Khotbah Menengah (Papañcasūdanī)",
      "desc": "Komentar mendalam atas 152 Sutta menengah Majjhima Nikāya.",
      "vaggasCount": 3,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "3 Paṇṇāsa",
      "coverTag": "Komentar Majjhima",
      "sections": [
        {
          "id": "atta-mn-1",
          "number": 1,
          "titlePali": "Mūlapaṇṇāsa-aṭṭhakathā",
          "titleId": "Komentar Mūlapaṇṇāsa-aṭṭhakathā",
          "verses": "Bagian 1"
        },
        {
          "id": "atta-mn-2",
          "number": 2,
          "titlePali": "Majjhimapaṇṇāsa-aṭṭhakathā",
          "titleId": "Komentar Majjhimapaṇṇāsa-aṭṭhakathā",
          "verses": "Bagian 2"
        },
        {
          "id": "atta-mn-3",
          "number": 3,
          "titlePali": "Uparipaṇṇāsa-aṭṭhakathā",
          "titleId": "Komentar Uparipaṇṇāsa-aṭṭhakathā",
          "verses": "Bagian 3"
        }
      ]
    },
    {
      "id": "atta-sn",
      "uid": "atta-sn-1",
      "nikaya": "Aṭṭhakathā (Kitab Komentar)",
      "titlePali": "Saṃyuttanikāya (Aṭṭhakathā)",
      "titleId": "Komentar Khotbah Tematik (Sāratthappakāsinī)",
      "desc": "Komentar agung atas seluruh 56 Saṁyutta dalam 5 Vagga.",
      "vaggasCount": 5,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "5 Vagga / 58 Bab",
      "coverTag": "Komentar Saṁyutta",
      "sections": [
        {
          "id": "atta-sn-1",
          "number": 1,
          "titlePali": "Sagāthāvagga-aṭṭhakathā",
          "titleId": "Komentar Sagāthāvagga-aṭṭhakathā",
          "verses": "Bagian 1"
        },
        {
          "id": "atta-sn-2",
          "number": 2,
          "titlePali": "Nidānavagga-aṭṭhakathā",
          "titleId": "Komentar Nidānavagga-aṭṭhakathā",
          "verses": "Bagian 2"
        },
        {
          "id": "atta-sn-3",
          "number": 3,
          "titlePali": "Khandhavagga-aṭṭhakathā",
          "titleId": "Komentar Khandhavagga-aṭṭhakathā",
          "verses": "Bagian 3"
        },
        {
          "id": "atta-sn-4",
          "number": 4,
          "titlePali": "Saḷāyatanavagga-aṭṭhakathā",
          "titleId": "Komentar Saḷāyatanavagga-aṭṭhakathā",
          "verses": "Bagian 4"
        },
        {
          "id": "atta-sn-5",
          "number": 5,
          "titlePali": "Mahāvagga-aṭṭhakathā",
          "titleId": "Komentar Mahāvagga-aṭṭhakathā",
          "verses": "Bagian 5"
        }
      ]
    },
    {
      "id": "atta-an",
      "uid": "atta-an-1",
      "nikaya": "Aṭṭhakathā (Kitab Komentar)",
      "titlePali": "Aṅguttaranikāya (Aṭṭhakathā)",
      "titleId": "Komentar Khotbah Numerik (Manorathapūraṇī)",
      "desc": "Komentar atas 11 Nipāta Aṅguttara Nikāya.",
      "vaggasCount": 11,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "11 Nipāta Lengkap",
      "coverTag": "Komentar Aṅguttara",
      "sections": [
        {
          "id": "atta-an-1",
          "number": 1,
          "titlePali": "Ekakanipāta-aṭṭhakathā",
          "titleId": "Komentar Ekakanipāta-aṭṭhakathā",
          "verses": "Bagian 1"
        },
        {
          "id": "atta-an-2",
          "number": 2,
          "titlePali": "Dukanipāta-aṭṭhakathā",
          "titleId": "Komentar Dukanipāta-aṭṭhakathā",
          "verses": "Bagian 2"
        },
        {
          "id": "atta-an-3",
          "number": 3,
          "titlePali": "Tikanipāta-aṭṭhakathā",
          "titleId": "Komentar Tikanipāta-aṭṭhakathā",
          "verses": "Bagian 3"
        },
        {
          "id": "atta-an-4",
          "number": 4,
          "titlePali": "Catukkanipāta-aṭṭhakathā",
          "titleId": "Komentar Catukkanipāta-aṭṭhakathā",
          "verses": "Bagian 4"
        },
        {
          "id": "atta-an-5",
          "number": 5,
          "titlePali": "Pañcakanipāta-aṭṭhakathā",
          "titleId": "Komentar Pañcakanipāta-aṭṭhakathā",
          "verses": "Bagian 5"
        },
        {
          "id": "atta-an-6",
          "number": 6,
          "titlePali": "Chakkanipāta-aṭṭhakathā",
          "titleId": "Komentar Chakkanipāta-aṭṭhakathā",
          "verses": "Bagian 6"
        },
        {
          "id": "atta-an-7",
          "number": 7,
          "titlePali": "Sattakanipāta-aṭṭhakathā",
          "titleId": "Komentar Sattakanipāta-aṭṭhakathā",
          "verses": "Bagian 7"
        },
        {
          "id": "atta-an-8",
          "number": 8,
          "titlePali": "Aṭṭhakanipāta-aṭṭhakathā",
          "titleId": "Komentar Aṭṭhakanipāta-aṭṭhakathā",
          "verses": "Bagian 8"
        },
        {
          "id": "atta-an-9",
          "number": 9,
          "titlePali": "Navakanipāta-aṭṭhakathā",
          "titleId": "Komentar Navakanipāta-aṭṭhakathā",
          "verses": "Bagian 9"
        },
        {
          "id": "atta-an-10",
          "number": 10,
          "titlePali": "Dasakanipāta-aṭṭhakathā",
          "titleId": "Komentar Dasakanipāta-aṭṭhakathā",
          "verses": "Bagian 10"
        },
        {
          "id": "atta-an-11",
          "number": 11,
          "titlePali": "Ekādasakanipāta-aṭṭhakathā",
          "titleId": "Komentar Ekādasakanipāta-aṭṭhakathā",
          "verses": "Bagian 11"
        }
      ]
    },
    {
      "id": "atta-kn",
      "uid": "atta-kn-khp",
      "nikaya": "Aṭṭhakathā (Kitab Komentar)",
      "titlePali": "Khuddakanikāya (Aṭṭhakathā)",
      "titleId": "Komentar Kitab Kanonika Sastra Khuddaka",
      "desc": "Kumpulan komentar Dhammapada-aṭṭhakathā, Jātaka-aṭṭhakathā, Paramatthajotikā, dll.",
      "vaggasCount": 17,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "17 Kitab Komentar",
      "coverTag": "Komentar Khuddaka",
      "sections": [
        {
          "id": "atta-kn-khp",
          "number": 1,
          "titlePali": "Khuddakapāṭha-aṭṭhakathā",
          "titleId": "Komentar Khuddakapāṭha-aṭṭhakathā",
          "verses": "Bagian 1"
        },
        {
          "id": "atta-kn-dhp",
          "number": 2,
          "titlePali": "Dhammapada-aṭṭhakathā",
          "titleId": "Komentar Dhammapada-aṭṭhakathā",
          "verses": "Bagian 2"
        },
        {
          "id": "atta-kn-ud",
          "number": 3,
          "titlePali": "Udāna-aṭṭhakathā",
          "titleId": "Komentar Udāna-aṭṭhakathā",
          "verses": "Bagian 3"
        },
        {
          "id": "atta-kn-iti",
          "number": 4,
          "titlePali": "Itivuttaka-aṭṭhakathā",
          "titleId": "Komentar Itivuttaka-aṭṭhakathā",
          "verses": "Bagian 4"
        },
        {
          "id": "atta-kn-snp",
          "number": 5,
          "titlePali": "Suttanipāta-aṭṭhakathā",
          "titleId": "Komentar Suttanipāta-aṭṭhakathā",
          "verses": "Bagian 5"
        },
        {
          "id": "atta-kn-vv",
          "number": 6,
          "titlePali": "Vimānavatthu-aṭṭhakathā",
          "titleId": "Komentar Vimānavatthu-aṭṭhakathā",
          "verses": "Bagian 6"
        },
        {
          "id": "atta-kn-pv",
          "number": 7,
          "titlePali": "Petavatthu-aṭṭhakathā",
          "titleId": "Komentar Petavatthu-aṭṭhakathā",
          "verses": "Bagian 7"
        },
        {
          "id": "atta-kn-thag",
          "number": 8,
          "titlePali": "Theragāthā-aṭṭhakathā",
          "titleId": "Komentar Theragāthā-aṭṭhakathā",
          "verses": "Bagian 8"
        },
        {
          "id": "atta-kn-thig",
          "number": 9,
          "titlePali": "Therīgāthā-aṭṭhakathā",
          "titleId": "Komentar Therīgāthā-aṭṭhakathā",
          "verses": "Bagian 9"
        },
        {
          "id": "atta-kn-ap",
          "number": 10,
          "titlePali": "Apadāna-aṭṭhakathā",
          "titleId": "Komentar Apadāna-aṭṭhakathā",
          "verses": "Bagian 10"
        },
        {
          "id": "atta-kn-bv",
          "number": 11,
          "titlePali": "Buddhavaṃsa-aṭṭhakathā",
          "titleId": "Komentar Buddhavaṃsa-aṭṭhakathā",
          "verses": "Bagian 11"
        },
        {
          "id": "atta-kn-cp",
          "number": 12,
          "titlePali": "Cariyāpiṭaka-aṭṭhakathā",
          "titleId": "Komentar Cariyāpiṭaka-aṭṭhakathā",
          "verses": "Bagian 12"
        },
        {
          "id": "atta-kn-jat",
          "number": 13,
          "titlePali": "Jātaka-aṭṭhakathā",
          "titleId": "Komentar Jātaka-aṭṭhakathā",
          "verses": "Bagian 13"
        },
        {
          "id": "atta-kn-mn",
          "number": 14,
          "titlePali": "Mahāniddesa-aṭṭhakathā",
          "titleId": "Komentar Mahāniddesa-aṭṭhakathā",
          "verses": "Bagian 14"
        },
        {
          "id": "atta-kn-nc",
          "number": 15,
          "titlePali": "Cūḷaniddesa-aṭṭhakathā",
          "titleId": "Komentar Cūḷaniddesa-aṭṭhakathā",
          "verses": "Bagian 15"
        },
        {
          "id": "atta-kn-ps",
          "number": 16,
          "titlePali": "Paṭisambhidāmagga-aṭṭhakathā",
          "titleId": "Komentar Paṭisambhidāmagga-aṭṭhakathā",
          "verses": "Bagian 16"
        },
        {
          "id": "atta-kn-nett",
          "number": 17,
          "titlePali": "Nettippakaraṇa-aṭṭhakathā",
          "titleId": "Komentar Nettippakaraṇa-aṭṭhakathā",
          "verses": "Bagian 17"
        }
      ]
    }
  ],
  "atta-ap": [
    {
      "id": "atta-ap",
      "uid": "atta-ap-dhs",
      "nikaya": "Aṭṭhakathā (Kitab Komentar)",
      "titlePali": "Abhidhammapiṭaka (Aṭṭhakathā)",
      "titleId": "Komentar Ajaran Tertinggi Paramattha",
      "desc": "Memuat Atthasālinī (Dhammasaṅgaṇī), Sammohavinodanī (Vibhaṅga), dan Pañcapakaraṇa-aṭṭhakathā.",
      "vaggasCount": 3,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "3 Kitab Komentar",
      "coverTag": "Komentar Abhidhamma",
      "sections": [
        {
          "id": "atta-ap-dhs",
          "number": 1,
          "titlePali": "Dhammasaṅgaṇi-aṭṭhakathā",
          "titleId": "Komentar Dhammasaṅgaṇi-aṭṭhakathā",
          "verses": "Bagian 1"
        },
        {
          "id": "atta-ap-vbh",
          "number": 2,
          "titlePali": "Sammohavinodanī-aṭṭhakathā",
          "titleId": "Komentar Sammohavinodanī-aṭṭhakathā",
          "verses": "Bagian 2"
        },
        {
          "id": "atta-ap-pp",
          "number": 3,
          "titlePali": "Pañcapakaraṇa-aṭṭhakathā",
          "titleId": "Komentar Pañcapakaraṇa-aṭṭhakathā",
          "verses": "Bagian 3"
        }
      ]
    }
  ],
  "tika-vp": [
    {
      "id": "tika-vp",
      "uid": "tika-vp-prj",
      "nikaya": "Ṭīkā & Añña (Klasik)",
      "titlePali": "Vinayapiṭaka (Ṭīkā)",
      "titleId": "Sub-Komentar Disiplin Monastik (Sāratthadīpanī, dll.)",
      "desc": "Kitab sub-komentar penjelasan generasi kedua untuk penegakan disiplin vinaya Saṅgha.",
      "vaggasCount": 12,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "12 Kitab Ṭīkā",
      "coverTag": "Sub-Komentar Vinaya",
      "sections": [
        {
          "id": "tika-vp-prj",
          "number": 1,
          "titlePali": "Sāratthadīpanī-ṭīkā (Pārājika)",
          "titleId": "Naskah Sāratthadīpanī-ṭīkā (Pārājika)",
          "verses": "Bagian 1"
        },
        {
          "id": "tika-vp-pct",
          "number": 2,
          "titlePali": "Sāratthadīpanī-ṭīkā (Pācittiyādi)",
          "titleId": "Naskah Sāratthadīpanī-ṭīkā (Pācittiyādi)",
          "verses": "Bagian 2"
        },
        {
          "id": "tika-dvematikapali-kankhavitarani-atthakatha",
          "number": 3,
          "titlePali": "Dvemātikāpāḷi - Kaṅkhāvitaraṇī-aṭṭhakathā",
          "titleId": "Naskah Dvemātikāpāḷi - Kaṅkhāvitaraṇī-aṭṭhakathā",
          "verses": "Bagian 3"
        },
        {
          "id": "tika-vinayasangaha-atthakatha",
          "number": 4,
          "titlePali": "Vinayasaṅgaha-aṭṭhakathā",
          "titleId": "Naskah Vinayasaṅgaha-aṭṭhakathā",
          "verses": "Bagian 4"
        },
        {
          "id": "tika-vajirabuddhi-tika",
          "number": 5,
          "titlePali": "Vajirabuddhi-ṭīkā",
          "titleId": "Naskah Vajirabuddhi-ṭīkā",
          "verses": "Bagian 5"
        },
        {
          "id": "tika-vimativinodani-tika",
          "number": 6,
          "titlePali": "Vimativinodanī-ṭīkā",
          "titleId": "Naskah Vimativinodanī-ṭīkā",
          "verses": "Bagian 6"
        },
        {
          "id": "tika-vinayalankara-tika",
          "number": 7,
          "titlePali": "Vinayālaṅkāra-ṭīkā",
          "titleId": "Naskah Vinayālaṅkāra-ṭīkā",
          "verses": "Bagian 7"
        },
        {
          "id": "tika-kankhavitaranipurana-tika",
          "number": 8,
          "titlePali": "Kaṅkhāvitaraṇīpurāṇa-ṭīkā",
          "titleId": "Naskah Kaṅkhāvitaraṇīpurāṇa-ṭīkā",
          "verses": "Bagian 8"
        },
        {
          "id": "tika-vinayavinicchaya-uttaravinicchaya",
          "number": 9,
          "titlePali": "Vinayavinicchaya-uttaravinicchaya",
          "titleId": "Naskah Vinayavinicchaya-uttaravinicchaya",
          "verses": "Bagian 9"
        },
        {
          "id": "tika-vinayavinicchaya-tika",
          "number": 10,
          "titlePali": "Vinayavinicchaya-ṭīkā",
          "titleId": "Naskah Vinayavinicchaya-ṭīkā",
          "verses": "Bagian 10"
        },
        {
          "id": "tika-pacityadiyojanapali",
          "number": 11,
          "titlePali": "Pācityādiyojanāpāḷi",
          "titleId": "Naskah Pācityādiyojanāpāḷi",
          "verses": "Bagian 11"
        },
        {
          "id": "tika-khuddasikkha-mulasikkha",
          "number": 12,
          "titlePali": "Khuddasikkhā-mūlasikkhā",
          "titleId": "Naskah Khuddasikkhā-mūlasikkhā",
          "verses": "Bagian 12"
        }
      ]
    }
  ],
  "tika-sp": [
    {
      "id": "tika-dn",
      "uid": "tika-dn-1",
      "nikaya": "Ṭīkā & Añña (Klasik)",
      "titlePali": "Dīghanikāya (Ṭīkā)",
      "titleId": "Sub-Komentar Dīgha Nikāya (Sīlakkhandhavaggaṭīkā)",
      "desc": "Penjelasan rinci atas naskah Sumaṅgalavilāsinī Dīgha Nikāya.",
      "vaggasCount": 4,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "3 Vagga Ṭīkā",
      "coverTag": "Sub-Komentar Dīgha",
      "sections": [
        {
          "id": "tika-dn-1",
          "number": 1,
          "titlePali": "Sīlakkhandhavaggaṭīkā",
          "titleId": "Naskah Sīlakkhandhavaggaṭīkā",
          "verses": "Bagian 1"
        },
        {
          "id": "tika-dn-2",
          "number": 2,
          "titlePali": "Mahāvaggaṭīkā",
          "titleId": "Naskah Mahāvaggaṭīkā",
          "verses": "Bagian 2"
        },
        {
          "id": "tika-dn-3",
          "number": 3,
          "titlePali": "Pāthikavaggaṭīkā",
          "titleId": "Naskah Pāthikavaggaṭīkā",
          "verses": "Bagian 3"
        },
        {
          "id": "tika2-dn-1",
          "number": 4,
          "titlePali": "Sīlakkhandhavagga-abhinavaṭīkā",
          "titleId": "Naskah Sīlakkhandhavagga-abhinavaṭīkā",
          "verses": "Bagian 4"
        }
      ]
    },
    {
      "id": "tika-mn",
      "uid": "tika-mn-1",
      "nikaya": "Ṭīkā & Añña (Klasik)",
      "titlePali": "Majjhimanikāya (Ṭīkā)",
      "titleId": "Sub-Komentar Majjhima Nikāya",
      "desc": "Penjelasan mendalam sub-komentar atas naskah Papañcasūdanī.",
      "vaggasCount": 3,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "3 Paṇṇāsa Ṭīkā",
      "coverTag": "Sub-Komentar Majjhima",
      "sections": [
        {
          "id": "tika-mn-1",
          "number": 1,
          "titlePali": "Mūlapaṇṇāsa-ṭīkā",
          "titleId": "Naskah Mūlapaṇṇāsa-ṭīkā",
          "verses": "Bagian 1"
        },
        {
          "id": "tika-mn-2",
          "number": 2,
          "titlePali": "Majjhimapaṇṇāsaṭīkā",
          "titleId": "Naskah Majjhimapaṇṇāsaṭīkā",
          "verses": "Bagian 2"
        },
        {
          "id": "tika-mn-3",
          "number": 3,
          "titlePali": "Uparipaṇṇāsa-ṭīkā",
          "titleId": "Naskah Uparipaṇṇāsa-ṭīkā",
          "verses": "Bagian 3"
        }
      ]
    },
    {
      "id": "tika-sn",
      "uid": "tika-sn-1",
      "nikaya": "Ṭīkā & Añña (Klasik)",
      "titlePali": "Saṃyuttanikāya (Ṭīkā)",
      "titleId": "Sub-Komentar Saṁyutta Nikāya (Līnatthappakāsinī)",
      "desc": "Penjelasan rinci sub-komentar atas naskah Sāratthappakāsinī.",
      "vaggasCount": 5,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "5 Vagga Ṭīkā",
      "coverTag": "Sub-Komentar Saṁyutta",
      "sections": [
        {
          "id": "tika-sn-1",
          "number": 1,
          "titlePali": "Sagāthāvaggaṭīkā",
          "titleId": "Naskah Sagāthāvaggaṭīkā",
          "verses": "Bagian 1"
        },
        {
          "id": "tika-sn-2",
          "number": 2,
          "titlePali": "Nidānavaggaṭīkā",
          "titleId": "Naskah Nidānavaggaṭīkā",
          "verses": "Bagian 2"
        },
        {
          "id": "tika-sn-3",
          "number": 3,
          "titlePali": "Khandhavaggaṭīkā",
          "titleId": "Naskah Khandhavaggaṭīkā",
          "verses": "Bagian 3"
        },
        {
          "id": "tika-sn-4",
          "number": 4,
          "titlePali": "Saḷāyatanavaggaṭīkā",
          "titleId": "Naskah Saḷāyatanavaggaṭīkā",
          "verses": "Bagian 4"
        },
        {
          "id": "tika-sn-5",
          "number": 5,
          "titlePali": "Mahāvaggaṭīkā",
          "titleId": "Naskah Mahāvaggaṭīkā",
          "verses": "Bagian 5"
        }
      ]
    },
    {
      "id": "tika-an",
      "uid": "tika-an-1",
      "nikaya": "Ṭīkā & Añña (Klasik)",
      "titlePali": "Aṅguttaranikāya (Ṭīkā)",
      "titleId": "Sub-Komentar Aṅguttara Nikāya (Sāratthamañjūsā)",
      "desc": "Penjelasan rinci sub-komentar atas naskah Manorathapūraṇī.",
      "vaggasCount": 11,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "11 Nipāta Ṭīkā",
      "coverTag": "Sub-Komentar Aṅguttara",
      "sections": [
        {
          "id": "tika-an-1",
          "number": 1,
          "titlePali": "Ekakanipāta-ṭīkā",
          "titleId": "Naskah Ekakanipāta-ṭīkā",
          "verses": "Bagian 1"
        },
        {
          "id": "tika-an-2",
          "number": 2,
          "titlePali": "Dukanipāta-ṭīkā",
          "titleId": "Naskah Dukanipāta-ṭīkā",
          "verses": "Bagian 2"
        },
        {
          "id": "tika-an-3",
          "number": 3,
          "titlePali": "Tikanipāta-ṭīkā",
          "titleId": "Naskah Tikanipāta-ṭīkā",
          "verses": "Bagian 3"
        },
        {
          "id": "tika-an-4",
          "number": 4,
          "titlePali": "Catukkanipāta-ṭīkā",
          "titleId": "Naskah Catukkanipāta-ṭīkā",
          "verses": "Bagian 4"
        },
        {
          "id": "tika-an-5",
          "number": 5,
          "titlePali": "Pañcakanipāta-ṭīkā",
          "titleId": "Naskah Pañcakanipāta-ṭīkā",
          "verses": "Bagian 5"
        },
        {
          "id": "tika-an-6",
          "number": 6,
          "titlePali": "Chakkanipāta-ṭīkā",
          "titleId": "Naskah Chakkanipāta-ṭīkā",
          "verses": "Bagian 6"
        },
        {
          "id": "tika-an-7",
          "number": 7,
          "titlePali": "Sattakanipāta-ṭīkā",
          "titleId": "Naskah Sattakanipāta-ṭīkā",
          "verses": "Bagian 7"
        },
        {
          "id": "tika-an-8",
          "number": 8,
          "titlePali": "Aṭṭhakanipāta-ṭīkā",
          "titleId": "Naskah Aṭṭhakanipāta-ṭīkā",
          "verses": "Bagian 8"
        },
        {
          "id": "tika-an-9",
          "number": 9,
          "titlePali": "Navakanipāta-ṭīkā",
          "titleId": "Naskah Navakanipāta-ṭīkā",
          "verses": "Bagian 9"
        },
        {
          "id": "tika-an-10",
          "number": 10,
          "titlePali": "Dasakanipāta-ṭīkā",
          "titleId": "Naskah Dasakanipāta-ṭīkā",
          "verses": "Bagian 10"
        },
        {
          "id": "tika-an-11",
          "number": 11,
          "titlePali": "Ekādasakanipāta-ṭīkā",
          "titleId": "Naskah Ekādasakanipāta-ṭīkā",
          "verses": "Bagian 11"
        }
      ]
    },
    {
      "id": "tika-kn",
      "uid": "tika-kn-nett",
      "nikaya": "Ṭīkā & Añña (Klasik)",
      "titlePali": "Khuddakanikāya (Ṭīkā)",
      "titleId": "Sub-Komentar Khuddaka Nikāya",
      "desc": "Penjelasan sub-komentar atas naskah sastra Khuddaka Nikāya.",
      "vaggasCount": 2,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "Kitab Ṭīkā",
      "coverTag": "Sub-Komentar Khuddaka",
      "sections": [
        {
          "id": "tika-kn-nett",
          "number": 1,
          "titlePali": "Nettippakaraṇa-ṭīkā",
          "titleId": "Naskah Nettippakaraṇa-ṭīkā",
          "verses": "Bagian 1"
        },
        {
          "id": "tika2-kn-nett",
          "number": 2,
          "titlePali": "Nettivibhāvinī",
          "titleId": "Naskah Nettivibhāvinī",
          "verses": "Bagian 2"
        }
      ]
    }
  ],
  "tika-ap": [
    {
      "id": "tika-ap",
      "uid": "tika-ap-dhs",
      "nikaya": "Ṭīkā & Añña (Klasik)",
      "titlePali": "Abhidhammapiṭaka (Ṭīkā)",
      "titleId": "Sub-Komentar Abhidhamma (Mūlaṭīkā & Anuṭīkā)",
      "desc": "Analisis mendalam Mūlaṭīkā karya Ācariya Ānanda dan Abhidhammatthasaṅgaha.",
      "vaggasCount": 9,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "9 Kitab Ṭīkā",
      "coverTag": "Sub-Komentar Abhidhamma",
      "sections": [
        {
          "id": "tika-ap-dhs",
          "number": 1,
          "titlePali": "Dhammasaṅgaṇī-mūlaṭīkā",
          "titleId": "Naskah Dhammasaṅgaṇī-mūlaṭīkā",
          "verses": "Bagian 1"
        },
        {
          "id": "tika-ap-vbh",
          "number": 2,
          "titlePali": "Vibhaṅga-mūlaṭīkā",
          "titleId": "Naskah Vibhaṅga-mūlaṭīkā",
          "verses": "Bagian 2"
        },
        {
          "id": "tika-ap-pp",
          "number": 3,
          "titlePali": "Pañcapakaraṇa-mūlaṭīkā",
          "titleId": "Naskah Pañcapakaraṇa-mūlaṭīkā",
          "verses": "Bagian 3"
        },
        {
          "id": "tika2-ap-dhs",
          "number": 4,
          "titlePali": "Dhammasaṅgaṇī-anuṭīkā",
          "titleId": "Naskah Dhammasaṅgaṇī-anuṭīkā",
          "verses": "Bagian 4"
        },
        {
          "id": "tika2-ap-pp",
          "number": 5,
          "titlePali": "Pañcapakaraṇa-anuṭīkā",
          "titleId": "Naskah Pañcapakaraṇa-anuṭīkā",
          "verses": "Bagian 5"
        },
        {
          "id": "tika-abhidhammavataro-namarupaparicchedo",
          "number": 6,
          "titlePali": "Abhidhammāvatāro-nāmarūpaparicchedo",
          "titleId": "Naskah Abhidhammāvatāro-nāmarūpaparicchedo",
          "verses": "Bagian 6"
        },
        {
          "id": "tika-abhidhammatthasangaho",
          "number": 7,
          "titlePali": "Abhidhammatthasaṅgaho",
          "titleId": "Naskah Abhidhammatthasaṅgaho",
          "verses": "Bagian 7"
        },
        {
          "id": "tika-abhidhammavatara-puranatika",
          "number": 8,
          "titlePali": "Abhidhammāvatāra-purāṇaṭīkā",
          "titleId": "Naskah Abhidhammāvatāra-purāṇaṭīkā",
          "verses": "Bagian 8"
        },
        {
          "id": "tika-abhidhammamatikapali",
          "number": 9,
          "titlePali": "Abhidhammamātikāpāḷi",
          "titleId": "Naskah Abhidhammamātikāpāḷi",
          "verses": "Bagian 9"
        }
      ]
    }
  ],
  "anya-visuddhimagga": [
    {
      "id": "anya-visuddhimagga",
      "uid": "anya-vism",
      "nikaya": "Ṭīkā & Añña (Klasik)",
      "titlePali": "Visuddhimagga",
      "titleId": "Kitab Suci Jalan Pemurnian (Bhadantācariya Buddhaghosa)",
      "desc": "Risalah agung meditasi, sila, samadhi, dan kebijaksanaan panna paling terhormat dalam tradisi Theravāda.",
      "vaggasCount": 3,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "3 Jilid Mahakarya",
      "coverTag": "Mahakarya Sila-Samadhi-Panna",
      "sections": [
        {
          "id": "anya-vism",
          "number": 1,
          "titlePali": "Visuddhimagga",
          "titleId": "Naskah Visuddhimagga",
          "verses": "Bagian 1"
        },
        {
          "id": "anya-vismt",
          "number": 2,
          "titlePali": "Visuddhimagga-mahāṭīkā",
          "titleId": "Naskah Visuddhimagga-mahāṭīkā",
          "verses": "Bagian 2"
        },
        {
          "id": "anya-vismn",
          "number": 3,
          "titlePali": "Visuddhimagga nidānakathā",
          "titleId": "Naskah Visuddhimagga nidānakathā",
          "verses": "Bagian 3"
        }
      ]
    }
  ],
  "anya-sangayana": [
    {
      "id": "anya-sangayana",
      "uid": "anya-puvi-dn",
      "nikaya": "Ṭīkā & Añña (Klasik)",
      "titlePali": "Saṅgāyana-pucchā Vissajjanā",
      "titleId": "Tanya Jawab Sejarah Konsili Buddhis (1–6)",
      "desc": "Risalah dokumentasi tanya jawab otentik para Arahat pada Konsili Agung Chaṭṭha Saṅgāyana.",
      "vaggasCount": 7,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "7 Kitab Konsili",
      "coverTag": "Sejarah Saṅgāyana",
      "sections": [
        {
          "id": "anya-puvi-dn",
          "number": 1,
          "titlePali": "Dīghanikāya (pu-vi)",
          "titleId": "Naskah Dīghanikāya (pu-vi)",
          "verses": "Bagian 1"
        },
        {
          "id": "anya-puvi-mn",
          "number": 2,
          "titlePali": "Majjhimanikāya (pu-vi)",
          "titleId": "Naskah Majjhimanikāya (pu-vi)",
          "verses": "Bagian 2"
        },
        {
          "id": "anya-puvi-sn",
          "number": 3,
          "titlePali": "Saṃyuttanikāya (pu-vi)",
          "titleId": "Naskah Saṃyuttanikāya (pu-vi)",
          "verses": "Bagian 3"
        },
        {
          "id": "anya-puvi-an",
          "number": 4,
          "titlePali": "Aṅguttaranikāya (pu-vi)",
          "titleId": "Naskah Aṅguttaranikāya (pu-vi)",
          "verses": "Bagian 4"
        },
        {
          "id": "anya-puvi-vp",
          "number": 5,
          "titlePali": "Vinayapiṭaka (pu-vi)",
          "titleId": "Naskah Vinayapiṭaka (pu-vi)",
          "verses": "Bagian 5"
        },
        {
          "id": "anya-puvi-ap",
          "number": 6,
          "titlePali": "Abhidhammapiṭaka (pu-vi)",
          "titleId": "Naskah Abhidhammapiṭaka (pu-vi)",
          "verses": "Bagian 6"
        },
        {
          "id": "anya-puvi-atta",
          "number": 7,
          "titlePali": "Aṭṭhakathā (pu-vi)",
          "titleId": "Naskah Aṭṭhakathā (pu-vi)",
          "verses": "Bagian 7"
        }
      ]
    }
  ],
  "anya-vamsa": [
    {
      "id": "anya-vamsa",
      "uid": "anya-culaganthavamsa",
      "nikaya": "Ṭīkā & Añña (Klasik)",
      "titlePali": "Vaṃsa-gantha-saṅgaho",
      "titleId": "Kronik Sejarah Buddhis (Mahāvaṃsa & Dīpavaṃsa)",
      "desc": "Naskah historiografi klasik penyebaran ajaran Buddha dari India ke Sri Lanka dan dunia.",
      "vaggasCount": 3,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "3 Kitab Kronik",
      "coverTag": "Kronik Sejarah",
      "sections": [
        {
          "id": "anya-culaganthavamsa",
          "number": 1,
          "titlePali": "Cūḷaganthavaṃsa",
          "titleId": "Naskah Cūḷaganthavaṃsa",
          "verses": "Bagian 1"
        },
        {
          "id": "anya-mahavamsa",
          "number": 2,
          "titlePali": "Mahāvaṃsa",
          "titleId": "Naskah Mahāvaṃsa",
          "verses": "Bagian 2"
        },
        {
          "id": "anya-sasanavamsa",
          "number": 3,
          "titlePali": "Sāsanavaṃsa",
          "titleId": "Naskah Sāsanavaṃsa",
          "verses": "Bagian 3"
        }
      ]
    }
  ],
  "anya-ledi": [
    {
      "id": "anya-ledi",
      "uid": "anya-niruttidipani",
      "nikaya": "Añña (Klasik)",
      "titlePali": "Leḍī Sayāḍo Gantha-saṅgaho",
      "titleId": "Karya Agung Risalah Yang Mulia Ledi Sayadaw",
      "desc": "Risalah pemaparan mendalam Abhidhamma dan tata bahasa oleh Mahathera terkemuka Myanmar.",
      "vaggasCount": 4,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "4 Kitab",
      "coverTag": "Karya Sayadaw",
      "sections": [
        {
          "id": "anya-niruttidipani",
          "number": 1,
          "titlePali": "Niruttidīpanī",
          "titleId": "Naskah Niruttidīpanī",
          "verses": "Bagian 1"
        },
        {
          "id": "anya-paramatthadipani-sangahamahatikapatha",
          "number": 2,
          "titlePali": "Paramatthadīpanī saṅgahamahāṭīkāpāṭha",
          "titleId": "Naskah Paramatthadīpanī saṅgahamahāṭīkāpāṭha",
          "verses": "Bagian 2"
        },
        {
          "id": "anya-anudipanipatha",
          "number": 3,
          "titlePali": "Anudīpanīpāṭha",
          "titleId": "Naskah Anudīpanīpāṭha",
          "verses": "Bagian 3"
        },
        {
          "id": "anya-patthanuddesa-dipanipatha",
          "number": 4,
          "titlePali": "Paṭṭhānuddesa dīpanīpāṭha",
          "titleId": "Naskah Paṭṭhānuddesa dīpanīpāṭha",
          "verses": "Bagian 4"
        }
      ]
    }
  ],
  "anya-byakarana": [
    {
      "id": "anya-byakarana",
      "uid": "anya-kaccayanabyakaranam",
      "nikaya": "Añña (Klasik)",
      "titlePali": "Byākaraṇa Gantha-saṅgaho",
      "titleId": "Kitab Tata Bahasa Baku Tradisi Pāḷi",
      "desc": "Koleksi risalah komprehensif tata bahasa Pāḷi: Kaccāyana, Moggallāna, dan Saddanīti.",
      "vaggasCount": 13,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "13 Kitab",
      "coverTag": "Tata Bahasa Pāḷi",
      "sections": [
        {
          "id": "anya-kaccayanabyakaranam",
          "number": 1,
          "titlePali": "Kaccāyanabyākaraṇaṃ",
          "titleId": "Naskah Kaccāyanabyākaraṇaṃ",
          "verses": "Bagian 1"
        },
        {
          "id": "anya-moggallanabyakaranam",
          "number": 2,
          "titlePali": "Moggallānabyākaraṇaṃ",
          "titleId": "Naskah Moggallānabyākaraṇaṃ",
          "verses": "Bagian 2"
        },
        {
          "id": "anya-saddaniti-padamala",
          "number": 3,
          "titlePali": "Saddanītippakaraṇaṃ (padamālā)",
          "titleId": "Naskah Saddanītippakaraṇaṃ (padamālā)",
          "verses": "Bagian 3"
        },
        {
          "id": "anya-saddaniti-dhatumala",
          "number": 4,
          "titlePali": "Saddanītippakaraṇaṃ (dhātumālā)",
          "titleId": "Naskah Saddanītippakaraṇaṃ (dhātumālā)",
          "verses": "Bagian 4"
        },
        {
          "id": "anya-padarupasiddhi",
          "number": 5,
          "titlePali": "Padarūpasiddhi",
          "titleId": "Naskah Padarūpasiddhi",
          "verses": "Bagian 5"
        },
        {
          "id": "anya-moggallanapancika",
          "number": 6,
          "titlePali": "Moggallānapañcikā",
          "titleId": "Naskah Moggallānapañcikā",
          "verses": "Bagian 6"
        },
        {
          "id": "anya-payogasiddhipatha",
          "number": 7,
          "titlePali": "Payogasiddhipāṭha",
          "titleId": "Naskah Payogasiddhipāṭha",
          "verses": "Bagian 7"
        },
        {
          "id": "anya-vuttodayapatha",
          "number": 8,
          "titlePali": "Vuttodayapāṭha",
          "titleId": "Naskah Vuttodayapāṭha",
          "verses": "Bagian 8"
        },
        {
          "id": "anya-abhidhanappadipikapatha",
          "number": 9,
          "titlePali": "Abhidhānappadīpikāpāṭha",
          "titleId": "Naskah Abhidhānappadīpikāpāṭha",
          "verses": "Bagian 9"
        },
        {
          "id": "anya-abhidhanappadipikatika",
          "number": 10,
          "titlePali": "Abhidhānappadīpikāṭīkā",
          "titleId": "Naskah Abhidhānappadīpikāṭīkā",
          "verses": "Bagian 10"
        },
        {
          "id": "anya-subodhalankarapatha",
          "number": 11,
          "titlePali": "Subodhālaṅkārapāṭha",
          "titleId": "Naskah Subodhālaṅkārapāṭha",
          "verses": "Bagian 11"
        },
        {
          "id": "anya-subodhalankaratika",
          "number": 12,
          "titlePali": "Subodhālaṅkāraṭīkā",
          "titleId": "Naskah Subodhālaṅkāraṭīkā",
          "verses": "Bagian 12"
        },
        {
          "id": "anya-balavatara-ganthipadatthavinicchayasara",
          "number": 13,
          "titlePali": "Bālāvatāra gaṇṭhipadatthavinicchayasāra",
          "titleId": "Naskah Bālāvatāra gaṇṭhipadatthavinicchayasāra",
          "verses": "Bagian 13"
        }
      ]
    }
  ],
  "anya-niti": [
    {
      "id": "anya-niti",
      "uid": "anya-lokaniti",
      "nikaya": "Añña (Klasik)",
      "titlePali": "Nīti-gantha-saṅgaho",
      "titleId": "Sastra Moral, Etika, dan Aforisma Kebijaksanaan",
      "desc": "Kumpulan sajak moral dan kearifan hidup klasik Buddhis: Lokanīti, Dhammanīti, dll.",
      "vaggasCount": 10,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "10 Kitab",
      "coverTag": "Sastra Etika Moral",
      "sections": [
        {
          "id": "anya-lokaniti",
          "number": 1,
          "titlePali": "Lokanīti",
          "titleId": "Naskah Lokanīti",
          "verses": "Bagian 1"
        },
        {
          "id": "anya-suttantaniti",
          "number": 2,
          "titlePali": "Suttantanīti",
          "titleId": "Naskah Suttantanīti",
          "verses": "Bagian 2"
        },
        {
          "id": "anya-surassatiniti",
          "number": 3,
          "titlePali": "Sūrassatinīti",
          "titleId": "Naskah Sūrassatinīti",
          "verses": "Bagian 3"
        },
        {
          "id": "anya-maharahaniti",
          "number": 4,
          "titlePali": "Mahārahanīti",
          "titleId": "Naskah Mahārahanīti",
          "verses": "Bagian 4"
        },
        {
          "id": "anya-dhammaniti",
          "number": 5,
          "titlePali": "Dhammanīti",
          "titleId": "Naskah Dhammanīti",
          "verses": "Bagian 5"
        },
        {
          "id": "anya-kavidappananiti",
          "number": 6,
          "titlePali": "Kavidappaṇanīti",
          "titleId": "Naskah Kavidappaṇanīti",
          "verses": "Bagian 6"
        },
        {
          "id": "anya-nitimanjari",
          "number": 7,
          "titlePali": "Nītimañjarī",
          "titleId": "Naskah Nītimañjarī",
          "verses": "Bagian 7"
        },
        {
          "id": "anya-naradakkhadipani",
          "number": 8,
          "titlePali": "Naradakkhadīpanī",
          "titleId": "Naskah Naradakkhadīpanī",
          "verses": "Bagian 8"
        },
        {
          "id": "anya-caturarakkhadipani",
          "number": 9,
          "titlePali": "Caturārakkhadīpanī",
          "titleId": "Naskah Caturārakkhadīpanī",
          "verses": "Bagian 9"
        },
        {
          "id": "anya-canakyaniti",
          "number": 10,
          "titlePali": "Cāṇakyanīti",
          "titleId": "Naskah Cāṇakyanīti",
          "verses": "Bagian 10"
        }
      ]
    }
  ],
  "atthakatha": [
    {
      "id": "atta-vp",
      "uid": "atta-vp-prj",
      "nikaya": "Aṭṭhakathā (Kitab Komentar)",
      "titlePali": "Vinayapiṭaka (Aṭṭhakathā)",
      "titleId": "Komentar Disiplin Monastik (Samantapāsādikā)",
      "desc": "Kitab komentar hukum monastik Saṅgha oleh Ācariya Buddhaghosa.",
      "vaggasCount": 5,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "5 Kitab Komentar",
      "coverTag": "Komentar Vinaya",
      "sections": [
        {
          "id": "atta-vp-prj",
          "number": 1,
          "titlePali": "Pārājikakaṇḍa-aṭṭhakathā",
          "titleId": "Komentar Pārājikakaṇḍa-aṭṭhakathā",
          "verses": "Bagian 1"
        },
        {
          "id": "atta-vp-pct",
          "number": 2,
          "titlePali": "Pācittiya-aṭṭhakathā",
          "titleId": "Komentar Pācittiya-aṭṭhakathā",
          "verses": "Bagian 2"
        },
        {
          "id": "atta-vp-mv",
          "number": 3,
          "titlePali": "Mahāvagga-aṭṭhakathā",
          "titleId": "Komentar Mahāvagga-aṭṭhakathā",
          "verses": "Bagian 3"
        },
        {
          "id": "atta-vp-cv",
          "number": 4,
          "titlePali": "Cūḷavagga-aṭṭhakathā",
          "titleId": "Komentar Cūḷavagga-aṭṭhakathā",
          "verses": "Bagian 4"
        },
        {
          "id": "atta-vp-pv",
          "number": 5,
          "titlePali": "Parivāra-aṭṭhakathā",
          "titleId": "Komentar Parivāra-aṭṭhakathā",
          "verses": "Bagian 5"
        }
      ]
    },
    {
      "id": "atta-dn",
      "uid": "atta-dn-1",
      "nikaya": "Aṭṭhakathā (Kitab Komentar)",
      "titlePali": "Dīghanikāya (Aṭṭhakathā)",
      "titleId": "Komentar Khotbah Panjang (Sumaṅgalavilāsinī)",
      "desc": "Komentar atas 34 Sutta panjang Dīgha Nikāya.",
      "vaggasCount": 3,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "3 Vagga Lengkap",
      "coverTag": "Komentar Dīgha",
      "sections": [
        {
          "id": "atta-dn-1",
          "number": 1,
          "titlePali": "Sīlakkhandhavaggaṭṭhakathā",
          "titleId": "Komentar Sīlakkhandhavaggaṭṭhakathā",
          "verses": "Bagian 1"
        },
        {
          "id": "atta-dn-2",
          "number": 2,
          "titlePali": "Mahāvaggaṭṭhakathā",
          "titleId": "Komentar Mahāvaggaṭṭhakathā",
          "verses": "Bagian 2"
        },
        {
          "id": "atta-dn-3",
          "number": 3,
          "titlePali": "Pāthikavaggaṭṭhakathā",
          "titleId": "Komentar Pāthikavaggaṭṭhakathā",
          "verses": "Bagian 3"
        }
      ]
    },
    {
      "id": "atta-mn",
      "uid": "atta-mn-1",
      "nikaya": "Aṭṭhakathā (Kitab Komentar)",
      "titlePali": "Majjhimanikāya (Aṭṭhakathā)",
      "titleId": "Komentar Khotbah Menengah (Papañcasūdanī)",
      "desc": "Komentar mendalam atas 152 Sutta menengah Majjhima Nikāya.",
      "vaggasCount": 3,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "3 Paṇṇāsa",
      "coverTag": "Komentar Majjhima",
      "sections": [
        {
          "id": "atta-mn-1",
          "number": 1,
          "titlePali": "Mūlapaṇṇāsa-aṭṭhakathā",
          "titleId": "Komentar Mūlapaṇṇāsa-aṭṭhakathā",
          "verses": "Bagian 1"
        },
        {
          "id": "atta-mn-2",
          "number": 2,
          "titlePali": "Majjhimapaṇṇāsa-aṭṭhakathā",
          "titleId": "Komentar Majjhimapaṇṇāsa-aṭṭhakathā",
          "verses": "Bagian 2"
        },
        {
          "id": "atta-mn-3",
          "number": 3,
          "titlePali": "Uparipaṇṇāsa-aṭṭhakathā",
          "titleId": "Komentar Uparipaṇṇāsa-aṭṭhakathā",
          "verses": "Bagian 3"
        }
      ]
    },
    {
      "id": "atta-sn",
      "uid": "atta-sn-1",
      "nikaya": "Aṭṭhakathā (Kitab Komentar)",
      "titlePali": "Saṃyuttanikāya (Aṭṭhakathā)",
      "titleId": "Komentar Khotbah Tematik (Sāratthappakāsinī)",
      "desc": "Komentar agung atas seluruh 56 Saṁyutta dalam 5 Vagga.",
      "vaggasCount": 5,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "5 Vagga / 58 Bab",
      "coverTag": "Komentar Saṁyutta",
      "sections": [
        {
          "id": "atta-sn-1",
          "number": 1,
          "titlePali": "Sagāthāvagga-aṭṭhakathā",
          "titleId": "Komentar Sagāthāvagga-aṭṭhakathā",
          "verses": "Bagian 1"
        },
        {
          "id": "atta-sn-2",
          "number": 2,
          "titlePali": "Nidānavagga-aṭṭhakathā",
          "titleId": "Komentar Nidānavagga-aṭṭhakathā",
          "verses": "Bagian 2"
        },
        {
          "id": "atta-sn-3",
          "number": 3,
          "titlePali": "Khandhavagga-aṭṭhakathā",
          "titleId": "Komentar Khandhavagga-aṭṭhakathā",
          "verses": "Bagian 3"
        },
        {
          "id": "atta-sn-4",
          "number": 4,
          "titlePali": "Saḷāyatanavagga-aṭṭhakathā",
          "titleId": "Komentar Saḷāyatanavagga-aṭṭhakathā",
          "verses": "Bagian 4"
        },
        {
          "id": "atta-sn-5",
          "number": 5,
          "titlePali": "Mahāvagga-aṭṭhakathā",
          "titleId": "Komentar Mahāvagga-aṭṭhakathā",
          "verses": "Bagian 5"
        }
      ]
    },
    {
      "id": "atta-an",
      "uid": "atta-an-1",
      "nikaya": "Aṭṭhakathā (Kitab Komentar)",
      "titlePali": "Aṅguttaranikāya (Aṭṭhakathā)",
      "titleId": "Komentar Khotbah Numerik (Manorathapūraṇī)",
      "desc": "Komentar atas 11 Nipāta Aṅguttara Nikāya.",
      "vaggasCount": 11,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "11 Nipāta Lengkap",
      "coverTag": "Komentar Aṅguttara",
      "sections": [
        {
          "id": "atta-an-1",
          "number": 1,
          "titlePali": "Ekakanipāta-aṭṭhakathā",
          "titleId": "Komentar Ekakanipāta-aṭṭhakathā",
          "verses": "Bagian 1"
        },
        {
          "id": "atta-an-2",
          "number": 2,
          "titlePali": "Dukanipāta-aṭṭhakathā",
          "titleId": "Komentar Dukanipāta-aṭṭhakathā",
          "verses": "Bagian 2"
        },
        {
          "id": "atta-an-3",
          "number": 3,
          "titlePali": "Tikanipāta-aṭṭhakathā",
          "titleId": "Komentar Tikanipāta-aṭṭhakathā",
          "verses": "Bagian 3"
        },
        {
          "id": "atta-an-4",
          "number": 4,
          "titlePali": "Catukkanipāta-aṭṭhakathā",
          "titleId": "Komentar Catukkanipāta-aṭṭhakathā",
          "verses": "Bagian 4"
        },
        {
          "id": "atta-an-5",
          "number": 5,
          "titlePali": "Pañcakanipāta-aṭṭhakathā",
          "titleId": "Komentar Pañcakanipāta-aṭṭhakathā",
          "verses": "Bagian 5"
        },
        {
          "id": "atta-an-6",
          "number": 6,
          "titlePali": "Chakkanipāta-aṭṭhakathā",
          "titleId": "Komentar Chakkanipāta-aṭṭhakathā",
          "verses": "Bagian 6"
        },
        {
          "id": "atta-an-7",
          "number": 7,
          "titlePali": "Sattakanipāta-aṭṭhakathā",
          "titleId": "Komentar Sattakanipāta-aṭṭhakathā",
          "verses": "Bagian 7"
        },
        {
          "id": "atta-an-8",
          "number": 8,
          "titlePali": "Aṭṭhakanipāta-aṭṭhakathā",
          "titleId": "Komentar Aṭṭhakanipāta-aṭṭhakathā",
          "verses": "Bagian 8"
        },
        {
          "id": "atta-an-9",
          "number": 9,
          "titlePali": "Navakanipāta-aṭṭhakathā",
          "titleId": "Komentar Navakanipāta-aṭṭhakathā",
          "verses": "Bagian 9"
        },
        {
          "id": "atta-an-10",
          "number": 10,
          "titlePali": "Dasakanipāta-aṭṭhakathā",
          "titleId": "Komentar Dasakanipāta-aṭṭhakathā",
          "verses": "Bagian 10"
        },
        {
          "id": "atta-an-11",
          "number": 11,
          "titlePali": "Ekādasakanipāta-aṭṭhakathā",
          "titleId": "Komentar Ekādasakanipāta-aṭṭhakathā",
          "verses": "Bagian 11"
        }
      ]
    },
    {
      "id": "atta-kn",
      "uid": "atta-kn-khp",
      "nikaya": "Aṭṭhakathā (Kitab Komentar)",
      "titlePali": "Khuddakanikāya (Aṭṭhakathā)",
      "titleId": "Komentar Kitab Kanonika Sastra Khuddaka",
      "desc": "Kumpulan komentar Dhammapada-aṭṭhakathā, Jātaka-aṭṭhakathā, Paramatthajotikā, dll.",
      "vaggasCount": 17,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "17 Kitab Komentar",
      "coverTag": "Komentar Khuddaka",
      "sections": [
        {
          "id": "atta-kn-khp",
          "number": 1,
          "titlePali": "Khuddakapāṭha-aṭṭhakathā",
          "titleId": "Komentar Khuddakapāṭha-aṭṭhakathā",
          "verses": "Bagian 1"
        },
        {
          "id": "atta-kn-dhp",
          "number": 2,
          "titlePali": "Dhammapada-aṭṭhakathā",
          "titleId": "Komentar Dhammapada-aṭṭhakathā",
          "verses": "Bagian 2"
        },
        {
          "id": "atta-kn-ud",
          "number": 3,
          "titlePali": "Udāna-aṭṭhakathā",
          "titleId": "Komentar Udāna-aṭṭhakathā",
          "verses": "Bagian 3"
        },
        {
          "id": "atta-kn-iti",
          "number": 4,
          "titlePali": "Itivuttaka-aṭṭhakathā",
          "titleId": "Komentar Itivuttaka-aṭṭhakathā",
          "verses": "Bagian 4"
        },
        {
          "id": "atta-kn-snp",
          "number": 5,
          "titlePali": "Suttanipāta-aṭṭhakathā",
          "titleId": "Komentar Suttanipāta-aṭṭhakathā",
          "verses": "Bagian 5"
        },
        {
          "id": "atta-kn-vv",
          "number": 6,
          "titlePali": "Vimānavatthu-aṭṭhakathā",
          "titleId": "Komentar Vimānavatthu-aṭṭhakathā",
          "verses": "Bagian 6"
        },
        {
          "id": "atta-kn-pv",
          "number": 7,
          "titlePali": "Petavatthu-aṭṭhakathā",
          "titleId": "Komentar Petavatthu-aṭṭhakathā",
          "verses": "Bagian 7"
        },
        {
          "id": "atta-kn-thag",
          "number": 8,
          "titlePali": "Theragāthā-aṭṭhakathā",
          "titleId": "Komentar Theragāthā-aṭṭhakathā",
          "verses": "Bagian 8"
        },
        {
          "id": "atta-kn-thig",
          "number": 9,
          "titlePali": "Therīgāthā-aṭṭhakathā",
          "titleId": "Komentar Therīgāthā-aṭṭhakathā",
          "verses": "Bagian 9"
        },
        {
          "id": "atta-kn-ap",
          "number": 10,
          "titlePali": "Apadāna-aṭṭhakathā",
          "titleId": "Komentar Apadāna-aṭṭhakathā",
          "verses": "Bagian 10"
        },
        {
          "id": "atta-kn-bv",
          "number": 11,
          "titlePali": "Buddhavaṃsa-aṭṭhakathā",
          "titleId": "Komentar Buddhavaṃsa-aṭṭhakathā",
          "verses": "Bagian 11"
        },
        {
          "id": "atta-kn-cp",
          "number": 12,
          "titlePali": "Cariyāpiṭaka-aṭṭhakathā",
          "titleId": "Komentar Cariyāpiṭaka-aṭṭhakathā",
          "verses": "Bagian 12"
        },
        {
          "id": "atta-kn-jat",
          "number": 13,
          "titlePali": "Jātaka-aṭṭhakathā",
          "titleId": "Komentar Jātaka-aṭṭhakathā",
          "verses": "Bagian 13"
        },
        {
          "id": "atta-kn-mn",
          "number": 14,
          "titlePali": "Mahāniddesa-aṭṭhakathā",
          "titleId": "Komentar Mahāniddesa-aṭṭhakathā",
          "verses": "Bagian 14"
        },
        {
          "id": "atta-kn-nc",
          "number": 15,
          "titlePali": "Cūḷaniddesa-aṭṭhakathā",
          "titleId": "Komentar Cūḷaniddesa-aṭṭhakathā",
          "verses": "Bagian 15"
        },
        {
          "id": "atta-kn-ps",
          "number": 16,
          "titlePali": "Paṭisambhidāmagga-aṭṭhakathā",
          "titleId": "Komentar Paṭisambhidāmagga-aṭṭhakathā",
          "verses": "Bagian 16"
        },
        {
          "id": "atta-kn-nett",
          "number": 17,
          "titlePali": "Nettippakaraṇa-aṭṭhakathā",
          "titleId": "Komentar Nettippakaraṇa-aṭṭhakathā",
          "verses": "Bagian 17"
        }
      ]
    },
    {
      "id": "atta-ap",
      "uid": "atta-ap-dhs",
      "nikaya": "Aṭṭhakathā (Kitab Komentar)",
      "titlePali": "Abhidhammapiṭaka (Aṭṭhakathā)",
      "titleId": "Komentar Ajaran Tertinggi Paramattha",
      "desc": "Memuat Atthasālinī (Dhammasaṅgaṇī), Sammohavinodanī (Vibhaṅga), dan Pañcapakaraṇa-aṭṭhakathā.",
      "vaggasCount": 3,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "3 Kitab Komentar",
      "coverTag": "Komentar Abhidhamma",
      "sections": [
        {
          "id": "atta-ap-dhs",
          "number": 1,
          "titlePali": "Dhammasaṅgaṇi-aṭṭhakathā",
          "titleId": "Komentar Dhammasaṅgaṇi-aṭṭhakathā",
          "verses": "Bagian 1"
        },
        {
          "id": "atta-ap-vbh",
          "number": 2,
          "titlePali": "Sammohavinodanī-aṭṭhakathā",
          "titleId": "Komentar Sammohavinodanī-aṭṭhakathā",
          "verses": "Bagian 2"
        },
        {
          "id": "atta-ap-pp",
          "number": 3,
          "titlePali": "Pañcapakaraṇa-aṭṭhakathā",
          "titleId": "Komentar Pañcapakaraṇa-aṭṭhakathā",
          "verses": "Bagian 3"
        }
      ]
    }
  ],
  "tika-anya": [
    {
      "id": "anya-visuddhimagga",
      "uid": "anya-vism",
      "nikaya": "Ṭīkā & Añña (Klasik)",
      "titlePali": "Visuddhimagga",
      "titleId": "Kitab Suci Jalan Pemurnian (Bhadantācariya Buddhaghosa)",
      "desc": "Risalah agung meditasi, sila, samadhi, dan kebijaksanaan panna paling terhormat dalam tradisi Theravāda.",
      "vaggasCount": 3,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "3 Jilid Mahakarya",
      "coverTag": "Mahakarya Sila-Samadhi-Panna",
      "sections": [
        {
          "id": "anya-vism",
          "number": 1,
          "titlePali": "Visuddhimagga",
          "titleId": "Naskah Visuddhimagga",
          "verses": "Bagian 1"
        },
        {
          "id": "anya-vismt",
          "number": 2,
          "titlePali": "Visuddhimagga-mahāṭīkā",
          "titleId": "Naskah Visuddhimagga-mahāṭīkā",
          "verses": "Bagian 2"
        },
        {
          "id": "anya-vismn",
          "number": 3,
          "titlePali": "Visuddhimagga nidānakathā",
          "titleId": "Naskah Visuddhimagga nidānakathā",
          "verses": "Bagian 3"
        }
      ]
    },
    {
      "id": "tika-vp",
      "uid": "tika-vp-prj",
      "nikaya": "Ṭīkā & Añña (Klasik)",
      "titlePali": "Vinayapiṭaka (Ṭīkā)",
      "titleId": "Sub-Komentar Disiplin Monastik (Sāratthadīpanī, dll.)",
      "desc": "Kitab sub-komentar penjelasan generasi kedua untuk penegakan disiplin vinaya Saṅgha.",
      "vaggasCount": 12,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "12 Kitab Ṭīkā",
      "coverTag": "Sub-Komentar Vinaya",
      "sections": [
        {
          "id": "tika-vp-prj",
          "number": 1,
          "titlePali": "Sāratthadīpanī-ṭīkā (Pārājika)",
          "titleId": "Naskah Sāratthadīpanī-ṭīkā (Pārājika)",
          "verses": "Bagian 1"
        },
        {
          "id": "tika-vp-pct",
          "number": 2,
          "titlePali": "Sāratthadīpanī-ṭīkā (Pācittiyādi)",
          "titleId": "Naskah Sāratthadīpanī-ṭīkā (Pācittiyādi)",
          "verses": "Bagian 2"
        },
        {
          "id": "tika-dvematikapali-kankhavitarani-atthakatha",
          "number": 3,
          "titlePali": "Dvemātikāpāḷi - Kaṅkhāvitaraṇī-aṭṭhakathā",
          "titleId": "Naskah Dvemātikāpāḷi - Kaṅkhāvitaraṇī-aṭṭhakathā",
          "verses": "Bagian 3"
        },
        {
          "id": "tika-vinayasangaha-atthakatha",
          "number": 4,
          "titlePali": "Vinayasaṅgaha-aṭṭhakathā",
          "titleId": "Naskah Vinayasaṅgaha-aṭṭhakathā",
          "verses": "Bagian 4"
        },
        {
          "id": "tika-vajirabuddhi-tika",
          "number": 5,
          "titlePali": "Vajirabuddhi-ṭīkā",
          "titleId": "Naskah Vajirabuddhi-ṭīkā",
          "verses": "Bagian 5"
        },
        {
          "id": "tika-vimativinodani-tika",
          "number": 6,
          "titlePali": "Vimativinodanī-ṭīkā",
          "titleId": "Naskah Vimativinodanī-ṭīkā",
          "verses": "Bagian 6"
        },
        {
          "id": "tika-vinayalankara-tika",
          "number": 7,
          "titlePali": "Vinayālaṅkāra-ṭīkā",
          "titleId": "Naskah Vinayālaṅkāra-ṭīkā",
          "verses": "Bagian 7"
        },
        {
          "id": "tika-kankhavitaranipurana-tika",
          "number": 8,
          "titlePali": "Kaṅkhāvitaraṇīpurāṇa-ṭīkā",
          "titleId": "Naskah Kaṅkhāvitaraṇīpurāṇa-ṭīkā",
          "verses": "Bagian 8"
        },
        {
          "id": "tika-vinayavinicchaya-uttaravinicchaya",
          "number": 9,
          "titlePali": "Vinayavinicchaya-uttaravinicchaya",
          "titleId": "Naskah Vinayavinicchaya-uttaravinicchaya",
          "verses": "Bagian 9"
        },
        {
          "id": "tika-vinayavinicchaya-tika",
          "number": 10,
          "titlePali": "Vinayavinicchaya-ṭīkā",
          "titleId": "Naskah Vinayavinicchaya-ṭīkā",
          "verses": "Bagian 10"
        },
        {
          "id": "tika-pacityadiyojanapali",
          "number": 11,
          "titlePali": "Pācityādiyojanāpāḷi",
          "titleId": "Naskah Pācityādiyojanāpāḷi",
          "verses": "Bagian 11"
        },
        {
          "id": "tika-khuddasikkha-mulasikkha",
          "number": 12,
          "titlePali": "Khuddasikkhā-mūlasikkhā",
          "titleId": "Naskah Khuddasikkhā-mūlasikkhā",
          "verses": "Bagian 12"
        }
      ]
    },
    {
      "id": "tika-dn",
      "uid": "tika-dn-1",
      "nikaya": "Ṭīkā & Añña (Klasik)",
      "titlePali": "Dīghanikāya (Ṭīkā)",
      "titleId": "Sub-Komentar Dīgha Nikāya (Sīlakkhandhavaggaṭīkā)",
      "desc": "Penjelasan rinci atas naskah Sumaṅgalavilāsinī Dīgha Nikāya.",
      "vaggasCount": 4,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "3 Vagga Ṭīkā",
      "coverTag": "Sub-Komentar Dīgha",
      "sections": [
        {
          "id": "tika-dn-1",
          "number": 1,
          "titlePali": "Sīlakkhandhavaggaṭīkā",
          "titleId": "Naskah Sīlakkhandhavaggaṭīkā",
          "verses": "Bagian 1"
        },
        {
          "id": "tika-dn-2",
          "number": 2,
          "titlePali": "Mahāvaggaṭīkā",
          "titleId": "Naskah Mahāvaggaṭīkā",
          "verses": "Bagian 2"
        },
        {
          "id": "tika-dn-3",
          "number": 3,
          "titlePali": "Pāthikavaggaṭīkā",
          "titleId": "Naskah Pāthikavaggaṭīkā",
          "verses": "Bagian 3"
        },
        {
          "id": "tika2-dn-1",
          "number": 4,
          "titlePali": "Sīlakkhandhavagga-abhinavaṭīkā",
          "titleId": "Naskah Sīlakkhandhavagga-abhinavaṭīkā",
          "verses": "Bagian 4"
        }
      ]
    },
    {
      "id": "tika-mn",
      "uid": "tika-mn-1",
      "nikaya": "Ṭīkā & Añña (Klasik)",
      "titlePali": "Majjhimanikāya (Ṭīkā)",
      "titleId": "Sub-Komentar Majjhima Nikāya",
      "desc": "Penjelasan mendalam sub-komentar atas naskah Papañcasūdanī.",
      "vaggasCount": 3,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "3 Paṇṇāsa Ṭīkā",
      "coverTag": "Sub-Komentar Majjhima",
      "sections": [
        {
          "id": "tika-mn-1",
          "number": 1,
          "titlePali": "Mūlapaṇṇāsa-ṭīkā",
          "titleId": "Naskah Mūlapaṇṇāsa-ṭīkā",
          "verses": "Bagian 1"
        },
        {
          "id": "tika-mn-2",
          "number": 2,
          "titlePali": "Majjhimapaṇṇāsaṭīkā",
          "titleId": "Naskah Majjhimapaṇṇāsaṭīkā",
          "verses": "Bagian 2"
        },
        {
          "id": "tika-mn-3",
          "number": 3,
          "titlePali": "Uparipaṇṇāsa-ṭīkā",
          "titleId": "Naskah Uparipaṇṇāsa-ṭīkā",
          "verses": "Bagian 3"
        }
      ]
    },
    {
      "id": "tika-sn",
      "uid": "tika-sn-1",
      "nikaya": "Ṭīkā & Añña (Klasik)",
      "titlePali": "Saṃyuttanikāya (Ṭīkā)",
      "titleId": "Sub-Komentar Saṁyutta Nikāya (Līnatthappakāsinī)",
      "desc": "Penjelasan rinci sub-komentar atas naskah Sāratthappakāsinī.",
      "vaggasCount": 5,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "5 Vagga Ṭīkā",
      "coverTag": "Sub-Komentar Saṁyutta",
      "sections": [
        {
          "id": "tika-sn-1",
          "number": 1,
          "titlePali": "Sagāthāvaggaṭīkā",
          "titleId": "Naskah Sagāthāvaggaṭīkā",
          "verses": "Bagian 1"
        },
        {
          "id": "tika-sn-2",
          "number": 2,
          "titlePali": "Nidānavaggaṭīkā",
          "titleId": "Naskah Nidānavaggaṭīkā",
          "verses": "Bagian 2"
        },
        {
          "id": "tika-sn-3",
          "number": 3,
          "titlePali": "Khandhavaggaṭīkā",
          "titleId": "Naskah Khandhavaggaṭīkā",
          "verses": "Bagian 3"
        },
        {
          "id": "tika-sn-4",
          "number": 4,
          "titlePali": "Saḷāyatanavaggaṭīkā",
          "titleId": "Naskah Saḷāyatanavaggaṭīkā",
          "verses": "Bagian 4"
        },
        {
          "id": "tika-sn-5",
          "number": 5,
          "titlePali": "Mahāvaggaṭīkā",
          "titleId": "Naskah Mahāvaggaṭīkā",
          "verses": "Bagian 5"
        }
      ]
    },
    {
      "id": "tika-an",
      "uid": "tika-an-1",
      "nikaya": "Ṭīkā & Añña (Klasik)",
      "titlePali": "Aṅguttaranikāya (Ṭīkā)",
      "titleId": "Sub-Komentar Aṅguttara Nikāya (Sāratthamañjūsā)",
      "desc": "Penjelasan rinci sub-komentar atas naskah Manorathapūraṇī.",
      "vaggasCount": 11,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "11 Nipāta Ṭīkā",
      "coverTag": "Sub-Komentar Aṅguttara",
      "sections": [
        {
          "id": "tika-an-1",
          "number": 1,
          "titlePali": "Ekakanipāta-ṭīkā",
          "titleId": "Naskah Ekakanipāta-ṭīkā",
          "verses": "Bagian 1"
        },
        {
          "id": "tika-an-2",
          "number": 2,
          "titlePali": "Dukanipāta-ṭīkā",
          "titleId": "Naskah Dukanipāta-ṭīkā",
          "verses": "Bagian 2"
        },
        {
          "id": "tika-an-3",
          "number": 3,
          "titlePali": "Tikanipāta-ṭīkā",
          "titleId": "Naskah Tikanipāta-ṭīkā",
          "verses": "Bagian 3"
        },
        {
          "id": "tika-an-4",
          "number": 4,
          "titlePali": "Catukkanipāta-ṭīkā",
          "titleId": "Naskah Catukkanipāta-ṭīkā",
          "verses": "Bagian 4"
        },
        {
          "id": "tika-an-5",
          "number": 5,
          "titlePali": "Pañcakanipāta-ṭīkā",
          "titleId": "Naskah Pañcakanipāta-ṭīkā",
          "verses": "Bagian 5"
        },
        {
          "id": "tika-an-6",
          "number": 6,
          "titlePali": "Chakkanipāta-ṭīkā",
          "titleId": "Naskah Chakkanipāta-ṭīkā",
          "verses": "Bagian 6"
        },
        {
          "id": "tika-an-7",
          "number": 7,
          "titlePali": "Sattakanipāta-ṭīkā",
          "titleId": "Naskah Sattakanipāta-ṭīkā",
          "verses": "Bagian 7"
        },
        {
          "id": "tika-an-8",
          "number": 8,
          "titlePali": "Aṭṭhakanipāta-ṭīkā",
          "titleId": "Naskah Aṭṭhakanipāta-ṭīkā",
          "verses": "Bagian 8"
        },
        {
          "id": "tika-an-9",
          "number": 9,
          "titlePali": "Navakanipāta-ṭīkā",
          "titleId": "Naskah Navakanipāta-ṭīkā",
          "verses": "Bagian 9"
        },
        {
          "id": "tika-an-10",
          "number": 10,
          "titlePali": "Dasakanipāta-ṭīkā",
          "titleId": "Naskah Dasakanipāta-ṭīkā",
          "verses": "Bagian 10"
        },
        {
          "id": "tika-an-11",
          "number": 11,
          "titlePali": "Ekādasakanipāta-ṭīkā",
          "titleId": "Naskah Ekādasakanipāta-ṭīkā",
          "verses": "Bagian 11"
        }
      ]
    },
    {
      "id": "tika-kn",
      "uid": "tika-kn-nett",
      "nikaya": "Ṭīkā & Añña (Klasik)",
      "titlePali": "Khuddakanikāya (Ṭīkā)",
      "titleId": "Sub-Komentar Khuddaka Nikāya",
      "desc": "Penjelasan sub-komentar atas naskah sastra Khuddaka Nikāya.",
      "vaggasCount": 2,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "Kitab Ṭīkā",
      "coverTag": "Sub-Komentar Khuddaka",
      "sections": [
        {
          "id": "tika-kn-nett",
          "number": 1,
          "titlePali": "Nettippakaraṇa-ṭīkā",
          "titleId": "Naskah Nettippakaraṇa-ṭīkā",
          "verses": "Bagian 1"
        },
        {
          "id": "tika2-kn-nett",
          "number": 2,
          "titlePali": "Nettivibhāvinī",
          "titleId": "Naskah Nettivibhāvinī",
          "verses": "Bagian 2"
        }
      ]
    },
    {
      "id": "tika-ap",
      "uid": "tika-ap-dhs",
      "nikaya": "Ṭīkā & Añña (Klasik)",
      "titlePali": "Abhidhammapiṭaka (Ṭīkā)",
      "titleId": "Sub-Komentar Abhidhamma (Mūlaṭīkā & Anuṭīkā)",
      "desc": "Analisis mendalam Mūlaṭīkā karya Ācariya Ānanda dan Abhidhammatthasaṅgaha.",
      "vaggasCount": 9,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "9 Kitab Ṭīkā",
      "coverTag": "Sub-Komentar Abhidhamma",
      "sections": [
        {
          "id": "tika-ap-dhs",
          "number": 1,
          "titlePali": "Dhammasaṅgaṇī-mūlaṭīkā",
          "titleId": "Naskah Dhammasaṅgaṇī-mūlaṭīkā",
          "verses": "Bagian 1"
        },
        {
          "id": "tika-ap-vbh",
          "number": 2,
          "titlePali": "Vibhaṅga-mūlaṭīkā",
          "titleId": "Naskah Vibhaṅga-mūlaṭīkā",
          "verses": "Bagian 2"
        },
        {
          "id": "tika-ap-pp",
          "number": 3,
          "titlePali": "Pañcapakaraṇa-mūlaṭīkā",
          "titleId": "Naskah Pañcapakaraṇa-mūlaṭīkā",
          "verses": "Bagian 3"
        },
        {
          "id": "tika2-ap-dhs",
          "number": 4,
          "titlePali": "Dhammasaṅgaṇī-anuṭīkā",
          "titleId": "Naskah Dhammasaṅgaṇī-anuṭīkā",
          "verses": "Bagian 4"
        },
        {
          "id": "tika2-ap-pp",
          "number": 5,
          "titlePali": "Pañcapakaraṇa-anuṭīkā",
          "titleId": "Naskah Pañcapakaraṇa-anuṭīkā",
          "verses": "Bagian 5"
        },
        {
          "id": "tika-abhidhammavataro-namarupaparicchedo",
          "number": 6,
          "titlePali": "Abhidhammāvatāro-nāmarūpaparicchedo",
          "titleId": "Naskah Abhidhammāvatāro-nāmarūpaparicchedo",
          "verses": "Bagian 6"
        },
        {
          "id": "tika-abhidhammatthasangaho",
          "number": 7,
          "titlePali": "Abhidhammatthasaṅgaho",
          "titleId": "Naskah Abhidhammatthasaṅgaho",
          "verses": "Bagian 7"
        },
        {
          "id": "tika-abhidhammavatara-puranatika",
          "number": 8,
          "titlePali": "Abhidhammāvatāra-purāṇaṭīkā",
          "titleId": "Naskah Abhidhammāvatāra-purāṇaṭīkā",
          "verses": "Bagian 8"
        },
        {
          "id": "tika-abhidhammamatikapali",
          "number": 9,
          "titlePali": "Abhidhammamātikāpāḷi",
          "titleId": "Naskah Abhidhammamātikāpāḷi",
          "verses": "Bagian 9"
        }
      ]
    },
    {
      "id": "anya-sangayana",
      "uid": "anya-puvi-dn",
      "nikaya": "Ṭīkā & Añña (Klasik)",
      "titlePali": "Saṅgāyana-pucchā Vissajjanā",
      "titleId": "Tanya Jawab Sejarah Konsili Buddhis (1–6)",
      "desc": "Risalah dokumentasi tanya jawab otentik para Arahat pada Konsili Agung Chaṭṭha Saṅgāyana.",
      "vaggasCount": 7,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "7 Kitab Konsili",
      "coverTag": "Sejarah Saṅgāyana",
      "sections": [
        {
          "id": "anya-puvi-dn",
          "number": 1,
          "titlePali": "Dīghanikāya (pu-vi)",
          "titleId": "Naskah Dīghanikāya (pu-vi)",
          "verses": "Bagian 1"
        },
        {
          "id": "anya-puvi-mn",
          "number": 2,
          "titlePali": "Majjhimanikāya (pu-vi)",
          "titleId": "Naskah Majjhimanikāya (pu-vi)",
          "verses": "Bagian 2"
        },
        {
          "id": "anya-puvi-sn",
          "number": 3,
          "titlePali": "Saṃyuttanikāya (pu-vi)",
          "titleId": "Naskah Saṃyuttanikāya (pu-vi)",
          "verses": "Bagian 3"
        },
        {
          "id": "anya-puvi-an",
          "number": 4,
          "titlePali": "Aṅguttaranikāya (pu-vi)",
          "titleId": "Naskah Aṅguttaranikāya (pu-vi)",
          "verses": "Bagian 4"
        },
        {
          "id": "anya-puvi-vp",
          "number": 5,
          "titlePali": "Vinayapiṭaka (pu-vi)",
          "titleId": "Naskah Vinayapiṭaka (pu-vi)",
          "verses": "Bagian 5"
        },
        {
          "id": "anya-puvi-ap",
          "number": 6,
          "titlePali": "Abhidhammapiṭaka (pu-vi)",
          "titleId": "Naskah Abhidhammapiṭaka (pu-vi)",
          "verses": "Bagian 6"
        },
        {
          "id": "anya-puvi-atta",
          "number": 7,
          "titlePali": "Aṭṭhakathā (pu-vi)",
          "titleId": "Naskah Aṭṭhakathā (pu-vi)",
          "verses": "Bagian 7"
        }
      ]
    },
    {
      "id": "anya-vamsa",
      "uid": "anya-culaganthavamsa",
      "nikaya": "Ṭīkā & Añña (Klasik)",
      "titlePali": "Vaṃsa-gantha-saṅgaho",
      "titleId": "Kronik Sejarah Buddhis (Mahāvaṃsa & Dīpavaṃsa)",
      "desc": "Naskah historiografi klasik penyebaran ajaran Buddha dari India ke Sri Lanka dan dunia.",
      "vaggasCount": 3,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "3 Kitab Kronik",
      "coverTag": "Kronik Sejarah",
      "sections": [
        {
          "id": "anya-culaganthavamsa",
          "number": 1,
          "titlePali": "Cūḷaganthavaṃsa",
          "titleId": "Naskah Cūḷaganthavaṃsa",
          "verses": "Bagian 1"
        },
        {
          "id": "anya-mahavamsa",
          "number": 2,
          "titlePali": "Mahāvaṃsa",
          "titleId": "Naskah Mahāvaṃsa",
          "verses": "Bagian 2"
        },
        {
          "id": "anya-sasanavamsa",
          "number": 3,
          "titlePali": "Sāsanavaṃsa",
          "titleId": "Naskah Sāsanavaṃsa",
          "verses": "Bagian 3"
        }
      ]
    },
    {
      "id": "anya-ledi",
      "uid": "anya-niruttidipani",
      "nikaya": "Añña (Klasik)",
      "titlePali": "Leḍī Sayāḍo Gantha-saṅgaho",
      "titleId": "Karya Agung Risalah Yang Mulia Ledi Sayadaw",
      "desc": "Risalah pemaparan mendalam Abhidhamma dan tata bahasa oleh Mahathera terkemuka Myanmar.",
      "vaggasCount": 4,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "4 Kitab",
      "coverTag": "Karya Sayadaw",
      "sections": [
        {
          "id": "anya-niruttidipani",
          "number": 1,
          "titlePali": "Niruttidīpanī",
          "titleId": "Naskah Niruttidīpanī",
          "verses": "Bagian 1"
        },
        {
          "id": "anya-paramatthadipani-sangahamahatikapatha",
          "number": 2,
          "titlePali": "Paramatthadīpanī saṅgahamahāṭīkāpāṭha",
          "titleId": "Naskah Paramatthadīpanī saṅgahamahāṭīkāpāṭha",
          "verses": "Bagian 2"
        },
        {
          "id": "anya-anudipanipatha",
          "number": 3,
          "titlePali": "Anudīpanīpāṭha",
          "titleId": "Naskah Anudīpanīpāṭha",
          "verses": "Bagian 3"
        },
        {
          "id": "anya-patthanuddesa-dipanipatha",
          "number": 4,
          "titlePali": "Paṭṭhānuddesa dīpanīpāṭha",
          "titleId": "Naskah Paṭṭhānuddesa dīpanīpāṭha",
          "verses": "Bagian 4"
        }
      ]
    },
    {
      "id": "anya-byakarana",
      "uid": "anya-kaccayanabyakaranam",
      "nikaya": "Añña (Klasik)",
      "titlePali": "Byākaraṇa Gantha-saṅgaho",
      "titleId": "Kitab Tata Bahasa Baku Tradisi Pāḷi",
      "desc": "Koleksi risalah komprehensif tata bahasa Pāḷi: Kaccāyana, Moggallāna, dan Saddanīti.",
      "vaggasCount": 13,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "13 Kitab",
      "coverTag": "Tata Bahasa Pāḷi",
      "sections": [
        {
          "id": "anya-kaccayanabyakaranam",
          "number": 1,
          "titlePali": "Kaccāyanabyākaraṇaṃ",
          "titleId": "Naskah Kaccāyanabyākaraṇaṃ",
          "verses": "Bagian 1"
        },
        {
          "id": "anya-moggallanabyakaranam",
          "number": 2,
          "titlePali": "Moggallānabyākaraṇaṃ",
          "titleId": "Naskah Moggallānabyākaraṇaṃ",
          "verses": "Bagian 2"
        },
        {
          "id": "anya-saddaniti-padamala",
          "number": 3,
          "titlePali": "Saddanītippakaraṇaṃ (padamālā)",
          "titleId": "Naskah Saddanītippakaraṇaṃ (padamālā)",
          "verses": "Bagian 3"
        },
        {
          "id": "anya-saddaniti-dhatumala",
          "number": 4,
          "titlePali": "Saddanītippakaraṇaṃ (dhātumālā)",
          "titleId": "Naskah Saddanītippakaraṇaṃ (dhātumālā)",
          "verses": "Bagian 4"
        },
        {
          "id": "anya-padarupasiddhi",
          "number": 5,
          "titlePali": "Padarūpasiddhi",
          "titleId": "Naskah Padarūpasiddhi",
          "verses": "Bagian 5"
        },
        {
          "id": "anya-moggallanapancika",
          "number": 6,
          "titlePali": "Moggallānapañcikā",
          "titleId": "Naskah Moggallānapañcikā",
          "verses": "Bagian 6"
        },
        {
          "id": "anya-payogasiddhipatha",
          "number": 7,
          "titlePali": "Payogasiddhipāṭha",
          "titleId": "Naskah Payogasiddhipāṭha",
          "verses": "Bagian 7"
        },
        {
          "id": "anya-vuttodayapatha",
          "number": 8,
          "titlePali": "Vuttodayapāṭha",
          "titleId": "Naskah Vuttodayapāṭha",
          "verses": "Bagian 8"
        },
        {
          "id": "anya-abhidhanappadipikapatha",
          "number": 9,
          "titlePali": "Abhidhānappadīpikāpāṭha",
          "titleId": "Naskah Abhidhānappadīpikāpāṭha",
          "verses": "Bagian 9"
        },
        {
          "id": "anya-abhidhanappadipikatika",
          "number": 10,
          "titlePali": "Abhidhānappadīpikāṭīkā",
          "titleId": "Naskah Abhidhānappadīpikāṭīkā",
          "verses": "Bagian 10"
        },
        {
          "id": "anya-subodhalankarapatha",
          "number": 11,
          "titlePali": "Subodhālaṅkārapāṭha",
          "titleId": "Naskah Subodhālaṅkārapāṭha",
          "verses": "Bagian 11"
        },
        {
          "id": "anya-subodhalankaratika",
          "number": 12,
          "titlePali": "Subodhālaṅkāraṭīkā",
          "titleId": "Naskah Subodhālaṅkāraṭīkā",
          "verses": "Bagian 12"
        },
        {
          "id": "anya-balavatara-ganthipadatthavinicchayasara",
          "number": 13,
          "titlePali": "Bālāvatāra gaṇṭhipadatthavinicchayasāra",
          "titleId": "Naskah Bālāvatāra gaṇṭhipadatthavinicchayasāra",
          "verses": "Bagian 13"
        }
      ]
    },
    {
      "id": "anya-niti",
      "uid": "anya-lokaniti",
      "nikaya": "Añña (Klasik)",
      "titlePali": "Nīti-gantha-saṅgaho",
      "titleId": "Sastra Moral, Etika, dan Aforisma Kebijaksanaan",
      "desc": "Kumpulan sajak moral dan kearifan hidup klasik Buddhis: Lokanīti, Dhammanīti, dll.",
      "vaggasCount": 10,
      "isAvailableLocally": true,
      "hasFullIndo": true,
      "badge": "10 Kitab",
      "coverTag": "Sastra Etika Moral",
      "sections": [
        {
          "id": "anya-lokaniti",
          "number": 1,
          "titlePali": "Lokanīti",
          "titleId": "Naskah Lokanīti",
          "verses": "Bagian 1"
        },
        {
          "id": "anya-suttantaniti",
          "number": 2,
          "titlePali": "Suttantanīti",
          "titleId": "Naskah Suttantanīti",
          "verses": "Bagian 2"
        },
        {
          "id": "anya-surassatiniti",
          "number": 3,
          "titlePali": "Sūrassatinīti",
          "titleId": "Naskah Sūrassatinīti",
          "verses": "Bagian 3"
        },
        {
          "id": "anya-maharahaniti",
          "number": 4,
          "titlePali": "Mahārahanīti",
          "titleId": "Naskah Mahārahanīti",
          "verses": "Bagian 4"
        },
        {
          "id": "anya-dhammaniti",
          "number": 5,
          "titlePali": "Dhammanīti",
          "titleId": "Naskah Dhammanīti",
          "verses": "Bagian 5"
        },
        {
          "id": "anya-kavidappananiti",
          "number": 6,
          "titlePali": "Kavidappaṇanīti",
          "titleId": "Naskah Kavidappaṇanīti",
          "verses": "Bagian 6"
        },
        {
          "id": "anya-nitimanjari",
          "number": 7,
          "titlePali": "Nītimañjarī",
          "titleId": "Naskah Nītimañjarī",
          "verses": "Bagian 7"
        },
        {
          "id": "anya-naradakkhadipani",
          "number": 8,
          "titlePali": "Naradakkhadīpanī",
          "titleId": "Naskah Naradakkhadīpanī",
          "verses": "Bagian 8"
        },
        {
          "id": "anya-caturarakkhadipani",
          "number": 9,
          "titlePali": "Caturārakkhadīpanī",
          "titleId": "Naskah Caturārakkhadīpanī",
          "verses": "Bagian 9"
        },
        {
          "id": "anya-canakyaniti",
          "number": 10,
          "titlePali": "Cāṇakyanīti",
          "titleId": "Naskah Cāṇakyanīti",
          "verses": "Bagian 10"
        }
      ]
    }
  ]
};

export const POPULAR_RECOMMENDED_TEXTS = [
  {
    "pitakaId": "sutta",
    "bookId": "kn-dhp",
    "chapterId": "dhp-v1",
    "title": "Dhammapada: Yamakavagga",
    "subtitle": "Bait 1–20 (Bait Berpasangan: Kekuatan Pikiran & Kebajikan)",
    "tag": "Teks Inti",
    "badge": "Offline Tersedia",
    "color": "amber"
  },
  {
    "pitakaId": "abhidhamma",
    "bookId": "abh-dhs",
    "chapterId": "abh-dhs-matika",
    "title": "Dhammasaṅgaṇī: Mātikā",
    "subtitle": "22 Triad (Tikamātikā) Fondasi Realitas Batin Abhidhamma",
    "tag": "Matriks Induk",
    "badge": "Offline Tersedia",
    "color": "emerald"
  },
  {
    "pitakaId": "abhidhamma",
    "bookId": "abh-pat",
    "chapterId": "abh-pat-paccaya",
    "title": "Paṭṭhāna: 24 Paccaya",
    "subtitle": "Puncak Mahāpakaraṇa: 24 Relasi Pengkondisian Alam Semesta",
    "tag": "Mahāpakaraṇa",
    "badge": "Offline Tersedia",
    "color": "purple"
  },
  {
    "pitakaId": "abhidhamma",
    "bookId": "abh-vbh",
    "chapterId": "abh-vbh-khandha",
    "title": "Vibhaṅga: Khandhavibhaṅgo",
    "subtitle": "Analisis Pembeda 5 Agregat Pembentuk Kehidupan",
    "tag": "Analisis Pembeda",
    "badge": "Offline Tersedia",
    "color": "blue"
  },
  {
    "pitakaId": "sutta",
    "bookId": "kn-paritta",
    "chapterId": "paritta-manggala",
    "title": "Maṅgala Sutta",
    "subtitle": "38 Berkah Hidup Tertinggi dalam Tradisi Kebaktian",
    "tag": "Paritta Utama",
    "badge": "Offline Tersedia",
    "color": "amber"
  },
  {
    "pitakaId": "sutta",
    "bookId": "kn-paritta",
    "chapterId": "paritta-ratana",
    "title": "Ratana Sutta",
    "subtitle": "Kemuliaan Tiga Permata untuk Perlindungan Segala Makhluk",
    "tag": "Perlindungan",
    "badge": "Offline Tersedia",
    "color": "emerald"
  },
  {
    "pitakaId": "sutta",
    "bookId": "kn-paritta",
    "chapterId": "paritta-metta",
    "title": "Karaṇīya Mettā Sutta",
    "subtitle": "Pancaran Cinta Kasih Universal Tak Berhingga",
    "tag": "Kasih Sayang",
    "badge": "Offline Tersedia",
    "color": "red"
  },
  {
    "pitakaId": "sutta",
    "bookId": "kn-paritta",
    "chapterId": "sutta-dhammacakka",
    "title": "Dhammacakkappavattana Sutta",
    "subtitle": "Khotbah Pertama: Pemutaran Roda Dhamma & 4 Kesunyataan Mulia",
    "tag": "Khotbah Pertama",
    "badge": "Offline Tersedia",
    "color": "blue"
  }
];
