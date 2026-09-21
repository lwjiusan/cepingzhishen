import type { Metadata } from "next";
import QuizClient from "./quiz-client";

export const metadata: Metadata = {
  title: "恋爱动物图鉴｜测评之神",
  description: "20道情境题，发现你的恋爱动物人格。",
};

export default function LoveAnimalPage() {
  return <QuizClient />;
}
