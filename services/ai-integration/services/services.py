from abc import ABC, abstractmethod
import os
from typing import Optional
import google.generativeai as genai
import json
import re


class AIModelService(ABC):
    """Abstract base class for AI model services"""

    @abstractmethod
    async def analyze(self, prompt: str) -> str:
        """Analyze a prompt and return the AI response"""
        pass


class GeminiService(AIModelService):
    """Google Gemini AI service implementation"""

    def __init__(self, model_name: str = "gemini-2.0-flash-exp", api_key: Optional[str] = None):
        self.api_key = api_key or os.getenv("GOOGLE_API_KEY")
        if not self.api_key:
            raise ValueError("GOOGLE_API_KEY environment variable is required")

        genai.configure(api_key=self.api_key)

        # Map all model names to the two available models: gemini-2.5-flash and gemini-2.5-pro
        # Default to flash for speed, use pro for capability
        model_mapping = {
            "gemini": "gemini-2.5-flash",  # Default to fast model
            "gemini-2.0-flash-exp": "gemini-2.5-flash",
            "gemini-2.0-flash": "gemini-2.5-flash",
            "gemini-2.5-flash": "gemini-2.5-flash", 
            "gemini-1.5-flash": "gemini-2.5-flash",
            "flash": "gemini-2.5-flash",
            "fast": "gemini-2.5-flash",
            "gemini-1.5-pro": "gemini-2.5-pro", 
            "gemini-2.5-pro": "gemini-2.5-pro", 
            "gemini-2.0-pro": "gemini-2.5-pro",
            "pro": "gemini-2.5-pro",
            "slow": "gemini-2.5-pro",
            "google": "gemini-2.5-flash"
        }

        actual_model = model_mapping.get(model_name.lower(), "gemini-2.5-flash")
        print(f"AI Integration: Requested model '{model_name}' mapped to actual model '{actual_model}'")
        self.model = genai.GenerativeModel(actual_model)

    def _clean_ai_response(self, response: str) -> str:
        """Clean AI response by extracting JSON from markdown code blocks if present"""
        # Remove markdown code block markers - more robust pattern
        response = re.sub(r'```\w*', '', response)  # Remove opening ```
        response = re.sub(r'```', '', response)     # Remove closing ```
        response = response.strip()

        # Try to validate if it's valid JSON
        try:
            json.loads(response)
            return response
        except json.JSONDecodeError:
            # If it's not valid JSON, return as-is (might be plain text response)
            return response

    async def analyze(self, prompt: str) -> str:
        """Analyze a prompt using Google Gemini"""
        try:
            print(f"AI Integration: Starting AI analysis with prompt length: {len(prompt)}")
            print(f"AI Integration: Using model: {self.model}")

            print("AI Integration: Calling Gemini API...")
            response = await self.model.generate_content_async(prompt)

            print(f"AI Integration: Received response, text length: {len(response.text)}")
            print(f"AI Integration: Raw response preview: {response.text[:200]}...")

            cleaned_response = self._clean_ai_response(response.text)
            print(f"AI Integration: Cleaned response length: {len(cleaned_response)}")
            print(f"AI Integration: Cleaned response preview: {cleaned_response[:200]}...")

            return cleaned_response
        except Exception as e:
            print(f"AI Integration: ERROR in analyze method: {str(e)}")
            raise Exception(f"Gemini API error: {str(e)}")


class AIServiceFactory:
    """Factory for creating AI model services"""

    @staticmethod
    def create_service(model_name: str) -> AIModelService:
        """Create an AI service instance based on model name"""
        supported_models = ["gemini", "gemini-2.0-flash-exp", "gemini-2.0-flash", "gemini-2.5-flash", "gemini-1.5-flash", "gemini-1.5-pro", "gemini-2.5-pro", "gemini-2.0-pro", "google"]
        if model_name.lower() in supported_models:
            return GeminiService(model_name)
        else:
            raise ValueError(f"Unsupported model: {model_name}. Currently supported: {', '.join(supported_models)}")


class AIServiceManager:
    """Manager for AI services with caching and error handling"""

    def __init__(self):
        self._services = {}

    async def analyze_with_model(self, model_name: str, prompt: str) -> str:
        """Analyze prompt with specified model, with service caching"""
        try:
            if model_name not in self._services:
                self._services[model_name] = AIServiceFactory.create_service(model_name)

            service = self._services[model_name]
            return await service.analyze(prompt)

        except Exception as e:
            raise Exception(f"AI analysis failed for model {model_name}: {str(e)}")
