from django.conf import settings

from google import genai
from google.genai import types, errors

import httpx


class GeminiServiceError(Exception):
    pass


def generate_text(prompt, max_output_tokens=1024):

    if not settings.GEMINI_API_KEY:

        raise GeminiServiceError(
            "Gemini API key is not configured."
        )

    try:

        with genai.Client(
            api_key=settings.GEMINI_API_KEY,
            http_options=types.HttpOptions(
                timeout=30000
            )
        ) as client:

            response = client.models.generate_content(

                model=settings.GEMINI_MODEL,

                contents=prompt,

                config=types.GenerateContentConfig(
                    max_output_tokens=max_output_tokens
                )

            )

    except errors.APIError as error:

        raise GeminiServiceError(
            f"Gemini API failed with status code {error.code}."
        ) from None

    except httpx.TimeoutException:

        raise GeminiServiceError(
            "Gemini API request timed out."
        ) from None

    except httpx.RequestError:

        raise GeminiServiceError(
            "Unable to connect to Gemini API."
        ) from None

    if not response.text:

        raise GeminiServiceError(
            "Gemini returned an empty response."
        )

    return response.text.strip()