/** Вопрос DGT на лендинге: кнопки [data-answer="ok|no"], вердикт [data-verdict], разбор [data-explain]. */
export function wireQuiz(root: HTMLElement) {
  const answers = [...root.querySelectorAll<HTMLButtonElement>("[data-answer]")];
  const explain = root.querySelector<HTMLElement>("[data-explain]")!;
  const verdict = root.querySelector<HTMLElement>("[data-verdict]")!;

  const answer = (b: HTMLButtonElement) => {
    const ok = b.dataset.answer === "ok";
    answers.forEach((x) => {
      x.disabled = true;
      if (x.dataset.answer === "ok") x.dataset.state = "ok";
    });
    if (!ok) b.dataset.state = "no";
    verdict.textContent = ok ? "Верно!" : "Не совсем.";
    explain.hidden = false;
  };
  const reset = () => {
    answers.forEach((x) => {
      x.disabled = false;
      delete x.dataset.state;
    });
    explain.hidden = true;
  };
  answers.forEach((b) => b.addEventListener("click", () => answer(b)));
  return { answers, answer, reset };
}
