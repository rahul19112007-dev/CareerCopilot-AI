from pathlib import Path
from loguru import logger

Path("logs").mkdir(exist_ok=True)

logger.add(
    "logs/server.log",
    rotation="10 MB",
    retention="7 days",
    level="INFO",
)

__all__ = ["logger"]