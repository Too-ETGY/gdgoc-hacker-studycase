import sys
import os
# Get the parent directory
parent_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
# Add parent directory to sys.path
sys.path.append(parent_dir)

from fastapi import APIRouter
from pydantic import BaseModel
from services.llm_description import generate_description

router = APIRouter()

class DescriptionRequest(BaseModel):
    name: str
    category: str
    price: float
    ingredients: list[str]
    calories: int


@router.post("/description")
async def auto_description(body: DescriptionRequest):
    try:
        description = generate_description(body)
        return {
            "ok": True,
            "description": description
        }
    except Exception as e:
        return {
            "ok": False,
            "error": str(e)
        }

