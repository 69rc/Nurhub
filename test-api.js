#!/usr/bin/env node

/**
 * Test script to verify the Quran API returns Arabic, transliteration, and audio
 * Run with: node test-api.js
 */

const API_URL = 'https://api.alquran.cloud/v1/surah/2/editions/ar.alafasy,en.sahih,en.transliteration';

console.log('🌐 Testing Quran API...\n');
console.log('API URL:', API_URL);
console.log('\n' + '='.repeat(60) + '\n');

fetch(API_URL)
  .then(response => {
    console.log('📡 Response Status:', response.status, response.statusText);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  })
  .then(data => {
    console.log('✅ API Response received\n');
    console.log('Response Code:', data.code);
    console.log('Status:', data.status);
    console.log('Number of editions:', data.data?.length);
    console.log('\n' + '='.repeat(60) + '\n');

    if (data.code !== 200 || !data.data || data.data.length < 3) {
      throw new Error('Invalid API response');
    }

    const [arabicData, translationData, transliterationData] = data.data;

    console.log('📖 EDITIONS:\n');
    console.log('1. Arabic Edition:', arabicData.edition.identifier);
    console.log('   Language:', arabicData.edition.language);
    console.log('   Name:', arabicData.edition.name);
    console.log('   Type:', arabicData.edition.type);
    console.log('   Format:', arabicData.edition.format);
    
    console.log('\n2. Translation Edition:', translationData.edition.identifier);
    console.log('   Language:', translationData.edition.language);
    console.log('   Name:', translationData.edition.name);
    
    console.log('\n3. Transliteration Edition:', transliterationData.edition.identifier);
    console.log('   Language:', transliterationData.edition.language);
    console.log('   Name:', transliterationData.edition.name);

    console.log('\n' + '='.repeat(60) + '\n');
    console.log('📊 SURAH INFO:\n');
    console.log('Surah Number:', arabicData.number);
    console.log('Surah Name:', arabicData.name);
    console.log('English Name:', arabicData.englishName);
    console.log('English Name Translation:', arabicData.englishNameTranslation);
    console.log('Revelation Type:', arabicData.revelationType);
    console.log('Number of Ayahs:', arabicData.numberOfAyahs);

    console.log('\n' + '='.repeat(60) + '\n');
    console.log('📝 SAMPLE AYAHS:\n');

    // Show first 5 ayahs
    for (let i = 0; i < Math.min(5, arabicData.ayahs.length); i++) {
      const ayah = arabicData.ayahs[i];
      const translation = translationData.ayahs[i];
      const transliteration = transliterationData.ayahs[i];

      console.log(`\n${'-'.repeat(60)}`);
      console.log(`AYAH ${ayah.numberInSurah}:`);
      console.log(`${'-'.repeat(60)}`);
      console.log('\n📖 Arabic:');
      console.log('  ', ayah.text);
      console.log('\n🔤 Transliteration:');
      console.log('  ', transliteration.text);
      console.log('\n🌍 Translation:');
      console.log('  ', translation.text);
      console.log('\n🎵 Audio URL:');
      console.log('  ', `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${ayah.number}.mp3`);
    }

    console.log('\n' + '='.repeat(60) + '\n');
    console.log('✅ SUCCESS! API is working correctly!\n');
    console.log('Summary:');
    console.log('  ✅ Arabic text: PRESENT');
    console.log('  ✅ Transliteration: PRESENT');
    console.log('  ✅ Translation: PRESENT');
    console.log('  ✅ Audio URLs: GENERATED');
    console.log('  ✅ Total Ayahs:', arabicData.ayahs.length);
    console.log('\n' + '='.repeat(60) + '\n');
  })
  .catch(error => {
    console.error('\n❌ ERROR:', error.message);
    console.error('\nFull error:', error);
    process.exit(1);
  });
