from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from docker_manager import docker_manager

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
    containers = docker_manager.list_managed_containers()
    return {"success": True, "containers": containers}

@router.post("/start")
def start_target(request: StartRequest):
    if request.target_id not in AVAILABLE_TARGETS:
        raise HTTPException(status_code=400, detail="Invalid target ID")
        
    target = AVAILABLE_TARGETS[request.target_id]
    
    # Start the container
    info = docker_manager.start_container(
        image_name=target["image"],
        target_port=target["port"]
    )
    return {"success": True, "target": target["name"], "info": info}

@router.post("/stop/{container_id}")
def stop_target(container_id: str):
    success = docker_manager.stop_container(container_id)
    if success:
        return {"success": True, "message": "Container stopped and removed"}
    else:
        raise HTTPException(status_code=404, detail="Container not found or not managed by us")
