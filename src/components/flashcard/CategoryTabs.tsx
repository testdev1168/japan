import { StudyCategory } from '@/types';

interface CategoryTabsProps {
  selectedCategory: StudyCategory | 'all';
  onSelectCategory: (category: StudyCategory | 'all') => void;
}

const CATEGORIES: { id: StudyCategory | 'all'; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'n5_curriculum', label: 'N5 정규단어' },
  { id: 'n5_words', label: '여행 필수' },
  { id: 'phrases', label: '회화 표현' },
];

export default function CategoryTabs({
  selectedCategory,
  onSelectCategory,
}: CategoryTabsProps) {
  return (
    <div className="flex items-center gap-1.5 overflow-x-auto py-1 no-scrollbar">
      {CATEGORIES.map((cat) => {
        const isSelected = selectedCategory === cat.id;
        return (
          <button
            key={cat.id}
            type="button"
            onClick={() => onSelectCategory(cat.id)}
            className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors duration-150 ${
              isSelected
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}
