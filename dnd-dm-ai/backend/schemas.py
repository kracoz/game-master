from pydantic import BaseModel, EmailStr
from typing import Optional, List, Dict, Any
from datetime import datetime


class UserBase(BaseModel):
    username: str
    email: EmailStr


class UserCreate(UserBase):
    password: str


class UserLogin(BaseModel):
    username: str
    password: str


class UserResponse(UserBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


class CharacterBase(BaseModel):
    name: str
    race: str
    character_class: str
    level: int = 1
    background: Optional[str] = None
    alignment: Optional[str] = None
    stats: Optional[Dict[str, int]] = None
    skills: Optional[Dict[str, Any]] = None
    equipment: Optional[List[str]] = None
    backstory: Optional[str] = None


class CharacterCreate(CharacterBase):
    user_id: int


class CharacterResponse(CharacterBase):
    id: int
    user_id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class CampaignSettingBase(BaseModel):
    name: str
    description: Optional[str] = None
    theme: Optional[str] = None


class CampaignSettingCreate(CampaignSettingBase):
    pass


class CampaignSettingResponse(CampaignSettingBase):
    id: int

    class Config:
        from_attributes = True


class CampaignBase(BaseModel):
    title: str
    description: Optional[str] = None
    setting_id: Optional[int] = None
    dm_rules: Optional[str] = None


class CampaignCreate(CampaignBase):
    user_id: int


class CampaignResponse(CampaignBase):
    id: int
    user_id: int
    is_active: bool
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class ChatMessageBase(BaseModel):
    content: str
    role: str  # 'user', 'assistant', 'system'


class ChatMessageCreate(ChatMessageBase):
    campaign_id: int


class ChatMessageResponse(ChatMessageBase):
    id: int
    campaign_id: int
    timestamp: datetime

    class Config:
        from_attributes = True


class ChatRequest(BaseModel):
    message: str
    campaign_id: int


class ChatResponse(BaseModel):
    response: str
    campaign_id: int
