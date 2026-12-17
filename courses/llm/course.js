/* Course: How LLMs Work. Files in this folder:
 *   course.js          this file: settings for the engine
 *   ui.js              tab title, sidebar subtitle and course-home copy, per language
 *   roadmap.js         the 15 steps, their intros and reading lists (reading lists from the LLM Course, Apache-2.0)
 *   gen_roadmap.py     builds roadmap.js from the LLM Course README
 *   lessons/stepNN.js  the lessons for step NN (English, the source; original)
 *   i18n/<lang>/       translations: roadmap.js and stepNN.js
 */
window.COURSE = {
  id: 'llm',
  stepFiles: 15,                                  // lessons/step00.js .. step14.js
  translations: ['es', 'pt-BR', 'de', 'fr', 'it', 'nl', 'pl', 'tr', 'id', 'vi', 'el', 'uk', 'ru', 'ja'],                               // folders in i18n/; other languages fall back to English text
  color: '#ff8fab',                               // the course's color: course home stripe, sidebar mark, its card on the hub
  stepIcons: ['sparkles', 'brain', 'token', 'eye', 'layers', 'database', 'chat', 'wrench', 'vote', 'bulb', 'scale', 'gpu', 'alert', 'search', 'question'],
};
