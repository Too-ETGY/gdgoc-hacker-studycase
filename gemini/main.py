from fastapi import FastAPI
from routers.description import router as description_router
from routers.smart_search import router as smart_search_router

app = FastAPI(
    title="Gemini LLM Microservice",
    version="1.0.0"
)

# Register routers
app.include_router(description_router, tags=["AI"])
app.include_router(smart_search_router, tags=["AI"])
