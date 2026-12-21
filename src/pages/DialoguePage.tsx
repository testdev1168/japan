import { MessageSquare } from 'lucide-react';
import DialogueView from '@/components/conversation/DialogueView';
import { DIALOGUE_SESSIONS } from '@/data/dialogueLessons';

export default function DialoguePage() {
  return (
    <section className="space-y-4 pt-1 animate-fadeIn">
      <div className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-700 text-white p-4 rounded-2xl shadow-sm">
        <div className="flex items-center gap-2 mb-1">
          <MessageSquare className="w-4 h-4 text-amber-300" />
          <span className="text-[11px] font-bold text-indigo-100 uppercase tracking-wider">
            N3 회화 스텝업 롤플레잉
          </span>
        </div>
        <h2 className="text-base font-bold">자유여행 스몰토크 & 드라마 대화</h2>
        <p className="text-xs text-indigo-100/90 mt-1 leading-relaxed">
          교과서식 일본어가 아닌, 현지인과 자연스럽게 주고받는 리얼 회화와 맞장구를 연습해 보세요.
        </p>
      </div>
      <DialogueView sessions={DIALOGUE_SESSIONS} />
    </section>
  );
}
