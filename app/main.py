from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.database import connect_db, close_db, get_db
from app.core.config import settings
from app.api.v1 import customers

@asynccontextmanager
async def lifespan(app: FastAPI):
    await connect_db()
    yield
    await close_db()

app = FastAPI(title=settings.app_name, lifespan=lifespan)

app.add_middleware(CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(customers.router)

@app.get("/health")
async def health_check():
    try:
        db = get_db()
        await db.command("ping")
        return {"status": "connected", "database": settings.db_name}
    except Exception as e:
        return {"status": "failed", "error": str(e)}