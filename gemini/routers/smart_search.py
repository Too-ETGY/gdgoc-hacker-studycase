import sys
import os
# Get the parent directory
parent_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
# Add parent directory to sys.path
sys.path.append(parent_dir)

from fastapi import APIRouter
from services.llm_smartSearch import generate_smart_query

router = APIRouter()

@router.post("/smart-search")
async def smart_search(body: dict):
    text = body.get("text", "")
    result = generate_smart_query(text)
    return {"ok": True, "data": result}
