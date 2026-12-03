variable "subscription_id" {
  description = "Azure for Students subscription ID (az account show --query id -o tsv)"
  type        = string
}

variable "location" {
  description = "Azure region. Change this if you get RequestDisallowedByAzure."
  type        = string
  default     = "southeastasia"
}

variable "prefix" {
  description = "Prefix for all resource names"
  type        = string
  default     = "resqplate"
}

variable "vm_size" {
  description = "Standard_B1s (1 vCPU, 1 GiB RAM)"
  type        = string
  default     = "Standard_B1s"
}

variable "admin_username" {
  description = "Linux user created on the VM"
  type        = string
  default     = "azureuser"
}

variable "ssh_public_key_path" {
  description = "Path to your SSH PUBLIC key (.pub)"
  type        = string
  default     = "~/.ssh/azure_vm.pub"
}

variable "allowed_ssh_cidrs" {
  description = "Public IPs allowed to SSH, e.g. [\"203.0.113.10/32\"]"
  type        = list(string)
}

variable "shutdown_time" {
  description = "Daily auto-shutdown time (HHMM, Sri Lanka time)"
  type        = string
  default     = "2300"
}
