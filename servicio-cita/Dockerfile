FROM oven/bun

WORKDIR /app

COPY package.json .
COPY bun.lock .

RUN bun install

COPY . .

EXPOSE 3003

CMD ["bun" , "run" , "index.ts"]

