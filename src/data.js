import document from './document.json';
export const title = 'PROFILE FELDA SUNGAI RETANG, JERANTUT, PAHANG, MALAYSIA';
export const pdfPath = 'document/profil-felda-sungai-retang-2026.pdf';
export const asset = path => `${import.meta.env.BASE_URL}${path}`;
export const chapters = [
  { id: 'profil', label: 'Profil rancangan', start: 1, end: 7 },
  { id: 'ladang', label: 'Operasi ladang', start: 8, end: 13 },
  { id: 'kemudahan', label: 'Keceriaan & kemudahan', start: 14, end: 35 },
  { id: 'komuniti', label: 'Kualiti komuniti', start: 36, end: 57 },
  { id: 'usahawan', label: 'Keusahawanan', start: 58, end: 66 },
  { id: 'kerohanian', label: 'Kerohanian & kewangan', start: 67, end: 76 },
];
const titles = [
 'Anugerah Kecemerlangan Rancangan FELDA 2026','Profil rancangan','Petugas FELDA Sungai Retang','Petugas FPMSB Sungai Retang','Maklumat asas rancangan','Maklumat peneroka','Maklumat ladang','Operasi ladang','Pencapaian hasil peneroka bersama FPM','Pencapaian hasil peneroka mandiri','Pencapaian hasil lot FELDA','Kebersihan ladang & laporan agronomi','Mekanisasi: jentera E-lasak','Keselesaan & keceriaan rancangan','Kawasan perumahan peneroka & petugas','Rumah En. Borahannudin bin Mahasan','Kawasan rumah petugas','Bangunan awam & pejabat rancangan','Masjid','Bangunan GPW','Bangunan JPKK & JKKR','Dewan Semai Bakti & gelanggang bola tampar','Sekolah menengah & sekolah rendah','Bangunan PDK & literasi','Pejabat FELDA','Keceriaan kawasan rancangan','Landskap jalan utama','Papan tanda petunjuk arah & landskap bahu jalan','Papan tanda jalan','Keceriaan papan tanda blok','Keceriaan papan tanda blok: galeri','Edible garden kawasan rumah peneroka','Pengurusan sampah','Penggunaan kawasan kosong: sayuran fertigasi','Penggunaan tenaga solar','Kualiti komuniti','Kecemerlangan pendidikan','Ikon generasi berjaya','Data generasi berjaya','Pusat Literasi Keluarga','Pusat Pemulihan Dalam Komuniti (PPDK)','Pelancongan & maklumat homestay','Homestay Maktok','Homestay D’Retang','Taman Falah Ukhwah','Program Kembara Muafakat FELDA Pahang','Aktiviti komuniti: kanak-kanak','Kembara Muafakat: konvoi motosikal','Aktiviti JKKR: klinik bergerak & ziarah kasih','Program Trip Terkukur 4.0','Gotong-royong perdana','Aktiviti GPW: gotong-royong','Aktiviti GPW: galeri','Jadual gotong-royong','Aktiviti JPKK: sumbangan & tadarus','Pemeriksaan kesihatan Skuad Maya FSR','Fun Walk Hari Malaysia','Maklumat usahawan 2026','Kawasan perniagaan','Aktiviti perniagaan','Perniagaan pembuatan kek & roti','Ternakan rusa PDK','Pusat Pengumpulan Hasil Pertanian FELDA','Penternakan ikan polytank','Pembekal industri pembinaan','Club Motor Cross Adventure','Kerohanian','Pentadbiran masjid: AJK 2024–2026','Sambutan Maulidur Rasul','Kelas al-Quran & ceramah perdana','Bacaan Yaasin: kecemerlangan UPKK, SPM & STPM','Program tadarus al-Quran','Marhaban & selawat wanita','Laporan kutipan waqaf FELDA','Perbelanjaan Tabung Keceriaan Kampung','Terima kasih: 4 Disember 2026'
];
const imageText = {
  7: 'Jumlah kawasan ladang 2,057.82 hektar; lot FELDA 105.29 hektar; FPMSB 596.63 hektar; urus sendiri 1,359.86 hektar.',
  34: 'Penggunaan kawasan kosong. Sayuran fertigasi: 26 orang pengusaha.',
  38: 'Ikon generasi berjaya: Dato’ Haji Ahmad Faizul bin Haji Ghazali Al-Hafiz; Prof. Mohd Hasmadi Ismail, Profesor Madya; Mr. Omar Mukhtar Hambaran. Biodata penuh dipaparkan dalam imej halaman asal.',
  47: 'Galeri aktiviti kanak-kanak dalam program komuniti.',
  48: 'Galeri konvoi motosikal Program Kembara Muafakat FELDA Pahang.',
  53: 'Galeri gotong-royong dan aktiviti badan GPW.',
  66: 'Wow Factor: Club Motor Cross Adventure.',
  68: 'Pentadbiran masjid. AJK masjid sesi 2024–2026.'
};
export const pages = document.map(p => ({...p, title: titles[p.number - 1], chapter: chapters.find(c => p.number >= c.start && p.number <= c.end).id, text: [p.text.trim(), imageText[p.number]].filter(Boolean).join('\n\n')}));
export const staff = [
 ['Muhammad Azrul bin Alias','Pengurus','1004444','03/06/2024'],
 ['Alif Fitri bin Azman','Penolong Pengurus','1005484','22/12/2025'],
 ['Mohd Afif bin Razali','Penyelia Ladang','1005039','16/08/2020'],
 ['Muhammad Ghazali bin Ngadiman','Penyelia Ladang','1005065','02/03/2025'],
 ['Siti Aziemah binti Ab Lah','Pembantu Pembangunan Masyarakat','1007588','01/04/2022'],
 ['Mohd Ruzaini bin Mohd Ruslan','Pembantu Tadbir','1008155','24/07/2025'],
 ['Mohd Aslam bin Ismail','Pembantu Am','1007900','15/01/2024'],
];
export const fpmStaff = [
 ['Ali Amran bin Hajar','Field Controller','2401666','25/08/2025'],
 ['Mohamad Fahmie Raimi bin Mohamad Nazim','Field Supervisor','2403812','15/05/2025'],
 ['Izzahziara binti Ismail','Kerani','2401625','02/01/2025'],
];
export const yields = {
 FPM: {
  2024: { target: [17.5,17.5,17.5,17.5], actual: [16.21,16.82,16.86,18.62], percent: [92.63,96.11,96.34,106.40] },
  2025: { target: [17.5,17.5,17.5,17.5], actual: [15.98,17.31,15.92,17.75], percent: [91.31,98.91,90.97,101.43] },
  2026: { target: [12.7,12.7,12.7,12.7], actual: [10.6,10.52,12.54,11.37], percent: [83.46,82.83,98.74,89.53] },
 },
 Mandiri: {
  2024: { target: [18,17.52,17.52,17.52], actual: [13.47,14.5,14.26,13.21], percent: [74.83,82.76,81.39,75.40] },
  2025: { target: [16.35,16.35,16.35,16.35], actual: [12.57,14.03,13.44,12.03], percent: [76.88,85.81,82.20,73.58] },
  2026: { target: [12.25,12.25,12.25,12.25], actual: [7.96,10.59,9.37,8.51], percent: [64.98,86.45,76.49,69.47] },
 },
 'Lot FELDA': {
  2024: { target: [18.5,18.5,18.5,18.5], actual: [10.76,12.13,11.82,11.28], percent: [58.16,65.57,63.89,60.97] },
  2025: { target: [16.5,16.5,16.5,16.5], actual: [16.55,17.59,15.54,15.48], percent: [100.30,106.61,94.18,93.82] },
  2026: { target: [12.35,12.35,12.35,12.35], actual: [13.02,13.22,12.59,12.46], percent: [105.43,107.04,101.94,100.89] },
 },
};
export const businesses = [['Perniagaan runcit',30],['Kedai makan',12],['Hasilan tepung dan kek',6],['Jahitan',10],['Ternakan',20],['Tanaman pertanian',26],['Pembekal pembinaan perindustrian',1],['Homestay',4]];
export const expenses = [['Mesin rumput kawasan awam',9000],['Tebang pokok dan meracun kawasan',12060],['Naik taraf landskap jalan utama',10000],['Memasang papan tanda jalan',14950],['Papan tanda petunjuk arah',12600]];
