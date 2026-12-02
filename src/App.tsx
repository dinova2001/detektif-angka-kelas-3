import { useCallback, useEffect, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { TopBar } from './components/TopBar';
import { CoverScreen, MenuBoardScreen } from './components/screens/CoverAndMenu';
import { GuideScreen, ObjectiveScreen } from './components/screens/GuideAndObjective';
import {
  FindCluesScreen,
  PemantikScreen,
  ReadingStoryScreen,
} from './components/screens/IntroMissions';
import {
  ChooseOperationScreen,
  SolveMissionsScreen,
} from './components/screens/OperationAndSolve';
import {
  Quiz1Screen,
  Quiz2Screen,
  Quiz3Screen,
  SummaryOrderScreen,
} from './components/screens/SummaryAndQuiz';
import {
  CompletionScreen,
  ReferencesScreen,
  ReflectionScreen,
} from './components/screens/ClosingScreens';
import { CustomStudioScreen } from './components/screens/CustomStudioScreen';
import { SCREEN_META } from './logic/detectiveLogic';
import type { AppProgress, AppViewId, ReflectionData, ScreenId } from './types/mpi';
import { soundManager } from './utils/audio';

const STORAGE_PROGRESS_KEY = 'detektif_matematika_progress_v1';
const STORAGE_REFLECTION_KEY = 'detektif_matematika_reflection_v1';

const DEFAULT_PROGRESS: AppProgress = {
  visitedScreens: ['H01'],
  completedScreens: [],
  quiz1Correct: false,
  quiz2Correct: false,
  quiz3Part1Correct: false,
  quiz3Part2Correct: false,
  missionsCompletedCount: 0,
  reflectionSaved: false,
};

const DEFAULT_REFLECTION: ReflectionData = {
  feeling: '',
  easiestStep: '',
  confusingPart: '',
  operationReasoning: '',
  learnedToday: '',
};

const RETRYABLE_SCREENS: ScreenId[] = [
  'H05',
  'H06',
  'H07',
  'H08',
  'H09',
  'H10',
  'H11',
  'H12',
  'H13',
];

const CUSTOM_SPEECH_TEXT =
  'Ini adalah Studio Animasi Custom. Pilih operasi hitung, masukkan angka bebas, tentukan benda cerita, lalu susun urutan tahapan animasinya.';

function getInitialScreen(): AppViewId {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      return 'H02';
    }
  }
  return 'H01';
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<AppViewId>(getInitialScreen);
  const [screenResetKey, setScreenResetKey] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const [progress, setProgress] = useState<AppProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_PROGRESS_KEY);
      if (raw) {
        return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PROGRESS;
  });

  const [reflection, setReflection] = useState<ReflectionData>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_REFLECTION_KEY);
      if (raw) {
        return { ...DEFAULT_REFLECTION, ...JSON.parse(raw) };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_REFLECTION;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_REFLECTION_KEY, JSON.stringify(reflection));
    } catch {
      // ignore
    }
  }, [reflection]);

  useEffect(() => {
    if (currentScreen !== 'CUSTOM') {
      setProgress((prev) => {
        if (prev.visitedScreens.includes(currentScreen)) return prev;
        return {
          ...prev,
          visitedScreens: [...prev.visitedScreens, currentScreen],
        };
      });
    }

    if (currentScreen !== 'H01' && isMusicPlaying) {
      soundManager.stopIntroMusic();
      setIsMusicPlaying(false);
    }

    const speechText =
      currentScreen === 'CUSTOM'
        ? CUSTOM_SPEECH_TEXT
        : SCREEN_META[currentScreen].speechText;

    if (autoSpeak && !isMuted) {
      setIsSpeaking(true);
      soundManager.speak(speechText, () => {
        setIsSpeaking(false);
      });
    } else {
      soundManager.stopSpeech();
      setIsSpeaking(false);
    }

    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentScreen, autoSpeak, isMuted]);

  const markScreenCompleted = useCallback((screenId: ScreenId) => {
    setProgress((prev) => {
      if (prev.completedScreens.includes(screenId)) return prev;
      return {
        ...prev,
        completedScreens: [...prev.completedScreens, screenId],
      };
    });
  }, []);

  const handleNavigate = useCallback((target: AppViewId) => {
    soundManager.playClick();
    setCurrentScreen(target);
  }, []);

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    soundManager.setMuted(nextMuted);
    if (nextMuted) {
      setIsMusicPlaying(false);
      setIsSpeaking(false);
    } else {
      soundManager.playClick();
    }
  };

  const handleToggleSpeak = () => {
    if (isMuted) return;
    if (isSpeaking) {
      soundManager.stopSpeech();
      setIsSpeaking(false);
    } else {
      const speechText =
        currentScreen === 'CUSTOM'
          ? CUSTOM_SPEECH_TEXT
          : SCREEN_META[currentScreen].speechText;
      setIsSpeaking(true);
      soundManager.speak(speechText, () => {
        setIsSpeaking(false);
      });
    }
  };

  const handleToggleMusic = () => {
    if (isMuted) return;
    if (isMusicPlaying) {
      soundManager.stopIntroMusic();
      setIsMusicPlaying(false);
    } else {
      setIsMusicPlaying(true);
      soundManager.startIntroMusic(() => setIsMusicPlaying(false));
    }
  };

  const handleSkipIntro = () => {
    soundManager.stopIntroMusic();
    setIsMusicPlaying(false);
    handleNavigate('H02');
  };

  const handleRetryCurrent =
    currentScreen !== 'CUSTOM' && RETRYABLE_SCREENS.includes(currentScreen)
      ? () => {
          soundManager.playClick();
          setScreenResetKey((k) => k + 1);
        }
      : undefined;

  const renderScreen = () => {
    switch (currentScreen) {
      case 'H01':
        return (
          <CoverScreen
            onStart={() => handleNavigate('H02')}
            onSkipMusic={handleSkipIntro}
            isMusicPlaying={isMusicPlaying}
            onToggleMusic={handleToggleMusic}
          />
        );
      case 'H02':
        return (
          <MenuBoardScreen
            progress={progress}
            onNavigate={handleNavigate}
            onOpenCustom={() => handleNavigate('CUSTOM')}
          />
        );
      case 'H03':
        return (
          <GuideScreen
            onNavigate={handleNavigate}
            onComplete={() => markScreenCompleted('H03')}
          />
        );
      case 'H04':
        return (
          <ObjectiveScreen
            onReady={() => {
              markScreenCompleted('H04');
              handleNavigate('H05');
            }}
          />
        );
      case 'H05':
        return (
          <PemantikScreen
            key={`H05-${screenResetKey}`}
            onSuccessSound={() => soundManager.playCorrect()}
            onErrorSound={() => soundManager.playWrong()}
            onClickSound={() => soundManager.playClick()}
            onComplete={() => markScreenCompleted('H05')}
          />
        );
      case 'H06':
        return (
          <ReadingStoryScreen
            key={`H06-${screenResetKey}`}
            onSuccessSound={() => soundManager.playCorrect()}
            onErrorSound={() => soundManager.playWrong()}
            onClickSound={() => soundManager.playClick()}
            onComplete={() => markScreenCompleted('H06')}
          />
        );
      case 'H07':
        return (
          <FindCluesScreen
            key={`H07-${screenResetKey}`}
            onSuccessSound={() => soundManager.playCorrect()}
            onErrorSound={() => soundManager.playWrong()}
            onClickSound={() => soundManager.playClick()}
            onComplete={() => markScreenCompleted('H07')}
          />
        );
      case 'H08':
        return (
          <ChooseOperationScreen
            key={`H08-${screenResetKey}`}
            onSuccessSound={() => soundManager.playCorrect()}
            onErrorSound={() => soundManager.playWrong()}
            onClickSound={() => soundManager.playClick()}
            onComplete={() => markScreenCompleted('H08')}
          />
        );
      case 'H09':
        return (
          <SolveMissionsScreen
            key={`H09-${screenResetKey}`}
            onSuccessSound={() => soundManager.playCorrect()}
            onErrorSound={() => soundManager.playWrong()}
            onClickSound={() => soundManager.playClick()}
            onComplete={() => markScreenCompleted('H09')}
            onMissionsUpdate={(count) =>
              setProgress((prev) => ({
                ...prev,
                missionsCompletedCount: Math.max(prev.missionsCompletedCount, count),
              }))
            }
          />
        );
      case 'H10':
        return (
          <SummaryOrderScreen
            key={`H10-${screenResetKey}`}
            onSuccessSound={() => soundManager.playComplete()}
            onErrorSound={() => soundManager.playWrong()}
            onClickSound={() => soundManager.playClick()}
            onComplete={() => markScreenCompleted('H10')}
          />
        );
      case 'H11':
        return (
          <Quiz1Screen
            key={`H11-${screenResetKey}`}
            onSuccessSound={() => soundManager.playCorrect()}
            onErrorSound={() => soundManager.playWrong()}
            onClickSound={() => soundManager.playClick()}
            onPass={() => {
              markScreenCompleted('H11');
              setProgress((prev) => ({ ...prev, quiz1Correct: true }));
            }}
          />
        );
      case 'H12':
        return (
          <Quiz2Screen
            key={`H12-${screenResetKey}`}
            onSuccessSound={() => soundManager.playCorrect()}
            onErrorSound={() => soundManager.playWrong()}
            onClickSound={() => soundManager.playClick()}
            onPass={() => {
              markScreenCompleted('H12');
              setProgress((prev) => ({ ...prev, quiz2Correct: true }));
            }}
          />
        );
      case 'H13':
        return (
          <Quiz3Screen
            key={`H13-${screenResetKey}`}
            onSuccessSound={() => soundManager.playCorrect()}
            onErrorSound={() => soundManager.playWrong()}
            onClickSound={() => soundManager.playClick()}
            onPartPass={(part) => {
              setProgress((prev) => {
                const updated = {
                  ...prev,
                  quiz3Part1Correct: part === 1 ? true : prev.quiz3Part1Correct,
                  quiz3Part2Correct: part === 2 ? true : prev.quiz3Part2Correct,
                };
                if (
                  updated.quiz3Part1Correct &&
                  updated.quiz3Part2Correct &&
                  !updated.completedScreens.includes('H13')
                ) {
                  updated.completedScreens = [...updated.completedScreens, 'H13'];
                }
                return updated;
              });
            }}
          />
        );
      case 'H14':
        return (
          <ReflectionScreen
            reflection={reflection}
            onSuccessSound={() => soundManager.playComplete()}
            onClickSound={() => soundManager.playClick()}
            onSaveReflection={(data) => {
              setReflection(data);
              markScreenCompleted('H14');
              setProgress((prev) => ({ ...prev, reflectionSaved: true }));
            }}
          />
        );
      case 'H15':
        return <ReferencesScreen />;
      case 'H16':
        return (
          <CompletionScreen
            progress={progress}
            onNavigate={handleNavigate}
            onCelebrateSound={() => soundManager.playComplete()}
          />
        );
      case 'CUSTOM':
        return (
          <CustomStudioScreen
            onClickSound={() => soundManager.playClick()}
            onSuccessSound={() => soundManager.playCorrect()}
            onSpeakText={(text) => {
              if (isMuted) return;
              setIsSpeaking(true);
              soundManager.speak(text, () => setIsSpeaking(false));
            }}
          />
        );
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-[#FAF8F4] text-slate-900"
      data-screen={currentScreen}
    >
      <TopBar
        currentScreen={currentScreen}
        onNavigate={handleNavigate}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        isSpeaking={isSpeaking}
        onToggleSpeak={handleToggleSpeak}
        autoSpeak={autoSpeak}
        onToggleAutoSpeak={() => {
          soundManager.playClick();
          setAutoSpeak((v) => !v);
        }}
      />

      <main className="flex-1 w-full">{renderScreen()}</main>

      <BottomNav
        currentScreen={currentScreen}
        onNavigate={handleNavigate}
        onRetry={handleRetryCurrent}
      />
    </div>
  );
}
