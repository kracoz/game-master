import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

function ChatInterface({ user }) {
  const { id: campaignId } = useParams()
  const navigate = useNavigate()
  const [messages, setMessages] = useState([])
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [campaign, setCampaign] = useState(null)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    loadMessages()
  }, [campaignId])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const loadMessages = async () => {
    try {
      const response = await axios.get(`/api/campaigns/${campaignId}/messages`)
      setMessages(response.data)
    } catch (err) {
      console.error('Ошибка загрузки сообщений:', err)
    }
  }

  const sendMessage = async (e) => {
    e.preventDefault()
    if (!inputMessage.trim() || isLoading) return

    setIsLoading(true)
    const userMessage = inputMessage.trim()
    setInputMessage('')

    // Add user message to chat immediately
    const tempUserMsg = {
      role: 'user',
      content: userMessage,
      timestamp: new Date().toISOString()
    }
    setMessages(prev => [...prev, tempUserMsg])

    try {
      const response = await axios.post('/api/chat', {
        message: userMessage,
        campaign_id: parseInt(campaignId)
      })

      // Add AI response to chat
      const aiMsg = {
        role: 'assistant',
        content: response.data.response,
        timestamp: new Date().toISOString()
      }
      setMessages(prev => [...prev, aiMsg])
    } catch (err) {
      console.error('Ошибка отправки сообщения:', err)
      // Remove the temporary user message on error
      setMessages(prev => prev.filter(msg => msg !== tempUserMsg))
      alert('Не удалось отправить сообщение. Попробуйте снова.')
    } finally {
      setIsLoading(false)
    }
  }

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  return (
    <div className="chat-container">
      {/* Header */}
      <header className="bg-gray-800 p-4 shadow-lg">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold text-purple-400">ИИ Мастер Подземелий и Драконов</h1>
            <p className="text-sm text-gray-400">Кампания #{campaignId}</p>
          </div>
          <button
            onClick={() => navigate('/dashboard')}
            className="btn-secondary text-sm"
          >
            Назад к панели управления
          </button>
        </div>
      </header>

      {/* Chat Messages */}
      <div className="chat-messages">
        <div className="max-w-5xl mx-auto">
          {messages.length === 0 && (
            <div className="text-center text-gray-400 mt-8">
              <p className="text-lg mb-2">Добро пожаловать в ваше приключение!</p>
              <p>ИИ Мастер готов начать игру.</p>
              <p className="mt-4 text-sm">
                Начните с описания действий вашего персонажа или скажите "начать приключение"
              </p>
            </div>
          )}

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`message ${
                msg.role === 'user' ? 'message-user' : 'message-assistant'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className="font-bold text-sm">
                  {msg.role === 'user' ? 'Вы' : 'Мастер Подземелий'}
                </span>
                <span className="text-xs text-gray-400">
                  {formatTime(msg.timestamp)}
                </span>
              </div>
              <p className="whitespace-pre-wrap">{msg.content}</p>
            </div>
          ))}

          {isLoading && (
            <div className="message message-assistant">
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-purple-400"></div>
                <span className="text-gray-400">Мастер думает...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Chat Input */}
      <div className="chat-input">
        <form onSubmit={sendMessage} className="max-w-5xl mx-auto">
          <div className="flex space-x-4">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Опишите ваши действия или спросите у Мастера..."
              className="input-field flex-1"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !inputMessage.trim()}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Отправить
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2 text-center">
            Совет: Вы можете бросать кубики, попросив Мастера, например: "Я атакую гоблина" или "Я проверяю на ловушки"
          </p>
        </form>
      </div>
    </div>
  )
}

export default ChatInterface
