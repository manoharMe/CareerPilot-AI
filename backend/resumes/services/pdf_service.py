from pypdf import PdfReader
from pypdf.errors import PdfReadError


class ResumeExtractionError(Exception):
    pass


def extract_pdf_text(file):

    max_pages = 10
    max_characters = 20000

    try:

        file.seek(0)

        reader = PdfReader(file)

        if reader.is_encrypted:

            raise ResumeExtractionError(
                "Password-protected PDFs are not supported."
            )

        page_count = len(reader.pages)

        if page_count > max_pages:

            raise ResumeExtractionError(
                "Resume must not exceed 10 pages."
            )

        extracted_pages = []
        character_count = 0

        for page in reader.pages:

            page_text = page.extract_text() or ""

            page_text = page_text.strip()

            if page_text:

                character_count += len(page_text) + 2

                if character_count > max_characters:

                    raise ResumeExtractionError(
                        "Resume contains too much text."
                    )

                extracted_pages.append(page_text)

        text = "\n\n".join(extracted_pages).strip()

    except ResumeExtractionError:

        raise

    except (
        PdfReadError,
        ValueError,
        OSError,
        RecursionError,
        NotImplementedError
    ):

        raise ResumeExtractionError(
            "Unable to read the uploaded PDF."
        ) from None

    if not text:

        raise ResumeExtractionError(
            "No readable text found. Please upload a text-based PDF."
        )

    return {
        "text": text,
        "page_count": page_count,
        "character_count": len(text)
    }