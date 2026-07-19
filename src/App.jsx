import { useEffect, useMemo, useState } from "react";
import "./App.css";

const subjects = [
  { id: "japanese", name: "国語", icon: "📖", color: "pink" },
  { id: "math", name: "算数", icon: "➕", color: "blue" },
  { id: "science", name: "理科", icon: "🧪", color: "green" },
  { id: "social", name: "社会", icon: "🌏", color: "orange" },
  { id: "english", name: "英語", icon: "🔤", color: "purple" },
];

const questions = {
  japanese: [
    {
      question: "「大きい」の反対の言葉は？",
      choices: ["小さい", "長い", "広い", "高い"],
      answer: "小さい",
    },
    {
      question: "「山」の読み方は？",
      choices: ["かわ", "やま", "そら", "うみ"],
      answer: "やま",
    },
  ],
  math: [
    {
      question: "8 × 7 は？",
      choices: ["54", "56", "63", "64"],
      answer: "56",
    },
    {
      question: "125 ＋ 75 は？",
      choices: ["180", "190", "200", "210"],
      answer: "200",
    },
  ],
  science: [
    {
      question: "植物が日光を使って養分を作る働きは？",
      choices: ["呼吸", "光合成", "蒸発", "発芽"],
      answer: "光合成",
    },
    {
      question: "水がこおる温度は？",
      choices: ["0℃", "10℃", "50℃", "100℃"],
      answer: "0℃",
    },
  ],
  social: [
    {
      question: "日本の首都は？",
      choices: ["大阪", "京都", "東京", "名古屋"],
      answer: "東京",
    },
    {
      question: "日本で一番大きな都道府県は？",
      choices: ["愛知県", "北海道", "東京都", "沖縄県"],
      answer: "北海道",
    },
  ],
  english: [
    {
      question: "「りんご」を英語で言うと？",
      choices: ["apple", "orange", "banana", "grape"],
      answer: "apple",
    },
    {
      question: "「犬」を英語で言うと？",
      choices: ["cat", "bird", "dog", "fish"],
      answer: "dog",
    },
  ],
};

function readNumber(key) {
  const value = Number(localStorage.getItem(key));
  return Number.isFinite(value) ? value : 0;
}

