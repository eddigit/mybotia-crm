resource "kubernetes_service" "mybotiacrm_db" {
  metadata {
    name      = "${var.mybotiacrm_app_name}-db"
    namespace = kubernetes_namespace.mybotiacrm.metadata.0.name
  }
  spec {
    selector = {
      app = "${var.mybotiacrm_app_name}-db"
    }
    session_affinity = "ClientIP"
    port {
      port        = 5432
      target_port = 5432
    }

    type = "ClusterIP"
  }
}
