import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipBack, SkipForward, CheckCircle2, Lock } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useHealthData } from '../../context/HealthDataContext';

/**
 * Non-closable workout video player popup
 * Matches docx:
 * "Video tampil di jendela (pop-up) di atas halaman, berisi video gerakan, nama gerakan, timer hitung mundur (format mm:ss), dan kontrol jeda/lanjut serta gerakan sebelumnya/berikutnya."
 * "Selama timer belum habis, jendela tidak bisa ditutup (tidak ada tombol close, klik di luar jendela dan tombol Esc tidak berfungsi)."
 * "Saat waktu habis, video berhenti dan jendela menampilkan tulisan 'Selesai' dengan tombol untuk kembali ke daftar gerakan."
 * "Durasi workout yang tercatat adalah waktu video yang benar-benar diputar."
 */
const VideoWorkoutModal = ({ exercise, allExercises = [], onFinish }) => {
  const { recordWorkoutSession } = useHealthData();
  const videoRef = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(() => {
    const idx = allExercises.findIndex(e => e.id === exercise?.id);
    return idx >= 0 ? idx : 0;
  });

  const currentExercise = allExercises[currentIndex] || exercise;

  const [secondsRemaining, setSecondsRemaining] = useState(currentExercise?.duration || 45);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isCompleted, setIsCompleted] = useState(false);
  const [elapsedActiveSeconds, setElapsedActiveSeconds] = useState(0);

  // Synchronize when currentExercise changes
  useEffect(() => {
    if (currentExercise) {
      setSecondsRemaining(currentExercise.duration || 45);
      setIsCompleted(false);
      setIsPlaying(true);
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
        videoRef.current.play().catch(() => {});
      }
    }
  }, [currentExercise]);

  // Prevent closing with Esc key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !isCompleted) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [isCompleted]);

  // Countdown timer
  useEffect(() => {
    let interval = null;
    if (isPlaying && secondsRemaining > 0 && !isCompleted) {
      interval = setInterval(() => {
        setSecondsRemaining(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            handleWorkoutFinished();
            return 0;
          }
          return prev - 1;
        });
        setElapsedActiveSeconds(e => e + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, secondsRemaining, isCompleted]);

  const handleWorkoutFinished = () => {
    setIsCompleted(true);
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
    // Confetti celebration!
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {}

    // Record session to health data
    recordWorkoutSession(currentExercise.name, currentExercise.duration || 45);
  };

  const togglePlay = () => {
    if (isCompleted) return;
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(() => {});
      }
    }
    setIsPlaying(prev => !prev);
  };

  const handleNext = () => {
    if (currentIndex < allExercises.length - 1) {
      setCurrentIndex(c => c + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(c => c - 1);
    }
  };

  // Format mm:ss
  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')} : ${s.toString().padStart(2, '0')}`;
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md select-none"
      onClick={(e) => {
        // Explicitly block clicking outside from closing the modal per docx
        e.stopPropagation();
      }}
    >
      <div 
        className="bg-white dark:bg-navy-900 rounded-[36px] max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 dark:border-navy-800 relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header info */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            {!isCompleted ? (
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 text-xs font-semibold">
                <Lock className="w-3.5 h-3.5" />
                Sesi Terkunci Sampai Selesai
              </span>
            ) : (
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 text-xs font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Sesi Berhasil Diselesaikan!
              </span>
            )}
          </div>
          <span className="text-xs text-slate-400">
            {currentIndex + 1} dari {allExercises.length} gerakan
          </span>
        </div>

        {/* Video Player */}
        <div className="relative rounded-3xl overflow-hidden bg-slate-950 aspect-video shadow-lg mb-6 flex items-center justify-center">
          <video
            ref={videoRef}
            src={currentExercise?.video}
            className="w-full h-full object-contain"
            autoPlay
            loop
            muted={false}
            playsInline
          />
        </div>

        {/* Exercise Info & Countdown Timer */}
        <div className="text-center space-y-4">
          <div>
            <h3 className="font-gliker text-2xl font-bold text-slate-900 dark:text-white">
              {currentExercise?.name}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Fokus: {currentExercise?.targetMuscle || 'Otot Tubuh'} &bull; {currentExercise?.categoryLabel}
            </p>
          </div>

          {/* Countdown Clock Display mm:ss */}
          <div className="py-2">
            <span className="font-mono text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-wider">
              {formatTime(secondsRemaining)}
            </span>
            <div className="w-full bg-slate-100 dark:bg-navy-800 h-2 rounded-full mt-3 overflow-hidden">
              <div 
                className="bg-lime-500 h-full rounded-full transition-all duration-1000"
                style={{ 
                  width: `${(( (currentExercise?.duration || 45) - secondsRemaining ) / (currentExercise?.duration || 45)) * 100}%` 
                }}
              />
            </div>
          </div>

          {/* Controls Bar */}
          {!isCompleted ? (
            <div className="flex items-center justify-center gap-6 pt-2">
              <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="p-3 rounded-full hover:bg-slate-100 dark:hover:bg-navy-800 text-slate-600 dark:text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                title="Gerakan Sebelumnya"
              >
                <SkipBack className="w-6 h-6" />
              </button>

              <button
                onClick={togglePlay}
                className="p-5 rounded-full bg-lime-500 hover:bg-lime-600 text-slate-950 shadow-xl shadow-lime-500/30 transition-transform active:scale-95"
                title={isPlaying ? 'Jeda' : 'Lanjutkan'}
              >
                {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-0.5" />}
              </button>

              <button
                onClick={handleNext}
                disabled={currentIndex === allExercises.length - 1}
                className="p-3 rounded-full hover:bg-slate-100 dark:hover:bg-navy-800 text-slate-600 dark:text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                title="Gerakan Selanjutnya"
              >
                <SkipForward className="w-6 h-6" />
              </button>
            </div>
          ) : (
            <div className="space-y-4 pt-2">
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-sm font-semibold">
                Selamat! Kamu telah menyelesaikan gerakan ini selama {currentExercise?.duration || 45} detik penuh. Data tersimpan di Evaluasi per-Minggu.
              </div>
              <button
                onClick={onFinish}
                className="w-full py-4 rounded-full font-bold text-base bg-lime-500 hover:bg-lime-600 text-slate-950 shadow-lg shadow-lime-500/20 transition-all"
              >
                Kembali ke Daftar Gerakan
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoWorkoutModal;
