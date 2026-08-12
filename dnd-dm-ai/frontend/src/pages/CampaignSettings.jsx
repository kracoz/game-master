import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function CampaignSettings({ user }) {
  const navigate = useNavigate()
  const [settings, setSettings] = useState([])
  const [selectedSetting, setSelectedSetting] = useState('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [dmRules, setDmRules] = useState('')
  const [useDefaultRules, setUseDefaultRules] = useState(true)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const defaultDmRules = `Дополнительные правила для этой кампании:
- Игра должна быть более сложной, с частыми боевыми столкновениями
- Особое внимание уделять политическим интригам
- Разрешить использование нестандартных заклинаний и домашних правил
- Темп игры: медленный, с детальным описанием локаций`

  useEffect(() => {
    loadSettings()
  }, [])

  const loadSettings = async () => {
    try {
      const response = await axios.get('/api/settings')
      setSettings(response.data)
      if (response.data.length > 0) {
        setSelectedSetting(response.data[0].id)
      }
    } catch (err) {
      setError('Не удалось загрузить настройки кампании')
    } finally {
      setLoading(false)
    }
  }

  const handleToggleDefaultRules = () => {
    setUseDefaultRules(!useDefaultRules)
    if (!useDefaultRules) {
      setDmRules('')
    } else {
      setDmRules(defaultDmRules)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    
    try {
      const response = await axios.post('/api/campaigns', {
        user_id: user.user_id,
        title,
        description,
        setting_id: selectedSetting,
        dm_rules: useDefaultRules ? null : dmRules
      })
      navigate(`/campaign/${response.data.id}`)
    } catch (err) {
      setError(err.response?.data?.detail || 'Не удалось создать кампанию')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <p>Загрузка...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <nav className="bg-gray-800 p-4 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold text-purple-400">Новая кампания</h1>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto p-6">
        <form onSubmit={handleSubmit} className="card space-y-6">
          {error && (
            <div className="bg-red-600 text-white p-3 rounded">
              {error}
            </div>
          )}

          <div>
            <label className="block mb-2">Название кампании</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="input-field"
              placeholder="например: Затерянные копи Фанделвера"
              required
            />
          </div>

          <div>
            <label className="block mb-2">Описание</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="input-field h-24"
              placeholder="Краткое описание вашего приключения..."
            />
          </div>

          <div>
            <label className="block mb-2">Сеттинг кампании</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
              {settings.map(setting => (
                <div
                  key={setting.id}
                  onClick={() => setSelectedSetting(setting.id)}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition ${
                    selectedSetting === setting.id
                      ? 'border-purple-500 bg-purple-900'
                      : 'border-gray-600 bg-gray-700 hover:border-purple-400'
                  }`}
                >
                  <h3 className="font-bold text-lg">{setting.name}</h3>
                  <p className="text-sm text-gray-400 mt-1">{setting.theme}</p>
                  <p className="text-sm mt-2">{setting.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="block mb-2">Правила Мастера (DM Rules)</label>
            <div className="mb-4">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={useDefaultRules}
                  onChange={handleToggleDefaultRules}
                  className="w-4 h-4 text-purple-600 bg-gray-700 border-gray-600 rounded focus:ring-purple-600"
                />
                <span className="text-gray-300">Использовать правила по умолчанию</span>
              </label>
              <p className="text-xs text-gray-400 mt-1 ml-6">
                Стандартные правила D&D 5e с базовыми настройками поведения Мастера
              </p>
            </div>
            
            {!useDefaultRules && (
              <div>
                <p className="text-sm text-gray-400 mb-2">
                  Настройте поведение Мастера для этой кампании. Укажите дополнительные правила, 
                  стиль игры, предпочтения по сложности и т.д.
                </p>
                <textarea
                  value={dmRules}
                  onChange={(e) => setDmRules(e.target.value)}
                  className="input-field h-48 font-mono text-sm"
                  placeholder="Введите ваши правила для Мастера здесь...&#10;&#10;Пример:&#10;- Игра должна быть более сложной&#10;- Особое внимание политическим интригам&#10;- Разрешить домашние правила для заклинаний&#10;- Медленный темп с детальными описаниями"
                />
              </div>
            )}
            {useDefaultRules && (
              <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                <p className="text-sm text-gray-400 mb-2">Базовые правила Мастера включают:</p>
                <ul className="text-sm text-gray-300 space-y-1 list-disc list-inside">
                  <li>Следование правилам D&D 5e</li>
                  <li>Честные броски кубиков</li>
                  <li>Адаптация к выбору игроков</li>
                  <li>Баланс между боем, отыгрышем и исследованием</li>
                  <li>Запоминающиеся NPC и сюжетные линии</li>
                </ul>
              </div>
            )}
          </div>

          <div className="flex space-x-4">
            <button type="submit" className="btn-primary flex-1">
              Начать кампанию
            </button>
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="btn-secondary flex-1"
            >
              Отмена
            </button>
          </div>
        </form>
      </main>
    </div>
  )
}

export default CampaignSettings
