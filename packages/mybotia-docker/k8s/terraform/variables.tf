######################
# Required Variables #
######################
variable "mybotiacrm_pgdb_admin_password" {
  type        = string
  description = "MyBotIACRM password for postgres database."
  sensitive   = true
}

variable "mybotiacrm_app_hostname" {
  type        = string
  description = "The protocol, DNS fully qualified hostname, and port used to access MyBotIACRM in your environment. Ex: https://crm.example.com:443"
}

######################
# Optional Variables #
######################
variable "mybotiacrm_app_name" {
  type        = string
  default     = "mybotiacrm"
  description = "A friendly name prefix to use for every component deployed."
}

variable "mybotiacrm_server_image" {
  type        = string
  default     = "mybotiacrm/mybotia:latest"
  description = "MyBotIACRM server image for the server deployment. This defaults to latest. This value is also used for the workers image."
}

variable "mybotiacrm_db_image" {
  type        = string
  default     = "mybotiacrm/mybotia-postgres-spilo:latest"
  description = "MyBotIACRM image for database deployment. This defaults to latest."
}

variable "mybotiacrm_server_replicas" {
  type        = number
  default     = 1
  description = "Number of replicas for the MyBotIACRM server deployment. This defaults to 1."
}

variable "mybotiacrm_worker_replicas" {
  type        = number
  default     = 1
  description = "Number of replicas for the MyBotIACRM worker deployment. This defaults to 1."
}

variable "mybotiacrm_db_replicas" {
  type        = number
  default     = 1
  description = "Number of replicas for the MyBotIACRM database deployment. This defaults to 1."
}

variable "mybotiacrm_server_data_mount_path" {
  type        = string
  default     = "/app/packages/mybotia-server/.local-storage"
  description = "MyBotIACRM mount path for servers application data. Defaults to '/app/packages/mybotia-server/.local-storage'."
}

variable "mybotiacrm_db_pv_path" {
  type        = string
  default     = ""
  description = "Local path to use to store the physical volume if using local storage on nodes."
}

variable "mybotiacrm_server_pv_path" {
  type        = string
  default     = ""
  description = "Local path to use to store the physical volume if using local storage on nodes."
}

variable "mybotiacrm_db_pv_capacity" {
  type        = string
  default     = "10Gi"
  description = "Storage capacity provisioned for database persistent volume."
}

variable "mybotiacrm_db_pvc_requests" {
  type        = string
  default     = "10Gi"
  description = "Storage capacity reservation for database persistent volume claim."
}

variable "mybotiacrm_server_pv_capacity" {
  type        = string
  default     = "10Gi"
  description = "Storage capacity provisioned for server persistent volume."
}

variable "mybotiacrm_server_pvc_requests" {
  type        = string
  default     = "10Gi"
  description = "Storage capacity reservation for server persistent volume claim."
}

variable "mybotiacrm_namespace" {
  type        = string
  default     = "mybotiacrm"
  description = "Namespace for all MyBotIACRM resources"
}

variable "mybotiacrm_redis_replicas" {
  type        = number
  default     = 1
  description = "Number of replicas for the MyBotIACRM Redis deployment. This defaults to 1."
}

variable "mybotiacrm_redis_image" {
  type        = string
  default     = "redis/redis-stack-server:latest"
  description = "MyBotIACRM image for Redis deployment. This defaults to latest."
}

variable "mybotiacrm_docker_data_mount_path" {
  type        = string
  default     = "/app/docker-data"
  description = "MyBotIACRM mount path for servers application data. Defaults to '/app/docker-data'."
}

variable "mybotiacrm_docker_data_pv_path" {
  type        = string
  default     = ""
  description = "Local path to use to store the physical volume if using local storage on nodes."
}

variable "mybotiacrm_docker_data_pv_capacity" {
  type        = string
  default     = "100Mi"
  description = "Storage capacity provisioned for server persistent volume."
}

variable "mybotiacrm_docker_data_pvc_requests" {
  type        = string
  default     = "100Mi"
  description = "Storage capacity reservation for server persistent volume claim."
}
