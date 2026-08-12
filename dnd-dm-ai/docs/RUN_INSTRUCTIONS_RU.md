# D&D AI Dungeon Master - Руководство по запуску

## Быстрый старт

### 1. Настройка бэкенда

```bash
cd backend

# Создайте виртуальное окружение (рекомендуется)
python -m venv venv
source venv/bin/activate  # Linux/Mac
# или
venv\Scripts\activate  # Windows

# Установите зависимости
pip install -r requirements.txt

# Скопируйте файл переменных окружения
cp .env.example .env

# Отредактируйте .env и добавьте ваш API ключ (DeepSeek или Qwen)
# DEEPSEEK_API_KEY=your_actual_api_key_here
# или
# QWEN_API_KEY=your_actual_api_key_here

# Инициализируйте базу данных
python init_db.py

# Запустите сервер
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Сервер будет доступен по адресу: http://localhost:8000

API документация: http://localhost:8000/docs

### 2. Настройка фронтенда

Откройте новый терминал:

```bash
cd frontend

# Установите зависимости (если еще не установлены)
npm install

# Запустите сервер разработки
npm run dev
```

Фронтенд будет доступен по адресу: http://localhost:5173

## Сценарий использования

1. **Регистрация**: Зайдите на сайт, создайте аккаунт
2. **Создание персонажа**: 
   - Выберите расу (Human, Elf, Dwarf, etc.)
   - Выберите класс (Fighter, Wizard, Rogue, etc.)
   - Настройте характеристики (STR, DEX, CON, INT, WIS, CHA)
   - Добавьте предысторию
3. **Выбор сеттинга**:
   - Forgotten Realms - классическое фэнтези
   - Eberron - магические технологии
   - Ravenloft - готический хоррор
   - Wildemount - эпическое фэнтези
   - Homebrew - свой собственный мир
4. **Начало приключения**: Взаимодействуйте с ИИ DM через чат

## API Endpoints

- `POST /api/users/register` - Регистрация пользователя
- `POST /api/users/login` - Вход
- `GET /api/users/{user_id}/characters` - Получить персонажей
- `POST /api/characters` - Создать персонажа
- `GET /api/settings` - Получить список сеттингов
- `POST /api/campaigns` - Создать кампанию
- `GET /api/campaigns/{campaign_id}/messages` - Получить историю чата
- `POST /api/chat` - Отправить сообщение ИИ DM

## Структура проекта

```
dnd-dm-ai/
├── backend/
│   ├── main.py              # FastAPI приложение
│   ├── database.py          # Модели SQLAlchemy
│   ├── schemas.py           # Pydantic схемы
│   ├── ai_dm.py             # ИИ Dungeon Master
│   ├── init_db.py           # Инициализация БД
│   └── requirements.txt     # Python зависимости
├── frontend/
│   ├── src/
│   │   ├── pages/           # React компоненты страниц
│   │   ├── App.jsx          # Главный компонент
│   │   └── main.jsx         # Точка входа
│   ├── index.html
│   └── package.json
└── README.md
```

## Требования

- Python 3.10+
- Node.js 18+
- DeepSeek API key или Qwen API key (для работы ИИ)

## Получение API ключей

### DeepSeek (бесплатный/бюджетный вариант)
1. Получите бесплатный API ключ на [DeepSeek Platform](https://platform.deepseek.com/)
2. DeepSeek предоставляет щедрый бесплатный тариф с хорошими лимитами
3. Не требуется кредитная карта для бесплатного тарифа

### Qwen от Alibaba Cloud (бесплатный/бюджетный вариант)
1. Получите бесплатный API ключ на [Alibaba Cloud DashScope](https://dashscope.console.aliyun.com/)
2. Qwen предлагает ежедневные бесплатные квоты
3. Отличная поддержка нескольких языков и креативное письмо

## Работа без API ключа

Проект будет работать без API ключа, но ИИ функции будут ограничены. 
Для полноценной работы получите один из бесплатных ключей (DeepSeek или Qwen).

## License

MIT
