from locust import HttpUser, task, between

class MonitoringUser(HttpUser):
    wait_time = between(1, 3)

    @task(3)
    def check_health(self):
        self.client.get("/api/health")

    @task(1)
    def list_monitors(self):
        self.client.get("/api/monitors")
