resource "kubernetes_service" "mybotiacrm_server" {
  metadata {
    name      = "${var.mybotiacrm_app_name}-server"
    namespace = kubernetes_namespace.mybotiacrm.metadata.0.name
  }
  spec {
    selector = {
      app = "${var.mybotiacrm_app_name}-server"
    }
    session_affinity = "ClientIP"
    port {
      name        = "http-tcp"
      port        = 3000
      target_port = 3000
    }

    type = "ClusterIP"
  }
}
