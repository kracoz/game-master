from sqlalchemy import create_engine, Column, Integer, String, Text, ForeignKey, DateTime, JSON
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, relationship
from datetime import datetime

DATABASE_URL = "sqlite:///./dnd_dm.db"

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    characters = relationship("Character", back_populates="user")
    campaigns = relationship("Campaign", back_populates="user")


class Character(Base):
    __tablename__ = "characters"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    name = Column(String, nullable=False)
    race = Column(String, nullable=False)
    character_class = Column(String, nullable=False)
    level = Column(Integer, default=1)
    background = Column(String)
    alignment = Column(String)
    stats = Column(JSON)  # STR, DEX, CON, INT, WIS, CHA
    skills = Column(JSON)
    equipment = Column(JSON)
    backstory = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    user = relationship("User", back_populates="characters")
    campaign_participations = relationship("CampaignCharacter", back_populates="character")


class CampaignSetting(Base):
    __tablename__ = "campaign_settings"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, nullable=False)
    description = Column(Text)
    theme = Column(String)
    rules_variant = Column(JSON)

    campaigns = relationship("Campaign", back_populates="setting")


class Campaign(Base):
    __tablename__ = "campaigns"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    setting_id = Column(Integer, ForeignKey("campaign_settings.id"))
    title = Column(String, nullable=False)
    description = Column(Text)
    dm_rules = Column(Text, nullable=True)  # Custom DM behavior rules
    is_active = Column(Integer, default=1)  # SQLite doesn't have Boolean, use Integer
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    user = relationship("User", back_populates="campaigns")
    setting = relationship("CampaignSetting", back_populates="campaigns")
    messages = relationship("ChatMessage", back_populates="campaign", cascade="all, delete-orphan")
    characters = relationship("CampaignCharacter", back_populates="campaign", cascade="all, delete-orphan")


class CampaignCharacter(Base):
    __tablename__ = "campaign_characters"

    id = Column(Integer, primary_key=True, index=True)
    campaign_id = Column(Integer, ForeignKey("campaigns.id"), nullable=False)
    character_id = Column(Integer, ForeignKey("characters.id"), nullable=False)
    is_active = Column(Integer, default=1)  # SQLite doesn't have Boolean, use Integer

    campaign = relationship("Campaign", back_populates="characters")
    character = relationship("Character", back_populates="campaign_participations")


class ChatMessage(Base):
    __tablename__ = "chat_messages"

    id = Column(Integer, primary_key=True, index=True)
    campaign_id = Column(Integer, ForeignKey("campaigns.id"), nullable=False)
    role = Column(String, nullable=False)  # 'user', 'assistant', 'system'
    content = Column(Text, nullable=False)
    timestamp = Column(DateTime, default=datetime.utcnow)

    campaign = relationship("Campaign", back_populates="messages")


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
