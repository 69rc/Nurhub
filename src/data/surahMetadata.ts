/**
 * Complete metadata for all 114 Surahs of the Quran
 * This file contains basic information about each surah
 * The actual ayah data is fetched from API or cached
 */

export interface SurahMetadata {
  number: number;
  name: string;
  arabicName: string;
  englishName: string;
  englishNameTranslation: string;
  revelationType: 'Meccan' | 'Medinan';
  numberOfAyahs: number;
}

export const ALL_SURAHS: SurahMetadata[] = [
  { number: 1, name: 'Al-Fatihah', arabicName: 'الفاتحة', englishName: 'The Opening', englishNameTranslation: 'The Opener', revelationType: 'Meccan', numberOfAyahs: 7 },
  { number: 2, name: 'Al-Baqarah', arabicName: 'البقرة', englishName: 'The Cow', englishNameTranslation: 'The Cow', revelationType: 'Medinan', numberOfAyahs: 286 },
  { number: 3, name: 'Ali \'Imran', arabicName: 'آل عمران', englishName: 'Family of Imran', englishNameTranslation: 'The Family of Imran', revelationType: 'Medinan', numberOfAyahs: 200 },
  { number: 4, name: 'An-Nisa', arabicName: 'النساء', englishName: 'The Women', englishNameTranslation: 'The Women', revelationType: 'Medinan', numberOfAyahs: 176 },
  { number: 5, name: 'Al-Ma\'idah', arabicName: 'المائدة', englishName: 'The Table Spread', englishNameTranslation: 'The Table', revelationType: 'Medinan', numberOfAyahs: 120 },
  { number: 6, name: 'Al-An\'am', arabicName: 'الأنعام', englishName: 'The Cattle', englishNameTranslation: 'The Cattle', revelationType: 'Meccan', numberOfAyahs: 165 },
  { number: 7, name: 'Al-A\'raf', arabicName: 'الأعراف', englishName: 'The Heights', englishNameTranslation: 'The Heights', revelationType: 'Meccan', numberOfAyahs: 206 },
  { number: 8, name: 'Al-Anfal', arabicName: 'الأنفال', englishName: 'The Spoils of War', englishNameTranslation: 'The Spoils of War', revelationType: 'Medinan', numberOfAyahs: 75 },
  { number: 9, name: 'At-Tawbah', arabicName: 'التوبة', englishName: 'The Repentance', englishNameTranslation: 'The Repentance', revelationType: 'Medinan', numberOfAyahs: 129 },
  { number: 10, name: 'Yunus', arabicName: 'يونس', englishName: 'Jonah', englishNameTranslation: 'Jonah', revelationType: 'Meccan', numberOfAyahs: 109 },
  { number: 11, name: 'Hud', arabicName: 'هود', englishName: 'Hud', englishNameTranslation: 'Hud', revelationType: 'Meccan', numberOfAyahs: 123 },
  { number: 12, name: 'Yusuf', arabicName: 'يوسف', englishName: 'Joseph', englishNameTranslation: 'Joseph', revelationType: 'Meccan', numberOfAyahs: 111 },
  { number: 13, name: 'Ar-Ra\'d', arabicName: 'الرعد', englishName: 'The Thunder', englishNameTranslation: 'The Thunder', revelationType: 'Medinan', numberOfAyahs: 43 },
  { number: 14, name: 'Ibrahim', arabicName: 'ابراهيم', englishName: 'Abraham', englishNameTranslation: 'Abraham', revelationType: 'Meccan', numberOfAyahs: 52 },
  { number: 15, name: 'Al-Hijr', arabicName: 'الحجر', englishName: 'The Rocky Tract', englishNameTranslation: 'The Rocky Tract', revelationType: 'Meccan', numberOfAyahs: 99 },
  { number: 16, name: 'An-Nahl', arabicName: 'النحل', englishName: 'The Bee', englishNameTranslation: 'The Bee', revelationType: 'Meccan', numberOfAyahs: 128 },
  { number: 17, name: 'Al-Isra', arabicName: 'الإسراء', englishName: 'The Night Journey', englishNameTranslation: 'The Night Journey', revelationType: 'Meccan', numberOfAyahs: 111 },
  { number: 18, name: 'Al-Kahf', arabicName: 'الكهف', englishName: 'The Cave', englishNameTranslation: 'The Cave', revelationType: 'Meccan', numberOfAyahs: 110 },
  { number: 19, name: 'Maryam', arabicName: 'مريم', englishName: 'Mary', englishNameTranslation: 'Mary', revelationType: 'Meccan', numberOfAyahs: 98 },
  { number: 20, name: 'Ta-Ha', arabicName: 'طه', englishName: 'Ta-Ha', englishNameTranslation: 'Ta-Ha', revelationType: 'Meccan', numberOfAyahs: 135 },
  { number: 21, name: 'Al-Anbya', arabicName: 'الأنبياء', englishName: 'The Prophets', englishNameTranslation: 'The Prophets', revelationType: 'Meccan', numberOfAyahs: 112 },
  { number: 22, name: 'Al-Hajj', arabicName: 'الحج', englishName: 'The Pilgrimage', englishNameTranslation: 'The Pilgrimage', revelationType: 'Medinan', numberOfAyahs: 78 },
  { number: 23, name: 'Al-Mu\'minun', arabicName: 'المؤمنون', englishName: 'The Believers', englishNameTranslation: 'The Believers', revelationType: 'Meccan', numberOfAyahs: 118 },
  { number: 24, name: 'An-Nur', arabicName: 'النور', englishName: 'The Light', englishNameTranslation: 'The Light', revelationType: 'Medinan', numberOfAyahs: 64 },
  { number: 25, name: 'Al-Furqan', arabicName: 'الفرقان', englishName: 'The Criterion', englishNameTranslation: 'The Criterion', revelationType: 'Meccan', numberOfAyahs: 77 },
  { number: 26, name: 'Ash-Shu\'ara', arabicName: 'الشعراء', englishName: 'The Poets', englishNameTranslation: 'The Poets', revelationType: 'Meccan', numberOfAyahs: 227 },
  { number: 27, name: 'An-Naml', arabicName: 'النمل', englishName: 'The Ant', englishNameTranslation: 'The Ant', revelationType: 'Meccan', numberOfAyahs: 93 },
  { number: 28, name: 'Al-Qasas', arabicName: 'القصص', englishName: 'The Stories', englishNameTranslation: 'The Stories', revelationType: 'Meccan', numberOfAyahs: 88 },
  { number: 29, name: 'Al-\'Ankabut', arabicName: 'العنكبوت', englishName: 'The Spider', englishNameTranslation: 'The Spider', revelationType: 'Meccan', numberOfAyahs: 69 },
  { number: 30, name: 'Ar-Rum', arabicName: 'الروم', englishName: 'The Romans', englishNameTranslation: 'The Romans', revelationType: 'Meccan', numberOfAyahs: 60 },
  { number: 31, name: 'Luqman', arabicName: 'لقمان', englishName: 'Luqman', englishNameTranslation: 'Luqman', revelationType: 'Meccan', numberOfAyahs: 34 },
  { number: 32, name: 'As-Sajdah', arabicName: 'السجدة', englishName: 'The Prostration', englishNameTranslation: 'The Prostration', revelationType: 'Meccan', numberOfAyahs: 30 },
  { number: 33, name: 'Al-Ahzab', arabicName: 'الأحزاب', englishName: 'The Combined Forces', englishNameTranslation: 'The Clans', revelationType: 'Medinan', numberOfAyahs: 73 },
  { number: 34, name: 'Saba', arabicName: 'سبإ', englishName: 'Sheba', englishNameTranslation: 'Sheba', revelationType: 'Meccan', numberOfAyahs: 54 },
  { number: 35, name: 'Fatir', arabicName: 'فاطر', englishName: 'Originator', englishNameTranslation: 'The Originator', revelationType: 'Meccan', numberOfAyahs: 45 },
  { number: 36, name: 'Ya-Sin', arabicName: 'يس', englishName: 'Ya Sin', englishNameTranslation: 'Ya-Sin', revelationType: 'Meccan', numberOfAyahs: 83 },
  { number: 37, name: 'As-Saffat', arabicName: 'الصافات', englishName: 'Those who set the Ranks', englishNameTranslation: 'Those Ranges in Ranks', revelationType: 'Meccan', numberOfAyahs: 182 },
  { number: 38, name: 'Sad', arabicName: 'ص', englishName: 'The Letter "Saad"', englishNameTranslation: 'Sad', revelationType: 'Meccan', numberOfAyahs: 88 },
  { number: 39, name: 'Az-Zumar', arabicName: 'الزمر', englishName: 'The Troops', englishNameTranslation: 'The Groups', revelationType: 'Meccan', numberOfAyahs: 75 },
  { number: 40, name: 'Ghafir', arabicName: 'غافر', englishName: 'The Forgiver', englishNameTranslation: 'The Forgiver', revelationType: 'Meccan', numberOfAyahs: 85 },
  { number: 41, name: 'Fussilat', arabicName: 'فصلت', englishName: 'Explained in Detail', englishNameTranslation: 'Explained in Detail', revelationType: 'Meccan', numberOfAyahs: 54 },
  { number: 42, name: 'Ash-Shuraa', arabicName: 'الشورى', englishName: 'The Consultation', englishNameTranslation: 'The Consultation', revelationType: 'Meccan', numberOfAyahs: 53 },
  { number: 43, name: 'Az-Zukhruf', arabicName: 'الزخرف', englishName: 'The Ornaments of Gold', englishNameTranslation: 'The Gold Adornments', revelationType: 'Meccan', numberOfAyahs: 89 },
  { number: 44, name: 'Ad-Dukhan', arabicName: 'الدخان', englishName: 'The Smoke', englishNameTranslation: 'The Smoke', revelationType: 'Meccan', numberOfAyahs: 59 },
  { number: 45, name: 'Al-Jathiyah', arabicName: 'الجاثية', englishName: 'The Crouching', englishNameTranslation: 'The Kneeling', revelationType: 'Meccan', numberOfAyahs: 37 },
  { number: 46, name: 'Al-Ahqaf', arabicName: 'الأحقاف', englishName: 'The Wind-Curved Sandhills', englishNameTranslation: 'The Curved Sand-hills', revelationType: 'Meccan', numberOfAyahs: 35 },
  { number: 47, name: 'Muhammad', arabicName: 'محمد', englishName: 'Muhammad', englishNameTranslation: 'Muhammad', revelationType: 'Medinan', numberOfAyahs: 38 },
  { number: 48, name: 'Al-Fath', arabicName: 'الفتح', englishName: 'The Victory', englishNameTranslation: 'The Victory', revelationType: 'Medinan', numberOfAyahs: 29 },
  { number: 49, name: 'Al-Hujurat', arabicName: 'الحجرات', englishName: 'The Rooms', englishNameTranslation: 'The Dwellings', revelationType: 'Medinan', numberOfAyahs: 18 },
  { number: 50, name: 'Qaf', arabicName: 'ق', englishName: 'The Letter "Qaf"', englishNameTranslation: 'Qaf', revelationType: 'Meccan', numberOfAyahs: 45 },
  { number: 51, name: 'Adh-Dhariyat', arabicName: 'الذاريات', englishName: 'The Winnowing Winds', englishNameTranslation: 'The Wind that Scatter', revelationType: 'Meccan', numberOfAyahs: 60 },
  { number: 52, name: 'At-Tur', arabicName: 'الطور', englishName: 'The Mount', englishNameTranslation: 'The Mount', revelationType: 'Meccan', numberOfAyahs: 49 },
  { number: 53, name: 'An-Najm', arabicName: 'النجم', englishName: 'The Star', englishNameTranslation: 'The Star', revelationType: 'Meccan', numberOfAyahs: 62 },
  { number: 54, name: 'Al-Qamar', arabicName: 'القمر', englishName: 'The Moon', englishNameTranslation: 'The Moon', revelationType: 'Meccan', numberOfAyahs: 55 },
  { number: 55, name: 'Ar-Rahman', arabicName: 'الرحمن', englishName: 'The Beneficent', englishNameTranslation: 'The Most Gracious', revelationType: 'Medinan', numberOfAyahs: 78 },
  { number: 56, name: 'Al-Waqi\'ah', arabicName: 'الواقعة', englishName: 'The Inevitable', englishNameTranslation: 'The Event', revelationType: 'Meccan', numberOfAyahs: 96 },
  { number: 57, name: 'Al-Hadid', arabicName: 'الحديد', englishName: 'The Iron', englishNameTranslation: 'The Iron', revelationType: 'Medinan', numberOfAyahs: 29 },
  { number: 58, name: 'Al-Mujadila', arabicName: 'المجادلة', englishName: 'The Pleading Woman', englishNameTranslation: 'The Pleading', revelationType: 'Medinan', numberOfAyahs: 22 },
  { number: 59, name: 'Al-Hashr', arabicName: 'الحشر', englishName: 'The Exile', englishNameTranslation: 'The Gathering', revelationType: 'Medinan', numberOfAyahs: 24 },
  { number: 60, name: 'Al-Mumtahanah', arabicName: 'الممتحنة', englishName: 'She that is to be examined', englishNameTranslation: 'The Examined One', revelationType: 'Medinan', numberOfAyahs: 13 },
  { number: 61, name: 'As-Saf', arabicName: 'الصف', englishName: 'The Ranks', englishNameTranslation: 'The Row', revelationType: 'Medinan', numberOfAyahs: 14 },
  { number: 62, name: 'Al-Jumu\'ah', arabicName: 'الجمعة', englishName: 'The Congregation, Friday', englishNameTranslation: 'Friday', revelationType: 'Medinan', numberOfAyahs: 11 },
  { number: 63, name: 'Al-Munafiqun', arabicName: 'المنافقون', englishName: 'The Hypocrites', englishNameTranslation: 'The Hypocrites', revelationType: 'Medinan', numberOfAyahs: 11 },
  { number: 64, name: 'At-Taghabun', arabicName: 'التغابن', englishName: 'The Mutual Disillusion', englishNameTranslation: 'The Mutual Loss & Gain', revelationType: 'Medinan', numberOfAyahs: 18 },
  { number: 65, name: 'At-Talaq', arabicName: 'الطلاق', englishName: 'The Divorce', englishNameTranslation: 'The Divorce', revelationType: 'Medinan', numberOfAyahs: 12 },
  { number: 66, name: 'At-Tahrim', arabicName: 'التحريم', englishName: 'The Prohibition', englishNameTranslation: 'The Prohibition', revelationType: 'Medinan', numberOfAyahs: 12 },
  { number: 67, name: 'Al-Mulk', arabicName: 'الملك', englishName: 'The Sovereignty', englishNameTranslation: 'The Kingdom', revelationType: 'Meccan', numberOfAyahs: 30 },
  { number: 68, name: 'Al-Qalam', arabicName: 'القلم', englishName: 'The Pen', englishNameTranslation: 'The Pen', revelationType: 'Meccan', numberOfAyahs: 52 },
  { number: 69, name: 'Al-Haqqah', arabicName: 'الحاقة', englishName: 'The Reality', englishNameTranslation: 'The Inevitable', revelationType: 'Meccan', numberOfAyahs: 52 },
  { number: 70, name: 'Al-Ma\'arij', arabicName: 'المعارج', englishName: 'The Ascending Stairways', englishNameTranslation: 'The Ways of Ascent', revelationType: 'Meccan', numberOfAyahs: 44 },
  { number: 71, name: 'Nuh', arabicName: 'نوح', englishName: 'Noah', englishNameTranslation: 'Noah', revelationType: 'Meccan', numberOfAyahs: 28 },
  { number: 72, name: 'Al-Jinn', arabicName: 'الجن', englishName: 'The Jinn', englishNameTranslation: 'The Jinn', revelationType: 'Meccan', numberOfAyahs: 28 },
  { number: 73, name: 'Al-Muzzammil', arabicName: 'المزمل', englishName: 'The Enshrouded One', englishNameTranslation: 'The Wrapped', revelationType: 'Meccan', numberOfAyahs: 20 },
  { number: 74, name: 'Al-Muddaththir', arabicName: 'المدثر', englishName: 'The Cloaked One', englishNameTranslation: 'The Cloaked', revelationType: 'Meccan', numberOfAyahs: 56 },
  { number: 75, name: 'Al-Qiyamah', arabicName: 'القيامة', englishName: 'The Resurrection', englishNameTranslation: 'The Resurrection', revelationType: 'Meccan', numberOfAyahs: 40 },
  { number: 76, name: 'Al-Insan', arabicName: 'الانسان', englishName: 'The Man', englishNameTranslation: 'The Human', revelationType: 'Medinan', numberOfAyahs: 31 },
  { number: 77, name: 'Al-Mursalat', arabicName: 'المرسلات', englishName: 'The Emissaries', englishNameTranslation: 'Those Sent Forth', revelationType: 'Meccan', numberOfAyahs: 50 },
  { number: 78, name: 'An-Naba', arabicName: 'النبإ', englishName: 'The Tidings', englishNameTranslation: 'The Great News', revelationType: 'Meccan', numberOfAyahs: 40 },
  { number: 79, name: 'An-Nazi\'at', arabicName: 'النازعات', englishName: 'Those who drag forth', englishNameTranslation: 'Those Who Pull Out', revelationType: 'Meccan', numberOfAyahs: 46 },
  { number: 80, name: '\'Abasa', arabicName: 'عبس', englishName: 'He Frowned', englishNameTranslation: 'He Frowned', revelationType: 'Meccan', numberOfAyahs: 42 },
  { number: 81, name: 'At-Takwir', arabicName: 'التكوير', englishName: 'The Overthrowing', englishNameTranslation: 'The Overthrowing', revelationType: 'Meccan', numberOfAyahs: 29 },
  { number: 82, name: 'Al-Infitar', arabicName: 'الإنفطار', englishName: 'The Cleaving', englishNameTranslation: 'The Cleaving Asunder', revelationType: 'Meccan', numberOfAyahs: 19 },
  { number: 83, name: 'Al-Mutaffifin', arabicName: 'المطففين', englishName: 'The Defrauding', englishNameTranslation: 'Those Who Deal in Fraud', revelationType: 'Meccan', numberOfAyahs: 36 },
  { number: 84, name: 'Al-Inshiqaq', arabicName: 'الإنشقاق', englishName: 'The Sundering', englishNameTranslation: 'The Splitting Asunder', revelationType: 'Meccan', numberOfAyahs: 25 },
  { number: 85, name: 'Al-Buruj', arabicName: 'البروج', englishName: 'The Mansions of the Stars', englishNameTranslation: 'The Big Stars', revelationType: 'Meccan', numberOfAyahs: 22 },
  { number: 86, name: 'At-Tariq', arabicName: 'الطارق', englishName: 'The Nightcomer', englishNameTranslation: 'The Night-Comer', revelationType: 'Meccan', numberOfAyahs: 17 },
  { number: 87, name: 'Al-A\'la', arabicName: 'الأعلى', englishName: 'The Most High', englishNameTranslation: 'The Most High', revelationType: 'Meccan', numberOfAyahs: 19 },
  { number: 88, name: 'Al-Ghashiyah', arabicName: 'الغاشية', englishName: 'The Overwhelming', englishNameTranslation: 'The Overwhelming', revelationType: 'Meccan', numberOfAyahs: 26 },
  { number: 89, name: 'Al-Fajr', arabicName: 'الفجر', englishName: 'The Dawn', englishNameTranslation: 'The Dawn', revelationType: 'Meccan', numberOfAyahs: 30 },
  { number: 90, name: 'Al-Balad', arabicName: 'البلد', englishName: 'The City', englishNameTranslation: 'The City', revelationType: 'Meccan', numberOfAyahs: 20 },
  { number: 91, name: 'Ash-Shams', arabicName: 'الشمس', englishName: 'The Sun', englishNameTranslation: 'The Sun', revelationType: 'Meccan', numberOfAyahs: 15 },
  { number: 92, name: 'Al-Layl', arabicName: 'الليل', englishName: 'The Night', englishNameTranslation: 'The Night', revelationType: 'Meccan', numberOfAyahs: 21 },
  { number: 93, name: 'Ad-Duhaa', arabicName: 'الضحى', englishName: 'The Morning Hours', englishNameTranslation: 'The Forenoon', revelationType: 'Meccan', numberOfAyahs: 11 },
  { number: 94, name: 'Ash-Sharh', arabicName: 'الشرح', englishName: 'The Relief', englishNameTranslation: 'The Opening Forth', revelationType: 'Meccan', numberOfAyahs: 8 },
  { number: 95, name: 'At-Tin', arabicName: 'التين', englishName: 'The Fig', englishNameTranslation: 'The Fig', revelationType: 'Meccan', numberOfAyahs: 8 },
  { number: 96, name: 'Al-\'Alaq', arabicName: 'العلق', englishName: 'The Clot', englishNameTranslation: 'The Clinging Clot', revelationType: 'Meccan', numberOfAyahs: 19 },
  { number: 97, name: 'Al-Qadr', arabicName: 'القدر', englishName: 'The Power', englishNameTranslation: 'The Night of Decree', revelationType: 'Meccan', numberOfAyahs: 5 },
  { number: 98, name: 'Al-Bayyinah', arabicName: 'البينة', englishName: 'The Clear Proof', englishNameTranslation: 'The Clear Evidence', revelationType: 'Medinan', numberOfAyahs: 8 },
  { number: 99, name: 'Az-Zalzalah', arabicName: 'الزلزلة', englishName: 'The Earthquake', englishNameTranslation: 'The Earthquake', revelationType: 'Medinan', numberOfAyahs: 8 },
  { number: 100, name: 'Al-\'Adiyat', arabicName: 'العاديات', englishName: 'The Courser', englishNameTranslation: 'Those That Run', revelationType: 'Meccan', numberOfAyahs: 11 },
  { number: 101, name: 'Al-Qari\'ah', arabicName: 'القارعة', englishName: 'The Calamity', englishNameTranslation: 'The Striking Hour', revelationType: 'Meccan', numberOfAyahs: 11 },
  { number: 102, name: 'At-Takathur', arabicName: 'التكاثر', englishName: 'The Rivalry in world increase', englishNameTranslation: 'The Piling Up', revelationType: 'Meccan', numberOfAyahs: 8 },
  { number: 103, name: 'Al-\'Asr', arabicName: 'العصر', englishName: 'The Declining Day', englishNameTranslation: 'The Time', revelationType: 'Meccan', numberOfAyahs: 3 },
  { number: 104, name: 'Al-Humazah', arabicName: 'الهمزة', englishName: 'The Traducer', englishNameTranslation: 'The Slanderer', revelationType: 'Meccan', numberOfAyahs: 9 },
  { number: 105, name: 'Al-Fil', arabicName: 'الفيل', englishName: 'The Elephant', englishNameTranslation: 'The Elephant', revelationType: 'Meccan', numberOfAyahs: 5 },
  { number: 106, name: 'Quraysh', arabicName: 'قريش', englishName: 'Quraysh', englishNameTranslation: 'Quraish', revelationType: 'Meccan', numberOfAyahs: 4 },
  { number: 107, name: 'Al-Ma\'un', arabicName: 'الماعون', englishName: 'The Small kindnesses', englishNameTranslation: 'The Assistance', revelationType: 'Meccan', numberOfAyahs: 7 },
  { number: 108, name: 'Al-Kawthar', arabicName: 'الكوثر', englishName: 'The Abundance', englishNameTranslation: 'The Abundance', revelationType: 'Meccan', numberOfAyahs: 3 },
  { number: 109, name: 'Al-Kafirun', arabicName: 'الكافرون', englishName: 'The Disbelievers', englishNameTranslation: 'The Disbelievers', revelationType: 'Meccan', numberOfAyahs: 6 },
  { number: 110, name: 'An-Nasr', arabicName: 'النصر', englishName: 'The Divine Support', englishNameTranslation: 'The Help', revelationType: 'Medinan', numberOfAyahs: 3 },
  { number: 111, name: 'Al-Masad', arabicName: 'المسد', englishName: 'The Palm Fiber', englishNameTranslation: 'The Palm Fiber', revelationType: 'Meccan', numberOfAyahs: 5 },
  { number: 112, name: 'Al-Ikhlas', arabicName: 'الإخلاص', englishName: 'The Sincerity', englishNameTranslation: 'The Purity', revelationType: 'Meccan', numberOfAyahs: 4 },
  { number: 113, name: 'Al-Falaq', arabicName: 'الفلق', englishName: 'The Daybreak', englishNameTranslation: 'The Daybreak', revelationType: 'Meccan', numberOfAyahs: 5 },
  { number: 114, name: 'An-Nas', arabicName: 'الناس', englishName: 'Mankind', englishNameTranslation: 'Mankind', revelationType: 'Meccan', numberOfAyahs: 6 }
];

