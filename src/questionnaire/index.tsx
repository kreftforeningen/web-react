"use client";

import * as React from "react";
import { createGlobalStyle } from "styled-components";
import { CheckIcon } from "lucide-react";

import { Button } from "@/button";
import { Input } from "@/input";
import { cn } from "@/lib/utils";

const QuestionnaireGlobalStyles = createGlobalStyle`
  .kf-questionnaire {
    font-family: var(--kf-font-sans);
    display: flex;
    width: 100%;
    min-width: 0;
    flex-direction: column;
    gap: calc(var(--kf-spacing, 0.25rem) * 4);
  }

  .kf-questionnaire__progress {
    color: var(--kf-color-gray-700, #374151);
    font-size: var(--kf-text-sm, 0.875rem);
    font-variant-numeric: tabular-nums;
  }

  .dark .kf-questionnaire__progress {
    color: var(--kf-color-gray-300, #d1d5db);
  }

  .kf-questionnaire__title {
    margin: 0;
    font-size: var(--kf-text-xl, 1.25rem);
  }

  .kf-questionnaire__description,
  .kf-questionnaire__choice-description {
    color: var(--kf-color-gray-700, #374151);
  }

  .dark .kf-questionnaire__description,
  .dark .kf-questionnaire__choice-description {
    color: var(--kf-color-gray-300, #d1d5db);
  }

  .kf-questionnaire__choices {
    display: grid;
    gap: calc(var(--kf-spacing, 0.25rem) * 2);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .kf-questionnaire__choice {
    display: flex;
    align-items: flex-start;
    gap: calc(var(--kf-spacing, 0.25rem) * 3);
    min-height: calc(var(--kf-spacing, 0.25rem) * 11);
    padding: calc(var(--kf-spacing, 0.25rem) * 3);
    border: 0;
    border-radius: var(--kf-radius-xl, 0.75rem);
    background: var(--kf-color-gray-100, #f3f4f6);
    color: var(--kf-color-gray-950, #0f172a);
    box-shadow: var(--kf-shadow-sm, 0 1px 2px 0 rgb(15 23 42 / 0.06));
    cursor: pointer;
    text-align: start;
  }

  .dark .kf-questionnaire__choice {
    background: var(--kf-color-gray-900, #111827);
    color: var(--kf-color-gray-50, #f9fafb);
  }

  .kf-questionnaire__choice[data-checked="true"] {
    background: color-mix(in srgb, var(--kf-color-blue-700, #1d4ed8) 12%, var(--kf-color-gray-100, #f3f4f6));
    box-shadow: inset 0 0 0 2px var(--kf-color-blue-700, #1d4ed8);
  }

  .dark .kf-questionnaire__choice[data-checked="true"] {
    background: color-mix(in srgb, var(--kf-color-blue-400, #60a5fa) 18%, var(--kf-color-gray-900, #111827));
    box-shadow: inset 0 0 0 2px var(--kf-color-blue-400, #60a5fa);
  }

  .kf-questionnaire__choice:focus-visible {
    outline: none;
    box-shadow:
      0 0 0 2px var(--kf-color-gray-50, #ffffff),
      0 0 0 4px var(--kf-color-blue-700, #1d4ed8);
  }

  .dark .kf-questionnaire__choice:focus-visible {
    box-shadow:
      0 0 0 2px var(--kf-color-gray-950, #0b0b0b),
      0 0 0 4px var(--kf-color-blue-400, #60a5fa);
  }

  .kf-questionnaire__indicator {
    display: inline-flex;
    width: 1.25rem;
    height: 1.25rem;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border: var(--kf-border-1, 1px) solid var(--kf-color-gray-400, #9ca3af);
    border-radius: 9999px;
  }

  .kf-questionnaire__choice[data-type="checkbox"] .kf-questionnaire__indicator {
    border-radius: var(--kf-radius-sm, 0.25rem);
  }

  .kf-questionnaire__choice[data-checked="true"] .kf-questionnaire__indicator {
    background: var(--kf-color-blue-700, #1d4ed8);
    border-color: var(--kf-color-blue-700, #1d4ed8);
    color: var(--kf-color-blue-50, #eff6ff);
  }

  .dark .kf-questionnaire__choice[data-checked="true"] .kf-questionnaire__indicator {
    background: var(--kf-color-blue-400, #60a5fa);
    border-color: var(--kf-color-blue-400, #60a5fa);
    color: var(--kf-color-gray-950, #0f172a);
  }

  .kf-questionnaire__error {
    margin: 0;
    color: var(--kf-color-red-700, #b91c1c);
    font-size: var(--kf-text-sm, 0.875rem);
  }

  .kf-questionnaire__actions {
    display: flex;
    align-items: center;
    gap: calc(var(--kf-spacing, 0.25rem) * 2);
  }

  .kf-questionnaire__actions > :last-child {
    margin-inline-start: auto;
  }
`;

