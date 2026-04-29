import { useState, useEffect, useCallback, useRef } from 'react';
import useAlertStore from '../store/useAlertStore';

const TRIGGER_KEYWORDS = ['help', 'stop', 'leave me alone', 'no please', 'let me go'];

export const useDistressDetection = () => {
  const { triggerAlert } = useAlertStore();
  const [isListening, setIsListening] = useState(false);
  const [detectedKeyword, setDetectedKeyword] = useState(null);
  const [isShaking, setIsShaking] = useState(false);
  
  const isListeningRef = useRef(false);
  const recognitionRef = useRef(null);
  const shakeTimeoutRef = useRef(null);

  const startListening = useCallback(() => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      console.error('Speech recognition not supported');
      alert('Speech recognition is not supported in this browser. Please use Chrome.');
      return;
    }

    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognitionRef.current = new SpeechRecognition();
    recognitionRef.current.continuous = true;
    recognitionRef.current.interimResults = true;
    recognitionRef.current.lang = 'en-US';

    recognitionRef.current.onresult = (event) => {
      const { activeAlert } = useAlertStore.getState();
      if (activeAlert) return; // Don't trigger if already active

      const lastIndex = event.results.length - 1;
      const transcript = event.results[lastIndex][0].transcript.toLowerCase();

      const matched = TRIGGER_KEYWORDS.find(keyword => transcript.includes(keyword));
      
      if (matched) {
        console.log('Trigger keyword detected:', matched);
        setDetectedKeyword(matched);
        
        // Get location and trigger
        if ("geolocation" in navigator) {
          navigator.geolocation.getCurrentPosition((position) => {
            triggerAlert(2, 'voice', { 
              lat: position.coords.latitude, 
              lng: position.coords.longitude,
              address: 'Voice Trigger Detected',
              transcript 
            });
          }, (err) => {
            console.error('Location error:', err);
            triggerAlert(2, 'voice', { address: 'Voice Trigger (Location Denied)', transcript });
          });
        } else {
          triggerAlert(2, 'voice', { address: 'Voice Trigger (No GPS)', transcript });
        }

        document.body.classList.add('distress-pulse');
        setTimeout(() => {
          setDetectedKeyword(null);
          document.body.classList.remove('distress-pulse');
        }, 5000);
      }
    };

    recognitionRef.current.onend = () => {
      if (isListeningRef.current) {
        try { recognitionRef.current.start(); } catch (e) {}
      }
    };

    recognitionRef.current.onerror = (event) => {
      console.error('Speech Recognition Error:', event.error);
      if (event.error === 'not-allowed') {
        alert('Microphone access denied. Please enable it in browser settings.');
        setIsListening(false);
        isListeningRef.current = false;
      }
    };

    try {
      recognitionRef.current.start();
      setIsListening(true);
      isListeningRef.current = true;
    } catch (err) {
      console.error('Failed to start recognition:', err);
    }
  }, [triggerAlert]);

  const stopListening = useCallback(() => {
    isListeningRef.current = false;
    setIsListening(false);
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  }, []);

  // Shake detection
  useEffect(() => {
    const handleMotion = (event) => {
      const { x, y, z } = event.accelerationIncludingGravity;
      const magnitude = Math.sqrt(x * x + y * y + z * z);

      if (magnitude > 25) {
        setIsShaking(true);
        if (shakeTimeoutRef.current) clearTimeout(shakeTimeoutRef.current);
        
        shakeTimeoutRef.current = setTimeout(() => {
          setIsShaking(false);
          const { activeAlert } = useAlertStore.getState();
          if (!activeAlert) {
            if ("geolocation" in navigator) {
              navigator.geolocation.getCurrentPosition((position) => {
                triggerAlert(1, 'motion', { 
                  lat: position.coords.latitude, 
                  lng: position.coords.longitude,
                  address: 'Shake detected' 
                });
              }, () => {
                triggerAlert(1, 'motion', { address: 'Shake detected (No GPS)' });
              });
            } else {
              triggerAlert(1, 'motion', { address: 'Shake detected' });
            }
          }
        }, 1500);
      }
    };

    window.addEventListener('devicemotion', handleMotion);
    return () => window.removeEventListener('devicemotion', handleMotion);
  }, [triggerAlert]);

  return { 
    isListening, 
    detectedKeyword, 
    isShaking, 
    startListening, 
    stopListening 
  };
};
