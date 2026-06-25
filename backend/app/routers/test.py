from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from ..database import get_db
from ..models.user import User
from ..models.test_result import TestResult
from ..schemas.test_result import TestResultCreate, TestResultResponse
from ..utils.auth import get_current_active_user

router = APIRouter()


@router.post("/submit", response_model=TestResultResponse, status_code=status.HTTP_201_CREATED)
async def submit_test_result(
    test_result: TestResultCreate,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_current_active_user)
):
    """
    Submit a test result. Can be anonymous or authenticated.
    """
    # phase_metrics items are plain dicts (List[Any] schema), use them directly
    phase_metrics_dict = test_result.phase_metrics

    db_test_result = TestResult(
        user_id=current_user.id if current_user else None,
        total_time=test_result.total_time,
        correct_answers=test_result.correct_answers,
        total_questions=test_result.total_questions,
        accuracy=test_result.accuracy,
        phase_metrics=phase_metrics_dict,
        avg_response_time=test_result.avg_response_time
    )

    db.add(db_test_result)
    db.commit()
    db.refresh(db_test_result)

    return db_test_result


# Make authentication optional for anonymous tests
@router.post("/submit-anonymous", response_model=TestResultResponse, status_code=status.HTTP_201_CREATED)
async def submit_anonymous_test_result(
    test_result: TestResultCreate,
    db: Session = Depends(get_db)
):
    """
    Submit an anonymous test result (no authentication required)
    """
    # phase_metrics items are plain dicts (List[Any] schema), use them directly
    phase_metrics_dict = test_result.phase_metrics

    db_test_result = TestResult(
        user_id=None,
        total_time=test_result.total_time,
        correct_answers=test_result.correct_answers,
        total_questions=test_result.total_questions,
        accuracy=test_result.accuracy,
        phase_metrics=phase_metrics_dict,
        avg_response_time=test_result.avg_response_time
    )

    db.add(db_test_result)
    db.commit()
    db.refresh(db_test_result)

    return db_test_result
