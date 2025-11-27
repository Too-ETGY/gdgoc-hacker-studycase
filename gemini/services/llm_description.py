import sys
import os
# Get the parent directory
parent_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
# Add parent directory to sys.path
sys.path.append(parent_dir)

from gemini_config import MODEL_NAME, genai

def generate_description(body):
    prompt = f"""
    Create a short food menu description based on the provided data.

    Name: {body.name}
    Category: {body.category}
    Price: {body.price}
    Ingredients: {", ".join(body.ingredients)}
    Calories: {body.calories}

    Write a single appealing plain paragraph. No emojis. No extra symbols.
    """

    model = genai.GenerativeModel(MODEL_NAME)
    result = model.generate_content(prompt)

    # Return clean text
    return result.text.strip()


# ===== Terminal test mode =====
if __name__ == "__main__":
    class Body:
        def __init__(self, name, category, price, ingredients, calories):
            self.name = name
            self.category = category
            self.price = price
            self.ingredients = ingredients
            self.calories = calories

    test_body = Body(
        name="Spicy Chicken Ramen",
        category="Ramen",
        price=52000,
        ingredients=["noodles", "chicken broth", "chili oil"],
        calories=680
    )

    print(generate_description(test_body))