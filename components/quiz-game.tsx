"use client"

import { useState } from "react"
import { quizQuestions, prizeStructure } from "@/lib/quiz-data"
import { Button } from "@/components/ui/button"
import { Sparkles, Users, BookOpen, Trophy, XCircle } from "lucide-react"

type GameState = "intro" | "playing" | "won" | "lost"
type AnswerState = "none" | "selected" | "correct" | "incorrect"
type Lifeline = "50-50" | "ask-network" | "consult-cedent"

export function QuizGame() {
  const [gameState, setGameState] = useState<GameState>("intro")
  const [currentLevel, setCurrentLevel] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [answerState, setAnswerState] = useState<AnswerState>("none")
  const [usedLifelines, setUsedLifelines] = useState<Lifeline[]>([])
  const [removedOptions, setRemovedOptions] = useState<string[]>([])
  const [showHint, setShowHint] = useState(false)
  const [hintText, setHintText] = useState("")
  const [showExplanation, setShowExplanation] = useState(false)

  const currentQuestion = quizQuestions[currentLevel]

  const startGame = () => {
    setGameState("playing")
    setCurrentLevel(0)
    setSelectedAnswer(null)
    setAnswerState("none")
    setUsedLifelines([])
    setRemovedOptions([])
    setShowHint(false)
    setShowExplanation(false)
  }

  const handleAnswerSelect = (answer: string) => {
    if (answerState !== "none" || removedOptions.includes(answer)) return
    setSelectedAnswer(answer)
    setAnswerState("selected")
  }

  const handleAnswerSubmit = () => {
    if (!selectedAnswer) return

    if (selectedAnswer === currentQuestion.correctAnswer) {
      setAnswerState("correct")
      setShowExplanation(true)

      setTimeout(() => {
        if (currentLevel === quizQuestions.length - 1) {
          setGameState("won")
        } else {
          setCurrentLevel(currentLevel + 1)
          setSelectedAnswer(null)
          setAnswerState("none")
          setRemovedOptions([])
          setShowHint(false)
          setShowExplanation(false)
        }
      }, 3000)
    } else {
      setAnswerState("incorrect")
      setShowExplanation(true)
      setTimeout(() => {
        setGameState("lost")
      }, 3000)
    }
  }

  const use5050 = () => {
    if (usedLifelines.includes("50-50")) return

    const correctAnswer = currentQuestion.correctAnswer
    const allOptions = ["A", "B", "C", "D"]
    const incorrectOptions = allOptions.filter((opt) => opt !== correctAnswer)

    const toRemove = incorrectOptions.sort(() => Math.random() - 0.5).slice(0, 2)
    setRemovedOptions(toRemove)
    setUsedLifelines([...usedLifelines, "50-50"])
  }

  const useAskNetwork = () => {
    if (usedLifelines.includes("ask-network")) return

    const correctAnswer = currentQuestion.correctAnswer
    const hints = {
      A: Math.random() * 30,
      B: Math.random() * 30,
      C: Math.random() * 30,
      D: Math.random() * 30,
    }

    hints[correctAnswer] = 40 + Math.random() * 30

    const total = Object.values(hints).reduce((a, b) => a + b, 0)
    Object.keys(hints).forEach((key) => {
      hints[key as keyof typeof hints] = Math.round((hints[key as keyof typeof hints] / total) * 100)
    })

    setHintText(`The network suggests: A: ${hints.A}%, B: ${hints.B}%, C: ${hints.C}%, D: ${hints.D}%`)
    setShowHint(true)
    setUsedLifelines([...usedLifelines, "ask-network"])
  }

  const useCedentConsult = () => {
    if (usedLifelines.includes("consult-cedent")) return

    const hints = [
      "Based on the Re Protocol documentation, I'd lean towards one of the options that emphasizes decentralization and transparency.",
      "Think about the core value proposition of Re Protocol - connecting capital to real-world insurance risk.",
      "Consider what makes Re Protocol unique in the DeFi and traditional insurance space.",
      "The answer relates to how Re Protocol bridges traditional finance with blockchain technology.",
      "Focus on the fundamental architecture and purpose of the protocol.",
    ]

    setHintText(hints[Math.floor(Math.random() * hints.length)])
    setShowHint(true)
    setUsedLifelines([...usedLifelines, "consult-cedent"])
  }

  if (gameState === "intro") {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 blue-glow opacity-30" />
        <div className="absolute inset-0 bg-gradient-radial from-blue-900/20 via-transparent to-transparent" />

        <div className="max-w-3xl w-full relative z-10">
          <div className="text-center space-y-8 p-8 md:p-12">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold glow-text text-primary tracking-wider">RE PROTOCOL</h1>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">MILLIONAIRE</h2>
              <p className="text-xl text-muted-foreground">Test Your On-Chain Insurance Knowledge</p>
            </div>

            <div className="space-y-4 text-left bg-secondary/30 p-6 md:p-8 backdrop-blur-sm border-2 border-primary/30">
              <h3 className="text-xl font-bold text-primary mb-4">HOW TO PLAY:</h3>
              <ul className="space-y-3 text-sm md:text-base text-foreground/90">
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold shrink-0">•</span>
                  <span>Answer 15 questions correctly to win $5,000,000</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold shrink-0">•</span>
                  <span>Questions get progressively harder as you advance</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold shrink-0">•</span>
                  <span>Use 3 lifelines: 50:50, Ask the Network, Consult the Cedent</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold shrink-0">•</span>
                  <span>One wrong answer and the game is over!</span>
                </li>
              </ul>
            </div>

            <button
              onClick={startGame}
              className="millionaire-button w-full md:w-auto px-16 py-4 text-xl font-bold text-foreground hover:text-primary-foreground transition-colors"
            >
              START GAME
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (gameState === "won") {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-accent/20 via-transparent to-transparent animate-pulse" />

        <div className="max-w-2xl w-full text-center space-y-8 p-8 md:p-12 relative z-10">
          <Trophy className="w-24 h-24 mx-auto text-primary animate-bounce" />
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold glow-text text-accent">CONGRATULATIONS!</h1>
            <p className="text-2xl md:text-3xl text-foreground">You've Mastered Re Protocol!</p>
            <p className="text-4xl md:text-5xl font-bold text-primary glow-text">$5,000,000</p>
          </div>
          <p className="text-lg text-muted-foreground max-w-lg mx-auto">
            You've demonstrated expert-level knowledge of decentralized reinsurance, Insurance Capital Layers, and the
            Re Protocol ecosystem.
          </p>
          <button
            onClick={startGame}
            className="millionaire-button px-12 py-4 text-lg font-bold text-foreground hover:text-primary-foreground transition-colors"
          >
            PLAY AGAIN
          </button>
        </div>
      </div>
    )
  }

  if (gameState === "lost") {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-destructive/20 via-transparent to-transparent" />

        <div className="max-w-2xl w-full text-center space-y-8 p-8 md:p-12 relative z-10">
          <XCircle className="w-24 h-24 mx-auto text-destructive" />
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold text-destructive">GAME OVER</h1>
            <p className="text-xl text-foreground">Level {currentLevel + 1} of 15</p>
            <p className="text-3xl md:text-4xl font-bold text-primary glow-text">
              {currentLevel > 0 ? prizeStructure[currentLevel - 1] : "$0"}
            </p>
          </div>
          <div className="bg-secondary/30 p-6 border-2 border-destructive/30 text-left">
            <p className="text-sm font-bold text-accent mb-2">CORRECT ANSWER:</p>
            <p className="text-sm text-foreground/80">{currentQuestion.explanation}</p>
          </div>
          <button
            onClick={startGame}
            className="millionaire-button px-12 py-4 text-lg font-bold text-foreground hover:text-primary-foreground transition-colors"
          >
            TRY AGAIN
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 blue-glow opacity-20" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

      <div className="flex-1 p-4 py-6 md:py-8 relative z-10">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header with level */}
          <div className="flex items-center justify-center gap-4 px-4">
            <div className="level-badge w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center">
              <span className="text-2xl md:text-3xl font-bold text-primary glow-text">{currentLevel + 1}</span>
            </div>
            <div>
              <p className="text-xs md:text-sm text-muted-foreground uppercase tracking-wider">Question</p>
              <p className="text-lg md:text-xl font-bold text-foreground">{currentLevel + 1} of 15</p>
            </div>
          </div>

          {/* Lifelines */}
          <div className="flex flex-wrap gap-3 justify-center px-4">
            <Button
              variant="outline"
              size="sm"
              onClick={use5050}
              disabled={usedLifelines.includes("50-50") || answerState !== "none"}
              className="gap-2 bg-secondary/50 border-primary/50 hover:bg-primary/20 hover:border-primary text-foreground disabled:opacity-30"
            >
              <Sparkles className="w-4 h-4" />
              <span className="font-bold">50:50</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={useAskNetwork}
              disabled={usedLifelines.includes("ask-network") || answerState !== "none"}
              className="gap-2 bg-secondary/50 border-primary/50 hover:bg-primary/20 hover:border-primary text-foreground disabled:opacity-30"
            >
              <Users className="w-4 h-4" />
              <span className="font-bold">Ask Network</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={useCedentConsult}
              disabled={usedLifelines.includes("consult-cedent") || answerState !== "none"}
              className="gap-2 bg-secondary/50 border-primary/50 hover:bg-primary/20 hover:border-primary text-foreground disabled:opacity-30"
            >
              <BookOpen className="w-4 h-4" />
              <span className="font-bold">Consult Cedent</span>
            </Button>
          </div>

          {/* Hint Display */}
          {showHint && (
            <div className="mx-4 p-4 bg-primary/10 border-2 border-primary/50 backdrop-blur-sm">
              <p className="text-sm text-foreground">{hintText}</p>
            </div>
          )}

          {/* Question Display */}
          <div className="question-display mx-4 p-6 md:p-8">
            <h3 className="text-xl md:text-2xl font-semibold text-foreground text-center leading-relaxed">
              {currentQuestion.question}
            </h3>
          </div>

          {/* Answer Options */}
          <div className="grid gap-4 px-4 max-w-4xl mx-auto">
            {Object.entries(currentQuestion.options).map(([key, value]) => {
              const isRemoved = removedOptions.includes(key)
              const isSelected = selectedAnswer === key
              const isCorrect = key === currentQuestion.correctAnswer

              let buttonClass = "millionaire-button w-full px-6 py-4 text-left"

              if (answerState === "correct" && isSelected) {
                buttonClass += " millionaire-button-correct"
              } else if (answerState === "incorrect" && isSelected) {
                buttonClass += " millionaire-button-incorrect"
              } else if (answerState === "incorrect" && isCorrect) {
                buttonClass += " millionaire-button-correct"
              } else if (isSelected) {
                buttonClass += " millionaire-button-selected"
              }

              return (
                <button
                  key={key}
                  className={buttonClass}
                  onClick={() => handleAnswerSelect(key)}
                  disabled={isRemoved || answerState !== "none"}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-xl md:text-2xl font-bold text-primary shrink-0">{key}:</span>
                    <span className="text-sm md:text-base text-foreground">{value}</span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Explanation */}
          {showExplanation && (
            <div className="mx-4 p-6 bg-secondary/50 border-2 border-primary/30 backdrop-blur-sm">
              <p className="text-sm font-bold text-accent mb-2 uppercase tracking-wider">Explanation:</p>
              <p className="text-sm text-foreground/90 leading-relaxed">{currentQuestion.explanation}</p>
            </div>
          )}

          {/* Submit Button */}
          {answerState === "selected" && (
            <div className="px-4">
              <button
                onClick={handleAnswerSubmit}
                className="millionaire-button w-full max-w-md mx-auto block px-8 py-4 text-lg font-bold text-foreground hover:text-primary-foreground transition-colors"
              >
                LOCK IN ANSWER
              </button>
            </div>
          )}

          {/* Status Messages */}
          {answerState === "correct" && (
            <div className="text-center px-4">
              <p className="text-xl md:text-2xl font-bold text-accent glow-text animate-pulse">
                {currentLevel < quizQuestions.length - 1 ? "CORRECT! Moving to next level..." : "YOU WON!"}
              </p>
            </div>
          )}

          {answerState === "incorrect" && (
            <div className="text-center px-4">
              <p className="text-xl md:text-2xl font-bold text-destructive animate-pulse">INCORRECT! Game Over...</p>
            </div>
          )}
        </div>
      </div>

      <div className="hidden lg:flex w-64 xl:w-80 p-4 py-6 md:py-8 relative z-10">
        <div className="w-full">
          <div className="sticky top-8 space-y-2">
            <h4 className="text-xs font-bold text-muted-foreground mb-4 uppercase tracking-wider text-center">
              Prize Ladder
            </h4>
            {[...prizeStructure].reverse().map((prize, reverseIndex) => {
              const index = prizeStructure.length - 1 - reverseIndex
              const isActive = index === currentLevel
              const isPassed = index < currentLevel
              const isFuture = index > currentLevel

              return (
                <div
                  key={index}
                  className={`
                    relative p-3 text-center border-2 transition-all duration-500
                    ${
                      isActive
                        ? "bg-primary/30 border-primary text-primary font-bold scale-105 shadow-lg shadow-primary/50 animate-pulse-glow"
                        : isPassed
                          ? "bg-accent/20 border-accent/50 text-accent opacity-60"
                          : "bg-secondary/30 border-muted/30 text-muted-foreground opacity-40"
                    }
                  `}
                  style={{
                    clipPath: "polygon(8% 0%, 92% 0%, 100% 50%, 92% 100%, 8% 100%, 0% 50%)",
                  }}
                >
                  {isActive && (
                    <div className="absolute inset-0 bg-primary/20 blur-xl animate-pulse" style={{ zIndex: -1 }} />
                  )}
                  <div className="flex items-center justify-between gap-2 px-2">
                    <span className="text-xs font-bold">{index + 1}</span>
                    <span className={`text-sm font-bold ${isActive ? "glow-text" : ""}`}>{prize}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t-2 border-primary/30 p-3 z-20">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div className="text-xs text-muted-foreground">Level {currentLevel + 1}/15</div>
          <div className="text-sm font-bold text-primary glow-text">{prizeStructure[currentLevel]}</div>
          <div className="text-xs text-muted-foreground">
            Next: {currentLevel < 14 ? prizeStructure[currentLevel + 1] : "WIN!"}
          </div>
        </div>
      </div>
    </div>
  )
}
