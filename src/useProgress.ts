/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { UserProgress, LeaderboardEntry, DuoNotification, ShopItem } from './types';

const INITIAL_PROGRESS: UserProgress = {
  currentTrackId: 'python',
  xp: 0,
  gems: 0,
  hearts: 5,
  lastHeartRestore: Date.now(),
  streak: 0,
  lastCompletedDate: null,
  completedLessons: [],
  league: 'Bronze',
  leaguePosition: 6,
  notificationsEnabled: false,
  isOffline: false
};

const INITIAL_LEADERBOARD: LeaderboardEntry[] = [
  { id: 'user_player', name: 'Você (Dev Aluno)', avatar: '🐳', xp: 0, streak: 0, isUser: true },
  { id: 'bot_1', name: 'Ana (Pythonista)', avatar: '👩‍💻', xp: 80, streak: 12, isUser: false, recentActivity: 'Concluiu Variáveis do Python!' },
  { id: 'bot_2', name: 'Carlos JS', avatar: '👨‍💻', xp: 60, streak: 8, isUser: false, recentActivity: 'Domou Arrow Functions!' },
  { id: 'bot_3', name: 'Marta IA', avatar: '🤖', xp: 40, streak: 21, isUser: false, recentActivity: 'Resolveu desafio de if/else.' },
  { id: 'bot_4', name: 'Lucas do Vite', avatar: '⚡', xp: 20, streak: 1, isUser: false, recentActivity: 'Iniciou módulo de Loops.' },
  { id: 'bot_5', name: 'Corujinha Duo', avatar: '🦉', xp: 100, streak: 55, isUser: false, recentActivity: 'Está vigiando suas ofensivas...' }
].sort((a, b) => b.xp - a.xp);

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: 'restore_hearts',
    title: 'Recarga de Vidas',
    description: 'Recupere todas as suas 5 vidas para poder continuar estudando à vontade.',
    cost: 50,
    icon: '❤️',
    actionType: 'restore_hearts'
  },
  {
    id: 'streak_freeze',
    title: 'Bloqueio de Ofensiva',
    description: 'Protege a sua ofensiva por um dia caso você esqueça de praticar amanhã.',
    cost: 100,
    icon: '❄️',
    actionType: 'streak_freeze'
  },
  {
    id: 'xp_boost',
    title: 'Super Poção de XP',
    description: 'Adiciona +50 XP bônus imediatamente ao seu progresso semanal.',
    cost: 80,
    icon: '🧪',
    actionType: 'xp_boost'
  }
];

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('codingo_progress');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Safely migrate or clean state if it corresponds to old simulated values with empty completed lessons
        if ((parsed.xp === 120 || parsed.streak === 3) && (!parsed.completedLessons || parsed.completedLessons.length === 0)) {
          return INITIAL_PROGRESS;
        }
        return parsed;
      } catch (e) {
        return INITIAL_PROGRESS;
      }
    }
    return INITIAL_PROGRESS;
  });

  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() => {
    const saved = localStorage.getItem('codingo_leaderboard');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Reset leaderboard entry if still having stale user credentials
        const userEntry = parsed.find((e: any) => e.isUser);
        if (userEntry && (userEntry.xp === 120 || userEntry.streak === 3)) {
          return INITIAL_LEADERBOARD;
        }
        return parsed;
      } catch (e) {
        return INITIAL_LEADERBOARD;
      }
    }
    return INITIAL_LEADERBOARD;
  });

  const [notifications, setNotifications] = useState<DuoNotification[]>(() => {
    const saved = localStorage.getItem('codingo_notifications');
    if (saved) {
      try {
        return JSON.parse(saved).map((n: any) => ({ ...n, timestamp: new Date(n.timestamp) }));
      } catch (e) {
        return [];
      }
    }
    return [
      {
        id: 'welcome',
        title: 'Bora Codar! 🦉',
        message: 'Bem-vindo ao codingo! Complete sua primeira lição em JavaScript ou Python hoje para ativar sua ofensiva!',
        timestamp: new Date(),
        read: false,
        type: 'system'
      }
    ];
  });

  const [lastSavedTime, setLastSavedTime] = useState<number>(Date.now());

  // Track hearts generation over time (1 heart every 30 minutes, or speed up for demo)
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev.hearts < 5) {
          const now = Date.now();
          const restoreInterval = 3 * 60 * 1000; // 3 minutes for simulation
          const elapsed = now - prev.lastHeartRestore;
          if (elapsed >= restoreInterval) {
            const addedHearts = Math.min(5 - prev.hearts, Math.floor(elapsed / restoreInterval));
            if (addedHearts > 0) {
              addNotification(
                'Vida Regenerada! ❤️',
                'Você ganhou uma nova vida de graça por esperar. Continue seus estudos!',
                'system'
              );
              return {
                ...prev,
                hearts: prev.hearts + addedHearts,
                lastHeartRestore: now - (elapsed % restoreInterval)
              };
            }
          }
        }
        return prev;
      });
    }, 15000); // Check every 15s

    return () => clearInterval(interval);
  }, []);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('codingo_progress', JSON.stringify(progress));
    setLastSavedTime(Date.now());
  }, [progress]);

  useEffect(() => {
    localStorage.setItem('codingo_leaderboard', JSON.stringify(leaderboard));
    setLastSavedTime(Date.now());
  }, [leaderboard]);

  useEffect(() => {
    localStorage.setItem('codingo_notifications', JSON.stringify(notifications));
    setLastSavedTime(Date.now());
  }, [notifications]);

  // Request/Toggle Native Push Notifications
  const toggleNotifications = async () => {
    if (!('Notification' in window)) {
      alert('Seu navegador não oferece suporte para notificações push.');
      return;
    }

    if (Notification.permission === 'granted') {
      setProgress(p => ({ ...p, notificationsEnabled: !p.notificationsEnabled }));
    } else {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        setProgress(p => ({ ...p, notificationsEnabled: true }));
        new Notification('Notificações Ativas! 🦉', {
          body: 'A coruja Duo vai lembrar você de programar diariamente!',
          icon: '/favicon.ico'
        });
      } else {
        alert('Você recusou as permissões de notificação. Você ainda pode ver notificações em nosso painel interno!');
      }
    }
  };

  const addNotification = (title: string, message: string, type: 'streak' | 'ranking' | 'daily' | 'system') => {
    const newNotif: DuoNotification = {
      id: Math.random().toString(),
      title,
      message,
      timestamp: new Date(),
      read: false,
      type
    };

    setNotifications(prev => [newNotif, ...prev]);

    // Send native push if enabled
    if (progress.notificationsEnabled && 'Notification' in window && Notification.permission === 'granted') {
      new Notification(title, {
        body: message,
        tag: type
      });
    }
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const setTrack = (trackId: 'python' | 'javascript') => {
    setProgress(p => ({ ...p, currentTrackId: trackId }));
  };

  const loseHeart = () => {
    setProgress(prev => {
      const nextHearts = Math.max(0, prev.hearts - 1);
      return {
        ...prev,
        hearts: nextHearts,
        lastHeartRestore: prev.hearts === 5 ? Date.now() : prev.lastHeartRestore
      };
    });
  };

  const buyItem = (item: ShopItem) => {
    if (progress.gems < item.cost) {
      alert('Você não tem gemas suficientes! complete lições para ganhar gemas.');
      return false;
    }

    setProgress(prev => {
      let hearts = prev.hearts;
      let xp = prev.xp;
      let gems = prev.gems - item.cost;

      if (item.actionType === 'restore_hearts') {
        hearts = 5;
      } else if (item.actionType === 'xp_boost') {
        xp += 50;
        // Bump user on the leaderboard immediately
        updateLeaderboardXP(50);
      } else if (item.actionType === 'streak_freeze') {
        addNotification(
          'Geladeira de Ofensiva Ativa ❄️',
          'Sua ofensiva de hoje está totalmente protegida contra desfalques!',
          'streak'
        );
      }

      return {
        ...prev,
        hearts,
        xp,
        gems
      };
    });

    return true;
  };

  const updateLeaderboardXP = (addedXP: number) => {
    setLeaderboard(prev => {
      const updated = prev.map(entry => {
        if (entry.isUser) {
          return { ...entry, xp: entry.xp + addedXP };
        }
        // Randomly bump bots slightly matching user momentum
        const botIncrease = Math.random() > 0.4 ? Math.floor(Math.random() * 20) + 5 : 0;
        return { ...entry, xp: entry.xp + botIncrease };
      });
      // Sort desc
      return updated.sort((a, b) => b.xp - a.xp);
    });
  };

  const completeLesson = (lessonId: string, xpReward: number, gemReward: number) => {
    const today = new Date().toISOString().split('T')[0];
    
    setProgress(prev => {
      const isAlreadyCompleted = prev.completedLessons.includes(lessonId);
      const nextCompleted = isAlreadyCompleted 
        ? prev.completedLessons 
        : [...prev.completedLessons, lessonId];

      // Calculate streak logic
      let currentStreak = prev.streak;
      if (prev.lastCompletedDate === null) {
        currentStreak = 1;
      } else {
        const lastDate = new Date(prev.lastCompletedDate);
        const currentDate = new Date(today);
        const diffTime = Math.abs(currentDate.getTime() - lastDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
          // Gained day streak
          currentStreak += 1;
          addNotification(
            `Ofensiva Aumentada! 🔥 ${currentStreak} Dias`,
            'Incrível! Você está mantendo o fogo do aprendizado aceso. Continue assim!',
            'streak'
          );
        } else if (diffDays > 1) {
          // Reset streak
          currentStreak = 1;
          addNotification(
            'Nova Ofensiva Iniciada! 🏃‍♂️',
            'Sua ofensiva anterior esfriou, mas hoje é um ótimo dia para começar uma nova sequência!',
            'streak'
          );
        }
      }

      return {
        ...prev,
        xp: prev.xp + xpReward,
        gems: prev.gems + gemReward,
        completedLessons: nextCompleted,
        lastCompletedDate: today,
        streak: currentStreak
      };
    });

    // Update player rank
    updateLeaderboardXP(xpReward);

    // Dynamic congratulation messages
    const duoReplies = [
      'Uau! Você arrasou nessa lição!',
      'Gostei de ver, seu código rodou liso!',
      'Mandou bem! Nenhuma linha de erro por enquanto.',
      'A coruja Duo está muito orgulhosa de você!'
    ];
    addNotification(
      'Lição Concluída! 🎉',
      `${duoReplies[Math.floor(Math.random() * duoReplies.length)]} +${xpReward} XP, +${gemReward} Gemas`,
      'system'
    );
  };

  const endWeeklyCompetition = () => {
    // Determine user standing
    const userIndex = leaderboard.findIndex(entry => entry.isUser);
    const userObj = leaderboard[userIndex];
    const userRank = userIndex + 1;
    
    let leagueBonus = 0;
    let rankMsg = '';
    let nextLeague = progress.league;

    const leaguesList: Array<UserProgress['league']> = ['Bronze', 'Prata', 'Ouro', 'Safira', 'Rubi', 'Diamante'];
    const currentLeagueIndex = leaguesList.indexOf(progress.league);

    if (userRank <= 3) {
      leagueBonus = userRank === 1 ? 150 : userRank === 2 ? 100 : 50;
      rankMsg = `Parabéns! Você terminou em ${userRank}º lugar e foi promovido!`;
      
      if (currentLeagueIndex < leaguesList.length - 1) {
        nextLeague = leaguesList[currentLeagueIndex + 1];
      }
    } else {
      rankMsg = `Você terminou em ${userRank}º lugar esta semana. Continue praticando para subir de Liga!`;
    }

    setProgress(p => ({
      ...p,
      gems: p.gems + leagueBonus,
      league: nextLeague
    }));

    // Reset leaderboard XP with slightly new baseline values to start a fresh competitive pool
    setLeaderboard([
      { id: 'user_player', name: 'Você (Dev Aluno)', avatar: '🐳', xp: 0, streak: progress.streak, isUser: true },
      { id: 'bot_1', name: 'Ana (Pythonista)', avatar: '👩‍💻', xp: Math.floor(Math.random() * 50) + 10, streak: 12, isUser: false, recentActivity: 'Reiniciou a semana com foco!' },
      { id: 'bot_2', name: 'Carlos JS', avatar: '👨‍💻', xp: Math.floor(Math.random() * 50) + 15, streak: 8, isUser: false, recentActivity: 'Estudando à noite.' },
      { id: 'bot_3', name: 'Marta IA', avatar: '🤖', xp: Math.floor(Math.random() * 50) + 20, streak: 21, isUser: false, recentActivity: 'Construindo robôs leves.' },
      { id: 'bot_4', name: 'Lucas do Vite', avatar: '⚡', xp: Math.floor(Math.random() * 40), streak: 1, isUser: false, recentActivity: 'Configurando rotas.' },
      { id: 'bot_5', name: 'Corujinha Duo', avatar: '🦉', xp: Math.floor(Math.random() * 60) + 30, streak: 56, isUser: false, recentActivity: 'Vigiando novos programadores.' }
    ].sort((a,b)=> b.xp - a.xp));

    addNotification(
      'Liga Concluída! 🏆',
      `${rankMsg} Você ganhou +${leagueBonus} gemas de bônus! Nova liga iniciada.`,
      'ranking'
    );
    
    alert(`Semana finalizada! \n\n${rankMsg}\nVocê ganhou +${leagueBonus} Gemas decorrentes da sua performance!`);
  };

  const toggleOfflineStatus = () => {
    setProgress(p => {
      const nextOffline = !p.isOffline;
      addNotification(
        nextOffline ? 'Modo Offline Ativado 📡' : 'Modo Online Restaurado 🌐',
        nextOffline 
          ? 'Estude à vontade! Suas lições estão pré-carregadas e o progresso será sincronizado localmente.'
          : 'Seu progresso da trilha está sincronizado na nuvem simulada do Codingo!',
        'system'
      );
      return { ...p, isOffline: nextOffline };
    });
  };

  // Manual Reset Progress for debugging / client request
  const resetProgress = () => {
    if (confirm('Tem certeza que deseja zerar todo o seu progresso no Codingo? Isso removerá suas conquistas, ofensiva e XP.')) {
      setProgress(INITIAL_PROGRESS);
      setLeaderboard(INITIAL_LEADERBOARD);
      setNotifications([
        {
          id: 'reset',
          title: 'Zerar Progresso Realizado ⭐',
          message: 'Seu progresso foi totalmente reiniciado. Faça valer desta vez!',
          timestamp: new Date(),
          read: false,
          type: 'system'
        }
      ]);
      localStorage.clear();
    }
  };

  // Export progress as local download JSON backup
  const exportProgressJSON = () => {
    try {
      const backupData = {
        progress,
        leaderboard,
        notifications
      };
      const jsonString = JSON.stringify(backupData, null, 2);
      const blob = new Blob([jsonString], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = `codingo_backup_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      addNotification(
        'Backup baixado! 💾',
        'Seu arquivo de backup do Codingo foi gerado e salvo no seu computador.',
        'system'
      );
    } catch (e) {
      alert('Erro ao tentar exportar o progresso.');
    }
  };

  // Import progress from uploaded JSON file string
  const importProgressJSON = (jsonString: string): boolean => {
    try {
      const parsed = JSON.parse(jsonString);
      if (!parsed.progress || !parsed.leaderboard) {
        alert('Este arquivo JSON não parece ser um backup válido do Codingo.');
        return false;
      }
      
      setProgress(parsed.progress);
      setLeaderboard(parsed.leaderboard);
      if (parsed.notifications) {
        setNotifications(parsed.notifications.map((n: any) => ({
          ...n,
          timestamp: new Date(n.timestamp)
        })));
      }
      
      addNotification(
        'Progresso Importado! 🔄',
        'Seu backup de progresso foi carregado com sucesso do seu computador.',
        'system'
      );
      return true;
    } catch (e) {
      alert('Erro ao analisar o arquivo de backup. Formato JSON inválido.');
      return false;
    }
  };

  return {
    progress,
    leaderboard,
    notifications,
    toggleNotifications,
    addNotification,
    markAllNotificationsRead,
    setTrack,
    loseHeart,
    buyItem,
    completeLesson,
    endWeeklyCompetition,
    toggleOfflineStatus,
    resetProgress,
    setProgress,
    lastSavedTime,
    exportProgressJSON,
    importProgressJSON
  };
}
