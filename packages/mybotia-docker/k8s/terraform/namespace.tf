resource "kubernetes_namespace" "mybotiacrm" {
  metadata {
    annotations = {
      name = var.mybotiacrm_namespace
    }

    name = var.mybotiacrm_namespace
  }
}
