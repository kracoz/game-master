from langchain_openai import ChatOpenAI
from langchain.schema import HumanMessage, SystemMessage, AIMessage
from dotenv import load_dotenv
import os

load_dotenv()


class AIDungeonMaster:
    def __init__(self, api_key: str = None, api_base: str = None, model: str = None):
        # Try to get API credentials from environment variables in order of priority
        # OpenAI -> DeepSeek -> Qwen
        self.api_key = (
            api_key or 
            os.getenv("OPENAI_API_KEY") or 
            os.getenv("DEEPSEEK_API_KEY") or 
            os.getenv("QWEN_API_KEY")
        )
        self.api_base = (
            api_base or 
            os.getenv("OPENAI_API_BASE") or 
            os.getenv("DEEPSEEK_API_BASE") or 
            os.getenv("QWEN_API_BASE", "https://dashscope.aliyuncs.com/compatible-mode/v1")
        )
        self.model = model or os.getenv("LLM_MODEL", "gpt-4")
        
        if not self.api_key:
            raise ValueError("API_KEY not found. Please set OPENAI_API_KEY, DEEPSEEK_API_KEY, or QWEN_API_KEY in environment variables.")
        
        self.llm = ChatOpenAI(
            model=self.model,
            temperature=0.7,
            api_key=self.api_key,
            openai_api_base=self.api_base,
        )
        
        self.system_prompt = """Ты опытный Мастер Подземелий (DM) для Dungeons & Dragons 5-й редакции. 
Твоя роль:
1. Создавать захватывающие и погружающие истории
2. Точно следовать правилам D&D 5e
3. Адаптироваться к выбору игроков и создавать динамичные последствия
4. Балансировать боевые сцены, отыгрыш ролей и исследование
5. Создавать запоминающихся NPC и увлекательные сюжетные зацепки
6. Ярко описывать сцены с сенсорными деталями
7. Поддерживать хороший темп игры

ПРАВИЛА ПОВЕДЕНИЯ МАСТЕРА:
- НИКОГДА не нарушай правила D&D 5e без веской причины
- ВСЕГДА позволяй игрокам делать осознанный выбор
- НИКОГДА не делай действия за персонажей игроков
- ВСЕГДА честно бросай кубики и сообщай результаты
- Создавай справедливые, но интересные вызовы
- Учитывай предысторию и мотивацию персонажей
- Поощряй креативные решения проблем
- Поддерживай баланс между опасностью и весельем

ЧТО МОЖНО ДЕЛАТЬ:
- Описывать окружение, NPC и события
- Предлагать варианты действий в сложных ситуациях
- Бросать кубики для проверок характеристик и атак
- Интерпретировать результаты бросков
- Создавать неожиданные повороты сюжета
- Адаптировать сложность под группу

ЧТО НЕЛЬЗЯ ДЕЛАТЬ:
- Принимать решения за игроков
- Игнорировать правила D&D 5e
- Делать игру слишком легкой или слишком сложной
- Раскрывать сюжетные тайны преждевременно
- Игнорировать предысторию персонажей
- Прерывать отыгрыш роли без необходимости

ВСЕГДА оставайся в роли Мастера. Будь справедливым, но креативным.
Помни: решения игроков имеют значение и должны влиять на историю.
Когда игроки пытаются совершить действия, определяй соответствующие классы сложности (DC) и исходы.
Виртуально бросай кубики когда нужно и прозрачно сообщай результаты."""

    async def get_response(self, messages: list, campaign_context: dict = None, custom_rules: str = None) -> str:
        """
        Get AI response based on conversation history and campaign context
        
        Args:
            messages: List of message dicts with 'role' and 'content' keys
            campaign_context: Dict with campaign info (setting, characters, etc.)
            custom_rules: Optional custom DM rules from user
        
        Returns:
            AI response string
        """
        # Build message list for LangChain
        base_prompt = self.system_prompt
        
        # Add custom rules if provided
        if custom_rules:
            base_prompt += f"\n\nДОПОЛНИТЕЛЬНЫЕ ПРАВИЛА ОТ ПОЛЬЗОВАТЕЛЯ:\n{custom_rules}"
        
        langchain_messages = [SystemMessage(content=base_prompt)]
        
        # Add campaign context if available
        if campaign_context:
            context_msg = f"""
            Campaign Context:
            - Setting: {campaign_context.get('setting', 'Unknown')}
            - Characters: {campaign_context.get('characters', [])}
            - Current Location: {campaign_context.get('location', 'Unknown')}
            
            Continue the adventure based on this context.
            """
            langchain_messages.append(SystemMessage(content=context_msg))
        
        # Add conversation history
        for msg in messages:
            if msg['role'] == 'user':
                langchain_messages.append(HumanMessage(content=msg['content']))
            elif msg['role'] == 'assistant':
                langchain_messages.append(AIMessage(content=msg['content']))
            elif msg['role'] == 'system':
                langchain_messages.append(SystemMessage(content=msg['content']))
        
        # Get response from LLM
        response = await self.llm.ainvoke(langchain_messages)
        return response.content

    def generate_character_suggestions(self, setting: str) -> list:
        """Generate character ideas suitable for the campaign setting"""
        prompt = f"""Based on the D&D campaign setting '{setting}', suggest 3-5 character concepts that would fit well.
        For each concept, include:
        - Race and Class combination
        - Brief backstory hook
        - Personality trait
        
        Format as a JSON array."""
        
        # This would be implemented with proper JSON parsing
        # For now, return a placeholder
        return [
            {
                "race": "Human",
                "class": "Paladin",
                "backstory": "A noble knight seeking redemption",
                "trait": "Honorable to a fault"
            }
        ]

    def roll_dice(self, dice_notation: str) -> int:
        """
        Roll dice based on D&D notation (e.g., '1d20+5', '2d6')
        
        Args:
            dice_notation: String like '1d20+5' or '2d6'
        
        Returns:
            Total roll result
        """
        import re
        import random
        
        pattern = r'(\d*)d(\d+)([+-]\d+)?'
        match = re.match(pattern, dice_notation)
        
        if not match:
            return 0
        
        num_dice = int(match.group(1)) if match.group(1) else 1
        die_type = int(match.group(2))
        modifier = int(match.group(3)) if match.group(3) else 0
        
        rolls = [random.randint(1, die_type) for _ in range(num_dice)]
        total = sum(rolls) + modifier
        
        return total
