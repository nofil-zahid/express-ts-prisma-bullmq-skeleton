
.PHONY: dev dev-build dev-stop build start stop \
        up down up-prod down-prod logs logs-prod \
        migrate migrate-prod db-generate

# =============== Development ===============

dev:
	npm run dev:worker & npm run dev & wait

dev-stop:
	@pkill -f 'node.*src/(worker|index)\.ts' || true

# =============== Application ===============

build:
	npm run build

start:
	npm run start:worker & npm run start & wait

stop:
	@pkill -f 'node.*dist/(worker|index)\.js' || true

# =============== Docker Compose ===============

up:
	docker compose -f docker-compose.dev.yml up --build

down:
	docker compose -f docker-compose.dev.yml down --remove-orphans

up-prod:
	docker compose -f docker-compose.prod.yml up -d --build

down-prod:
	docker compose -f docker-compose.prod.yml down --remove-orphans

logs:
	docker compose -f docker-compose.dev.yml logs -f

logs-prod:
	docker compose -f docker-compose.prod.yml logs -f
