import { useState } from "react";
import {
  AppShell,
  ChoiceQuestion,
  LessonChips,
  LessonHead,
  QuizHeader,
  StartScreen,
  StepCard,
  StepNav,
  Tabs,
  WrongBookPanel,
  useQuizSession,
  useWrongBook,
  type WrongItem,
} from "@dxz/core";
import { UNIT3_LESSONS, UNIT3_SUBTITLE, UNIT3_TITLE } from "./lessons";
import { DEFAULT_SCENE_BY_LESSON, TL_UNIT } from "./scenes/specs";
import { SceneView } from "./scenes/SceneView";
import type { HistoryScene } from "./scenes/types";
import {
  KIND_LABELS,
  KIND_ORDER,
  makeQuestion,
  makeVariant,
  questionsForLesson,
  type HistoryScope,
} from "./quiz";
import type { HistoryKind, HistoryQuestion } from "./quiz/types";
import { HISTORY_WRONG_KEY, wrongInput } from "./lib/wrongbook";
import "./history.css";

type Tab = "learn" | "practice" | "wrong";

export default function App() {
  const [tab, setTab] = useState<Tab>("learn");
  const [lessonIdx, setLessonIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);

  const lesson = UNIT3_LESSONS[lessonIdx];
  const step = lesson.steps[stepIdx];
  const [quizScene, setQuizScene] = useState<HistoryScene | null>(null);

  const wrong = useWrongBook<HistoryKind>(HISTORY_WRONG_KEY);
  const session = useQuizSession<HistoryQuestion, HistoryScope, HistoryKind>({
    makeQuestion,
    makeVariant,
    kindOf: (question) => question.kind,
    createEntry: (question, review) => ({
      q: question,
      review,
      chosen: null,
      added: false,
    }),
    answerOf: (question) => question.answer,
    userAnswerOf: (question, index) => question.options[index],
    onWrong: (question, userAnswer) => wrong.add(wrongInput(question), userAnswer),
    onReview: (id, correct) => wrong.review(id, correct),
    onQuestionChange: (question) =>
      setQuizScene(
        question.scene ?? DEFAULT_SCENE_BY_LESSON[question.lessonId] ?? TL_UNIT
      ),
    onReviewComplete: () => setTab("wrong"),
    initialScope: "unit",
  });

  const stageScene: HistoryScene =
    tab === "learn" ? step.scene : tab === "wrong" ? TL_UNIT : quizScene ?? TL_UNIT;

  const quiz = session.quiz;
  const entry = session.entry;
  const chosen = session.chosen;
  const reviewItem = session.reviewItem;

  function goLesson(index: number) {
    setLessonIdx(index);
    setStepIdx(0);
    setTab("learn");
  }

  function startPractice(scope: HistoryScope) {
    setTab("practice");
    session.start(scope);
  }

  function startReview(items: WrongItem<HistoryKind>[]) {
    setTab("practice");
    if (items.length === 0) {
      session.reset();
      setQuizScene(null);
      return;
    }
    session.startReview(items);
  }

  function manualAdd() {
    if (!quiz) return;
    wrong.add(wrongInput(quiz), "蒙对，手动加入");
    session.updateEntry({ added: true });
  }

  return (
    <AppShell
      mark="史"
      title="历史时间轴"
      subtitle={`统编版 · 七年级上册 · ${UNIT3_TITLE}`}
      pills={[{ text: "七年级上" }, { text: "2024 修订版", soft: true }]}
      stage={
        <div className="history-stage">
          {tab === "practice" && quiz && chosen === null ? (
            <div className="practice-cover">
              <div className="scene-kicker">答题中</div>
              <h3>先自己想，再看图</h3>
              <p>
                时间轴和措施树会在选完答案后出现，避免提前看到提示。不会的先选一个，再对照左边的图。
              </p>
              <span className="practice-cover-tag">{KIND_LABELS[quiz.kind]}</span>
            </div>
          ) : (
            <SceneView scene={stageScene} />
          )}
          <p className="stage-foot">{UNIT3_SUBTITLE}</p>
        </div>
      }
      panel={
        <>
          <Tabs
            tabs={[
              { id: "learn", label: "讲解" },
              { id: "practice", label: "练习" },
              { id: "wrong", label: "错题本", badge: wrong.stats.due },
            ]}
            active={tab}
            onChange={(id) => setTab(id as Tab)}
          />

          <div className="panel-body">
            {tab === "learn" && (
              <>
                <LessonChips
                  items={UNIT3_LESSONS.map((item) => ({
                    id: item.id,
                    label: item.no === 0 ? "总结" : `第 ${item.no} 课`,
                  }))}
                  activeIndex={lessonIdx}
                  onSelect={goLesson}
                />

                <LessonHead title={lesson.title} subtitle={lesson.subtitle} />

                <StepCard
                  stepIndex={stepIdx}
                  stepTotal={lesson.steps.length}
                  title={step.title}
                  body={step.body}
                  bullets={step.bullets}
                  tip={step.tip}
                />

                <StepNav
                  stepIndex={stepIdx}
                  stepTotal={lesson.steps.length}
                  onPrev={() => setStepIdx((value) => Math.max(0, value - 1))}
                  onJump={setStepIdx}
                  onNext={() => {
                    if (stepIdx < lesson.steps.length - 1) {
                      setStepIdx(stepIdx + 1);
                    } else {
                      startPractice(
                        lesson.no === 0 ? "unit" : `lesson:${lesson.id}`
                      );
                    }
                  }}
                  lastLabel={lesson.no === 0 ? "去练整单元" : "去练这一课"}
                />
              </>
            )}

            {tab === "practice" && (
              <>
                {!quiz && (
                  <StartScreen
                    title="练一练 · 第 3 单元"
                    description="题目按考点固定，洗牌出题；时间线、措施、材料题可以分开练。"
                    quickButtons={[
                      {
                        label: "随机练 · 本单元",
                        onClick: () => startPractice("unit"),
                        primary: true,
                      },
                      {
                        label: "只练时间线 / 世纪年代",
                        onClick: () => startPractice("chronology"),
                      },
                      {
                        label: "只练措施与制度",
                        onClick: () => startPractice("measure"),
                      },
                      {
                        label: "只练材料题",
                        onClick: () => startPractice("material"),
                      },
                    ]}
                    sections={[
                      {
                        title: "按课练",
                        items: UNIT3_LESSONS.filter((item) => item.no > 0).map(
                          (item) => ({
                            id: item.id,
                            label: `第 ${item.no} 课 · ${questionsForLesson(item.id).length} 题`,
                            onClick: () => startPractice(`lesson:${item.id}`),
                          })
                        ),
                      },
                      {
                        title: "按题型练",
                        items: KIND_ORDER.map((kind) => ({
                          id: kind,
                          label: KIND_LABELS[kind],
                          onClick: () => startPractice(kind),
                        })),
                      },
                    ]}
                  />
                )}

                {quiz && (
                  <div className="quiz">
                    <QuizHeader
                      tag={KIND_LABELS[quiz.kind]}
                      review={
                        reviewItem
                          ? {
                              tag: reviewItem.tag,
                              remaining: Math.max(
                                0,
                                session.history.length - session.histIdx - 1
                              ),
                            }
                          : null
                      }
                      canPrev={session.histIdx > 0}
                      onPrev={session.prev}
                      onChange={
                        reviewItem
                          ? undefined
                          : () => startPractice(session.practiceKind)
                      }
                      onClear={() => {
                        session.reset();
                        setQuizScene(null);
                      }}
                    />

                    {quiz.material && (
                      <div className="source-card">
                        {quiz.materialFrom && (
                          <div className="source-from">{quiz.materialFrom}</div>
                        )}
                        <p>{quiz.material}</p>
                      </div>
                    )}

                    <h3 className="quiz-prompt">{quiz.stem}</h3>

                    <ChoiceQuestion
                      options={quiz.options}
                      answer={quiz.answer}
                      chosen={chosen}
                      explain={quiz.explain}
                      added={!!entry?.added}
                      review={!!reviewItem}
                      onChoose={session.answer}
                      onManualAdd={manualAdd}
                      onNext={session.next}
                    />
                  </div>
                )}
              </>
            )}

            {tab === "wrong" && (
              <WrongBookPanel
                items={wrong.items}
                stats={wrong.stats}
                onReviewDue={() => startReview(wrong.due())}
                onRetry={(item) => startReview([item])}
                onClear={() => wrong.clear()}
              />
            )}
          </div>
        </>
      }
    />
  );
}
