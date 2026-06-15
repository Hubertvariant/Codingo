/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, Trophy, ShoppingBag, Bell, Flame, Heart, Gem, 
  Settings, CheckCircle, Lock, Play, Sparkles, RefreshCw, 
  Wifi, WifiOff, Globe, ArrowRight, UserPlus, HelpCircle,
  Save, Upload
} from 'lucide-react';

import { useProgress, SHOP_ITEMS } from './useProgress';
import { LEARNING_TRACKS } from './lessonsData';
import { LessonModal } from './components/LessonModal';
import { Lesson } from './types';

export default function App() {
  const {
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
  } = useProgress();

  const [activeTab, setActiveTab] = useState<'aprender' | 'ranking' | 'loja' | 'notificações'>('aprender');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [selectedLevelId, setSelectedLevelId] = useState<string | null>(null);
  
  // Custom dialogs from Owl Duo
  const [duoMoodMsg, setDuoMoodMsg] = useState<string>(
    'Ei programador! Pronto para subir linhas de código hoje? Mantenha sua ofensiva acesa!'
  );

  const downloadStandaloneHTML = async () => {
    try {
      const response = await fetch('/index_standalone.html');
      if (!response.ok) {
        throw new Error('Falha ao obter o arquivo do aplicativo autônomo.');
      }
      const htmlText = await response.text();
      const blob = new Blob([htmlText], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = 'codingo_completo_offline.html';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (e) {
      alert('Não foi possível obter o arquivo de forma direta do navegador, mas você pode usar o arquivo index_standalone.html na pasta raiz do seu projeto!');
    }
  };

  const activeTrack = LEARNING_TRACKS.find(t => t.id === progress.currentTrackId) || LEARNING_TRACKS[0];

  const handleLevelClick = (levelId: string) => {
    // If user clicks currently active level details, toggle them.
    setSelectedLevelId(selectedLevelId === levelId ? null : levelId);
  };

  const startLesson = (lesson: Lesson) => {
    if (progress.hearts <= 0) {
      alert('Você está sem vidas! Recarregue suas vidas na Loja para continuar codificando.');
      setActiveTab('loja');
      return;
    }
    setActiveLesson(lesson);
  };

  const handleLessonCompletion = (xpReward: number, gemReward: number) => {
    if (activeLesson) {
      completeLesson(activeLesson.id, xpReward, gemReward);
      setActiveLesson(null);
      
      // Update Duo's quote
      const quotes = [
        'Código limpo alegra meu dia! Que tal fazer mais um módulo?',
        'Python ou JavaScript é como falar outra língua, mas mais lucrativo!',
        'A prática diária é o segredo do programador sênior. Ofensiva salva!',
        'Nossa! Aquela de ordenar código foi rápida hein!'
      ];
      setDuoMoodMsg(quotes[Math.floor(Math.random() * quotes.length)]);
    }
  };

  const handleOwlNudge = () => {
    const passiveAggressiveDuoQuotes = [
      'A coruja Duo avistou um bug no seu código... ah, não, era só falta de prática de hoje. 🦉',
      'Você sabia que perder uma ofensiva de programação faz a coruja chorar lágrimas binárias? 😢',
      'Sinto cheiro de café frio... e atraso nos seus commits diários! Pratique já.',
      'Sua mãe me ligou preocupada porque você ainda não declarou variáveis hoje. Anda, 5 minutinhos!',
      'Um desenvolvedor que não pratica se torna um desenvolvedor que pede ajuda para explicar loop for... cruzes!'
    ];
    const picked = passiveAggressiveDuoQuotes[Math.floor(Math.random() * passiveAggressiveDuoQuotes.length)];
    setDuoMoodMsg(picked);
    
    // Play funny mock sound alarm or prompt
    addNotification('Aviso da Coruja 🦉', picked, 'daily');
  };

  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col md:flex-row pb-20 md:pb-0 font-sans antialiased text-slate-100">
      
      {/* LEFT SIDEBAR NAVIGATION: Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900/55 border-r border-slate-850 p-6 fixed h-full justify-between z-10 backdrop-blur-md" id="desktop_sidebar">
        <div className="flex flex-col gap-8">
          {/* Logo Title Duo */}
          <div className="flex items-center gap-3">
            <span className="text-4xl select-none filter drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]">🦉</span>
            <div>
              <h1 className="text-xl font-black text-indigo-400 tracking-tight leading-none">Codingo</h1>
              <span className="text-[10px] font-mono font-extrabold text-slate-400">code.learn()</span>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="flex flex-col gap-2">
            <button
              onClick={() => { setActiveTab('aprender'); setSelectedLevelId(null); }}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-bold transition-all ${
                activeTab === 'aprender'
                  ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.12)]'
                  : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200 border border-transparent'
              }`}
              id="nav_learn_btn"
            >
              <BookOpen className="w-5 h-5" />
              <span>Aprender</span>
            </button>

            <button
              onClick={() => setActiveTab('ranking')}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-bold transition-all relative ${
                activeTab === 'ranking'
                  ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.12)]'
                  : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200 border border-transparent'
              }`}
              id="nav_ranking_btn"
            >
              <Trophy className="w-5 h-5" />
              <span>Competir</span>
              <span className="absolute right-3 bg-indigo-600 text-white text-[10px] py-[2px] px-2 rounded-full font-sans uppercase">
                {progress.league}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('loja')}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-bold transition-all ${
                activeTab === 'loja'
                  ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.12)]'
                  : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200 border border-transparent'
              }`}
              id="nav_shop_btn"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>Loja do Duo</span>
            </button>

            <button
              onClick={() => { setActiveTab('notificações'); markAllNotificationsRead(); }}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-bold transition-all relative ${
                activeTab === 'notificações'
                  ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.12)]'
                  : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200 border border-transparent'
              }`}
              id="nav_notif_btn"
            >
              <Bell className="w-5 h-5" />
              <span>Notificações</span>
              {unreadNotificationsCount > 0 && (
                <span className="absolute right-4 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {unreadNotificationsCount}
                </span>
              )}
            </button>
          </nav>
        </div>

        {/* Developer Action Toolbar - bottom of sidebar */}
        <div className="flex flex-col gap-4 border-t border-slate-800 pt-6">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
            <Globe className="w-4 h-4 text-indigo-400" />
            <span>Versão Web v1.4.2</span>
          </div>

          <button
            onClick={resetProgress}
            className="w-full py-2 bg-slate-900 hover:bg-red-950/40 hover:text-red-400 text-slate-500 text-xs font-bold rounded-xl transition border border-slate-800"
            id="reset_progress_system_btn"
          >
            Zerar Todo o Progresso
          </button>
        </div>
      </aside>

      {/* MOBILE BOTTOM NAVIGATION: Phone devices */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900/90 border-t border-slate-800 p-2 flex justify-around items-center z-10 backdrop-blur-md shadow-lg" id="mobile_navbar">
        <button
          onClick={() => { setActiveTab('aprender'); setSelectedLevelId(null); }}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'aprender' ? 'text-indigo-400' : 'text-slate-400'
          }`}
        >
          <BookOpen className="w-5 h-5" />
          <span>Aprender</span>
        </button>

        <button
          onClick={() => setActiveTab('ranking')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'ranking' ? 'text-indigo-400' : 'text-slate-400'
          }`}
        >
          <Trophy className="w-5 h-5" />
          <span>Competir</span>
        </button>

        <button
          onClick={() => setActiveTab('loja')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'loja' ? 'text-indigo-400' : 'text-slate-400'
          }`}
        >
          <ShoppingBag className="w-5 h-5" />
          <span>Loja</span>
        </button>

        <button
          onClick={() => { setActiveTab('notificações'); markAllNotificationsRead(); }}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl text-xs font-bold transition-all relative ${
            activeTab === 'notificações' ? 'text-indigo-400' : 'text-slate-400'
          }`}
        >
          <Bell className="w-5 h-5" />
          <span>Notificações</span>
          {unreadNotificationsCount > 0 && (
            <span className="absolute top-1 right-3 bg-red-500 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
              {unreadNotificationsCount}
            </span>
          )}
        </button>
      </nav>

      {/* MAIN LAYOUT CANVAS CONTAINER */}
      <div className="flex-1 md:pl-64 flex flex-col min-w-0">
        
        {/* HUD INSTRUMENT BAR */}
        <header className="bg-slate-950/80 border-b border-slate-900 px-6 py-4 flex items-center justify-between sticky top-0 z-10 backdrop-blur-md shadow-2xl shadow-indigo-950/5" id="hud_header">
          
          {/* Leftside: Learning Track Dropdown Switch */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-extrabold text-slate-500 uppercase hidden sm:inline">Trilha Ativa:</span>
            <div className="relative">
              <select
                value={progress.currentTrackId}
                onChange={(e) => setTrack(e.target.value as any)}
                className="pl-3 pr-8 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-850 font-bold text-sm rounded-xl cursor-pointer text-slate-200 outline-none appearance-none"
                id="select_track_dropdown"
              >
                <option value="python">Python 🐍</option>
                <option value="javascript">JavaScript ⚡</option>
              </select>
              <span className="absolute right-2 top-3 pointer-events-none text-xs text-slate-400">▼</span>
            </div>
          </div>

          {/* Rightside: Gamified metrics HUD */}
          <div className="flex items-center gap-4 sm:gap-6">
            
            {/* Offline Button Badge */}
            <button
              onClick={toggleOfflineStatus}
              className={`p-2 rounded-xl text-xs font-bold font-mono transition-all flex items-center gap-2 border ${
                progress.isOffline 
                  ? 'bg-amber-500/10 text-amber-400 border-amber-500/30 hover:bg-amber-500/20 shadow-lg shadow-amber-500/5' 
                  : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20 shadow-lg shadow-emerald-500/5'
              }`}
              title="Clique para alternar o modo de rede"
              id="offline_mode_toggle_header"
            >
              {progress.isOffline ? (
                <>
                  <WifiOff className="w-4 h-4 text-amber-400" />
                  <span className="hidden xs:inline">Offline</span>
                </>
              ) : (
                <>
                  <Wifi className="w-4 h-4 text-emerald-400" />
                  <span className="hidden xs:inline">Online</span>
                </>
              )}
            </button>

            {/* Streak Counter with fire */}
            <div className="flex items-center gap-2 px-3 py-1 bg-slate-900 rounded-full border border-slate-800 text-orange-500 hover:bg-slate-850 transition" title="Dia(s) de Ofensiva! Seque ou mantenha!">
              <Flame className="w-5 h-5 fill-current animate-pulse text-orange-500" />
              <span className="font-bold text-sm">{progress.streak} Dias</span>
            </div>

            {/* Gem count */}
            <div className="flex items-center gap-2 px-3 py-1 bg-slate-900 rounded-full border border-slate-800 text-cyan-400 hover:bg-slate-850 transition" title="Joias ganhas">
              <Gem className="w-5 h-5 fill-current text-cyan-400" />
              <span className="font-bold text-sm">{progress.gems}</span>
            </div>

            {/* Hearts remaining */}
            <div className="flex items-center gap-2 px-3 py-1 bg-slate-900 rounded-full border border-slate-800 text-red-400 hover:bg-slate-850 transition" title="Vidas de erro">
              <Heart className="w-5 h-5 fill-current text-red-500" />
              <span className="font-bold text-sm">{progress.hearts}</span>
            </div>
          </div>
        </header>

        {/* CONTAINER CONTENT ROUTER MAPS */}
        <main className="p-6 max-w-5xl w-full mx-auto flex-1 flex flex-col lg:flex-row gap-6">
          
          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              
              {/* TAB 1: LEARN (APRENDER) */}
              {activeTab === 'aprender' && (
                <motion.div
                  key="aprender"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="flex flex-col gap-6"
                >
                  {/* Track Info Card */}
                  <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900/40 rounded-3xl p-6 text-slate-100 border border-indigo-500/20 shadow-2xl shadow-indigo-950/40 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="absolute right-0 top-0 text-[180px] opacity-10 select-none translate-x-20 -translate-y-20 font-sans">
                      {activeTrack.icon}
                    </div>
                    <div className="z-10">
                      <div className="flex items-center gap-3">
                        <span className="text-4xl p-2 bg-indigo-500/15 rounded-2xl border border-indigo-500/20">{activeTrack.icon}</span>
                        <div>
                          <span className="text-[10px] font-mono font-extrabold uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2 py-1 rounded">TRILHA ATIVA</span>
                          <h2 className="text-2xl font-black mt-1 text-white">{activeTrack.title}</h2>
                        </div>
                      </div>
                      <p className="text-slate-350 text-sm mt-3 max-w-md">
                        {activeTrack.description}
                      </p>
                    </div>

                    <div className="bg-indigo-500/10 backdrop-blur-md p-4 rounded-2xl border border-indigo-500/25 z-10 flex flex-col items-center min-w-[120px] text-center shadow-[0_0_15px_rgba(99,102,241,0.05)]">
                      <span className="text-xs text-indigo-300">Progresso</span>
                      <span className="text-4xl font-black mt-1 text-white">
                        {progress.completedLessons.filter(id => id.startsWith(activeTrack.id === 'python' ? 'py' : 'js')).length}
                      </span>
                      <span className="text-[10px] text-indigo-400/70">lições dominadas</span>
                    </div>
                  </div>

                  {/* DUOLINGO OWL PASSIVE AGGRESSIVE CUE BAR */}
                  <div className="bg-slate-900/50 p-4 rounded-3xl border border-slate-800 shadow-xl shadow-slate-950/10 flex items-center md:items-start gap-4 backdrop-blur">
                    <button 
                      onClick={handleOwlNudge}
                      className="text-5xl transform hover:scale-110 active:scale-95 transition-transform filter drop-shadow-[0_0_10px_rgba(99,102,241,0.3)]" 
                      title="Cutucar a coruja Duo! 🦉"
                    >
                      🦉
                    </button>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-extrabold text-indigo-400 bg-indigo-500/10 border border-indigo-500/15 rounded px-2 py-0.5 uppercase tracking-wider">Suporte do Professor Duo</h4>
                        <button 
                          onClick={handleOwlNudge} 
                          className="text-[11px] text-slate-450 hover:text-indigo-400 font-bold transition"
                        >
                          Cutucar Coruja
                        </button>
                      </div>
                      <p className="text-sm text-slate-300 italic mt-2 leading-relaxed">
                        "{duoMoodMsg}"
                      </p>
                    </div>
                  </div>

                  {/* MAIN SNAKE TRAIL */}
                  <div className="flex flex-col items-center py-8 relative gap-10">
                    <span className="absolute top-0 bottom-0 w-2 bg-slate-850 -z-10 rounded"></span>

                    {activeTrack.levels.map((level, lvlIdx) => {
                      const isLevelUnlocked = lvlIdx === 0 || progress.completedLessons.some(id => {
                        // Check if previous level has some completed lessons
                        const prevLevel = activeTrack.levels[lvlIdx - 1];
                        return prevLevel && prevLevel.lessons.some(l => l.id === id);
                      });

                      // Alternate alignment: left, center, right, center ... like Duolingo
                      const alignments = ['justify-center', 'justify-start md:translate-x-12', 'justify-center', 'justify-end md:-translate-x-12', 'justify-center'];
                      const alignment = alignments[lvlIdx % alignments.length];

                      return (
                        <div key={level.id} className="w-full flex flex-col items-center gap-3">
                          
                          {/* Node Row container */}
                          <div className={`w-full flex ${alignment}`}>
                            <div className="flex flex-col items-center">
                              
                              {/* Pulse Effect for current active level */}
                              <div className="relative">
                                {isLevelUnlocked && !progress.completedLessons.includes(level.lessons[0]?.id) && (
                                  <span className="absolute inset-0 rounded-full bg-indigo-500 opacity-40 animate-ping"></span>
                                )}
                                
                                <button
                                  onClick={() => isLevelUnlocked && handleLevelClick(level.id)}
                                  disabled={!isLevelUnlocked}
                                  className={`w-20 h-20 rounded-full flex items-center justify-center text-3xl transition-all active:scale-90 relative ${
                                    isLevelUnlocked
                                      ? progress.completedLessons.includes(level.lessons[0]?.id)
                                        ? 'bg-slate-850 text-white hover:bg-slate-800 shadow-lg border-b-4 border-indigo-750 cursor-pointer border border-emerald-500/50'
                                        : 'bg-indigo-650 text-white hover:bg-indigo-550 shadow-2xl shadow-indigo-600/30 border-b-4 border-indigo-850 cursor-pointer'
                                      : 'bg-slate-900 text-slate-600 border-b-4 border-slate-950 cursor-not-allowed border border-slate-850'
                                  }`}
                                  id={`level_node_${level.id}`}
                                >
                                  {isLevelUnlocked ? (
                                    progress.completedLessons.includes(level.lessons[0]?.id) ? '⭐' : '🔥'
                                  ) : (
                                    <Lock className="w-6 h-6 text-slate-600" />
                                  )}
                                </button>
                              </div>

                              <div className="text-center mt-2 max-w-[140px]">
                                <h4 className="text-xs font-black text-slate-100 line-clamp-1">{level.title}</h4>
                                <span className={`text-[10px] uppercase font-mono ${isLevelUnlocked ? 'text-indigo-400 font-bold' : 'text-slate-550'}`}>
                                  {isLevelUnlocked ? 'Disponível' : 'Bloqueado'}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Level lessons popover panel, shown on select */}
                          {selectedLevelId === level.id && (
                            <motion.div 
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              className="w-full xs:w-80 bg-slate-905 border border-indigo-500/30 p-5 rounded-3xl shadow-2xl shadow-indigo-500/10 backdrop-blur z-10 flex flex-col gap-3 text-left"
                              id={`lessons_panel_${level.id}`}
                            >
                              <div className="flex justify-between items-start border-b border-slate-800 pb-2">
                                <div>
                                  <h3 className="font-bold text-slate-100 text-sm">{level.title}</h3>
                                  <p className="text-xs text-slate-400 mt-1">{level.description}</p>
                                </div>
                                <span className="text-lg">🐍</span>
                              </div>

                              <div className="flex flex-col gap-2">
                                {level.lessons.map((lesson) => {
                                  const isCompleted = progress.completedLessons.includes(lesson.id);
                                  return (
                                    <div 
                                      key={lesson.id} 
                                      className="p-3 bg-slate-950/60 hover:bg-slate-900/80 rounded-2xl flex items-center justify-between border border-slate-850 transition-colors"
                                      id={`lesson_item_${lesson.id}`}
                                    >
                                      <div className="flex-1 min-w-0 pr-2">
                                        <div className="flex items-center gap-2">
                                          {isCompleted ? (
                                            <CheckCircle className="w-4 h-4 text-emerald-400 fill-current" />
                                          ) : (
                                            <span className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.8)] animate-pulse"></span>
                                          )}
                                          <span className="font-bold text-xs truncate block text-slate-200">{lesson.title}</span>
                                        </div>
                                        <span className="text-[10px] text-slate-400 block truncate mt-1">{lesson.description}</span>
                                      </div>

                                      <button
                                        onClick={() => startLesson(lesson)}
                                        className="py-1.5 px-3 bg-indigo-650 hover:bg-indigo-550 text-white text-[10px] uppercase font-black rounded-xl border-b-2 border-indigo-850 transition shadow"
                                        id={`start_lesson_btn_${lesson.id}`}
                                      >
                                        {isCompleted ? 'Replay' : 'Iniciar'}
                                      </button>
                                    </div>
                                  );
                                })}
                              </div>
                            </motion.div>
                          )}

                        </div>
                      );
                    })}
                  </div>

                </motion.div>
              )}

              {/* TAB 2: COMPETITION (LEADERBOARD) */}
              {activeTab === 'ranking' && (
                <motion.div
                  key="ranking"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="flex flex-col gap-6"
                >
                  {/* League Banner */}
                  <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950/40 rounded-3xl p-6 text-slate-100 border border-indigo-500/20 shadow-xl relative overflow-hidden flex items-center justify-between gap-4">
                    <div>
                      <span className="text-xs bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 px-3 py-1 rounded-full font-bold uppercase tracking-wider">Liga Semanal</span>
                      <h2 className="text-3xl font-black mt-2 text-white">Liga {progress.league}</h2>
                      <p className="text-slate-350 text-sm mt-2 max-w-sm">
                        Compita acumulando XP! Termine no Top 3 do ranking de amigos para ser promovido de liga e ganhar gemas!
                      </p>
                    </div>
                    <span className="text-5xl select-none animate-bounce">🏆</span>
                  </div>

                  {/* Leaderboard Competitors */}
                  <div className="bg-slate-900/60 rounded-3xl border border-slate-850 overflow-hidden shadow-2xl backdrop-blur">
                    <div className="bg-slate-900/90 px-6 py-4 border-b border-slate-850 flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-400 uppercase">Tabela de Classificação</span>
                      <span className="text-xs font-bold text-indigo-400 uppercase">Finaliza em: 23 hrs</span>
                    </div>

                    <div className="divide-y divide-slate-850">
                      {leaderboard.map((player, idx) => {
                        const rank = idx + 1;
                        // Styles for top 3
                        const medalColors = rank === 1 ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/30 shadow-[0_0_10px_rgba(234,179,8,0.15)]' : 
                                            rank === 2 ? 'bg-slate-800 text-slate-300 border-slate-700/50' : 
                                            rank === 3 ? 'bg-amber-600/10 text-amber-500 border-amber-605/30 shadow-[0_0_10px_rgba(217,119,6,0.15)]' :
                                            'bg-slate-900/50 text-slate-400 border-slate-800';

                        return (
                          <div 
                            key={player.id} 
                            className={`flex items-center justify-between px-6 py-4 transition ${
                              player.isUser ? 'bg-indigo-500/10 border-l-4 border-indigo-500 text-white' : 'hover:bg-slate-800/40 text-slate-350'
                            }`}
                            id={`ranking_row_${idx}`}
                          >
                            <div className="flex items-center gap-4">
                              {/* Position */}
                              <span className={`w-8 h-8 rounded-full flex items-center justify-center font-black border text-xs sm:text-sm ${medalColors}`}>
                                {rank}
                              </span>
                              
                              {/* Mascot */}
                              <span className="text-2xl">{player.avatar}</span>

                              <div>
                                <h4 className="font-bold text-sm sm:text-base flex items-center gap-2 text-slate-200">
                                  <span>{player.name}</span>
                                  {player.isUser && (
                                    <span className="text-[9px] bg-indigo-505 text-white px-2 py-[2px] rounded uppercase font-mono">Você</span>
                                  )}
                                </h4>
                                {player.recentActivity && (
                                  <span className="text-[10px] text-slate-400 block">{player.recentActivity}</span>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center gap-3">
                              <span className="font-black text-sm text-slate-200">{player.xp} XP</span>
                              {player.streak > 0 && (
                                <span className="text-xs text-orange-500 font-bold flex items-center gap-1">
                                  <span>🔥</span>
                                  <span>{player.streak}d</span>
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Manual trigger for Demo Promotion */}
                  <div className="bg-indigo-950/20 p-6 rounded-3xl border border-indigo-505/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="font-bold text-slate-100 text-sm">Pronto para a entrega de Prêmios?</h4>
                      <p className="text-xs text-slate-400 mt-1">Clique para fechar a semana de competição fictícia e receber suas recompensas!</p>
                    </div>

                    <button
                      onClick={endWeeklyCompetition}
                      className="py-3 px-6 bg-indigo-650 hover:bg-indigo-550 text-white font-bold rounded-2xl border-b-4 border-indigo-850 active:border-b-0 hover:translate-y-[2px] active:translate-y-[4px] text-xs uppercase"
                      id="finish_week_btn"
                    >
                      Finalizar Semana
                    </button>
                  </div>

                </motion.div>
              )}

              {/* TAB 3: THE SHOP (LOJA) */}
              {activeTab === 'loja' && (
                <motion.div
                  key="loja"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="flex flex-col gap-6"
                >
                  <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-cyan-950/40 rounded-3xl p-6 text-slate-100 border border-cyan-500/20 shadow-xl relative overflow-hidden flex items-center justify-between gap-4">
                    <div>
                      <span className="text-xs bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 px-3 py-1 rounded-full font-bold uppercase tracking-wider">Lojinha do Duo</span>
                      <h2 className="text-3xl font-black mt-2 text-white">Gaste Suas Gemas</h2>
                      <p className="text-slate-350 text-sm mt-2 max-w-sm">
                        Use os cristais azuis acumulados acertando exercícios para adquirir vidas extras, proteção de ofensiva e estimulantes!
                      </p>
                    </div>
                    <span className="text-5xl select-none animate-spin-slow">💎</span>
                  </div>

                  {/* Shop Items Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {SHOP_ITEMS.map((item) => (
                      <div 
                        key={item.id} 
                        className="bg-slate-900/60 backdrop-blur p-5 rounded-3xl border border-slate-800 flex flex-col justify-between gap-4 shadow-2xl"
                        id={`shop_item_card_${item.id}`}
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-4xl">{item.icon}</span>
                            <span className="text-xs font-extrabold text-cyan-400 bg-cyan-500/10 border border-cyan-500/25 px-2 py-1 rounded-lg flex items-center gap-1">
                              <Gem className="w-3 h-3 fill-current text-cyan-400" />
                              <span>{item.cost} Gemas</span>
                            </span>
                          </div>

                          <h3 className="font-extrabold text-base mt-4 text-slate-200">{item.title}</h3>
                          <p className="text-xs text-slate-400 mt-2 leading-relaxed">{item.description}</p>
                        </div>

                        <button
                          onClick={() => {
                            const success = buyItem(item);
                            if (success) {
                              alert(`Sucesso! Você comprou: ${item.title}`);
                            }
                          }}
                          className="w-full py-3 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:opacity-90 text-white font-extrabold text-xs uppercase rounded-xl border-b-4 border-indigo-850 active:border-b-0 hover:translate-y-[2px] active:translate-y-[4px] cursor-pointer"
                          id={`purchase_btn_${item.id}`}
                        >
                          Comprar Item
                        </button>
                      </div>
                    ))}
                  </div>

                </motion.div>
              )}

              {/* TAB 4: NOTIFICATIONS LIST (BELL) */}
              {activeTab === 'notificações' && (
                <motion.div
                  key="notificações"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="flex flex-col gap-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-black text-slate-100">Notificações Recentes</h2>
                      <p className="text-xs text-slate-400 mt-1">Lembretes e avisos da coruja para manter sua dedicação</p>
                    </div>

                    <button
                      onClick={toggleNotifications}
                      className="py-2 px-4 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-bold rounded-xl text-xs flex items-center gap-1 hover:bg-indigo-500/20 cursor-pointer transition"
                      id="push_toggle_btn"
                    >
                      {progress.notificationsEnabled ? 'Desativar Push' : 'Ativar Push Real'}
                    </button>
                  </div>

                  <div className="flex flex-col gap-3">
                    {notifications.map((notif) => (
                      <div 
                        key={notif.id} 
                        className={`p-4 bg-slate-900/60 backdrop-blur rounded-2xl border border-slate-850 shadow-md flex gap-4 items-start ${
                          !notif.read ? 'border-l-4 border-l-indigo-500' : ''
                        }`}
                        id={`notif_card_${notif.id}`}
                      >
                        <span className="text-2xl select-none">
                          {notif.type === 'streak' ? '🔥' : notif.type === 'ranking' ? '🏆' : '🦉'}
                        </span>
                        <div>
                          <h4 className="font-bold text-sm text-slate-200">{notif.title}</h4>
                          <p className="text-xs text-slate-400 mt-1 leading-relaxed">{notif.message}</p>
                          <span className="text-[10px] text-slate-500 block mt-2 font-mono">
                            {notif.timestamp.toLocaleTimeString()} - {notif.timestamp.toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    ))}

                    {notifications.length === 0 && (
                      <div className="text-center py-12 text-slate-500 text-sm bg-slate-900/30 rounded-3xl border border-slate-850">
                        Nenhuma notificação por enquanto. Fique tranquilo, a coruja avisará se precisar de algo!
                      </div>
                    )}
                  </div>

                </motion.div>
              )}

            </AnimatePresence>
          </div>

          {/* DOCK BAR / RIGHT COLUMN WITH STATS AND CHALLENGE BADGES (Desktop focus) */}
          <section className="w-full lg:w-80 flex flex-col gap-6" id="right_stats_column">
            
            {/* Daily Chest block */}
            <div className="bg-gradient-to-br from-slate-900 to-amber-950/20 text-slate-100 p-5 rounded-3xl border border-amber-500/15 shadow-2xl">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs uppercase font-extrabold tracking-wider bg-amber-500/10 border border-amber-500/20 text-amber-400 px-2 py-1 rounded">Desafio do Dia</span>
                <span className="text-lg">💰</span>
              </div>
              <h3 className="font-extrabold text-sm mb-2 text-slate-100">Complete 3 Exercícios Interativos</h3>
              <p className="text-xs text-slate-400 leading-relaxed">Ganhe +50 XP extras se você completar qualquer nível sem perder todas as vidas hoje.</p>

              {/* Fake progress bar */}
              <div className="bg-slate-800 h-2 rounded-full mt-4 relative">
                <div 
                  className="bg-gradient-to-r from-amber-500 to-yellow-400 h-full rounded-full shadow-[0_0_8px_rgba(245,158,11,0.4)]"
                  style={{ width: `${Math.min(100, (progress.completedLessons.length * 50))}%` }}
                ></div>
              </div>
              <span className="text-[10px] text-amber-400/60 font-mono mt-2 block text-right">
                {progress.completedLessons.length} / 2 concluídos
              </span>
            </div>

            {/* User Profile Summary */}
            <div className="bg-slate-900/60 p-5 rounded-3xl border border-slate-850 shadow-2xl backdrop-blur flex flex-col gap-4">
              <span className="text-xs uppercase font-extrabold text-slate-400">Seu Perfil de Aluno</span>
              
              <div className="flex items-center gap-3">
                <span className="text-4xl bg-slate-950 p-2 rounded-2xl select-none border border-slate-850">🐳</span>
                <div>
                  <h4 className="font-bold text-sm text-slate-200">Dev Codificador</h4>
                  <span className="text-[10px] font-mono text-slate-500 uppercase">Liga {progress.league}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-slate-800 pt-4">
                <div className="bg-slate-950/60 p-3 rounded-2xl text-center border border-slate-850/80">
                  <span className="text-[10px] text-slate-500 block uppercase">Total Acumulado</span>
                  <span className="text-lg font-black mt-1 block text-slate-105">{progress.xp} XP</span>
                </div>
                <div className="bg-slate-950/60 p-3 rounded-2xl text-center border border-slate-850/80">
                  <span className="text-[10px] text-slate-500 block uppercase">Gemas Salvas</span>
                  <span className="text-lg font-black mt-1 block text-slate-105">{progress.gems} 💎</span>
                </div>
              </div>
            </div>

            {/* Backup & Save Manager (Salvar no Computador) */}
            <div className="bg-slate-900/60 p-5 rounded-3xl border border-slate-850 shadow-2xl flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xl">💾</span>
                  <h4 className="font-extrabold text-xs text-indigo-400 uppercase tracking-wider font-sans">Salvamento Local</h4>
                </div>
                {/* Auto-save badge */}
                <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="text-[9px] text-emerald-400/90 uppercase font-mono font-bold font-sans">Ativo</span>
                </div>
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                Seu progresso é gravado <strong>automaticamente</strong> de forma instantânea em seu navegador! Para transferir ou guardar cópias extras, use o painel:
              </p>

              {/* Saved status text */}
              <div className="text-[10px] font-mono text-slate-500 flex justify-between items-center bg-slate-950/80 px-3 py-1.5 rounded-xl border border-slate-850">
                <span>Auto-salvo por último:</span>
                <span className="text-indigo-400 font-bold">
                  {new Date(lastSavedTime).toLocaleTimeString()}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-1">
                {/* Export button */}
                <button
                  onClick={exportProgressJSON}
                  className="py-2.5 px-3 bg-slate-950 border border-slate-850 hover:bg-slate-800 text-slate-200 hover:text-white font-bold text-[10px] rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer"
                  id="export_backup_sidebar_btn"
                >
                  <Save className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Baixar Backup</span>
                </button>

                {/* Import button using a hidden file input */}
                <label
                  className="py-2.5 px-3 bg-indigo-650 hover:bg-indigo-550 text-white font-black text-[10px] rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer text-center"
                  id="import_backup_sidebar_label"
                >
                  <Upload className="w-3.5 h-3.5 text-white animate-bounce-short" />
                  <span>Carregar Backup</span>
                  <input
                    type="file"
                    accept=".json"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const reader = new FileReader();
                      reader.onload = (evt) => {
                        const text = evt.target?.result as string;
                        importProgressJSON(text);
                      };
                      reader.readAsText(file);
                      // Reset to allow selecting same file again
                      e.target.value = '';
                    }}
                  />
                </label>
              </div>

              {/* Standalone Project Downloader */}
              <button
                onClick={downloadStandaloneHTML}
                className="w-full py-3 px-4 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 border border-indigo-500/30 text-white font-extrabold text-[11px] rounded-2xl flex items-center justify-center gap-2 transition cursor-pointer"
                id="download_standalone_html_btn"
              >
                <span>🌍</span>
                <span>Baixar Projeto Standalone HTML</span>
              </button>
            </div>

            {/* Quick Helper Explaining the App */}
            <div className="bg-gradient-to-br from-slate-900 to-indigo-950/20 text-slate-300 p-5 rounded-3xl border border-indigo-500/15 shadow-2xl">
              <div className="flex items-center gap-2 mb-3">
                <HelpCircle className="w-5 h-5 text-indigo-400" />
                <h4 className="font-extrabold text-xs text-indigo-400 uppercase tracking-wider">Como funciona?</h4>
              </div>

              <ul className="text-[11px] space-y-2 leading-relaxed">
                <li className="flex items-start gap-1">
                  <span className="text-indigo-450 font-black">•</span>
                  <span><strong>Modo Offline:</strong> O Codingo sincroniza com seu browser, permitindo estudar sem internet ativa!</span>
                </li>
                <li className="flex items-start gap-1">
                  <span className="text-indigo-450 font-black">•</span>
                  <span><strong>Desfalque de Vidas:</strong> Errar respostas consome vidas. Compre mais recargas na Lojinha!</span>
                </li>
                <li className="flex items-start gap-1">
                  <span className="text-indigo-450 font-black">•</span>
                  <span><strong>Promover de Liga:</strong> Use a Liga Fictícia Semanal para ver seu progresso contra oponentes automáticos.</span>
                </li>
              </ul>
            </div>

          </section>

        </main>
      </div>

      {/* DETAILED ACTIVE LESSON FULL SCREEN ROOM MODAL */}
      {activeLesson && (
        <LessonModal
          lesson={activeLesson}
          hearts={progress.hearts}
          gems={progress.gems}
          onLoseHeart={loseHeart}
          onComplete={handleLessonCompletion}
          onClose={() => setActiveLesson(null)}
          onBuyHearts={() => {
            const bought = buyItem(SHOP_ITEMS[0]);
            if (bought) {
              alert('Vidas recarregadas com sucesso! Continue sua lição.');
            }
          }}
        />
      )}

    </div>
  );
}
