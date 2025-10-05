export type Option = { id: string; text: string; correct?: boolean };
export type Question = { id: string; prompt: string; options: Option[] };

const QUESTIONS: Question[] = [
  {
    id: "q1",
    prompt: "Which hypothesis best explains how the Moon was formed?",
    options: [
      { id: "a", text: "Fission Hypothesis" },
      { id: "b", text: "Capture Hypothesis" },
      { id: "c", text: "Giant Impact Hypothesis", correct: true },
      { id: "d", text: "Other" },
    ],
  },
  {
    id: "q2",
    prompt: "What pressure range can humans safely tolerate?",
    options: [
      { id: "a", text: "Between 950 and 1050 Pa" },
      { id: "b", text: "Between 950 and 1050 hPa", correct: true },
      { id: "c", text: "Between 1000 and 3000 Pa" },
      { id: "d", text: "Between 50 and 1000 hPa" },
    ],
  },
  {
    id: "q3",
    prompt: "What CO₂ concentration can humans tolerate without immediate danger?",
    options: [
      { id: "a", text: "0.04% (400 ppm)" },
      { id: "b", text: "0.5% (5000 ppm)", correct: true },
      { id: "c", text: "5% (50,000 ppm)" },
      { id: "d", text: "10% (100,000 ppm)" },
    ],
  },
  {
    id: "q4",
    prompt: "In what year was NASA officially created?",
    options: [
      { id: "a", text: "1945" },
      { id: "b", text: "1958", correct: true },
      { id: "c", text: "1969" },
      { id: "d", text: "1972" },
    ],
  },
  {
    id: "q5",
    prompt: "Which of the following objects is a star?",
    options: [
      { id: "a", text: "Jupiter" },
      { id: "b", text: "Mars" },
      { id: "c", text: "Sirius", correct: true },
      { id: "d", text: "Titan" },
    ],
  },
  {
    id: "q6",
    prompt: "Why do we say that humans are made of stardust?",
    options: [
      { id: "a", text: "Because stars created the chemical elements essential for life.", correct: true },
      { id: "b", text: "Because stars shine in the sky every night." },
      { id: "c", text: "Because the Earth came directly from the Sun." },
      { id: "d", text: "Because constellations are named after humans." },
    ],
  },
  {
    id: "q7",
    prompt: "What is the relative humidity range humans can tolerate?",
    options: [
      { id: "a", text: "Between 10% and 20%" },
      { id: "b", text: "Between 20% and 60%" },
      { id: "c", text: "Between 40% and 60%", correct: true },
      { id: "d", text: "Between 70% and 100%" },
    ],
  },
  {
    id: "q8",
    prompt: "What is the average relative humidity measured on the surface of Mars?",
    options: [
      { id: "a", text: "Around 0%", correct: true },
      { id: "b", text: "Between 1% and 3%" },
      { id: "c", text: "Between 10% and 20%" },
      { id: "d", text: "Between 30% and 50%" },
    ],
  },
  {
    id: "q9",
    prompt: "What is the Earth's natural satellite?",
    options: [
      { id: "a", text: "Phobos" },
      { id: "b", text: "Titan" },
      { id: "c", text: "The Moon", correct: true },
      { id: "d", text: "Europa" },
    ],
  },
  {
    id: "q10",
    prompt: "What is the Moon of Earth (the one we see every night)?",
    options: [
      { id: "a", text: "A giant flying cheese 🧀" },
      { id: "b", text: "A shooting star 🌠" },
      { id: "c", text: "The Moon 🌙", correct: true },
      { id: "d", text: "A flashlight in the sky 🔦" },
    ],
  },
];

export default QUESTIONS;
