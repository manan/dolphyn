# Service Name
SERVICE = main
# Container repository base -> ECR
REPOSITORY_BASE = 379272637238.dkr.ecr.us-west-2.amazonaws.com

ecr-login:
	aws ecr get-login --no-include-email --region us-west-2 | bash

ecr-logout:
	docker login

build:
	docker build -t $(SERVICE) .

tag:
	docker tag $(SERVICE):latest $(REPOSITORY_BASE)/$(SERVICE):latest

push:
	docker push $(REPOSITORY_BASE)/$(SERVICE):latest
