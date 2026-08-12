from pathlib import Path

from fastapi import APIRouter, UploadFile, File, HTTPException

from app.services.file_service import save_upload
from app.services.resume_service import extract_resume


router = APIRouter(
    prefix="/resume",
    tags=["Resume"],
)


# Only these resume formats are supported.
ALLOWED_EXTENSIONS = {".pdf", ".docx"}


@router.post("/upload")
async def upload_resume(
    file: UploadFile = File(...)
):
    """
    Upload and parse a resume.

    Supported:
        - PDF
        - DOCX

    Returns:
        - Original filename
        - Saved file path
        - Cleaned resume preview
        - Complete raw resume text
        - Extracted resume information
    """

    # --------------------------------------------------
    # Validate filename
    # --------------------------------------------------

    if not file.filename:
        raise HTTPException(
            status_code=400,
            detail="No file was selected.",
        )

    filename = Path(file.filename).name
    extension = Path(filename).suffix.lower()

    # --------------------------------------------------
    # Validate file type
    # --------------------------------------------------

    if extension not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail="Only PDF and DOCX files are allowed.",
        )

    # --------------------------------------------------
    # Save uploaded file
    # --------------------------------------------------

    try:
        saved_path = save_upload(file)
    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to save uploaded resume: {str(exc)}",
        ) from exc

    # --------------------------------------------------
    # Extract resume text
    # --------------------------------------------------

    try:
        result = extract_resume(saved_path)
    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to parse resume: {str(exc)}",
        ) from exc

    # --------------------------------------------------
    # Validate extraction result
    # --------------------------------------------------

    if not isinstance(result, dict):
        raise HTTPException(
            status_code=500,
            detail="Resume parser returned an invalid response.",
        )

    raw_text = result.get("raw", "") or ""
    cleaned_text = result.get("cleaned", "") or ""

    information = result.get("information", {})

    if not isinstance(information, dict):
        information = {}

    # A resume without any extracted text cannot be
    # analyzed by ATS or Job Match.
    if not raw_text.strip() and not cleaned_text.strip():
        raise HTTPException(
            status_code=422,
            detail=(
                "No readable text could be extracted from the resume. "
                "Please upload a text-based PDF or DOCX file."
            ),
        )

    # --------------------------------------------------
    # Return real extracted resume data
    # --------------------------------------------------

    return {
        "success": True,

        "file_name": filename,

        "file_path": str(saved_path),

        # Used by frontend for displaying a short preview.
        "preview": cleaned_text[:5000],

        # Complete extracted resume text.
        # Job Match should use this field.
        "raw_text": raw_text,

        # Extracted information such as:
        # full_name, education, skills, etc.
        **information,
    }