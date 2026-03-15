from fastapi import APIRouter, HTTPException, BackgroundTasks
from pydantic import BaseModel
from docker_manager import docker_manager
import time

router = APIRouter()

# Supported targets
AVAILABLE_TARGETS = {
    "dvwa": {
        "image": "vulnerables/web-dvwa",
        "port": 80,
        "name": "Damn Vulnerable Web App (DVWA)"
    },
    "juice-shop": {
        "image": "bkimminich/juice-shop",
        "port": 3000,
        "name": "OWASP Juice Shop"
    }
}

class StartRequest(BaseModel):
    target_id: str

@router.get("/targets")
def get_available_targets():
    return {"success": True, "targets": AVAILABLE_TARGETS}

@router.get("/active")
def get_active_containers():
    try:
        containers = docker_manager.list_managed_containers()
        return {"success": True, "containers": containers}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/start")
def start_target(request: StartRequest):
    if request.target_id not in AVAILABLE_TARGETS:
        raise HTTPException(status_code=400, detail="Invalid target ID")
        
    target = AVAILABLE_TARGETS[request.target_id]
    
    try:
        # Start the container
        info = docker_manager.start_container(
            image_name=target["image"],
            target_port=target["port"]
        )
        return {"success": True, "target": target["name"], "info": info}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/stop/{container_id}")
def stop_target(container_id: str):
    try:
        success = docker_manager.stop_container(container_id)
        if success:
            return {"success": True, "message": "Container stopped and removed"}
        else:
            raise HTTPException(status_code=404, detail="Container not found or not managed by us")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
