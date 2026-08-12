from fastapi import FastAPI, Depends, HTTPException, status, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List, Optional
import json

from database import get_db, Base, engine, User, Character, Campaign, CampaignSetting, ChatMessage, CampaignCharacter
from schemas import (
    UserCreate, UserResponse, UserLogin,
    CharacterCreate, CharacterResponse,
    CampaignCreate, CampaignResponse,
    CampaignSettingResponse,
    ChatMessageCreate, ChatMessageResponse,
    ChatRequest, ChatResponse
)
from ai_dm import AIDungeonMaster

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="D&D AI Dungeon Master API")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],  # Frontend URLs
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize AI DM (will need API key in production)
ai_dm = None
try:
    ai_dm = AIDungeonMaster()
except ValueError:
    print("Warning: OPENAI_API_KEY not set. AI features will be limited.")


# Helper functions
def hash_password(password: str) -> str:
    from passlib.context import CryptContext
    pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
    return pwd_context.hash(password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    from passlib.context import CryptContext
    pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
    return pwd_context.verify(plain_password, hashed_password)


# User endpoints
@app.post("/api/users/register", response_model=UserResponse)
async def register_user(user: UserCreate, db: Session = Depends(get_db)):
    # Check if user exists
    existing_user = db.query(User).filter(
        (User.username == user.username) | (User.email == user.email)
    ).first()
    
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Username or email already registered"
        )
    
    # Create new user
    db_user = User(
        username=user.username,
        email=user.email,
        hashed_password=hash_password(user.password)
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user


@app.post("/api/users/login")
async def login_user(user: UserLogin, db: Session = Depends(get_db)):
    db_user = db.query(User).filter(User.username == user.username).first()
    
    if not db_user or not verify_password(user.password, db_user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials"
        )
    
    return {"user_id": db_user.id, "username": db_user.username}


# Character endpoints
@app.get("/api/users/{user_id}/characters", response_model=List[CharacterResponse])
async def get_characters(user_id: int, db: Session = Depends(get_db)):
    characters = db.query(Character).filter(Character.user_id == user_id).all()
    return characters


@app.post("/api/characters", response_model=CharacterResponse)
async def create_character(character: CharacterCreate, db: Session = Depends(get_db)):
    db_character = Character(**character.model_dump())
    db.add(db_character)
    db.commit()
    db.refresh(db_character)
    return db_character


# Campaign Settings endpoints
@app.get("/api/settings", response_model=List[CampaignSettingResponse])
async def get_campaign_settings(db: Session = Depends(get_db)):
    settings = db.query(CampaignSetting).all()
    
    # If no settings exist, create default ones
    if not settings:
        default_settings = [
            CampaignSetting(
                name="Forgotten Realms",
                description="The classic D&D setting with rich lore and diverse locations",
                theme="High Fantasy"
            ),
            CampaignSetting(
                name="Eberron",
                description="A world of magic-powered technology and noir intrigue",
                theme="Magical Noir"
            ),
            CampaignSetting(
                name="Ravenloft",
                description="A gothic horror domain of dread",
                theme="Gothic Horror"
            ),
            CampaignSetting(
                name="Wildemount",
                description="A continent divided by war and ancient secrets",
                theme="Epic Fantasy"
            ),
            CampaignSetting(
                name="Homebrew",
                description="Create your own custom world",
                theme="Custom"
            )
        ]
        db.add_all(default_settings)
        db.commit()
        settings = default_settings
    
    return settings


# Campaign endpoints
@app.get("/api/users/{user_id}/campaigns", response_model=List[CampaignResponse])
async def get_campaigns(user_id: int, db: Session = Depends(get_db)):
    campaigns = db.query(Campaign).filter(Campaign.user_id == user_id).all()
    return campaigns


@app.post("/api/campaigns", response_model=CampaignResponse)
async def create_campaign(campaign: CampaignCreate, db: Session = Depends(get_db)):
    db_campaign = Campaign(**campaign.model_dump())
    db.add(db_campaign)
    db.commit()
    db.refresh(db_campaign)
    return db_campaign


@app.get("/api/campaigns/{campaign_id}/messages", response_model=List[ChatMessageResponse])
async def get_campaign_messages(campaign_id: int, db: Session = Depends(get_db)):
    messages = db.query(ChatMessage).filter(
        ChatMessage.campaign_id == campaign_id
    ).order_by(ChatMessage.timestamp).all()
    return messages


# Chat endpoint
@app.post("/api/chat", response_model=ChatResponse)
async def chat_with_dm(request: ChatRequest, db: Session = Depends(get_db)):
    if not ai_dm:
        # Fallback response if AI is not configured
        return ChatResponse(
            response="AI Dungeon Master is not configured. Please set OPENAI_API_KEY environment variable.",
            campaign_id=request.campaign_id
        )
    
    # Get campaign context
    campaign = db.query(Campaign).filter(Campaign.id == request.campaign_id).first()
    if not campaign:
        raise HTTPException(status_code=404, detail="Campaign not found")
    
    # Get message history
    messages = db.query(ChatMessage).filter(
        ChatMessage.campaign_id == request.campaign_id
    ).order_by(ChatMessage.timestamp).all()
    
    # Format messages for AI
    message_list = [{"role": msg.role, "content": msg.content} for msg in messages]
    
    # Add user's new message to history
    message_list.append({"role": "user", "content": request.message})
    
    # Get campaign context
    setting = db.query(CampaignSetting).filter(
        CampaignSetting.id == campaign.setting_id
    ).first()
    
    campaign_context = {
        "setting": setting.name if setting else "Unknown",
        "characters": [],  # Would fetch character details
        "location": "Unknown"
    }
    
    # Get AI response with custom rules
    try:
        response_text = await ai_dm.get_response(
            message_list, 
            campaign_context,
            campaign.dm_rules  # Pass custom DM rules
        )
        
        # Save user message
        user_msg = ChatMessage(
            campaign_id=request.campaign_id,
            role="user",
            content=request.message
        )
        db.add(user_msg)
        
        # Save AI response
        ai_msg = ChatMessage(
            campaign_id=request.campaign_id,
            role="assistant",
            content=response_text
        )
        db.add(ai_msg)
        db.commit()
        
        return ChatResponse(response=response_text, campaign_id=request.campaign_id)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI service error: {str(e)}")


# WebSocket endpoint for real-time chat
@app.websocket("/ws/chat/{campaign_id}")
async def websocket_chat(websocket: WebSocket, campaign_id: int):
    await websocket.accept()
    
    try:
        while True:
            data = await websocket.receive_text()
            
            if not ai_dm:
                await websocket.send_text("AI DM not configured")
                continue
            
            # Process message (simplified version)
            response = "Your message has been received. The DM is thinking..."
            await websocket.send_text(response)
            
    except WebSocketDisconnect:
        print(f"Client disconnected from campaign {campaign_id}")


@app.get("/")
async def root():
    return {"message": "Welcome to D&D AI Dungeon Master API"}


@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "ai_configured": ai_dm is not None}
