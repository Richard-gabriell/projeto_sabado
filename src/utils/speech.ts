import {
  objectAnalysisToText,
  sceneAnalysisToText,
} from "./format";
import type {
  ObjectAnalysis,
  SceneAnalysis,
} from "../types";

export function speak(text: string): void {
  if (
    typeof window === "undefined" ||
    typeof window.speechSynthesis === "undefined"
  ) {
    return;
  }
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(clean);
  utterance.lang = "pt-BR";
  utterance.rate = 1;
  window.speechSynthesis.speak(utterance);
}

export function announceObjectAnalysis(analysis: ObjectAnalysis): void {
  speak(objectAnalysisToText(analysis));
}

export function announceSceneAnalysis(analysis: SceneAnalysis): void {
  speak(sceneAnalysisToText(analysis));
}
