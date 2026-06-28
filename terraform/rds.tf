resource "aws_db_subnet_group" "baby_care_db_subnet_group" {
  name = "baby-care-db-subnet-group"

  subnet_ids = [
    aws_subnet.public_subnet.id,
    aws_subnet.private_subnet.id
  ]

  tags = {
    Name = "baby-care-db-subnet-group"
  }
}

resource "aws_db_instance" "baby_care_db" {
  identifier     = "baby-care-db"
  engine         = "mysql"
  engine_version = "8.0"
  instance_class = "db.t3.micro"

  allocated_storage = 20
  db_name           = "babycare"

  username = var.db_username
  password = var.db_password

  db_subnet_group_name   = aws_db_subnet_group.baby_care_db_subnet_group.name
  vpc_security_group_ids = [aws_security_group.baby_care_sg.id]

  publicly_accessible = false
  skip_final_snapshot = true

  tags = {
    Name = "baby-care-db"
  }
}