function App() {
  const [screen, setScreen] = useState("home");
  const [subject, setSubject] = useState(null);
  const [questionNumber, setQuestionNumber] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [result, setResult] = useState("");
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [medals, setMedals] = useState(() => readNumber("manabi-medals"));
  const [experience, setExperience] = useState(() =>
    readNumber("manabi-experience")
  );

  const level = Math.floor(experience / 100) + 1;
  const levelProgress = experience % 100;

  useEffect(() => {
    localStorage.setItem("manabi-medals", String(medals));
    localStorage.setItem("manabi-experience", String(experience));
  }, [medals, experience]);

  const currentQuestions = useMemo(
    () => (subject ? questions[subject.id] ?? [] : []),
    [subject]
  );

  const currentQuestion = currentQuestions[questionNumber];

  const startSubject = (selectedSubject) => {
    setSubject(selectedSubject);
    setQuestionNumber(0);
    setSelectedAnswer("");
    setResult("");
    setSessionCorrect(0);
    setScreen("quiz");
  };

  const checkAnswer = (choice) => {
    if (result || !currentQuestion) return;

    setSelectedAnswer(choice);

    if (choice === currentQuestion.answer) {
      setResult("correct");
      setSessionCorrect((value) => value + 1);
      setMedals((value) => value + 1);
      setExperience((value) => value + 25);
    } else {
      setResult("wrong");
    }
  };

  const nextQuestion = () => {
    if (questionNumber + 1 < currentQuestions.length) {
      setQuestionNumber((value) => value + 1);
      setSelectedAnswer("");
      setResult("");
      return;
    }

    setScreen("finish");
  };

  const returnHome = () => {
    setScreen("home");
    setSubject(null);
    setQuestionNumber(0);
    setSelectedAnswer("");
    setResult("");
    setSessionCorrect(0);
  };

  return (
    <div className="app">
      <header className="top-bar">
        <button className="brand-button" type="button" onClick={returnHome}>
          <span className="brand-icon">⚡</span>
          <span>
            <small>5教科学習アプリ</small>
            <strong>まなびマスター</strong>
          </span>
        </button>

        <div className="status-area">
          <div className="status-card">
            <span>🏅</span>
            <div>
              <small>メダル</small>
              <strong>{medals}</strong>
            </div>
          </div>

          <div className="status-card">
            <span>⭐</span>
            <div>
              <small>レベル</small>
              <strong>{level}</strong>
            </div>
          </div>
        </div>
      </header>

      {screen === "home" && (
        <main className="home-screen page">
          <section className="hero-card">
            <div className="character" aria-hidden="true">
              🧒
            </div>

            <div className="hero-text">
              <p className="welcome">今日も楽しく勉強しよう！</p>
              <h1>どの教科に挑戦する？</h1>

              <div className="level-row">
                <span>レベル {level}</span>
                <span>{levelProgress} / 100 XP</span>
              </div>

              <div className="progress-bar" aria-label="レベル進捗">
                <div
                  className="progress"
                  style={{ width: `${levelProgress}%` }}
                />
              </div>
            </div>
          </section>

          <section className="subject-grid" aria-label="教科一覧">
            {subjects.map((item) => (
              <button
                className={`subject-card ${item.color}`}
                key={item.id}
                type="button"
                onClick={() => startSubject(item)}
              >
                <span className="subject-icon">{item.icon}</span>
                <strong>{item.name}</strong>
                <small>問題に挑戦</small>
              </button>
            ))}
          </section>
        </main>
      )}

      {screen === "quiz" && currentQuestion && (
        <main className="quiz-screen page">
          <button className="back-button" type="button" onClick={returnHome}>
            ← ホームへ
          </button>

          <section className="quiz-card">
            <div className="quiz-header">
              <span className="quiz-subject">
                {subject.icon} {subject.name}
              </span>
              <span>
                {questionNumber + 1} / {currentQuestions.length}
              </span>
            </div>

            <div className="question-progress">
              <div
                style={{
                  width: `${
                    ((questionNumber + (result ? 1 : 0)) /
                      currentQuestions.length) *
                    100
                  }%`,
                }}
              />
            </div>

            <h2 className="question">{currentQuestion.question}</h2>

            <div className="choice-grid">
              {currentQuestion.choices.map((choice) => {
                let className = "choice-button";

                if (result && choice === currentQuestion.answer) {
                  className += " correct";
                } else if (
                  result === "wrong" &&
                  choice === selectedAnswer
                ) {
                  className += " wrong";
                }

                return (
                  <button
                    key={choice}
                    className={className}
                    type="button"
                    disabled={Boolean(result)}
                    onClick={() => checkAnswer(choice)}
                  >
                    {choice}
                  </button>
                );
              })}
            </div>

            {result && (
              <div
                className={
                  result === "correct"
                    ? "message correct-message"
                    : "message wrong-message"
                }
              >
                {result === "correct"
                  ? "⭕ 正解！ メダルを1枚ゲット！"
                  : `❌ おしい！ 正解は「${currentQuestion.answer}」`}
              </div>
            )}

            {result && (
              <button className="next-button" type="button" onClick={nextQuestion}>
                {questionNumber + 1 < currentQuestions.length
                  ? "次の問題へ →"
                  : "結果を見る →"}
              </button>
            )}
          </section>
        </main>
      )}

      {screen === "finish" && subject && (
        <main className="finish-screen page">
          <section className="finish-card">
            <div className="finish-icon">🎉</div>
            <h1>{subject.name}クリア！</h1>
            <p>最後までよく頑張りました！</p>
            <p className="score-text">
              {currentQuestions.length}問中 {sessionCorrect}問正解
            </p>
            <p className="medal-total">🏅 メダル合計：{medals}枚</p>

            <button className="home-button" type="button" onClick={returnHome}>
              ホームに戻る
            </button>
          </section>
        </main>
      )}
    </div>
  );
}

export default App;
