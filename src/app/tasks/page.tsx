"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle, Circle, Star, Clock } from 'lucide-react';

interface Task {
  id: string;
  title: string;
  description: string;
  points: number;
  completed: boolean;
  type: 'vocabulary' | 'grammar' | 'listening' | 'speaking';
}

const tasks: Task[] = [
  {
    id: '1',
    title: 'Aprenda 10 novas palavras',
    description: 'Complete o exercício de vocabulário básico',
    points: 50,
    completed: false,
    type: 'vocabulary'
  },
  {
    id: '2',
    title: 'Pratique gramática',
    description: 'Complete as frases com os verbos corretos',
    points: 75,
    completed: false,
    type: 'grammar'
  },
  {
    id: '3',
    title: 'Ouça e compreenda',
    description: 'Assista ao vídeo e responda às perguntas',
    points: 100,
    completed: true,
    type: 'listening'
  },
  {
    id: '4',
    title: 'Pratique conversação',
    description: 'Grave uma resposta para o tópico do dia',
    points: 125,
    completed: false,
    type: 'speaking'
  }
];

export default function TasksPage() {
  const router = useRouter();
  const [userTasks, setUserTasks] = useState<Task[]>(tasks);
  const [completedCount, setCompletedCount] = useState(0);

  useEffect(() => {
    setCompletedCount(userTasks.filter(task => task.completed).length);
  }, [userTasks]);

  const toggleTask = (taskId: string) => {
    setUserTasks(prev => prev.map(task =>
      task.id === taskId
        ? { ...task, completed: !task.completed }
        : task
    ));
  };

  const getTaskIcon = (type: string) => {
    switch (type) {
      case 'vocabulary': return '📚';
      case 'grammar': return '📝';
      case 'listening': return '🎧';
      case 'speaking': return '🎤';
      default: return '📋';
    }
  };

  const getTaskColor = (type: string) => {
    switch (type) {
      case 'vocabulary': return 'from-blue-500 to-purple-500';
      case 'grammar': return 'from-green-500 to-teal-500';
      case 'listening': return 'from-orange-500 to-red-500';
      case 'speaking': return 'from-purple-500 to-pink-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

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
            <h1 className="text-2xl font-bold text-gray-800">Tarefas Diárias</h1>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
            <Star className="w-4 h-4" />
            {completedCount}/{userTasks.length} completas
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Progress Overview */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-100 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-800">Seu Progresso Hoje</h2>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Clock className="w-4 h-4" />
              4 tarefas restantes
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-green-500 to-blue-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${(completedCount / userTasks.length) * 100}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            {userTasks.reduce((acc, task) => acc + (task.completed ? task.points : 0), 0)} pontos ganhos hoje
          </p>
        </div>

        {/* Tasks List */}
        <div className="space-y-4">
          {userTasks.map((task) => (
            <div
              key={task.id}
              className={`bg-white rounded-2xl p-6 shadow-lg border transition-all hover:shadow-xl ${
                task.completed ? 'border-green-200 bg-green-50' : 'border-gray-200'
              }`}
            >
              <div className="flex items-start gap-4">
                <button
                  onClick={() => toggleTask(task.id)}
                  className={`flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                    task.completed
                      ? 'bg-green-500 border-green-500 text-white'
                      : 'border-gray-300 hover:border-green-400'
                  }`}
                >
                  {task.completed ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <Circle className="w-5 h-5 text-gray-400" />
                  )}
                </button>

                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{getTaskIcon(task.type)}</span>
                    <h3 className={`text-lg font-semibold ${
                      task.completed ? 'text-green-800' : 'text-gray-800'
                    }`}>
                      {task.title}
                    </h3>
                  </div>
                  <p className={`text-sm mb-3 ${
                    task.completed ? 'text-green-600' : 'text-gray-600'
                  }`}>
                    {task.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                      task.completed
                        ? 'bg-green-100 text-green-700'
                        : `bg-gradient-to-r ${getTaskColor(task.type)} text-white`
                    }`}>
                      <Star className="w-3 h-3" />
                      +{task.points} pontos
                    </div>
                    <span className="text-xs text-gray-500">
                      Tipo: {task.type === 'vocabulary' ? 'Vocabulário' :
                             task.type === 'grammar' ? 'Gramática' :
                             task.type === 'listening' ? 'Audição' : 'Conversação'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Completion Message */}
        {completedCount === userTasks.length && (
          <div className="mt-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl p-6 text-white text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h3 className="text-2xl font-bold mb-2">Parabéns!</h3>
            <p className="mb-4">Você completou todas as tarefas do dia!</p>
            <div className="flex items-center justify-center gap-2">
              <Star className="w-5 h-5" />
              <span className="font-semibold">
                +{userTasks.reduce((acc, task) => acc + task.points, 0)} pontos ganhos
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}