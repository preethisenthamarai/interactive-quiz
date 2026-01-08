import { categories } from '@/data/quizData';
import { CategoryCard } from './CategoryCard';
import { Badge } from '@/components/ui/badge';
import { Sparkles } from 'lucide-react';

interface CategorySelectionProps {
  onSelectCategory: (categoryId: string) => void;
}

export const CategorySelection = ({ onSelectCategory }: CategorySelectionProps) => {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 animate-fade-in">
      {/* Header */}
      <div className="text-center mb-12">
        <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white mb-4 px-4 py-1.5 text-sm font-semibold">
          <Sparkles className="w-4 h-4 mr-1" />
          Quiz Challenge
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Ready to Test Your{' '}
          <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 bg-clip-text text-transparent">
            Knowledge?
          </span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Choose a category below and challenge yourself with 10 fun questions. 
          Can you become the ultimate Quiz Master?
        </p>
      </div>

      {/* Category grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
            onSelect={onSelectCategory}
          />
        ))}
      </div>

      {/* Footer hint */}
      <div className="text-center mt-12 text-sm text-muted-foreground">
        <p>🎯 Each quiz has 10 questions • ⏱️ 15 seconds per question • 🏆 Score 9-10 to become a Quiz Master!</p>
      </div>
    </div>
  );
};
