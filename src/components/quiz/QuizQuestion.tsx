import { useState, useEffect } from 'react';
import { Question, Category } from '@/data/quizData';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Timer, Trophy } from 'lucide-react';

interface QuizQuestionProps {
  category: Category;
  question: Question;
  questionIndex: number;
  totalQuestions: number;
  currentScore: number;
  onAnswer: (isCorrect: boolean) => void;
}

const optionLabels = ['A', 'B', 'C', 'D'];

export const QuizQuestion = ({
  category,
  question,
  questionIndex,
  totalQuestions,
  currentScore,
  onAnswer,
}: QuizQuestionProps) => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);

  useEffect(() => {
    setSelectedAnswer(null);
    setShowFeedback(false);
    setTimeLeft(15);
  }, [question.id, questionIndex]);

  useEffect(() => {
    if (showFeedback || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [showFeedback, timeLeft, question.id]);

  const handleTimeout = () => {
    setShowFeedback(true);
    setTimeout(() => {
      onAnswer(false);
    }, 1500);
  };

  const handleSelect = (index: number) => {
    if (showFeedback) return;
    
    setSelectedAnswer(index);
    setShowFeedback(true);
    
    const isCorrect = index === question.correctAnswer;
    
    setTimeout(() => {
      onAnswer(isCorrect);
    }, 1500);
  };

  const getOptionClass = (index: number) => {
    const baseClass = 'w-full p-4 rounded-xl border-2 text-left font-medium transition-all duration-300 flex items-center gap-4';
    
    if (!showFeedback) {
      return `${baseClass} border-border hover:border-primary hover:bg-primary/5 hover:scale-[1.02] cursor-pointer bg-card`;
    }
    
    if (index === question.correctAnswer) {
      return `${baseClass} border-green-500 bg-green-50 text-green-700 scale-[1.02]`;
    }
    
    if (index === selectedAnswer && index !== question.correctAnswer) {
      return `${baseClass} border-red-500 bg-red-50 text-red-700 animate-shake`;
    }
    
    return `${baseClass} border-border/50 opacity-50 bg-card`;
  };

  const progress = ((questionIndex + 1) / totalQuestions) * 100;
  const timerColor = timeLeft <= 5 ? 'text-red-500' : timeLeft <= 10 ? 'text-yellow-500' : 'text-foreground';

  return (
    <div className="w-full max-w-2xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{category.icon}</span>
          <span className="font-semibold text-foreground">{category.title}</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Trophy className="w-4 h-4 text-yellow-500" />
            <span className="font-bold text-foreground">{currentScore}</span>
          </div>
          <div className={`flex items-center gap-1 ${timerColor} ${timeLeft <= 5 ? 'animate-pulse' : ''}`}>
            <Timer className="w-4 h-4" />
            <span className="font-bold tabular-nums">{timeLeft}s</span>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-6">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-muted-foreground">Question {questionIndex + 1} of {totalQuestions}</span>
          <span className="font-medium text-foreground">{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Question card */}
      <div className={`bg-gradient-to-br ${category.gradient} rounded-2xl p-6 mb-6 shadow-lg`}>
        <Badge className="bg-white/20 text-white mb-4 hover:bg-white/30">
          Question {questionIndex + 1}
        </Badge>
        <h2 className="text-xl md:text-2xl font-bold text-white leading-relaxed">
          {question.question}
        </h2>
      </div>

      {/* Options */}
      <div className="space-y-3">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleSelect(index)}
            disabled={showFeedback}
            className={getOptionClass(index)}
          >
            <span className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm ${
              showFeedback && index === question.correctAnswer
                ? 'bg-green-500 text-white'
                : showFeedback && index === selectedAnswer && index !== question.correctAnswer
                ? 'bg-red-500 text-white'
                : 'bg-primary/10 text-primary'
            }`}>
              {optionLabels[index]}
            </span>
            <span className="flex-1">{option}</span>
            {showFeedback && index === question.correctAnswer && (
              <span className="text-green-500 font-bold">✓</span>
            )}
            {showFeedback && index === selectedAnswer && index !== question.correctAnswer && (
              <span className="text-red-500 font-bold">✗</span>
            )}
          </button>
        ))}
      </div>

      {/* Feedback message */}
      {showFeedback && (
        <div className={`mt-6 p-4 rounded-xl text-center font-semibold animate-scale-in ${
          selectedAnswer === question.correctAnswer
            ? 'bg-green-100 text-green-700'
            : 'bg-red-100 text-red-700'
        }`}>
          {selectedAnswer === question.correctAnswer
            ? '🎉 Correct! Well done!'
            : timeLeft === 0
            ? "⏰ Time's up! Moving to next question..."
            : `❌ Oops! The correct answer was ${optionLabels[question.correctAnswer]}`}
        </div>
      )}
    </div>
  );
};
