import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { getAllHuruf, getHurufById, type HurufLetter } from '../data/hurufData';

interface HurufQuizScreenProps {
  onBack: () => void;
  darkMode?: boolean;
}

type QuizType = 'recognition' | 'pronunciation' | 'forms' | 'joining';
type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  letter?: HurufLetter;
};

export function HurufQuizScreen({ onBack, darkMode = false }: HurufQuizScreenProps) {
  const [quizType, setQuizType] = useState<QuizType>('recognition');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);

  const allLetters = getAllHuruf();

  const generateQuestions = (type: QuizType): QuizQuestion[] => {
    const shuffled = [...allLetters].sort(() => Math.random() - 0.5).slice(0, 10);
    
    switch (type) {
      case 'recognition':
        return shuffled.map(letter => {
          const wrongOptions = allLetters
            .filter(l => l.id !== letter.id)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3)
            .map(l => l.name);
          
          const options = [letter.name, ...wrongOptions].sort(() => Math.random() - 0.5);
          
          return {
            question: `What is the name of this letter?`,
            options,
            correctAnswer: options.indexOf(letter.name),
            explanation: `This is ${letter.name} (${letter.transliteration}), pronounced as "${letter.pronunciation}"`,
            letter
          };
        });

      case 'pronunciation':
        return shuffled.map(letter => {
          const wrongOptions = allLetters
            .filter(l => l.id !== letter.id)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3)
            .map(l => l.transliteration);
          
          const options = [letter.transliteration, ...wrongOptions].sort(() => Math.random() - 0.5);
          
          return {
            question: `What is the transliteration of ${letter.name}?`,
            options,
            correctAnswer: options.indexOf(letter.transliteration),
            explanation: `${letter.name} is transliterated as "${letter.transliteration}" and sounds like "${letter.pronunciation}"`,
            letter
          };
        });

      case 'forms':
        return shuffled.map(letter => {
          const formTypes = ['isolated', 'initial', 'medial', 'final'] as const;
          const randomForm = formTypes[Math.floor(Math.random() * formTypes.length)];
          const formValue = letter.forms[randomForm];
          
          const wrongOptions = allLetters
            .filter(l => l.id !== letter.id)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3)
            .map(l => l.forms[randomForm]);
          
          const options = [formValue, ...wrongOptions].sort(() => Math.random() - 0.5);
          
          return {
            question: `Which is the ${randomForm} form of ${letter.name}?`,
            options,
            correctAnswer: options.indexOf(formValue),
            explanation: `The ${randomForm} form of ${letter.name} is ${formValue}`,
            letter
          };
        });

      case 'joining':
        return shuffled.map(letter => {
          const options = [
            letter.joiningType === 'connector' ? 'Connects to next letter' : 'Does not connect',
            letter.joiningType === 'connector' ? 'Does not connect' : 'Connects to next letter'
          ];
          
          return {
            question: `Does ${letter.name} (${letter.arabic}) connect to the next letter?`,
            options,
            correctAnswer: 0,
            explanation: `${letter.name} ${letter.joiningType === 'connector' ? 'connects' : 'does not connect'} to the letter after it.`,
            letter
          };
        });

      default:
        return [];
    }
  };

  const startQuiz = (type: QuizType) => {
    setQuizType(type);
    setQuestions(generateQuestions(type));
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setQuizStarted(true);
  };

  const handleAnswer = (answerIndex: number) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(answerIndex);
    if (answerIndex === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setQuizStarted(false);
    setShowResult(false);
  };

  const containerStyle = [
    styles.container,
    darkMode ? styles.containerDark : styles.containerLight
  ];

  if (!quizStarted) {
    return (
      <View style={containerStyle}>
        {/* Header */}
        <View style={[styles.header, darkMode && styles.headerDark]}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Text style={styles.backIcon}>‹</Text>
            <Text style={[styles.backText, darkMode && styles.backTextDark]}>Back</Text>
          </TouchableOpacity>
          <Text style={[styles.headerTitle, darkMode && styles.headerTitleDark]}>
            Huruf Quiz
          </Text>
          <View style={styles.placeholder} />
        </View>

        <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
          <View style={[styles.welcomeCard, darkMode && styles.welcomeCardDark]}>
            <Text style={styles.welcomeIcon}>🎯</Text>
            <Text style={[styles.welcomeTitle, darkMode && styles.welcomeTitleDark]}>
              Test Your Knowledge!
            </Text>
            <Text style={[styles.welcomeText, darkMode && styles.welcomeTextDark]}>
              Choose a quiz type to test your understanding of Arabic letters
            </Text>
          </View>

          {/* Quiz Type Selection */}
          <TouchableOpacity
            style={[styles.quizTypeCard, darkMode && styles.quizTypeCardDark]}
            onPress={() => startQuiz('recognition')}
          >
            <Text style={styles.quizTypeIcon}>👁️</Text>
            <View style={styles.quizTypeInfo}>
              <Text style={[styles.quizTypeName, darkMode && styles.quizTypeNameDark]}>
                Letter Recognition
              </Text>
              <Text style={[styles.quizTypeDesc, darkMode && styles.quizTypeDescDark]}>
                Identify letters by their Arabic form
              </Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.quizTypeCard, darkMode && styles.quizTypeCardDark]}
            onPress={() => startQuiz('pronunciation')}
          >
            <Text style={styles.quizTypeIcon}>🗣️</Text>
            <View style={styles.quizTypeInfo}>
              <Text style={[styles.quizTypeName, darkMode && styles.quizTypeNameDark]}>
                Pronunciation Quiz
              </Text>
              <Text style={[styles.quizTypeDesc, darkMode && styles.quizTypeDescDark]}>
                Match letters with their sounds
              </Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.quizTypeCard, darkMode && styles.quizTypeCardDark]}
            onPress={() => startQuiz('forms')}
          >
            <Text style={styles.quizTypeIcon}>✍️</Text>
            <View style={styles.quizTypeInfo}>
              <Text style={[styles.quizTypeName, darkMode && styles.quizTypeNameDark]}>
                Letter Forms Quiz
              </Text>
              <Text style={[styles.quizTypeDesc, darkMode && styles.quizTypeDescDark]}>
                Identify different forms of letters
              </Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.quizTypeCard, darkMode && styles.quizTypeCardDark]}
            onPress={() => startQuiz('joining')}
          >
            <Text style={styles.quizTypeIcon}>🔗</Text>
            <View style={styles.quizTypeInfo}>
              <Text style={[styles.quizTypeName, darkMode && styles.quizTypeNameDark]}>
                Joining Rules Quiz
              </Text>
              <Text style={[styles.quizTypeDesc, darkMode && styles.quizTypeDescDark]}>
                Test your knowledge of letter connections
              </Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  if (showResult) {
    const percentage = Math.round((score / questions.length) * 100);
    const passed = percentage >= 70;

    return (
      <View style={containerStyle}>
        <View style={[styles.header, darkMode && styles.headerDark]}>
          <TouchableOpacity onPress={restartQuiz} style={styles.backButton}>
            <Text style={styles.backIcon}>‹</Text>
            <Text style={[styles.backText, darkMode && styles.backTextDark]}>Back</Text>
          </TouchableOpacity>
          <Text style={[styles.headerTitle, darkMode && styles.headerTitleDark]}>
            Quiz Results
          </Text>
          <View style={styles.placeholder} />
        </View>

        <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
          <View style={[styles.resultCard, darkMode && styles.resultCardDark]}>
            <Text style={styles.resultIcon}>{passed ? '🎉' : '📚'}</Text>
            <Text style={[styles.resultTitle, darkMode && styles.resultTitleDark]}>
              {passed ? 'Great Job!' : 'Keep Practicing!'}
            </Text>
            <Text style={[styles.scoreText, darkMode && styles.scoreTextDark]}>
              {score} / {questions.length}
            </Text>
            <Text style={[styles.percentageText, darkMode && styles.percentageTextDark]}>
              {percentage}%
            </Text>
            <Text style={[styles.resultMessage, darkMode && styles.resultMessageDark]}>
              {passed 
                ? 'Excellent! You have a good understanding of Arabic letters.'
                : 'Keep studying and try again. Practice makes perfect!'}
            </Text>
          </View>

          <TouchableOpacity
            style={[styles.actionButton, styles.retryButton]}
            onPress={() => startQuiz(quizType)}
          >
            <Text style={styles.actionButtonText}>Try Again</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.newQuizButton, darkMode && styles.newQuizButtonDark]}
            onPress={restartQuiz}
          >
            <Text style={[styles.actionButtonText, styles.newQuizButtonText]}>
              Choose Different Quiz
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  const question = questions[currentQuestion];

  return (
    <View style={containerStyle}>
      <View style={[styles.header, darkMode && styles.headerDark]}>
        <TouchableOpacity onPress={restartQuiz} style={styles.backButton}>
          <Text style={styles.backIcon}>‹</Text>
          <Text style={[styles.backText, darkMode && styles.backTextDark]}>Back</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, darkMode && styles.headerTitleDark]}>
          Question {currentQuestion + 1}/{questions.length}
        </Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        {/* Progress Bar */}
        <View style={[styles.progressBar, darkMode && styles.progressBarDark]}>
          <View 
            style={[
              styles.progressFill,
              { width: `${((currentQuestion + 1) / questions.length) * 100}%` }
            ]} 
          />
        </View>

        {/* Score */}
        <Text style={[styles.scoreDisplay, darkMode && styles.scoreDisplayDark]}>
          Score: {score}/{questions.length}
        </Text>

        {/* Question Card */}
        <View style={[styles.questionCard, darkMode && styles.questionCardDark]}>
          {question.letter && (
            <Text style={[styles.questionLetter, darkMode && styles.questionLetterDark]}>
              {question.letter.arabic}
            </Text>
          )}
          <Text style={[styles.questionText, darkMode && styles.questionTextDark]}>
            {question.question}
          </Text>
        </View>

        {/* Options */}
        {question.options.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.optionButton,
              selectedAnswer === index && (
                index === question.correctAnswer
                  ? styles.optionCorrect
                  : styles.optionWrong
              ),
              selectedAnswer !== null && index === question.correctAnswer && styles.optionCorrect,
              darkMode && styles.optionButtonDark
            ]}
            onPress={() => handleAnswer(index)}
            disabled={selectedAnswer !== null}
          >
            <Text style={[
              styles.optionText,
              selectedAnswer === index && styles.optionTextSelected,
              darkMode && styles.optionTextDark
            ]}>
              {option}
            </Text>
            {selectedAnswer !== null && index === question.correctAnswer && (
              <Text style={styles.checkmark}>✓</Text>
            )}
            {selectedAnswer === index && index !== question.correctAnswer && (
              <Text style={styles.crossmark}>✗</Text>
            )}
          </TouchableOpacity>
        ))}

        {/* Explanation */}
        {selectedAnswer !== null && (
          <View style={[styles.explanationCard, darkMode && styles.explanationCardDark]}>
            <Text style={styles.explanationIcon}>💡</Text>
            <Text style={[styles.explanationText, darkMode && styles.explanationTextDark]}>
              {question.explanation}
            </Text>
          </View>
        )}

        {/* Next Button */}
        {selectedAnswer !== null && (
          <TouchableOpacity
            style={[styles.nextButton, darkMode && styles.nextButtonDark]}
            onPress={nextQuestion}
          >
            <Text style={styles.nextButtonText}>
              {currentQuestion < questions.length - 1 ? 'Next Question' : 'See Results'}
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerLight: {
    backgroundColor: '#f9fafb',
  },
  containerDark: {
    backgroundColor: '#111827',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerDark: {
    borderBottomColor: '#374151',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 28,
    color: '#059669',
    marginRight: 4,
  },
  backText: {
    fontSize: 16,
    color: '#059669',
    fontWeight: '600',
  },
  backTextDark: {
    color: '#10b981',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  headerTitleDark: {
    color: '#f9fafb',
  },
  placeholder: {
    width: 60,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  welcomeCard: {
    backgroundColor: '#dbeafe',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    marginBottom: 24,
  },
  welcomeCardDark: {
    backgroundColor: '#1e3a8a',
  },
  welcomeIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 8,
  },
  welcomeTitleDark: {
    color: '#dbeafe',
  },
  welcomeText: {
    fontSize: 14,
    color: '#1e40af',
    textAlign: 'center',
  },
  welcomeTextDark: {
    color: '#bfdbfe',
  },
  quizTypeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  quizTypeCardDark: {
    backgroundColor: '#1f2937',
  },
  quizTypeIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  quizTypeInfo: {
    flex: 1,
  },
  quizTypeName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  quizTypeNameDark: {
    color: '#f9fafb',
  },
  quizTypeDesc: {
    fontSize: 13,
    color: '#6b7280',
  },
  quizTypeDescDark: {
    color: '#9ca3af',
  },
  arrow: {
    fontSize: 24,
    color: '#d1d5db',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 16,
  },
  progressBarDark: {
    backgroundColor: '#374151',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#059669',
  },
  scoreDisplay: {
    fontSize: 16,
    fontWeight: '600',
    color: '#059669',
    textAlign: 'center',
    marginBottom: 20,
  },
  scoreDisplayDark: {
    color: '#10b981',
  },
  questionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    alignItems: 'center',
  },
  questionCardDark: {
    backgroundColor: '#1f2937',
  },
  questionLetter: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 16,
  },
  questionLetterDark: {
    color: '#10b981',
  },
  questionText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center',
  },
  questionTextDark: {
    color: '#f9fafb',
  },
  optionButton: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#e5e7eb',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  optionButtonDark: {
    backgroundColor: '#1f2937',
    borderColor: '#374151',
  },
  optionCorrect: {
    borderColor: '#059669',
    backgroundColor: '#ecfdf5',
  },
  optionWrong: {
    borderColor: '#ef4444',
    backgroundColor: '#fef2f2',
  },
  optionText: {
    fontSize: 16,
    color: '#111827',
  },
  optionTextDark: {
    color: '#f9fafb',
  },
  optionTextSelected: {
    fontWeight: '600',
  },
  checkmark: {
    fontSize: 24,
    color: '#059669',
  },
  crossmark: {
    fontSize: 24,
    color: '#ef4444',
  },
  explanationCard: {
    backgroundColor: '#fef3c7',
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
    marginBottom: 16,
  },
  explanationCardDark: {
    backgroundColor: '#78350f',
  },
  explanationIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  explanationText: {
    fontSize: 14,
    color: '#92400e',
    lineHeight: 20,
  },
  explanationTextDark: {
    color: '#fef3c7',
  },
  nextButton: {
    backgroundColor: '#059669',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  nextButtonDark: {
    backgroundColor: '#10b981',
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  resultCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    marginBottom: 24,
  },
  resultCardDark: {
    backgroundColor: '#1f2937',
  },
  resultIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  resultTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  resultTitleDark: {
    color: '#f9fafb',
  },
  scoreText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 8,
  },
  scoreTextDark: {
    color: '#10b981',
  },
  percentageText: {
    fontSize: 32,
    fontWeight: '600',
    color: '#6b7280',
    marginBottom: 16,
  },
  percentageTextDark: {
    color: '#9ca3af',
  },
  resultMessage: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 24,
  },
  resultMessageDark: {
    color: '#9ca3af',
  },
  actionButton: {
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  retryButton: {
    backgroundColor: '#059669',
  },
  newQuizButton: {
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#059669',
  },
  newQuizButtonDark: {
    backgroundColor: '#1f2937',
    borderColor: '#10b981',
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  newQuizButtonText: {
    color: '#059669',
  },
});
