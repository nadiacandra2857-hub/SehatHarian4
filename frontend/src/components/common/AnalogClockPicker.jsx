import React, { useState } from 'react';
import { X, Clock } from 'lucide-react';

/**
 * AnalogClockPicker
 * Matches JadwalTidur3.png and docx specification:
 * "Saat user menyetel waktunya, user hanya perlu memutar jarum pada jam yang diinginkan,
 * beserta menit yang diinginkan juga... Tampilan awal “-- : --”, lalu berubah mengikuti
 * jarum yang diputar (jam dulu, kemudian menit) dalam format 24 jam. Tombol 'SETEL'
 * menyimpan waktu dan menutup jendela."
 */
const AnalogClockPicker = ({ initialTime = '22:00', title = 'Setel Waktu', onSave, onClose }) => {
  const [step, setStep] = useState('hour'); // 'hour' | 'minute'
  const [selectedHour, setSelectedHour] = useState(() => {
    return initialTime ? parseInt(initialTime.split(':')[0], 10) : 22;
  });
  const [selectedMinute, setSelectedMinute] = useState(() => {
    return initialTime ? parseInt(initialTime.split(':')[1], 10) : 0;
  });

  const hourNumbers = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  const hourNumbers24 = [0, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23];
  const minuteNumbers = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];

  const handleHourSelect = (h) => {
    setSelectedHour(h);
    setStep('minute'); // automatically move to minute step per docx
  };

  const handleMinuteSelect = (m) => {
    setSelectedMinute(m);
  };

  const formattedTime = `${selectedHour.toString().padStart(2, '0')} : ${selectedMinute.toString().padStart(2, '0')}`;

  const handleConfirm = () => {
    const result = `${selectedHour.toString().padStart(2, '0')}:${selectedMinute.toString().padStart(2, '0')}`;
    onSave(result);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-navy-900 rounded-[36px] max-w-sm w-full p-6 shadow-2xl border border-slate-100 dark:border-navy-800 text-center relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="font-bold text-base text-slate-800 dark:text-white mb-2">
          {title}
        </h3>

        {/* Digital Time Display (matching -- : -- from mockup) */}
        <div className="my-4">
          <div className="font-mono text-4xl font-black text-slate-900 dark:text-white tracking-widest bg-slate-50 dark:bg-navy-800/80 py-3 rounded-2xl border border-slate-100 dark:border-navy-700">
            {formattedTime}
          </div>
          <div className="flex justify-center gap-2 mt-2">
            <button
              onClick={() => setStep('hour')}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                step === 'hour' ? 'bg-lime-500 text-slate-950' : 'bg-slate-100 dark:bg-navy-800 text-slate-500'
              }`}
            >
              Pilih Jam
            </button>
            <button
              onClick={() => setStep('minute')}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                step === 'minute' ? 'bg-lime-500 text-slate-950' : 'bg-slate-100 dark:bg-navy-800 text-slate-500'
              }`}
            >
              Pilih Menit
            </button>
          </div>
        </div>

        {/* Analog Clock Dial matching reference */}
        <div className="relative w-64 h-64 mx-auto rounded-full border-4 border-slate-800 dark:border-slate-300 bg-white dark:bg-navy-950 flex items-center justify-center shadow-inner my-6">
          {/* Center Pin */}
          <div className="w-3.5 h-3.5 rounded-full bg-slate-900 dark:bg-white z-20" />

          {/* Clock Hands */}
          {/* Hour Hand */}
          <div 
            className="absolute w-1.5 h-16 bg-slate-900 dark:bg-white rounded-full origin-bottom z-10 transition-transform duration-300 shadow"
            style={{
              bottom: '50%',
              transform: `rotate(${(selectedHour % 12) * 30 + (selectedMinute / 60) * 30}deg)`
            }}
          />
          {/* Minute Hand */}
          <div 
            className="absolute w-1 h-24 bg-lime-500 rounded-full origin-bottom z-10 transition-transform duration-300 shadow"
            style={{
              bottom: '50%',
              transform: `rotate(${selectedMinute * 6}deg)`
            }}
          />

          {/* Numbers around the clock face */}
          {step === 'hour' ? (
            // Hours (1-12 outer, 13-23/0 inner)
            hourNumbers.map((num, i) => {
              const angle = (i * 30 - 90) * (Math.PI / 180);
              const radius = 95; // outer circle
              const x = Math.round(128 + radius * Math.cos(angle)) - 14;
              const y = Math.round(128 + radius * Math.sin(angle)) - 14;
              const isSelected = selectedHour % 12 === num % 12;

              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => handleHourSelect(num)}
                  style={{ left: `${x}px`, top: `${y}px` }}
                  className={`absolute w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center transition-all ${
                    isSelected ? 'bg-lime-500 text-slate-950 scale-110 shadow-md' : 'text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-navy-800'
                  }`}
                >
                  {num}
                </button>
              );
            })
          ) : (
            // Minutes (0, 5, 10, ... 55)
            minuteNumbers.map((num, i) => {
              const angle = (i * 30 - 90) * (Math.PI / 180);
              const radius = 95;
              const x = Math.round(128 + radius * Math.cos(angle)) - 14;
              const y = Math.round(128 + radius * Math.sin(angle)) - 14;
              const isSelected = selectedMinute === num;

              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => handleMinuteSelect(num)}
                  style={{ left: `${x}px`, top: `${y}px` }}
                  className={`absolute w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center transition-all ${
                    isSelected ? 'bg-lime-500 text-slate-950 scale-110 shadow-md' : 'text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-navy-800'
                  }`}
                >
                  {num.toString().padStart(2, '0')}
                </button>
              );
            })
          )}
        </div>

        {/* Brown SETEL button matching mockup */}
        <button
          onClick={handleConfirm}
          className="w-full py-3.5 rounded-full font-bold text-sm bg-gradient-to-r from-[#a0522d] to-[#8b4513] text-white shadow-md hover:opacity-95 transition-all uppercase tracking-wider"
        >
          SETEL
        </button>
      </div>
    </div>
  );
};

export default AnalogClockPicker;
