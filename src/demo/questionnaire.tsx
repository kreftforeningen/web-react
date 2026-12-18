import { useState } from "react";

import {
  Page,
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSubmit,
  QuestionnaireTitle,
  VStack,
} from "@/lib/main";

export default function QuestionnaireDemo() {
  const [answers, setAnswers] = useState<Record<string, string | string[]> | null>(null);

  return (
    <Page.Block width="3xl" gutters>
      <h2>Questionnaire</h2>
      <VStack>
        <Questionnaire onComplete={setAnswers}>
          <QuestionnaireProgress />
          <QuestionnaireItem id="visit">
            <QuestionnaireTitle>How often do you visit?</QuestionnaireTitle>
            <QuestionnaireDescription>Pick the option that fits best.</QuestionnaireDescription>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="weekly">Every week</QuestionnaireChoice>
              <QuestionnaireChoice value="monthly">
                Every month
                <QuestionnaireChoiceDescription> A few times a year is fine too.</QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
              <QuestionnaireChoice value="rarely">Rarely</QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError />
            <QuestionnaireActions>
              <QuestionnaireNext />
            </QuestionnaireActions>
          </QuestionnaireItem>
          <QuestionnaireItem id="name">
            <QuestionnaireTitle>What should we call you?</QuestionnaireTitle>
            <QuestionnaireInput placeholder="Name" />
            <QuestionnaireError />
            <QuestionnaireActions>
              <QuestionnairePrevious />
              <QuestionnaireSubmit />
            </QuestionnaireActions>
          </QuestionnaireItem>
        </Questionnaire>
        {answers ? (
          <p className="app-muted-text-sm">Saved: {JSON.stringify(answers)}</p>
        ) : null}
      </VStack>
    </Page.Block>
  );
}