/**
 * Get surah metadata by number
 */
export function getSurahMetadata(surahNumber: number): SurahMetadata | undefined {
  return ALL_SURAHS.find(s => s.number === surahNumber);
}

/**
 * Get all surah names for selection
 */
export function getAllSurahNames(): Array<{
  number: number;
  name: string;
  arabicName: string;
  englishName: string;
  numberOfAyahs: number;
  revelationType: 'Meccan' | 'Medinan';
}> {
  return ALL_SURAHS.map(s => ({
    number: s.number,
    name: s.name,
    arabicName: s.arabicName,
    englishName: s.englishName,
    numberOfAyahs: s.numberOfAyahs,
    revelationType: s.revelationType
  }));
}

/**
 * Get Meccan surahs
 */
export function getMeccanSurahs(): SurahMetadata[] {
  return ALL_SURAHS.filter(s => s.revelationType === 'Meccan');
}

/**
 * Get Medinan surahs
 */
export function getMedinanSurahs(): SurahMetadata[] {
  return ALL_SURAHS.filter(s => s.revelationType === 'Medinan');
}

/**
 * Search surahs by name (English or Arabic)
 */
export function searchSurahs(query: string): SurahMetadata[] {
  const lowerQuery = query.toLowerCase();
  return ALL_SURAHS.filter(s => 
    s.name.toLowerCase().includes(lowerQuery) ||
    s.arabicName.includes(query) ||
    s.englishName.toLowerCase().includes(lowerQuery) ||
    s.number.toString() === query
  );
}

/**
 * Get total number of ayahs in the Quran
 */
export function getTotalAyahs(): number {
  return ALL_SURAHS.reduce((total, surah) => total + surah.numberOfAyahs, 0);
}

/**
 * Get statistics
 */
export function getQuranStatistics() {
  const meccanCount = getMeccanSurahs().length;
  const medinanCount = getMedinanSurahs().length;
  const totalAyahs = getTotalAyahs();
  
  return {
    totalSurahs: ALL_SURAHS.length,
    meccanSurahs: meccanCount,
    medinanSurahs: medinanCount,
    totalAyahs,
    longestSurah: ALL_SURAHS.reduce((max, s) => s.numberOfAyahs > max.numberOfAyahs ? s : max),
    shortestSurah: ALL_SURAHS.reduce((min, s) => s.numberOfAyahs < min.numberOfAyahs ? s : min)
  };
}
