import fitz


def extract_pdf_text(file_path: str) -> str:
    """
    Extract text from a PDF resume using PyMuPDF.
    """

    text = ""

    document = fitz.open(file_path)

    for page in document:
        text += page.get_text()

    document.close()

    return text.strip()