type Answer = string | string[];

type QuestionnaireContextValue = {
  step: number;
  count: number;
  answers: Record<string, Answer>;
  error: string;
  setAnswer: (id: string, value: Answer) => void;
  next: (id: string, required: boolean) => void;
  previous: () => void;
  skip: () => void;
  submit: (id: string, required: boolean) => void;
  complete: boolean;
};

const QuestionnaireContext = React.createContext<QuestionnaireContextValue | null>(null);
const ItemContext = React.createContext<{
  id: string;
  required: boolean;
  titleId: string;
  errorId: string;
} | null>(null);

function useQuestionnaire() {
  const context = React.useContext(QuestionnaireContext);
  if (!context) {
    throw new Error("Questionnaire parts must be used inside Questionnaire");
  }
  return context;
}

function Questionnaire({
  className,
  children,
  onComplete,
  ...props
}: React.ComponentProps<"div"> & {
  onComplete?: (answers: Record<string, Answer>) => void;
}) {
  const nodes = React.Children.toArray(children);
  const items = nodes.filter(
    (child): child is React.ReactElement =>
      React.isValidElement(child) && child.type === QuestionnaireItem,
  );
  const extras = nodes.filter(
    (child) => !(React.isValidElement(child) && child.type === QuestionnaireItem),
  );
  const [step, setStep] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, Answer>>({});
  const [error, setError] = React.useState("");
  const [complete, setComplete] = React.useState(false);

  const setAnswer = (id: string, value: Answer) => {
    setAnswers((current) => ({ ...current, [id]: value }));
    setError("");
  };

  const advance = (id: string, required: boolean) => {
    const current = answers[id];
    const empty =
      current === undefined ||
      current === "" ||
      (Array.isArray(current) && current.length === 0);
    if (required && empty) {
        setError("Answer this question to continue.");
      return false;
    }
    setError("");
    return true;
  };

  const next = (id: string, required: boolean) => {
    if (!advance(id, required)) {
      return;
    }
    setStep((current) => Math.min(current + 1, items.length - 1));
  };

  const previous = () => {
    setError("");
    setStep((current) => Math.max(current - 1, 0));
  };

  const skip = () => {
    setError("");
    setStep((current) => Math.min(current + 1, items.length - 1));
  };

  const submit = (id: string, required: boolean) => {
    if (!advance(id, required)) {
      return;
    }
    setComplete(true);
    onComplete?.(answers);
  };

  const current = items[step];

  return (
    <QuestionnaireContext.Provider
      value={{
        step,
        count: items.length,
        answers,
        error,
        setAnswer,
        next,
        previous,
        skip,
        submit,
        complete,
      }}
    >
      <QuestionnaireGlobalStyles />
      <div
        data-slot="questionnaire"
        className={cn("kf-questionnaire", className)}
        {...props}
      >
        {extras}
        {complete ? <p>Thanks. Your answers are saved.</p> : current}
      </div>
    </QuestionnaireContext.Provider>
  );
}

function QuestionnaireProgress({ className, ...props }: React.ComponentProps<"p">) {
  const { step, count } = useQuestionnaire();
  return (
    <p
      data-slot="questionnaire-progress"
      className={cn("kf-questionnaire__progress", className)}
      aria-live="polite"
      {...props}
    >
      {step + 1} of {count}
    </p>
  );
}

function QuestionnaireItem({
  className,
  id,
  required = true,
  children,
  ...props
}: React.ComponentProps<"div"> & { id: string; required?: boolean }) {
  return (
    <ItemContext.Provider
      value={{ id, required, titleId: `${id}-title`, errorId: `${id}-error` }}
    >
      <div
        data-slot="questionnaire-item"
        className={cn(className)}
        {...props}
      >
        {children}
      </div>
    </ItemContext.Provider>
  );
}

function QuestionnaireTitle({ className, ...props }: React.ComponentProps<"h2">) {
  const item = React.useContext(ItemContext);
  return (
    <h2
      id={item?.titleId}
      data-slot="questionnaire-title"
      className={cn("kf-questionnaire__title", className)}
      {...props}
    />
  );
}

function QuestionnaireDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="questionnaire-description"
      className={cn("kf-questionnaire__description", className)}
      {...props}
    />
  );
}

