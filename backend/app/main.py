from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .config import settings
from .database import Base, engine
from .routers import auth, test, user

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Stroop Test API",
    description="API para el test de Stroop con autenticación y almacenamiento de resultados",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(test.router, prefix="/api/test", tags=["test"])
app.include_router(user.router, prefix="/api/user", tags=["user"])


@app.get("/")
async def root():
    """API info endpoint"""
    return {
        "message": "Stroop Test API",
        "version": "1.0.0",
        "status": "running"
    }


@app.get("/health")
async def health():
    """Health check endpoint"""
    return {"status": "healthy"}
