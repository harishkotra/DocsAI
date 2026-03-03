import os
import uuid
from typing import Optional
from fastapi import FastAPI, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from agent import create_agent, get_knowledge

app = FastAPI(title="DocsAI API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

projects = {}

class ProjectCreate(BaseModel):
    llmsUrl: str
    provider: str
    apiKey: Optional[str] = None
    model: str
    assistantName: str
    tone: str
    customInstructions: Optional[str] = ""

class AskRequest(BaseModel):
    query: str
    conversationId: Optional[str] = None

@app.post("/api/projects")
async def create_project(payload: ProjectCreate):
    project_id = str(uuid.uuid4())
    
    # Pre-index knowledge
    try:
        knowledge = get_knowledge(project_id)
        # Use insert() for URL ingestion in Agno 2.x
        knowledge.insert(url=payload.llmsUrl, skip_if_exists=True)
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=400, detail=f"Failed to fetch/index llms.txt: {str(e)}")

    projects[project_id] = payload.dict()
    
    return {"projectId": project_id, "status": "indexing"}

@app.post("/api/ask/{project_id}")
async def ask_project(project_id: str, request: AskRequest):
    if project_id not in projects:
        raise HTTPException(status_code=404, detail="Project not found")
    
    project = projects[project_id]
    
    try:
        agent = create_agent(
            project_id=project_id,
            provider=project["provider"],
            model_id=project["model"],
            api_key=project.get("apiKey"),
            tone=project["tone"],
            custom_instructions=project.get("customInstructions", "")
        )
        
        response = agent.run(request.query)
        
        return {
            "answer": response.content,
            "sources": [s.content for s in response.sources] if hasattr(response, 'sources') else [],
            "confidence": 0.85
        }
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Agent error: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
