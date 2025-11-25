"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle, XCircle, RotateCcw } from 'lucide-react';

interface Exercise {
  id: string;
  type: 'matching' | 'multiple-choice';
  question: string;
  options?: string[];
  correctAnswer: string;
  image?: string;
}

const exercises: Exercise[] = [
  {
    id: '1',
    type: 'matching',
    question: 'Corresponda as palavras com as imagens',
    correctAnswer: 'apple-fruit',
    image: '🍎'
  },
  {
    id: '2',
    type: 'multiple-choice',
    question: 'Qual é a tradução de "Hello"?',
    options: ['Olá', 'Adeus', 'Obrigado', 'Por favor'],
    correctAnswer: 'Olá'
  }
];

export default function ExercisesPage() {
  const router = useRouter();
  const [currentExercise, setCurrentExercise] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const exercise = exercises[currentExercise];

  const handleAnswer = (answer: string) => {
    setSelectedAnswer(answer);
    setShowResult(true);

    if (answer === exercise.correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const nextExercise = () => {
    if (currentExercise < exercises.length - 1) {
      setCurrentExercise(prev => prev + 1);
      setSelectedAnswer('');
      setShowResult(false);
    } else {
      setCompleted(true);
    }
  };

  const resetExercises = () => {
    setCurrentExercise(0);
    setSelectedAnswer('');
    setShowResult(false);
    setScore(0);
    setCompleted(false);
  };

  if (completed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-3xl shadow-2xl p-8 text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Exercícios Completados!</h2>
            <p className="text-gray-600 mb-6">
              Você acertou {score} de {exercises.length} exercícios
            </p>
            <div className="flex gap-3">
              <button
                onClick={resetExercises}
                className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Refazer
              </button>
              <button
                onClick={() => router.push('/')}
                className="flex-1 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl font-semibold hover:shadow-lg transition-colors"
              >
                Voltar ao Início
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-green-100 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.back()}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <h1 className="text-2xl font-bold text-gray-800">Exercícios</h1>
          </div>
          <div className="text-sm text-gray-600">
            {currentExercise + 1} de {exercises.length}
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-6 py-8">
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 mb-8">
          <div
            className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${((currentExercise + 1) / exercises.length) * 100}%` }}
          ></div>
        </div>

        {/* Exercise Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-green-100">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              {exercise.question}
            </h2>

            {exercise.image && (
              <div className="text-8xl mb-6">{exercise.image}</div>
            )}
          </div>

          {/* Matching Exercise */}
          {exercise.type === 'matching' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 border-2 border-dashed border-gray-300 rounded-xl text-center">
                  <div className="text-4xl mb-2">🍎</div>
                  <p className="text-sm text-gray-600">Apple</p>
                </div>
                <div className="p-4 border-2 border-dashed border-gray-300 rounded-xl text-center">
                  <div className="text-4xl mb-2">🍎</div>
                  <p className="text-sm text-gray-600">Fruit</p>
                </div>
              </div>
              <button
                onClick={() => handleAnswer('apple-fruit')}
                className="w-full py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl font-semibold hover:shadow-lg transition-colors"
              >
                Corresponder
              </button>
            </div>
          )}

          {/* Multiple Choice Exercise */}
          {exercise.type === 'multiple-choice' && exercise.options && (
            <div className="space-y-3">
              {exercise.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  disabled={showResult}
                  className={`w-full p-4 text-left rounded-xl font-medium transition-all ${
                    showResult
                      ? option === exercise.correctAnswer
                        ? 'bg-green-100 border-2 border-green-500 text-green-800'
                        : option === selectedAnswer
                        ? 'bg-red-100 border-2 border-red-500 text-red-800'
                        : 'bg-gray-50 border-2 border-gray-200 text-gray-400'
                      : 'bg-gray-50 border-2 border-gray-200 hover:border-green-300 hover:bg-green-50 text-gray-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{option}</span>
                    {showResult && option === exercise.correctAnswer && (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    )}
                    {showResult && option === selectedAnswer && option !== exercise.correctAnswer && (
                      <XCircle className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Result Message */}
          {showResult && (
            <div className={`mt-6 p-4 rounded-xl text-center ${
              selectedAnswer === exercise.correctAnswer
                ? 'bg-green-100 text-green-800'
                : 'bg-red-100 text-red-800'
            }`}>
              <div className="flex items-center justify-center gap-2 mb-2">
                {selectedAnswer === exercise.correctAnswer ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    <span className="font-semibold">Correto!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5" />
                    <span className="font-semibold">Incorreto</span>
                  </>
                )}
              </div>
              {selectedAnswer !== exercise.correctAnswer && (
                <p className="text-sm">
                  Resposta correta: <strong>{exercise.correctAnswer}</strong>
                </p>
              )}
            </div>
          )}

          {/* Next Button */}
          {showResult && (
            <button
              onClick={nextExercise}
              className="w-full mt-6 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold hover:shadow-lg transition-colors"
            >
              {currentExercise < exercises.length - 1 ? 'Próximo Exercício' : 'Finalizar'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}