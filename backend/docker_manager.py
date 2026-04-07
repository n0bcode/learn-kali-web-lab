import docker
import docker.errors
import socket
import logging
from typing import Optional, Dict

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class DockerManager:
    def __init__(self):
        try:
            self.client = docker.from_env()
        except Exception as e:
            logger.error(f"Failed to connect to Docker daemon: {e}")
            self.client = None

    def _get_free_port(self) -> int:
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            s.bind(("", 0))
            return s.getsockname()[1]

    def start_container(
        self,
        image_name: str,
        target_port: int,
        environment: Optional[Dict[str, str]] = None,
    ) -> Optional[Dict]:
        """
        Starts a container and returns its info.
        """
        if not self.client:
            raise Exception("Docker client not initialized")

        try:
            # Pull image if not exists
            try:
                self.client.images.get(image_name)
            except docker.errors.ImageNotFound:
                logger.info(f"Pulling image {image_name}...")
                self.client.images.pull(image_name)

            host_port = self._get_free_port()

            container = self.client.containers.run(
                image_name,
                detach=True,
                ports={f"{target_port}/tcp": host_port},
                environment=environment or {},
                labels={"managed_by": "kali_web_lab"},
            )

            return {
                "id": container.id,
                "name": container.name,
                "port": host_port,
                "ip": "localhost",
            }
        except docker.errors.APIError as e:
            logger.error(f"Docker API error starting container {image_name}: {e}")
            raise e
        except Exception as e:
            logger.error(f"Generic error starting container {image_name}: {e}")
            raise e

    def stop_container(self, container_id: str):
        if not self.client:
            raise Exception("Docker client not initialized")

        try:
            container = self.client.containers.get(container_id)
            if container.labels.get("managed_by") == "kali_web_lab":
                container.stop()
                container.remove()
                return True
            return False
        except docker.errors.NotFound:
            return False

    def list_managed_containers(self):
        if not self.client:
            raise Exception("Docker client not initialized")

        containers = self.client.containers.list(
            filters={"label": "managed_by=kali_web_lab"}
        )
        result = []
        for c in containers:
            host_port = None
            try:
                ports = c.attrs["NetworkSettings"]["Ports"]
                for port_info in ports.values():
                    if port_info:
                        host_port = int(port_info[0]["HostPort"])
                        break
            except (KeyError, IndexError, TypeError):
                logger.warning(
                    f"Could not parse port for container {c.id}. Defaulting to null."
                )
                pass

            result.append(
                {"id": c.id, "name": c.name, "status": c.status, "port": host_port}
            )
        return result


# Singleton instance
docker_manager = DockerManager()
