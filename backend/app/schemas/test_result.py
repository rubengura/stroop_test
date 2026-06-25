from pydantic import BaseModel, Field
from datetime import datetime
from typing import List, Optional, Any


class TestResultBase(BaseModel):
    total_time: float = Field(..., description="Tiempo total del test en segundos")
    correct_answers: int = Field(..., description="Número total de respuestas correctas")
    total_questions: int = Field(..., description="Número total de preguntas")
    accuracy: float = Field(..., description="Porcentaje de aciertos (0-100)")
    phase_metrics: List[Any] = Field(..., description="Métricas del test")
    avg_response_time: float = Field(..., description="Tiempo promedio de respuesta en segundos")


class TestResultCreate(TestResultBase):
    """Schema para crear un nuevo resultado de test"""
    pass


class TestResultResponse(TestResultBase):
    """Schema para responder con un resultado de test"""
    id: int
    user_id: Optional[int] = None
    created_at: datetime

    class Config:
        from_attributes = True


class TestResult(TestResultResponse):
    """Complete test result model"""
    pass
