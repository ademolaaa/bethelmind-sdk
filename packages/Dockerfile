FROM node:24-alpine
WORKDIR /app
COPY bethelmind-cli ./bethelmind-cli
RUN npm install -g ./bethelmind-cli
ENTRYPOINT ["bethelmind-cli"]
