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
import { UNITS } from "./content";
import { DEFAULT_SCENE_BY_LESSON } from "./scenes/specs";
import { SceneView } from "./scenes/SceneView";
import type { HistoryScene } from "./scenes/types";
import {
  KIND_LABELS,
  KIND_ORDER,
  makeQuestion,
  makeVariant,
  questionsForLesson,
  questionsForUnit,
  type HistoryScope,
} from "./quiz";
import type { HistoryKind, HistoryQuestion } from "./quiz/types";
import { HISTORY_WRONG_KEY, wrongInput } from "./lib/wrongbook";
import "./history.css";

type Tab = "learn" | "practice" | "wrong";

export default function App() {
  const [tab, setTab] = useState<Tab>("learn");
  const [unitIdx, setUnitIdx] = useState(0);
  const [lessonIdx, setLessonIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [quizScene, setQuizScene] = useState<HistoryScene | null>(null);

  const unit = UNITS[unitIdx];
  const lesson = unit.lessons[lessonIdx];
  const step = lesson.steps[stepIdx];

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
    onQuestionChange: (question) => {
      const questionUnit = UNITS.find((item) => item.id === question.unitId);
      setQuizScene(
        question.scene ??
          DEFAULT_SCENE_BY_LESSON[question.lessonId] ??
          questionUnit?.defaultScene ??
          unit.defaultScene
      );
    },
    onReviewComplete: () => setTab("wrong"),
    initialScope: "all",
  });

  const quiz = session.quiz;
  const entry = session.entry;
  const chosen = session.chosen;
  const reviewItem = session.reviewItem;

  const quizUnit = quiz ? UNITS.find((item) => item.id === quiz.unitId) : null;
  const stageUnit = tab === "practice" && quizUnit ? quizUnit : unit;
  const stageScene: HistoryScene =
    tab === "learn"
      ? step.scene
      : tab === "wrong"
        ? unit.defaultScene
        : quizScene ?? stageUnit.defaultScene;

  function goUnit(index: number) {
    setUnitIdx(index);
    setLessonIdx(0);
    setStepIdx(0);
    setTab("learn");
    session.reset();
    setQuizScene(null);
  }

  function goLesson(index: number) {
    setLessonIdx(index);
    setStepIdx(0);
    setTab("learn");
    session.reset();
    setQuizScene(null);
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
      subtitle={`统编版 · 七年级上册 · ${stageUnit.title}`}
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
            <SceneView scene={stageScene} events={stageUnit.timeline} />
          )}
          <p className="stage-foot">{stageUnit.subtitle}</p>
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
                <div className="scope-row">
                  <span className="scope-label">单元</span>
                  <LessonChips
                    items={UNITS.map((item) => ({
                      id: item.id,
                      label: `第 ${item.no} 单元`,
                    }))}
                    activeIndex={unitIdx}
                    onSelect={goUnit}
                  />
                </div>

                <div className="scope-row">
                  <span className="scope-label">课</span>
                  <LessonChips
                    items={unit.lessons.map((item) => ({
                      id: item.id,
                      label: item.no === 0 ? "总结" : `第 ${item.no} 课`,
                    }))}
                    activeIndex={lessonIdx}
                    onSelect={goLesson}
                  />
                </div>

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
                        lesson.no === 0
                          ? `unit:${unit.id}`
                          : `lesson:${lesson.id}`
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
                    title="练一练 · 七年级上"
                    description="按单元、按课或按题型练；时间线、措施、材料可以分开练。"
                    quickButtons={[
                      {
                        label: "随机练 · 本单元",
                        onClick: () => startPractice(`unit:${unit.id}`),
                        primary: true,
                      },
                      {
                        label: "随机练 · 全册",
                        onClick: () => startPractice("all"),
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
                        title: "按单元",
                        items: UNITS.map((item) => ({
                          id: item.id,
                          label: `第 ${item.no} 单元 · ${item.shortTitle} · ${questionsForUnit(item.id).length} 题`,
                          onClick: () => startPractice(`unit:${item.id}`),
                        })),
                      },
                      {
                        title: `按课 · ${unit.shortTitle}`,
                        items: unit.lessons
                          .filter((item) => item.no > 0)
                          .map((item) => ({
                            id: item.id,
                            label: `第 ${item.no} 课 · ${questionsForLesson(item.id).length} 题`,
                            onClick: () => startPractice(`lesson:${item.id}`),
                          })),
                      },
                      {
                        title: "按题型",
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
