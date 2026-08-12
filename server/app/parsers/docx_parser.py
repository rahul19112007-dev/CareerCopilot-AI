from docx import Document


def extract_docx_text(file_path: str) -> str:
    """
    Extract text from DOCX resume.
    """

    document = Document(file_path)

    paragraphs = []

    for paragraph in document.paragraphs:
        paragraphs.append(paragraph.text)

    return "\n".join(paragraphs).strip()