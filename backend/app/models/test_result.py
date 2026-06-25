from sqlalchemy import Column, Integer, Float, DateTime, ForeignKey, JSON
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from ..database import Base


class TestResult(Base):
    __tablename__ = "test_results"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)  # Nullable para tests anónimos

    # Métricas generales
    total_time = Column(Float, nullable=False)  # Tiempo total en segundos
    correct_answers = Column(Integer, nullable=False)
    total_questions = Column(Integer, nullable=False)
    accuracy = Column(Float, nullable=False)  # Porcentaje de aciertos

    # Métricas por fase (almacenadas como JSON)
    # Ejemplo: [{"phase": 1, "time": 10.5, "correct": 8, "total": 10}, ...]
    phase_metrics = Column(JSON, nullable=False)

    # Tiempo promedio de respuesta
    avg_response_time = Column(Float, nullable=False)

    created_at = Column(DateTime(timezone=True), server_default=func.now())

    # Relationship with user
    user = relationship("User", back_populates="test_results")
