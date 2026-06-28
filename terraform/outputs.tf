output "ec2_public_ip" {
  value = aws_instance.baby_care_ec2.public_ip
}

output "rds_endpoint" {
  value = aws_db_instance.baby_care_db.endpoint
}

output "vpc_id" {
  value = aws_vpc.baby_care_vpc.id
}
