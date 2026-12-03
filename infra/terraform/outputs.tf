output "public_ip" {
  description = "Public IP address of the VM"
  value       = azurerm_public_ip.pip.ip_address
}

output "ssh_command" {
  description = "Command to connect to the VM"
  value       = "ssh -i ~/.ssh/azure_vm ${var.admin_username}@${azurerm_public_ip.pip.ip_address}"
}
