resource "aws_instance" "baby_care_ec2" {
  ami                         = "ami-09a9858973b288bdd"
  instance_type               = var.instance_type
  subnet_id                   = aws_subnet.public_subnet.id
  vpc_security_group_ids      = [aws_security_group.baby_care_sg.id]
  associate_public_ip_address = true

  tags = {
    Name = "baby-care-ec2"
  }
}
