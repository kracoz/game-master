# DeepSeek API Integration Guide

## Что такое DeepSeek?

DeepSeek - это компания, предоставляющая бесплатные LLM модели через API. Их модели используют совместимый формат API, что позволяет легко интегрировать их в проект.

## Преимущества DeepSeek

1. **Бесплатный тариф** - щедрые лимиты без необходимости привязки карты
2. **Совместимый API формат** - простой формат интеграции
3. **Хорошее качество** - модели хорошо справляются с ролевыми играми и сторителлингом
4. **Полностью бесплатно** - не требует оплаты для базового использования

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

### Использование с DeepSeek (бесплатно)
```env
DEEPSEEK_API_KEY=sk-...
DEEPSEEK_API_BASE=https://api.deepseek.com/v1
LLM_MODEL=deepseek-chat
```

### Использование с Qwen (бесплатно)
```env
QWEN_API_KEY=sk-...
QWEN_API_BASE=https://dashscope.aliyuncs.com/compatible-mode/v1
LLM_MODEL=qwen-plus
```

## Лимиты и тарифы

### Бесплатный тариф DeepSeek
- ~100 запросов в день (может меняться)
- Базовая скорость генерации
- Доступ к основным моделям

### Платный тариф (опционально)
- Увеличенные лимиты
- Приоритетная обработка
- Остаётся доступным по сравнению с другими провайдерами

## Troubleshooting

### Ошибка "API_KEY not found"
Убедитесь, что вы установили либо `DEEPSEEK_API_KEY`, либо `QWEN_API_KEY` в файле `.env`.

### Ошибка подключения
Проверьте правильность `DEEPSEEK_API_BASE`. По умолчанию используется `https://api.deepseek.com/v1`.

### Медленная генерация
Бесплатный тариф может иметь ограничения по скорости. Рассмотрите платный тариф для лучшей производительности.

## Дополнительные ресурсы

- [DeepSeek Documentation](https://platform.deepseek.com/docs)
- [DeepSeek API Reference](https://platform.deepseek.com/api-docs)
- [Сообщество DeepSeek](https://discord.gg/deepseek)
