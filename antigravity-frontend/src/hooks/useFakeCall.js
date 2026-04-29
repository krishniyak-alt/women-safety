import { useState, useCallback, useEffect, useRef } from 'react';

export const useFakeCall = () => {
  const [isCalling, setIsCalling] = useState(false);
  const [isAnswered, setIsAnswered] = useState(false);
  const [callerName, setCallerName] = useState('Mom');
  const [availableVoices, setAvailableVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState(null);
  
  const ringtoneRef = useRef(null);
  const speechRef = useRef(window.speechSynthesis);

  useEffect(() => {
    // Load available voices
    const loadVoices = () => {
      const voices = speechRef.current.getVoices();
      setAvailableVoices(voices);
      setSelectedVoice(voices.find(v => v.name.includes('Google')) || voices[0]);
    };
    
    loadVoices();
    speechRef.current.onvoiceschanged = loadVoices;
  }, []);

  const startFakeCall = useCallback(() => {
    setIsCalling(true);
    setIsAnswered(false);
    
    // Play ringtone (using a public URL for demo)
    ringtoneRef.current = new Audio('https://assets.mixkit.co/active_storage/sfx/1359/1359-preview.mp3');
    ringtoneRef.current.loop = true;
    ringtoneRef.current.play().catch(e => console.error('Ringtone failed:', e));
  }, []);

  const answerCall = useCallback(() => {
    if (ringtoneRef.current) {
      ringtoneRef.current.pause();
      ringtoneRef.current = null;
    }
    setIsAnswered(true);

    // Synthesize speech script
    const utterance = new SpeechSynthesisUtterance(
      `Hey! I'm just checking in. Where are you right now? I'm already at the entrance waiting for you. See you in two minutes!`
    );
    if (selectedVoice) utterance.voice = selectedVoice;
    utterance.rate = 0.9;
    speechRef.current.speak(utterance);
  }, [selectedVoice]);

  const endCall = useCallback(() => {
    if (ringtoneRef.current) {
      ringtoneRef.current.pause();
    }
    speechRef.current.cancel();
    setIsCalling(false);
    setIsAnswered(false);
  }, []);

  return {
    isCalling,
    isAnswered,
    callerName,
    setCallerName,
    availableVoices,
    selectedVoice,
    setSelectedVoice,
    startFakeCall,
    answerCall,
    endCall
  };
};
