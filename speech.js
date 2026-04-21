// Text-to-speech — French voice, short messages only
const synth = window.speechSynthesis;

const textToSpeech = (string) => {
  if (!string || string.length > 120) return;
  const utterance = new SpeechSynthesisUtterance(string);
  utterance.lang = 'fr-FR';
  utterance.volume = 0.7;
  utterance.rate = 1;
  utterance.pitch = 1;
  synth.speak(utterance);
};
