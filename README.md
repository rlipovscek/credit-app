# CreditoApp – Desafio Técnico

## Visão Geral
Este projeto consiste em uma **SPA** desenvolvida em **Angular** para consulta de **Uma api de Crédito**.
Permite buscar créditos pelo **número da NFS-e** ou pelo **número do crédito**, retornando informações fiscais e financeiras.

O objetivo é demonstrar boas práticas de desenvolvimento, organização de código e uso de tecnologias atuais.

---

## Executando o projeto

### 1. Subir dependências (PostgreSQL + Kafka)

O projeto utiliza **A APi que se encontra no git**  **[Git](https://github.com/rlipovscek/credit-api)** e deve ser rodada via Docker.


Para iniciar a API devemos executar

A comunicação entre os containers é feito pela rece **credito-net** então devemos cria-la

```bash
docker network create credito-net
```

Então fazemos o build do projeto

```bash
docker compose build --no-cache
```

```bash
docker compose up -d
```

Isso irá subir:

* Banco de dados PostgreSQL
* Aplicação JAVA
* Broker Kafka
* Kafka UI (para inspeção de mensagens)
* Rede para comunicação back front

---

### 2. Iniciar a aplicação Angular

Com os serviços já em execução:

Podemos iniciar o projeto rodando o comando do docker, o que sobe a aplicação em um container na porta 4200

Então com a rede criada, devemos criar o container

```bash
docker compose up --build -d
```


Ou

Inicie a aplicação utilizando o profile **dev**:

```bash
npm run start:local
```

que também pode ser iniciado pelo comando

```bash
ng serve --proxy-config proxy.conf.json
```

A aplicação estará disponível em:

```url
http://localhost:4200/creditos
```
