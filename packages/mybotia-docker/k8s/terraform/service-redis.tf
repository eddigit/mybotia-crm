resource "kubernetes_service" "mybotiacrm_redis" {
  metadata {
    name      = "${var.mybotiacrm_app_name}-redis"
    namespace = kubernetes_namespace.mybotiacrm.metadata.0.name
  }
  spec {
    selector = {
      app = "${var.mybotiacrm_app_name}-redis"
    }
    session_affinity = "ClientIP"
    port {
      port        = 6379
      target_port = 6379
    }

    type = "ClusterIP"
  }
}
