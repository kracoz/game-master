# DeepSeek API Integration Guide

## Что такое DeepSeek?

DeepSeek - это китайская компания, предоставляющая бесплатные и доступные LLM модели через API. Их модели совместимы с OpenAI API форматом, что позволяет легко интегрировать их в существующие проекты.

## Преимущества DeepSeek

1. **Бесплатный тариф** - щедрые лимиты без необходимости привязки карты
2. **Совместимость с OpenAI** - использует тот же API формат
3. **Хорошее качество** - модели хорошо справляются с ролевыми играми и сторителлингом
4. **Низкая стоимость** - платные тарифы значительно дешевле OpenAI

## Как начать использовать

### Шаг 1: Получение API ключа

1. Зарегистрируйтесь на [DeepSeek Platform](https://platform.deepseek.com/)
2. Перейдите в раздел API Keys
3. Создайте новый API ключ
4. Скопируйте ключ для использования

### Шаг 2: Настройка проекта

В файле `.env` в директории `backend/` добавьте следующие переменные:

```env
DEEPSEEK_API_KEY=ваш_ключ_здесь
DEEPSEEK_API_BASE=https://api.deepseek.com/v1
LLM_MODEL=deepseek-chat
DATABASE_URL=sqlite:///./dnd_dm.db
```

### Шаг 3: Доступные модели

| Модель | Описание | Бесплатно |
|--------|----------|-----------|
| `deepseek-chat` | Универсальная чат-модель | ✅ Да (с лимитами) |
| `deepseek-coder` | Специализированная модель для кода | ✅ Да (с лимитами) |

### Шаг 4: Запуск проекта

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

## Примеры использования

### Использование с OpenAI (платно)
```env
OPENAI_API_KEY=sk-...
LLM_MODEL=gpt-4
```

### Использование с DeepSeek (бесплатно)
```env
DEEPSEEK_API_KEY=sk-...
DEEPSEEK_API_BASE=https://api.deepseek.com/v1
LLM_MODEL=deepseek-chat
```

## Лимиты и тарифы

### Бесплатный тариф DeepSeek
- ~100 запросов в день (может меняться)
- Базовая скорость генерации
- Доступ к основным моделям

### Платный тариф
- Увеличенные лимиты
- Приоритетная обработка
- Стоимость значительно ниже OpenAI

## Troubleshooting

### Ошибка "API_KEY not found"
Убедитесь, что вы установили либо `OPENAI_API_KEY`, либо `DEEPSEEK_API_KEY` в файле `.env`.

### Ошибка подключения
Проверьте правильность `DEEPSEEK_API_BASE`. По умолчанию используется `https://api.deepseek.com/v1`.

### Медленная генерация
Бесплатный тариф может иметь ограничения по скорости. Рассмотрите платный тариф для лучшей производительности.

## Дополнительные ресурсы

- [DeepSeek Documentation](https://platform.deepseek.com/docs)
- [DeepSeek API Reference](https://platform.deepseek.com/api-docs)
- [Сообщество DeepSeek](https://discord.gg/deepseek)
