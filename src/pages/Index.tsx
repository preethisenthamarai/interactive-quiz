import { useState } from 'react';
import { categories } from '@/data/quizData';
import { CategorySelection } from '@/components/quiz/CategorySelection';
import { QuizQuestion } from '@/components/quiz/QuizQuestion';
import { QuizResults } from '@/components/quiz/QuizResults';

type GameState = 'selection' | 'playing' | 'results';

const Index = () => {
  const [gameState, setGameState] = useState<GameState>('selection');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);

  const selectedCategory = categories.find((c) => c.id === selectedCategoryId);

  const handleSelectCategory = (categoryId: string) => {
    setSelectedCategoryId(categoryId);
    setCurrentQuestionIndex(0);
    setScore(0);
    setGameState('playing');
  };

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    if (currentQuestionIndex < 9) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setGameState('results');
    }
  };

  const handleRetry = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setGameState('playing');
  };

  const handleHome = () => {
    setSelectedCategoryId(null);
    setCurrentQuestionIndex(0);
    setScore(0);
    setGameState('selection');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30 py-8 md:py-12">
      <div className="container mx-auto px-4">
        {gameState === 'selection' && (
          <CategorySelection onSelectCategory={handleSelectCategory} />
        )}

        {gameState === 'playing' && selectedCategory && (
          <QuizQuestion
            category={selectedCategory}
            question={selectedCategory.questions[currentQuestionIndex]}
            questionIndex={currentQuestionIndex}
            totalQuestions={10}
            currentScore={score}
            onAnswer={handleAnswer}
          />
        )}

        {gameState === 'results' && selectedCategory && (
          <QuizResults
            category={selectedCategory}
            score={score}
            totalQuestions={10}
            onRetry={handleRetry}
            onHome={handleHome}
          />
        )}
      </div>
    </div>
  );
};

export default Index;
