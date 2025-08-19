#!/bin/bash

echo "🏛️  Запуск веб-приложения ЛексПрофи..."
echo "======================================"

# Проверка наличия Python
if ! command -v python3 &> /dev/null; then
    echo "❌ Python3 не найден. Пожалуйста, установите Python 3.7 или выше."
    exit 1
fi

# Проверка наличия Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js не найден. Пожалуйста, установите Node.js 14 или выше."
    exit 1
fi

# Проверка наличия npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm не найден. Пожалуйста, установите npm."
    exit 1
fi

echo "✅ Все необходимые компоненты найдены"
echo ""

# Установка зависимостей Python
echo "📦 Установка зависимостей Python..."
cd backend
if [ ! -d "venv" ]; then
    echo "   Создание виртуального окружения..."
    python3 -m venv venv
fi

echo "   Активация виртуального окружения..."
source venv/bin/activate

echo "   Установка пакетов..."
pip install -r requirements.txt

cd ..

# Установка зависимостей Node.js
echo "📦 Установка зависимостей Node.js..."
cd frontend
npm install
cd ..

# Установка concurrently для одновременного запуска
echo "📦 Установка инструментов для запуска..."
npm install

echo ""
echo "🚀 Запуск приложения..."
echo "   Backend будет доступен на: http://localhost:5000"
echo "   Frontend будет доступен на: http://localhost:3000"
echo ""
echo "   Для остановки приложения нажмите Ctrl+C"
echo ""

# Запуск приложения
npm run dev