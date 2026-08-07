from pypdf import PdfReader
from docx import Document


def extract_pdf_text(file_path: str):

    text = ""

    reader = PdfReader(file_path)

    for page in reader.pages:

        page_text = page.extract_text()

        if page_text:

            text += page_text + "\n"

    return text


def extract_docx_text(file_path: str):

    document = Document(file_path)

    text = ""

    for paragraph in document.paragraphs:

        text += paragraph.text + "\n"

    return text


def extract_txt_text(file_path: str):

    with open(
        file_path,
        "r",
        encoding="utf-8",
        errors="ignore"
    ) as file:

        return file.read()


def extract_document_text(

    file_path: str,

    file_type: str

):

    file_type = file_type.lower()

    if file_type.endswith(".pdf"):

        return extract_pdf_text(file_path)

    elif file_type.endswith(".docx"):

        return extract_docx_text(file_path)

    elif file_type.endswith(".txt"):

        return extract_txt_text(file_path)

    return ""