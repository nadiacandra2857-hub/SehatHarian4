import React, { createContext, useContext, useState, useEffect } from 'react';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('sehatharian_notifications');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'n1',
        type: 'sleep',
        title: 'Pengingat Waktu Tidur',
        message: '10 menit menuju jam tidurmu (22:00). Matikan layar dan bersiap istirahat nyenyak.',
        time: '21:50',
        read: false,
      },
      {
        id: 'n2',
        type: 'water',
        title: 'Pengingat Minum Air',
        message: 'Saatnya minum 200 ml air putih untuk memenuhi target hidrasi harianmu!',
        time: '14:30',
        read: false,
      },
      {
        id: 'n3',
        type: 'workout',
        title: 'Tantangan Olahraga Sore',
        message: 'Sore ini belum ada aktivitas fisik. Luangkan 15 menit untuk workout ringan yuk!',
        time: '16:00',
        read: true,
      },
      {
        id: 'n4',
        type: 'attendance',
        title: 'Presensi Harian',
        message: 'Selamat pagi! Jangan lupa lakukan Absen Hari Ini di Dashboard ya.',
        time: '08:00',
        read: true,
      },
      {
        id: 'n5',
        type: 'evaluation',
        title: 'Evaluasi Mingguan Siap',
        message: 'Laporan evaluasi kebiasaan tidur, air, dan workout minggumu telah diperbarui.',
        time: 'Kemarin',
        read: true,
      }
    ];
  });

  const [activeAlarm, setActiveAlarm] = useState(null);

  useEffect(() => {
    localStorage.setItem('sehatharian_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Request browser notification permission
  const requestBrowserPermission = async () => {
    if ('Notification' in window && Notification.permission !== 'granted' && Notification.permission !== 'denied') {
      try {
        const perm = await Notification.requestPermission();
        return perm === 'granted';
      } catch (e) {
        console.warn('Browser notifications not supported or blocked');
      }
    }
    return Notification.permission === 'granted';
  };

  // Sound Synthesizer via Web Audio API (cross-platform, zero external file dependency!)
  const playSoundChime = (type = 'chime', frequencies = [520, 660, 780]) => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      frequencies.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = type === 'alarm' ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + index * 0.12);
        
        gain.gain.setValueAtTime(0.2, ctx.currentTime + index * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + index * 0.12 + 0.6);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start(ctx.currentTime + index * 0.12);
        osc.stop(ctx.currentTime + index * 0.12 + 0.7);
      });
    } catch (err) {
      console.warn('Audio playback error', err);
    }
  };

  const addNotification = (notif) => {
    const newNotif = {
      id: 'n_' + Date.now(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false,
      ...notif,
    };
    setNotifications(prev => [newNotif, ...prev]);

    // Play chime sound
    playSoundChime('chime', [523, 659, 784]);

    // Send native browser notification if allowed
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(newNotif.title, {
        body: newNotif.message,
        icon: '/assets/LogoSehatHarian.png'
      });
    }
  };

  const markAsRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const clearNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <NotificationContext.Provider value={{
      notifications,
      unreadCount,
      addNotification,
      markAsRead,
      markAllAsRead,
      clearNotification,
      playSoundChime,
      requestBrowserPermission,
      activeAlarm,
      setActiveAlarm
    }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => useContext(NotificationContext);
