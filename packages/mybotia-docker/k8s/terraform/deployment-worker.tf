resource "kubernetes_deployment" "mybotiacrm_worker" {
  metadata {
    name      = "${var.mybotiacrm_app_name}-worker"
    namespace = kubernetes_namespace.mybotiacrm.metadata.0.name
    labels = {
      app = "${var.mybotiacrm_app_name}-worker"
    }
  }

  spec {
    replicas = var.mybotiacrm_worker_replicas
    selector {
      match_labels = {
        app = "${var.mybotiacrm_app_name}-worker"
      }
    }

    strategy {
      type = "RollingUpdate"
      rolling_update {
        max_surge       = "1"
        max_unavailable = "1"
      }
    }

    template {
      metadata {
        labels = {
          app = "${var.mybotiacrm_app_name}-worker"
        }
      }

      spec {
        container {
          image   = var.mybotiacrm_server_image
          name    = var.mybotiacrm_app_name
          stdin   = true
          tty     = true
          command = ["yarn", "worker:prod"]

          env {
            name  = "SERVER_URL"
            value = var.mybotiacrm_app_hostname
          }

          env {
            name  = "PG_DATABASE_URL"
            value = "postgres://mybotia:${var.mybotiacrm_pgdb_admin_password}@${kubernetes_service.mybotiacrm_db.metadata.0.name}.${kubernetes_namespace.mybotiacrm.metadata.0.name}.svc.cluster.local/default"
          }

          env {
            name  = "REDIS_URL"
            value = "redis://${kubernetes_service.mybotiacrm_redis.metadata.0.name}.${kubernetes_namespace.mybotiacrm.metadata.0.name}.svc.cluster.local:6379"
          }

          env {
            name  = "DISABLE_DB_MIGRATIONS"
            value = "true" #it already runs on the server
          }

          env {
            name  = "STORAGE_TYPE"
            value = "local"
          }

          env {
            name = "APP_SECRET"
            value_from {
              secret_key_ref {
                name = "tokens"
                key  = "accessToken"
              }
            }
          }

          resources {
            requests = {
              cpu    = "250m"
              memory = "1024Mi"
            }
            limits = {
              cpu    = "1000m"
              memory = "2048Mi"
            }
          }
        }

        dns_policy     = "ClusterFirst"
        restart_policy = "Always"
      }
    }
  }
  depends_on = [
    kubernetes_deployment.mybotiacrm_db,
    kubernetes_deployment.mybotiacrm_redis,
    kubernetes_deployment.mybotiacrm_server,
    kubernetes_secret.mybotiacrm_tokens,
  ]
}
