export interface Greeting {
  text: string;
  lang: string;
}

// Widely recognised greetings, kept short so the intro stays quick. Ends on Hello.
export const GREETINGS: Greeting[] = [
  { text: "Hello", lang: "English" },
  { text: "नमस्ते", lang: "Hindi" },
  { text: "Hola", lang: "Spanish" },
  { text: "Bonjour", lang: "French" },
  { text: "你好", lang: "Chinese" },
  { text: "こんにちは", lang: "Japanese" },
  { text: "Ciao", lang: "Italian" },
  { text: "Hello", lang: "English" },
];
