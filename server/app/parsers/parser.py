from pathlib import Path

from app.parsers.pdf_parser import extract_pdf_text
from app.parsers.docx_parser import extract_docx_text


def parse_resume(file_path: str) -> str:
    """
    Automatically select parser
    based on file extension.
    """

    extension = Path(file_path).suffix.lower()

    if extension == ".pdf":
        return extract_pdf_text(file_path)

    if extension == ".docx":
        return extract_docx_text(file_path)

    raise ValueError("Unsupported file type.")