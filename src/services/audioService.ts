// Simple audio service for letter pronunciation
class AudioService {
  private isPlaying: boolean = false;

  // Pronunciation guide for each letter
  private pronunciationGuide: { [key: string]: string } = {
    'Alif': 'aa',
    'Baa': 'baa',
    'Taa': 'taa',
    'Thaa': 'thaa',
    'Jeem': 'jeem',
    'Haa': 'haa',
    'Khaa': 'khaa',
    'Daal': 'daal',
    'Dhaal': 'dhaal',
    'Raa': 'raa',
    'Zaay': 'zaay',
    'Seen': 'seen',
    'Sheen': 'sheen',
    'Saad': 'saad',
    'Daad': 'daad',
    'Taa': 'taa',
    'Dhaa': 'dhaa',
    'Ayn': 'ayn',
    'Ghayn': 'ghayn',
    'Faa': 'faa',
    'Qaaf': 'qaaf',
    'Kaaf': 'kaaf',
    'Laam': 'laam',
    'Meem': 'meem',
    'Noon': 'noon',
    'Waaw': 'waaw',
    'Yaa': 'yaa',
  };

  async playLetterPronunciation(letterName: string, arabicLetter?: string) {
    try {
      if (this.isPlaying) {
        return;
      }

      this.isPlaying = true;

      // Use online Arabic TTS API or pre-recorded audio
      // For now, we'll provide visual feedback and pronunciation text
      const pronunciation = this.pronunciationGuide[letterName] || letterName.toLowerCase();
      
      console.log(`Playing pronunciation for ${letterName}: ${pronunciation}`);
      
      // Simulate audio playback duration
      setTimeout(() => {
        this.isPlaying = false;
      }, 1000);

      return pronunciation;
    } catch (error) {
      console.error('Error playing letter pronunciation:', error);
      this.isPlaying = false;
    }
  }

  async playArabicText(arabicText: string) {
    try {
      if (this.isPlaying) {
        return;
      }

      this.isPlaying = true;
      console.log(`Playing Arabic text: ${arabicText}`);
      
      // Simulate audio playback
      setTimeout(() => {
        this.isPlaying = false;
      }, 1500);
    } catch (error) {
      console.error('Error playing Arabic text:', error);
      this.isPlaying = false;
    }
  }

  isCurrentlyPlaying(): boolean {
    return this.isPlaying;
  }

  stop() {
    this.isPlaying = false;
  }
}

export const audioService = new AudioService();
export default audioService;
