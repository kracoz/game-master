import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const DND_RACES = [
  'Человек', 'Эльф', 'Дварф', 'Халфлинг', 'Драконорожденный', 
  'Гном', 'Полуэльф', 'Полуорк', 'Тифлинг'
]

const DND_CLASSES = [
  'Варвар', 'Бард', 'Жрец', 'Друид', 'Воин',
  'Монах', 'Паладин', 'Следопыт', 'Плут', 'Чародей',
  'Колдун', 'Волшебник'
]

const ALIGNMENTS = [
  'Законопослушный добрый', 'Нейтральный добрый', 'Хаотичный добрый',
  'Законопослушный нейтральный', 'Истинно нейтральный', 'Хаотичный нейтральный',
  'Законопослушный злой', 'Нейтральный злой', 'Хаотичный злой'
]

function CharacterCreator({ user }) {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    race: 'Человек',
    character_class: 'Воин',
    level: 1,
    background: '',
    alignment: 'Истинно нейтральный',
    backstory: '',
    stats: {
      str: 10,
      dex: 10,
      con: 10,
      int: 10,
      wis: 10,
      cha: 10
    }
  })
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    
    try {
      await axios.post('/api/characters', {
        ...formData,
        user_id: user.user_id
      })
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.detail || 'Не удалось создать персонажа')
    }
  }

  const handleStatChange = (stat, value) => {
    setFormData(prev => ({
      ...prev,
      stats: {
        ...prev.stats,
        [stat]: parseInt(value) || 10
      }
    }))
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <nav className="bg-gray-800 p-4 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold text-purple-400">Создание персонажа</h1>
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
            <label className="block mb-2">Имя персонажа</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="input-field"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-2">Раса</label>
              <select
                value={formData.race}
                onChange={(e) => setFormData({...formData, race: e.target.value})}
                className="input-field"
              >
                {DND_RACES.map(race => (
                  <option key={race} value={race}>{race}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block mb-2">Класс</label>
              <select
                value={formData.character_class}
                onChange={(e) => setFormData({...formData, character_class: e.target.value})}
                className="input-field"
              >
                {DND_CLASSES.map(cls => (
                  <option key={cls} value={cls}>{cls}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-2">Уровень</label>
              <input
                type="number"
                min="1"
                max="20"
                value={formData.level}
                onChange={(e) => setFormData({...formData, level: parseInt(e.target.value)})}
                className="input-field"
              />
            </div>

            <div>
              <label className="block mb-2">Мировоззрение</label>
              <select
                value={formData.alignment}
                onChange={(e) => setFormData({...formData, alignment: e.target.value})}
                className="input-field"
              >
                {ALIGNMENTS.map(align => (
                  <option key={align} value={align}>{align}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block mb-2">Предыстория</label>
            <input
              type="text"
              value={formData.background}
              onChange={(e) => setFormData({...formData, background: e.target.value})}
              className="input-field"
              placeholder="например: Солдат, Мудрец, Преступник"
            />
          </div>

          <div>
            <label className="block mb-2">Характеристики</label>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-4 mt-2">
              {Object.entries(formData.stats).map(([stat, value]) => (
                <div key={stat}>
                  <label className="block text-sm text-gray-400 uppercase">{stat}</label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={value}
                    onChange={(e) => handleStatChange(stat, e.target.value)}
                    className="input-field text-center"
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="block mb-2">История персонажа</label>
            <textarea
              value={formData.backstory}
              onChange={(e) => setFormData({...formData, backstory: e.target.value})}
              className="input-field h-32"
              placeholder="Расскажите об истории вашего персонажа..."
            />
          </div>

          <div className="flex space-x-4">
            <button type="submit" className="btn-primary flex-1">
              Создать персонажа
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

export default CharacterCreator
