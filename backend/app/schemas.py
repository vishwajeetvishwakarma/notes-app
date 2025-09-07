from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import List, Optional


# User schemas
class UserBase(BaseModel):
    user_name: str
    user_email: EmailStr


class UserCreate(UserBase):
    password: str


class UserResponse(UserBase):
    user_id: str
    created_on: datetime
    last_update: datetime

    class Config:
        from_attributes = True


# Note schemas
class NoteBase(BaseModel):
    note_title: str
    note_content: Optional[str] = None


class NoteCreate(NoteBase):
    pass


class NoteUpdate(BaseModel):
    note_title: Optional[str] = None
    note_content: Optional[str] = None


class NoteResponse(NoteBase):
    note_id: str
    created_on: datetime
    last_update: datetime
    user_id: str

    class Config:
        from_attributes = True


# Auth schemas
class Token(BaseModel):
    access_token: str
    token_type: str


class TokenData(BaseModel):
    user_email: Optional[str] = None


class UserLogin(BaseModel):
    user_email: EmailStr
    password: str


# Response schemas with nested relationships
class UserWithNotes(UserResponse):
    notes: List[NoteResponse] = []

    class Config:
        from_attributes = True
