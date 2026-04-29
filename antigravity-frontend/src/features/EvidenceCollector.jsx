import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Video, VideoOff, Cloud, FileText, Lock, CheckCircle, Download } from 'lucide-react';
import { useCamera } from '../hooks/useCamera';
import useAlertStore from '../store/useAlertStore';
import axios from 'axios';

const EvidenceCollector = () => {
  const { activeAlert } = useAlertStore();
  const { isRecording, startRecording, stopRecording, uploadProgress } = useCamera(activeAlert?._id);
  const [evidenceList, setEvidenceList] = useState([]);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);

  useEffect(() => {
    if (activeAlert) {
      const fetchEvidence = async () => {
        try {
          const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/evidence/${activeAlert._id}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
          });
          if (res.data.data) setEvidenceList(res.data.data.files);
        } catch (err) {
          console.error('Fetch evidence failed:', err);
        }
      };
      fetchEvidence();
    }
  }, [activeAlert, uploadProgress]);

  const generateReport = async () => {
    setIsGeneratingReport(true);
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/evidence/generate-report/${activeAlert._id}`, {}, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      window.open(res.data.url, '_blank');
    } catch (err) {
      console.error('Report generation failed:', err);
    } finally {
      setIsGeneratingReport(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-display mb-2">Evidence Collector</h1>
        <p className="text-surface/50 text-sm">Secure, immutable cloud storage for forensic data</p>
      </div>

      {!activeAlert ? (
        <div className="glass-card p-12 text-center">
          <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-surface/20 mx-auto mb-6">
            <Lock size={32} />
          </div>
          <h3 className="text-xl font-display mb-2">Collector Standby</h3>
          <p className="text-sm text-surface/40">Evidence collection activates automatically during alerts.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Recording Control */}
          <div className="glass-card p-8 flex flex-col items-center justify-center text-center">
            <div className="relative mb-6">
              {isRecording && (
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="absolute inset-0 bg-accent rounded-full"
                />
              )}
              <div className={`relative w-20 h-20 rounded-full flex items-center justify-center transition-colors ${
                isRecording ? 'bg-accent text-white' : 'bg-white/5 text-surface/20'
              }`}>
                {isRecording ? <Video size={32} /> : <VideoOff size={32} />}
              </div>
            </div>

            <h3 className="text-xl font-display mb-2">{isRecording ? 'Recording Live' : 'Camera Ready'}</h3>
            <p className="text-sm text-surface/40 mb-8">
              {isRecording ? 'Audio and video streaming to encrypted cloud storage.' : 'Tap to start manual evidence collection.'}
            </p>

            <button
              onClick={isRecording ? stopRecording : startRecording}
              className={`w-full py-4 rounded-xl font-bold uppercase tracking-widest text-xs transition-all ${
                isRecording 
                  ? 'border border-accent text-accent hover:bg-accent/10' 
                  : 'bg-safe text-primary hover:bg-safe/90'
              }`}
            >
              {isRecording ? 'Stop Recording' : 'Start Recording'}
            </button>

            {uploadProgress > 0 && uploadProgress < 100 && (
              <div className="w-full mt-6 space-y-2">
                <div className="flex justify-between text-[10px] font-bold uppercase text-surface/40">
                  <span>Uploading Chunk...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div className="h-full bg-safe" style={{ width: `${uploadProgress}%` }} />
                </div>
              </div>
            )}
          </div>

          {/* Evidence List */}
          <div className="glass-card p-6 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <Cloud size={20} className="text-safe" />
                <span className="text-sm font-bold uppercase tracking-widest">Cloud Vault</span>
              </div>
              <span className="text-[10px] font-bold text-surface/30 uppercase">{evidenceList.length} Files</span>
            </div>

            <div className="space-y-4 flex-1 overflow-y-auto max-h-[300px] pr-2 custom-scrollbar">
              {evidenceList.length === 0 ? (
                <div className="h-full flex items-center justify-center text-surface/20 text-xs italic">
                  Awaiting forensic data...
                </div>
              ) : (
                evidenceList.map((file, i) => (
                  <div key={i} className="p-3 bg-white/5 rounded-xl flex items-center justify-between group">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-surface/40">
                        {file.type === 'video' ? <Video size={14} /> : <FileText size={14} />}
                      </div>
                      <div>
                        <p className="text-xs font-bold">Forensic_{i + 1}.{file.type === 'video' ? 'webm' : 'mp3'}</p>
                        <p className="text-[10px] text-surface/30">Verified • {new Date(file.uploadedAt).toLocaleTimeString()}</p>
                      </div>
                    </div>
                    <Lock size={12} className="text-surface/20 group-hover:text-safe transition-colors" />
                  </div>
                ))
              )}
            </div>

            <button
              onClick={generateReport}
              disabled={evidenceList.length === 0 || isGeneratingReport}
              className="mt-6 w-full py-4 border border-safe/20 text-safe rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-safe/5 transition-all flex items-center justify-center gap-2 disabled:opacity-30"
            >
              {isGeneratingReport ? 'Generating...' : 'Generate Legal Report'}
              <Download size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EvidenceCollector;
