import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

function Dashboard({ user }) {
  const [campaigns, setCampaigns] = useState([])
  const [characters, setCharacters] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    loadUserData()
  }, [])

  const loadUserData = async () => {
    try {
      const [campaignsRes, charactersRes] = await Promise.all([
        axios.get(`/api/users/${user.user_id}/campaigns`),
        axios.get(`/api/users/${user.user_id}/characters`)
      ])
      setCampaigns(campaignsRes.data)
      setCharacters(charactersRes.data)
    } catch (err) {
      console.error('Ошибка загрузки данных:', err)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <nav className="bg-gray-800 p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-purple-400">ИИ Мастер D&D</h1>
          <div className="flex items-center space-x-4">
            <span>Добро пожаловать, {user.username}</span>
            <button onClick={handleLogout} className="btn-secondary">
              Выйти
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="card">
            <h2 className="text-xl font-bold mb-4">Быстрые действия</h2>
            <div className="space-y-3">
              <Link to="/character/create" className="block">
                <button className="btn-primary w-full">
                  Создать персонажа
                </button>
              </Link>
              <Link to="/campaign/settings" className="block">
                <button className="btn-primary w-full">
                  Начать новую кампанию
                </button>
              </Link>
            </div>
          </div>

          <div className="card">
            <h2 className="text-xl font-bold mb-4">Ваши персонажи</h2>
            {characters.length === 0 ? (
              <p className="text-gray-400">Пока нет персонажей. Создайте первого!</p>
            ) : (
              <ul className="space-y-2">
                {characters.map(char => (
                  <li key={char.id} className="bg-gray-700 p-3 rounded">
                    <strong>{char.name}</strong> - {char.race} {char.character_class} (Уровень {char.level})
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold mb-4">Ваши кампании</h2>
          {campaigns.length === 0 ? (
            <p className="text-gray-400">Пока нет кампаний. Начните новое приключение!</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {campaigns.map(campaign => (
                <div key={campaign.id} className="bg-gray-700 p-4 rounded-lg">
                  <h3 className="font-bold text-lg">{campaign.title}</h3>
                  <p className="text-gray-400 text-sm mt-2">{campaign.description}</p>
                  <Link to={`/campaign/${campaign.id}`}>
                    <button className="btn-primary w-full mt-4">
                      Продолжить приключение
                    </button>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default Dashboard
