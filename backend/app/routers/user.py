from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import desc

from ..database import get_db
from ..models.user import User
from ..models.test_result import TestResult
from ..schemas.user import UserResponse
from ..schemas.test_result import TestResultResponse
from ..utils.auth import get_current_active_user

router = APIRouter()


@router.get("/me", response_model=UserResponse)
async def get_current_user_info(current_user: User = Depends(get_current_active_user)):
    """
    Get current user information
    """
    return current_user


@router.get("/me/results", response_model=List[TestResultResponse])
async def get_user_test_results(
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Get test results history for current user
    """
    results = db.query(TestResult).filter(
        TestResult.user_id == current_user.id
    ).order_by(
        desc(TestResult.created_at), desc(TestResult.id)
    ).offset(skip).limit(limit).all()

    return results


@router.get("/me/stats")
async def get_user_stats(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Get statistics for current user
    """
    results = db.query(TestResult).filter(
        TestResult.user_id == current_user.id
    ).all()

    if not results:
        return {
            "total_tests": 0,
            "average_accuracy": 0,
            "average_time": 0,
            "best_accuracy": 0,
            "fastest_time": 0
        }

    total_tests = len(results)
    average_accuracy = sum(r.accuracy for r in results) / total_tests
    average_time = sum(r.total_time for r in results) / total_tests
    best_accuracy = max(r.accuracy for r in results)
    fastest_time = min(r.total_time for r in results)

    return {
        "total_tests": total_tests,
        "average_accuracy": round(average_accuracy, 2),
        "average_time": round(average_time, 2),
        "best_accuracy": round(best_accuracy, 2),
        "fastest_time": round(fastest_time, 2)
    }
