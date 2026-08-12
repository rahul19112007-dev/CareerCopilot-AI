from pathlib import Path

from app.parsers.parser import parse_resume
from app.utils.text_cleaner import clean_resume_text
from app.services.information_extractor import extract_resume_information
from app.core.logger import logger


def extract_resume(file_path: str) -> dict:
    """
    Parse an uploaded PDF/DOCX resume, clean the extracted text,
    extract structured information, and return all results.

    Returns:
        {
            "raw": str,
            "cleaned": str,
            "information": dict,
        }

    Raises:
        FileNotFoundError:
            If the uploaded file does not exist.

        ValueError:
            If the file contains no readable text.

        Exception:
            If parsing, cleaning, or information extraction fails.
    """

    logger.info(f"Parsing resume: {file_path}")

    # --------------------------------------------------
    # Validate file path
    # --------------------------------------------------

    if not file_path:
        raise ValueError("Resume file path is empty.")

    path = Path(file_path)

    if not path.exists():
        logger.error(f"Resume file does not exist: {file_path}")
        raise FileNotFoundError(
            f"Resume file not found: {file_path}"
        )

    if not path.is_file():
        logger.error(f"Resume path is not a file: {file_path}")
        raise ValueError(
            f"Invalid resume file path: {file_path}"
        )

    # --------------------------------------------------
    # Parse PDF/DOCX
    # --------------------------------------------------

    try:
        raw_text = parse_resume(str(path))

    except Exception as exc:
        logger.exception(
            f"Failed to parse resume: {file_path}"
        )
        raise RuntimeError(
            f"Unable to parse resume: {str(exc)}"
        ) from exc

    if raw_text is None:
        raw_text = ""

    if not isinstance(raw_text, str):
        raw_text = str(raw_text)

    raw_text = raw_text.strip()

    if not raw_text:
        logger.warning(
            f"No readable text extracted from resume: {file_path}"
        )

        raise ValueError(
            "No readable text could be extracted from the resume."
        )

    logger.info(
        f"Resume parsed successfully: "
        f"{len(raw_text)} characters extracted"
    )

    # --------------------------------------------------
    # Clean extracted text
    # --------------------------------------------------

    try:
        cleaned_text = clean_resume_text(raw_text)

    except Exception as exc:
        logger.exception(
            "Resume text cleaning failed"
        )
        raise RuntimeError(
            f"Unable to clean resume text: {str(exc)}"
        ) from exc

    if cleaned_text is None:
        cleaned_text = ""

    if not isinstance(cleaned_text, str):
        cleaned_text = str(cleaned_text)

    cleaned_text = cleaned_text.strip()

    # If cleaning accidentally removed everything,
    # keep the original extracted text available.
    if not cleaned_text:
        logger.warning(
            "Resume cleaner returned empty text. "
            "Using raw extracted text instead."
        )
        cleaned_text = raw_text

    # --------------------------------------------------
    # Extract structured information
    # --------------------------------------------------

    try:
        information = extract_resume_information(
            cleaned_text
        )

    except Exception as exc:
        logger.exception(
            "Structured resume information extraction failed"
        )
        raise RuntimeError(
            f"Unable to extract resume information: {str(exc)}"
        ) from exc

    if information is None:
        information = {}

    if not isinstance(information, dict):
        logger.warning(
            "Resume information extractor returned "
            f"{type(information).__name__}; using empty object."
        )
        information = {}

    # --------------------------------------------------
    # Normalize common fields
    # --------------------------------------------------

    # Keep the fields predictable for the frontend.
    information.setdefault("full_name", "")
    information.setdefault("education", "")
    information.setdefault("skills", [])

    if information["skills"] is None:
        information["skills"] = []

    if not isinstance(information["skills"], list):
        information["skills"] = [str(information["skills"])]

    # Remove empty skill values and normalize strings.
    information["skills"] = [
        str(skill).strip()
        for skill in information["skills"]
        if str(skill).strip()
    ]

    # --------------------------------------------------
    # Final result
    # --------------------------------------------------

    result = {
        "raw": raw_text,
        "cleaned": cleaned_text,
        "information": information,
    }

    logger.info(
        "Resume processing completed successfully: "
        f"{path.name}"
    )

    return result