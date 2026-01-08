import { Category } from '@/data/quizData';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface CategoryCardProps {
  category: Category;
  onSelect: (categoryId: string) => void;
}

const difficultyColors = {
  Easy: 'bg-green-100 text-green-700 border-green-200',
  Medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  Hard: 'bg-red-100 text-red-700 border-red-200',
};

export const CategoryCard = ({ category, onSelect }: CategoryCardProps) => {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-card shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-border/50">
      {/* Gradient header */}
      <div className={`h-32 bg-gradient-to-br ${category.gradient} flex items-center justify-center relative overflow-hidden`}>
        <span className="text-6xl group-hover:scale-125 transition-transform duration-300">
          {category.icon}
        </span>
        {/* Decorative circles */}
        <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full" />
        <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-white/10 rounded-full" />
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-bold text-lg text-foreground">{category.title}</h3>
          <Badge variant="outline" className={`${difficultyColors[category.difficulty]} text-xs font-medium`}>
            {category.difficulty}
          </Badge>
        </div>
        
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {category.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">10 Questions</span>
          <Button
            onClick={() => onSelect(category.id)}
            size="sm"
            className={`bg-gradient-to-r ${category.gradient} hover:opacity-90 text-white font-semibold px-6 shadow-md hover:shadow-lg transition-all duration-200`}
          >
            Start Quiz
          </Button>
        </div>
      </div>
    </div>
  );
};
