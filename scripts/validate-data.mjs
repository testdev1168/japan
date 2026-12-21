import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';

const root = process.cwd();
const dataDir = path.join(root, 'src/data');
const errors = [];
const allowedInflections = new Set(['u14_10', 'u15_4', 'u17_2', 'u17_3', 'u20_1']);
const allowedReading = (value) => [...value].every((char) => {
  const code = char.codePointAt(0);
  return (code >= 0x3041 && code <= 0x3096) ||
    (code >= 0x30a1 && code <= 0x30fa) ||
    '・ー〜～、。！？?？'.includes(char);
});
const hasKorean = (value) => /[가-힣]/.test(value);
const clean = (value) => typeof value === 'string' && value.length > 0 && value === value.trim();

const fail = (scope, id, message) => errors.push(`${scope} ${id}: ${message}`);

const validateExample = (scope, id, example) => {
  if (!example || !Array.isArray(example.segments) || example.segments.length === 0) {
    fail(scope, id, '예문 세그먼트가 없습니다.');
    return;
  }
  if (!clean(example.translation) || !hasKorean(example.translation)) {
    fail(scope, id, `한국어 뜻이 없거나 형식이 잘못됐습니다: ${example.translation}`);
  }
  const surface = example.segments.map((segment) => segment.kanji).join('');
  const reading = example.segments.map((segment) => segment.furigana ?? segment.kanji).join('');
  for (const segment of example.segments) {
    if (!clean(segment.kanji)) fail(scope, id, `빈 세그먼트: ${JSON.stringify(segment)}`);
    if (segment.furigana !== undefined && !clean(segment.furigana)) {
      fail(scope, id, `빈 후리가나: ${JSON.stringify(segment)}`);
    }
  }
  if (!allowedReading(reading)) fail(scope, id, `발음용 읽기에 가나가 아닌 문자가 있습니다: ${reading}`);
  return { surface, reading };
};

const validateUsageItem = (scope, id, item) => {
  if (!clean(item.text)) fail(scope, id, `빈 활용 항목: ${JSON.stringify(item)}`);
  if (item.reading !== undefined && (!clean(item.reading) || !allowedReading(item.reading))) {
    fail(scope, id, `잘못된 활용 읽기: ${JSON.stringify(item)}`);
  }
  if (item.note !== undefined && (!clean(item.note) || !hasKorean(item.note))) {
    fail(scope, id, `잘못된 활용 설명: ${JSON.stringify(item)}`);
  }
};

const findDuplicateKeys = (file, pattern, scope) => {
  const seen = new Set();
  const text = readFileSync(file, 'utf8');
  for (const match of text.matchAll(pattern)) {
    const id = match[1];
    if (seen.has(id)) fail(scope, id, '소스에 중복 키가 있습니다.');
    seen.add(id);
  }
};

async function main() {
  const server = await createServer({
    root,
    configFile: false,
    logLevel: 'error',
    appType: 'custom',
    resolve: { alias: { '@': path.join(root, 'src') } },
    server: { middlewareMode: true },
  });

  try {
    const { N5_CURRICULUM_UNITS: units } = await server.ssrLoadModule('/src/data/n5Curriculum.ts');
    const { N5_WORD_EXAMPLES: examples } = await server.ssrLoadModule('/src/data/n5WordExamples.ts');
    const { WORD_USAGE: usages } = await server.ssrLoadModule('/src/data/wordUsage.ts');
    const { N5_QUIZ_QUESTIONS: questions } = await server.ssrLoadModule('/src/data/quizQuestions.ts');
    const words = units.flatMap((unit) => unit.words);
    const wordIds = new Set();

    for (const unit of units) {
      let covered = 0;
      for (const word of unit.words) {
        if (wordIds.has(word.id)) fail('단어', word.id, '중복 단어 ID입니다.');
        wordIds.add(word.id);
        if (!clean(word.kanji) || !clean(word.furigana) || !clean(word.meaning)) {
          fail('단어', word.id, '단어 표기·읽기·뜻이 비어 있습니다.');
        }
        const result = validateExample('예문', word.id, word.example);
        if (result) {
          covered += 1;
          if (!allowedInflections.has(word.id) && !result.surface.includes(word.kanji)) {
            fail('예문', word.id, `대상 단어 ${word.kanji}가 예문 ${result.surface}에 없습니다.`);
          }
        }
      }
      console.log(`${unit.unitNumber}과: ${covered}/${unit.words.length} 예문`);
    }

    for (const id of Object.keys(examples)) {
      if (!wordIds.has(id)) fail('예문', id, '존재하지 않는 단어 ID입니다.');
    }
    for (const file of readdirSync(dataDir).filter((name) => /^n5WordExamples.*\.ts$/.test(name))) {
      findDuplicateKeys(path.join(dataDir, file), /^\s*(u\d+_\d+): example\(/gm, '예문');
    }

    for (const [id, usage] of Object.entries(usages)) {
      if (!wordIds.has(id)) fail('활용 정보', id, '존재하지 않는 단어 ID입니다.');
      for (const item of usage.particles ?? []) validateUsageItem('활용 정보', id, item);
      for (const item of usage.expressions ?? []) validateUsageItem('활용 정보', id, item);
      for (const form of usage.conjugations ?? []) {
        validateUsageItem('활용 정보', id, form);
        if (!clean(form.label) || !hasKorean(form.label)) fail('활용 정보', id, `잘못된 활용형 이름: ${form.label}`);
      }
      for (const situation of usage.situations ?? []) {
        if (!clean(situation.label)) fail('활용 정보', id, '상황 이름이 비어 있습니다.');
        validateExample('상황별 예문', id, situation.example);
      }
    }
    findDuplicateKeys(path.join(dataDir, 'wordUsage.ts'), /^  (u\d+_\d+):/gm, '활용 정보');

    const questionIds = new Set();
    const questionTypes = new Set(['word_meaning', 'word_reading', 'sentence_blank']);
    for (const question of questions) {
      if (questionIds.has(question.id)) fail('퀴즈', question.id, '중복 문항 ID입니다.');
      questionIds.add(question.id);
      if (!questionTypes.has(question.type)) fail('퀴즈', question.id, `알 수 없는 유형: ${question.type}`);
      if (question.unitNumber !== undefined && (!Number.isInteger(question.unitNumber) || question.unitNumber < 1 || question.unitNumber > 20)) {
        fail('퀴즈', question.id, `잘못된 단원: ${question.unitNumber}`);
      }
      if (!Array.isArray(question.options) || question.options.length !== 4 || new Set(question.options).size !== 4) {
        fail('퀴즈', question.id, '보기는 서로 다른 4개여야 합니다.');
      }
      if (!Number.isInteger(question.correctIndex) || question.correctIndex < 0 || question.correctIndex >= question.options.length) {
        fail('퀴즈', question.id, `잘못된 정답 인덱스: ${question.correctIndex}`);
      }
      if (!clean(question.question) || !clean(question.explanation)) fail('퀴즈', question.id, '질문 또는 해설이 비어 있습니다.');
    }

    console.log(`단어 ${wordIds.size}개, 예문 ${Object.keys(examples).length}개, 활용 정보 ${Object.keys(usages).length}개, 퀴즈 ${questions.length}개`);
    if (errors.length > 0) {
      console.error(`검증 실패 ${errors.length}건`);
      for (const error of errors) console.error(`- ${error}`);
      process.exitCode = 1;
    } else {
      console.log('데이터 검증 통과');
    }
  } finally {
    await server.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
