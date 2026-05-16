# Student Schedule

Веб-приложение для планирования учебного расписания студента.

## Запуск локально

```bash
npm install
npm run dev
```

Приложение откроется на:

```text
http://localhost:3000
```

## Проверка

```bash
npm run lint
npm run build
```

## Переменные окружения

Пример `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

Если API недоступен, приложение использует локальные данные в браузере.

## Docker

```bash
docker build -t victor1794/stud-schedule-frontend:latest .
docker run -p 3000:3000 --env NEXT_PUBLIC_API_URL=http://localhost:8080 victor1794/stud-schedule-frontend:latest
```

## Docker Compose

```bash
docker compose build
docker compose up -d
docker compose logs -f
docker compose down
```

## Docker Swarm

```bash
docker swarm init
docker stack deploy -c stack.yml student_schedule
docker service ls
docker stack services student_schedule
docker service logs student_schedule_frontend
```

## GitHub Actions

Workflow находится в `.github/workflows/deploy.yml`.

При push в `main` он:

- проверяет проект;
- собирает Docker-образ;
- публикует образ в Docker Hub;
- копирует `stack.yml` на сервер;
- обновляет Docker Swarm stack.

Нужные GitHub Secrets:

```text
DOCKER_USERNAME
DOCKER_PASSWORD
SERVER_HOST
SERVER_USER
SERVER_SSH_KEY
```

## Nginx

Пример reverse proxy:

```text
deploy/nginx/student-schedule.conf
```
