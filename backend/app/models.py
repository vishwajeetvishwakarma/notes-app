from sqlalchemy import Column, String, DateTime, Text, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.dialects.mysql import CHAR
from datetime import datetime
import uuid

from app.database import Base


def generate_uuid():
    """Generate a new UUID string"""
    return str(uuid.uuid4())


class User(Base):
    __tablename__ = "users"

    user_id = Column(CHAR(36), primary_key=True, default=generate_uuid, index=True)
    user_name = Column(String(100), nullable=False)
    user_email = Column(String(255), unique=True, index=True, nullable=False)
    password = Column(String(255), nullable=False)
    created_on = Column(DateTime, default=datetime.utcnow, nullable=False)
    last_update = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    # Relationship with notes
    notes = relationship("Note", back_populates="owner", cascade="all, delete-orphan")


class Note(Base):
    __tablename__ = "notes"

    note_id = Column(CHAR(36), primary_key=True, default=generate_uuid, index=True)
    note_title = Column(String(255), nullable=False)
    note_content = Column(Text, nullable=True)
    created_on = Column(DateTime, default=datetime.utcnow, nullable=False)
    last_update = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)
    user_id = Column(CHAR(36), ForeignKey("users.user_id"), nullable=False)

    # Relationship with user
    owner = relationship("User", back_populates="notes")
