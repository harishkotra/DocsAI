import os
from typing import List, Optional
from agno.agent import Agent
from agno.knowledge.knowledge import Knowledge
from agno.vectordb.chroma import ChromaDb
from agno.models.openai import OpenAIChat
from agno.models.anthropic import Claude
from agno.models.ollama import Ollama

# Base instructions for the documentation assistant
STRICT_DOCS_PROMPT = """You are a documentation assistant.

You MUST:
- Answer ONLY using retrieved documentation.
- If the answer is not found, say:
  "This is not covered in the documentation."
- Always include section references.
- Do not speculate.
- Do not use prior knowledge."""

def get_model(provider: str, model_id: str, api_key: Optional[str] = None):
    if provider == "ollama":
        # Use host.docker.internal to connect to host's Ollama from container
        return Ollama(id=model_id, host="host.docker.internal", port=11434)
    elif provider == "openai":
        return OpenAIChat(id=model_id, api_key=api_key)
    elif provider == "anthropic":
        return Claude(id=model_id, api_key=api_key)
    elif provider == "openrouter":
        return OpenAIChat(
            id=model_id,
            api_key=api_key,
            base_url="https://openrouter.ai/api/v1"
        )
    elif provider == "aisa.one":
        return OpenAIChat(
            id=model_id,
            api_key=api_key,
            base_url="https://api.aisa.one/v1"
        )
    else:
        return Ollama(id="llama3", host="host.docker.internal")

def get_knowledge(project_id: str):
    collection = f"project_{project_id}"
    db_path = "/tmp/chroma"
    
    return Knowledge(
        vector_db=ChromaDb(
            collection=collection,
            path=db_path
        ),
        # In Agno 2.x, we use Knowledge and call insert() for URLs
        isolate_vector_search=True,
        name=collection
    )

def create_agent(project_id: str, provider: str, model_id: str, api_key: str, tone: str, custom_instructions: str = ""):
    knowledge = get_knowledge(project_id)
    
    model = get_model(provider, model_id, api_key)
    full_instructions = f"{STRICT_DOCS_PROMPT}\n\nTone: {tone}\n{custom_instructions}"
    
    return Agent(
        model=model,
        knowledge=knowledge,
        search_knowledge=True,
        instructions=full_instructions,
        markdown=True
    )
