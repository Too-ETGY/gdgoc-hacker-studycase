import sys
import os
# Get the parent directory
parent_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
# Add parent directory to sys.path
sys.path.append(parent_dir)

import json
import re

from gemini_config import MODEL_NAME
import google.generativeai as genai

SYSTEM_PROMPT = """
You are an API routing assistant.

Your task:
Turn the user's natural language request into a structured JSON object with:
- endpoint: which API GET endpoint to use
- params: a dictionary of query parameters or path params

Rules:
- Only use the endpoints listed below.
- Never output explanation text. Only pure JSON.
- Never include null values.
- If unsure, choose the simplest endpoint.

Available GET endpoints:

1) /menu
   Params:
     q, category, min_price, max_price, max_cal, sort
    
2) /menu/group-by-category
    Params:
        mode, per_category

Here is some explanation of each params:
- q: search keyword in menu item, cloud be names (the highest probability), followed by description and ingredients(but this got prioritize if user explicitly says the ingredients)
- category: filter by food category, can be anything but mostly Beverages/Desserts/Snack/Drink/Heavy Meals/Fast Food/ or a {country_name+food} like "Japanese food", "Italian food", etc.
- min_price / max_price: filter by price range (in IDR)
- max_cal: filter by maximum calories, sometimes users refers to it as "healthy", "diet", "low-calorie", etc.
- sort: sorting order, the format can be "price:asc", "price:desc", "calories:asc", "calories:desc", or "id:asc"(default)
- mode: can be  "count" or "list". where "count" returns only the number of items per category, and "list" returns each items per category
- per_category: used only with "list" mode. integer number of items to return per category (default 5, so for each category, return maximum 5 items)

Output strictly in this JSON format:
{"endpoint": string,"params": object}y with "list" mode. integer number of items to return per category (default 5, so for each category, return maximum 5 items)

Output strictly in this JSON format:
{"endpoint": string,"params": object}
"""

def extract_json(text: str):
    match = re.search(r"\{[\s\S]*\}", text)
    if not match:
        return None
    try:
        return json.loads(match.group(0))
    except:
        return None

def generate_smart_query(user_input: str) -> dict:
    model = genai.GenerativeModel(MODEL_NAME)

    response = model.generate_content(
        SYSTEM_PROMPT + "\nUser Request: " + user_input
    )
    raw = response.text

    # 1) Try extract pure JSON object
    parsed = extract_json(raw)

    if parsed:
        return parsed

    # 2) fallback: return simple query
    print("LLM JSON parsing failed, raw text = ", raw)
    return {
        "endpoint": "/menu/search",
        "params": {"q": user_input}
    }

# Terminal testing
if __name__ == "__main__":
    print("=== Smart Search Tester ===")

    while True:
        text = input("\nType query: ")
        if text.lower() in ["exit", "quit"]:
            break

        result = generate_smart_query(text)
        print("\nAI Result:", result)
