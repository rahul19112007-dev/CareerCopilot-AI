import re
import unicodedata


def normalize_unicode(text: str) -> str:
    """
    Normalize unicode characters.
    """

    return unicodedata.normalize("NFKC", text)


def remove_extra_spaces(text: str) -> str:
    """
    Remove duplicate spaces.
    """

    return re.sub(r"[ \t]+", " ", text)


def remove_extra_blank_lines(text: str) ->str:
    """
    Compress multiple blank lines.
    """

    return re.sub(r"\n{3,}", "\n\n", text)


def normalize_bullets(text: str) -> str:
    """
    Convert all bullets to '-'
    """

    bullets = [
        "•",
        "●",
        "▪",
        "◦",
        "■",
        "►",
        "➤",
        "✓",
        "✔"
    ]

    for bullet in bullets:
        text = text.replace(bullet, "-")

    return text


def remove_page_numbers(text: str) -> str:
    """
    Remove page numbers.
    """

    text = re.sub(
        r"Page\s+\d+",
        "",
        text,
        flags=re.IGNORECASE,
    )

    return text

def remove_repeated_lines(text: str) -> str:
    """
    Remove repeated headers or footers.
    """

    lines = [line.strip() for line in text.splitlines()]

    frequency = {}

    for line in lines:
        if line:
            frequency[line] = frequency.get(line, 0) + 1

    cleaned = []

    for line in lines:
        if frequency.get(line, 0) <= 2:
            cleaned.append(line)

    return "\n".join(cleaned)

def clean_resume_text(text: str) -> str:
    """
    Master cleaning pipeline.
    """

    text = normalize_unicode(text)

    text = normalize_bullets(text)

    text = remove_page_numbers(text)

    text = remove_extra_spaces(text)

    text = remove_extra_blank_lines(text)

    return text.strip()