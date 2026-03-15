import os
import subprocess
from fastapi import APIRouter, HTTPException

router = APIRouter()

@router.get("/ping")
def vulnerable_ping(host: str):
    # VULNERABLE: Direct OS command injection using shell=True
    command = f"ping -c 4 {host}"
    
    try:
        # We use subprocess.run with shell=True to allow command injection
        result = subprocess.run(
            command, 
            shell=True, 
            capture_output=True, 
            text=True,
            timeout=10 # Prevent infinite hangs
        )
        
        # Combine stdout and stderr
        output = result.stdout + result.stderr
        
        return {
            "success": result.returncode == 0,
            "command_executed": command,
            "output": output
        }
    except subprocess.TimeoutExpired:
        raise HTTPException(status_code=408, detail="Command timed out")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
