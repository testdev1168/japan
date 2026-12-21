import CurriculumView from '@/components/curriculum/CurriculumView';
import { N5_CURRICULUM_UNITS } from '@/data/n5Curriculum';

export default function CurriculumPage() {
  return (
    <section className="space-y-4 pt-1 animate-fadeIn">
      <CurriculumView units={N5_CURRICULUM_UNITS} />
    </section>
  );
}
