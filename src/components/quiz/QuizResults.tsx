import { useEffect, useState } from 'react';
import { Category } from '@/data/quizData';
import { Button } from '@/components/ui/button';
import { RotateCcw, Home, Trophy, Target, Sparkles } from 'lucide-react';

interface QuizResultsProps {
  category: Category;
  score: number;
  totalQuestions: number;
  onRetry: () => void;
  onHome: () => void;
}

const getScoreMessage = (score: number) => {
  if (score <= 3) return { message: "Just getting started 😄", emoji: '🌱', color: 'text-blue-500' };
  if (score <= 6) return { message: "Not bad! Keep going 👍", emoji: '⭐', color: 'text-yellow-500' };
  if (score <= 8) return { message: "Great job! 🎉", emoji: '🔥', color: 'text-orange-500' };
  return { message: "Quiz Master 🏆", emoji: '👑', color: 'text-purple-500' };
};

export const QuizResults = ({
  category,
  score,
  totalQuestions,
  onRetry,
  onHome,
}: QuizResultsProps) => {
  const [showConfetti, setShowConfetti] = useState(false);
  const [animatedScore, setAnimatedScore] = useState(0);
  
  const percentage = Math.round((score / totalQuestions) * 100);
  const { message, emoji, color } = getScoreMessage(score);

  useEffect(() => {
    // Animate score count
    let current = 0;
    const increment = score / 20;
    const timer = setInterval(() => {
      current += increment;
      if (current >= score) {
        setAnimatedScore(score);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.floor(current));
      }
    }, 50);

    // Show confetti for high scores
    if (score >= 7) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
    }

    return () => clearInterval(timer);
  }, [score]);

  return (
    <div className="w-full max-w-lg mx-auto text-center animate-fade-in">
      {/* Confetti effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: '-10%',
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
              }}
            >
              <Sparkles
                className="w-6 h-6"
                style={{
                  color: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD'][
                    Math.floor(Math.random() * 6)
                  ],
                }}
              />
            </div>
          ))}
        </div>
      )}

      {/* Category badge */}
      <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${category.gradient} text-white font-semibold mb-6 shadow-lg`}>
        <span className="text-xl">{category.icon}</span>
        <span>{category.title}</span>
      </div>

      {/* Result card */}
      <div className="bg-card rounded-3xl p-8 shadow-2xl border border-border/50 mb-6">
        {/* Big emoji */}
        <div className="text-7xl mb-4 animate-bounce">{emoji}</div>

        {/* Score circle */}
        <div className="relative w-40 h-40 mx-auto mb-6">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="80"
              cy="80"
              r="70"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              className="text-muted"
            />
            <circle
              cx="80"
              cy="80"
              r="70"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${percentage * 4.4} 440`}
              className={`${color} transition-all duration-1000`}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold text-foreground">{animatedScore}/{totalQuestions}</span>
            <span className="text-sm text-muted-foreground">{percentage}%</span>
          </div>
        </div>

        {/* Message */}
        <h2 className={`text-2xl font-bold mb-2 ${color}`}>{message}</h2>
        <p className="text-muted-foreground">
          You got {score} out of {totalQuestions} questions correct!
        </p>

        {/* Stats */}
        <div className="flex justify-center gap-8 mt-6 pt-6 border-t border-border">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-green-500">
              <Target className="w-4 h-4" />
              <span className="font-bold text-lg">{score}</span>
            </div>
            <span className="text-xs text-muted-foreground">Correct</span>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-red-500">
              <Target className="w-4 h-4" />
              <span className="font-bold text-lg">{totalQuestions - score}</span>
            </div>
            <span className="text-xs text-muted-foreground">Incorrect</span>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-yellow-500">
              <Trophy className="w-4 h-4" />
              <span className="font-bold text-lg">{percentage}%</span>
            </div>
            <span className="text-xs text-muted-foreground">Accuracy</span>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button
          onClick={onRetry}
          size="lg"
          className={`bg-gradient-to-r ${category.gradient} hover:opacity-90 text-white font-semibold gap-2 shadow-lg`}
        >
          <RotateCcw className="w-4 h-4" />
          Retry Quiz
        </Button>
        <Button
          onClick={onHome}
          size="lg"
          variant="outline"
          className="font-semibold gap-2"
        >
          <Home className="w-4 h-4" />
          Choose Another Category
        </Button>
      </div>
    </div>
  );
};