function QuestionnaireChoices({ className, ...props }: React.ComponentProps<"div">) {
  const item = React.useContext(ItemContext);
  const { error } = useQuestionnaire();
  return (
    <div
      data-slot="questionnaire-choices"
      role="group"
      aria-labelledby={item?.titleId}
      aria-describedby={error ? item?.errorId : undefined}
      className={cn("kf-questionnaire__choices", className)}
      {...props}
    />
  );
}

function QuestionnaireChoice({
  className,
  value,
  choiceType = "radio",
  children,
  ...props
}: React.ComponentProps<"button"> & {
  value: string;
  choiceType?: "radio" | "checkbox";
}) {
  const item = React.useContext(ItemContext);
  const { answers, setAnswer } = useQuestionnaire();
  if (!item) {
    throw new Error("QuestionnaireChoice must be used inside QuestionnaireItem");
  }
  const current = answers[item.id];
  const checked = Array.isArray(current) ? current.includes(value) : current === value;

  return (
    <button
      type="button"
      role={choiceType === "checkbox" ? "checkbox" : "radio"}
      aria-checked={checked}
      data-slot="questionnaire-choice"
      data-type={choiceType}
      data-checked={checked}
      className={cn("kf-questionnaire__choice", className)}
      onClick={() => {
        if (choiceType === "checkbox") {
          const list = Array.isArray(current) ? current : [];
          setAnswer(
            item.id,
            checked ? list.filter((entry) => entry !== value) : [...list, value],
          );
          return;
        }
        setAnswer(item.id, value);
      }}
      {...props}
    >
      <span className="kf-questionnaire__indicator" aria-hidden="true">
        {checked ? <CheckIcon size={14} /> : null}
      </span>
      <span>{children}</span>
    </button>
  );
}

function QuestionnaireChoiceDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="questionnaire-choice-description"
      className={cn("kf-questionnaire__choice-description", className)}
      {...props}
    />
  );
}

function QuestionnaireInput({
  className,
  ...props
}: React.ComponentProps<"input">) {
  const item = React.useContext(ItemContext);
  const { answers, setAnswer, error } = useQuestionnaire();
  if (!item) {
    throw new Error("QuestionnaireInput must be used inside QuestionnaireItem");
  }
  const value = answers[item.id];
  return (
    <Input
      data-slot="questionnaire-input"
      className={className}
      aria-labelledby={item.titleId}
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? item.errorId : undefined}
      value={typeof value === "string" ? value : ""}
      onChange={(event) => setAnswer(item.id, event.target.value)}
      {...props}
    />
  );
}

function QuestionnaireError({ className, ...props }: React.ComponentProps<"p">) {
  const item = React.useContext(ItemContext);
  const { error } = useQuestionnaire();
  if (!error) {
    return null;
  }
  return (
    <p
      id={item?.errorId}
      role="alert"
      data-slot="questionnaire-error"
      className={cn("kf-questionnaire__error", className)}
      {...props}
    >
      {error}
    </p>
  );
}

function QuestionnaireActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="questionnaire-actions"
      className={cn("kf-questionnaire__actions", className)}
      {...props}
    />
  );
}

function QuestionnairePrevious({
  children = "Previous",
  ...props
}: React.ComponentProps<typeof Button>) {
  const { previous, step } = useQuestionnaire();
  if (step === 0) {
    return null;
  }
  return (
    <Button type="button" variant="outline" onClick={previous} {...props}>
      {children}
    </Button>
  );
}

function QuestionnaireSkip({
  children = "Skip",
  ...props
}: React.ComponentProps<typeof Button>) {
  const { skip } = useQuestionnaire();
  return (
    <Button type="button" variant="outline" onClick={skip} {...props}>
      {children}
    </Button>
  );
}

function QuestionnaireNext({
  children = "Next",
  ...props
}: React.ComponentProps<typeof Button>) {
  const item = React.useContext(ItemContext);
  const { next } = useQuestionnaire();
  if (!item) {
    return null;
  }
  return (
    <Button type="button" onClick={() => next(item.id, item.required)} {...props}>
      {children}
    </Button>
  );
}

function QuestionnaireSubmit({
  children = "Submit",
  ...props
}: React.ComponentProps<typeof Button>) {
  const item = React.useContext(ItemContext);
  const { submit } = useQuestionnaire();
  if (!item) {
    return null;
  }
  return (
    <Button type="button" onClick={() => submit(item.id, item.required)} {...props}>
      {children}
    </Button>
  );
}

export {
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
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
};
