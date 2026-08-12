import re

EMAIL_REGEX = r"[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"

PHONE_REGEX = (
    r"(?<!\d)"
    r"(?:\+91[\s-]?)?"
    r"(?:[6-9]\d{9})"
    r"(?!\d)"
)

COMMON_SKILLS = {
    "python",
    "java",
    "c",
    "c++",
    "c#",
    "javascript",
    "typescript",
    "react",
    "next.js",
    "node.js",
    "express",
    "fastapi",
    "django",
    "flask",
    "mongodb",
    "mysql",
    "postgresql",
    "sqlite",
    "redis",
    "docker",
    "kubernetes",
    "aws",
    "azure",
    "gcp",
    "firebase",
    "git",
    "github",
    "linux",
    "html",
    "css",
    "tailwind",
    "bootstrap",
    "tensorflow",
    "pytorch",
    "keras",
    "opencv",
    "pandas",
    "numpy",
    "matplotlib",
    "scikit-learn",
    "machine learning",
    "deep learning",
    "artificial intelligence",
    "sql",
    "power bi",
    "excel",
    "streamlit",
    "langchain",
    "groq",
    "ollama",
    "llama",
    "rag",
}


# -------------------------------------------------
# EMAIL
# -------------------------------------------------

def extract_email(text: str):
    m = re.search(EMAIL_REGEX, text)
    return m.group(0) if m else ""


# -------------------------------------------------
# PHONE
# -------------------------------------------------

def extract_phone(text: str):
    text = re.sub(EMAIL_REGEX, "", text)

    m = re.search(PHONE_REGEX, text)

    if m:
        return m.group(0)

    return ""


# -------------------------------------------------
# NAME
# -------------------------------------------------

def extract_name(text: str):

    blacklist = {
        "contact",
        "linkedin",
        "email",
        "phone",
        "education",
        "experience",
        "summary",
        "projects",
        "skills",
        "certifications",
        "languages",
        "profile",
        "resume",
        "curriculum",
        "top skills",
        "india",
    }

    lines = [
        i.strip()
        for i in text.splitlines()
        if i.strip()
    ]

    for line in lines[:25]:

        low = line.lower()

        if low in blacklist:
            continue

        if "@" in line:
            continue

        if "www." in low:
            continue

        if "http" in low:
            continue

        if len(line.split()) < 2:
            continue

        if len(line.split()) > 4:
            continue

        if re.search(r"\d", line):
            continue

        if line.isupper():
            continue

        return line.title()

    return ""


# -------------------------------------------------
# SECTION EXTRACTOR
# -------------------------------------------------

SECTION_HEADERS = [
    "education",
    "experience",
    "projects",
    "skills",
    "certifications",
    "languages",
    "summary",
    "objective",
    "achievements",
    "profile",
]


def extract_section(text, keywords):

    lines = text.splitlines()

    capture = False

    result = []

    for line in lines:

        clean = line.strip()

        lower = clean.lower()

        if any(keyword in lower for keyword in keywords):
            capture = True
            continue

        if capture:

            if any(
                lower.startswith(header)
                for header in SECTION_HEADERS
            ):
                break

            result.append(clean)

    return "\n".join(result).strip()


# -------------------------------------------------
# EDUCATION
# -------------------------------------------------

def extract_education(text):

    return extract_section(
        text,
        [
            "education",
            "academic",
            "qualification",
        ],
    )


# -------------------------------------------------
# EXPERIENCE
# -------------------------------------------------

def extract_experience(text):

    exp = extract_section(
        text,
        [
            "experience",
            "employment",
            "internship",
            "work experience",
        ],
    )

    if exp:
        return exp

    summary = extract_summary(text)

    if summary:
        return summary

    return ""


# -------------------------------------------------
# PROJECTS
# -------------------------------------------------

def extract_projects(text):

    return extract_section(
        text,
        [
            "projects",
            "project",
        ],
    )


# -------------------------------------------------
# SUMMARY
# -------------------------------------------------

def extract_summary(text):

    return extract_section(
        text,
        [
            "summary",
            "objective",
            "profile",
        ],
    )


# -------------------------------------------------
# SKILLS
# -------------------------------------------------

def extract_skills(text):

    lower = text.lower()

    found = []

    for skill in COMMON_SKILLS:

        if skill.lower() in lower:
            found.append(skill.title())

    return sorted(set(found))


# -------------------------------------------------
# MAIN
# -------------------------------------------------

def extract_resume_information(text):

    return {

        "full_name": extract_name(text),

        "email": extract_email(text),

        "phone": extract_phone(text),

        "education": extract_education(text),

        "experience": extract_experience(text),

        "projects": extract_projects(text),

        "summary": extract_summary(text),

        "skills": extract_skills(text),

    }