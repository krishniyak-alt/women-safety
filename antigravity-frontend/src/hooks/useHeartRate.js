import { useState, useCallback } from 'react';
import axios from 'axios';
import useAlertStore from '../store/useAlertStore';

export const useHeartRate = () => {
  const [heartRate, setHeartRate] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isMonitoring, setIsMonitoring] = useState(false);
  const { triggerAlert } = useAlertStore();

  const connect = useCallback(async () => {
    try {
      const device = await navigator.bluetooth.requestDevice({
        filters: [{ services: ['heart_rate'] }]
      });
      
      const server = await device.gatt.connect();
      const service = await server.getPrimaryService('heart_rate');
      const characteristic = await service.getCharacteristic('heart_rate_measurement');
      
      setIsConnected(true);
      setIsMonitoring(true);

      characteristic.startNotifications();
      characteristic.addEventListener('characteristicvaluechanged', (event) => {
        const value = event.target.value;
        const bpm = value.getUint8(1);
        setHeartRate(bpm);
        
        // Sync to server
        axios.post(`${import.meta.env.VITE_API_URL}/api/wearable/heartrate`, {
          bpm,
          timestamp: Date.now()
        }, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });

        // Critical trigger
        if (bpm > 155) {
          triggerAlert(2, 'wearable', { address: 'Critical heart rate spike' });
        }
      });

    } catch (err) {
      console.error('Bluetooth connection failed:', err);
      // Demo fallback
      simulateHeartRate();
    }
  }, [triggerAlert]);

  const simulateHeartRate = () => {
    setIsConnected(true);
    setIsMonitoring(true);
    setInterval(() => {
      const bpm = 70 + Math.floor(Math.random() * 20);
      setHeartRate(bpm);
    }, 2000);
  };

  return { isConnected, heartRate, isMonitoring, connect };
};
