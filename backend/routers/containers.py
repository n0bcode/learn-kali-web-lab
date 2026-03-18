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
    },
    "bwapp": {
        "image": "raesene/bwapp",
        "port": 80,
        "name": "bWAPP - Buggy Web Application"
    },
    "webgoat": {
        "image": "webgoat/webgoat-v8",
        "port": 8080,
        "name": "OWASP WebGoat"
    },
    "security-shepherd": {
        "image": "ismailtasdelen/securityshepherd",
        "port": 80,
        "name": "OWASP Security Shepherd"
    },
    "pentesterlab": {
        "image": "pentesterlab/pentesterlab",
        "port": 80,
        "name": "PentesterLab"
    }
}


class StartRequest(BaseModel):
    target_id: str


@router.get(
    "/targets",
    summary="Get Available Containerized Targets",
    description=(
        "Returns a list of all vulnerable applications "
        "that can be deployed as Docker containers."
    ),
)
def get_available_targets():
    return {"success": True, "targets": AVAILABLE_TARGETS}


@router.get(
    "/active",
    summary="List Active Containers",
    description=(
        "Provides a list of all currently running containers "
        "managed by the lab."
    ),
)
def get_active_containers():
    containers = docker_manager.list_managed_containers()
    return {"success": True, "containers": containers}


@router.post(
    "/start",
    summary="Start a Vulnerable Target",
    description="Deploys a new container for the specified target ID.",
)
def start_target(request: StartRequest):
    if request.target_id not in AVAILABLE_TARGETS:
        raise HTTPException(status_code=400, detail="Invalid target ID")

    target = AVAILABLE_TARGETS[request.target_id]

    info = docker_manager.start_container(
        image_name=target["image"],
        target_port=target["port"]
    )
    return {"success": True, "target": target["name"], "info": info}


@router.post(
    "/stop/{container_id}",
    summary="Stop a Running Container",
    description="Stops and removes a container based on its ID.",
)
def stop_target(container_id: str):
    success = docker_manager.stop_container(container_id)
    if success:
        return {"success": True, "message": "Container stopped and removed"}
    else:
        raise HTTPException(
            status_code=404, detail="Container not found or not managed by us"
        )
