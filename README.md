# node_docker_app

Projeto simples em Node.js containerizado com Docker, que executa um servidor web na porta 3000. Ao acessá-lo, o servidor retorna a data e hora local atual no formato JSON e grava essa informação no arquivo `data.json`.

***

## Tecnologias utilizadas

- Node.js
- Express
- Docker

***

## Como construir a imagem Docker

Na raiz do projeto, execute:

```bash
docker build -t node_docker_app .
```

Esse comando vai criar uma imagem Docker nomeada `node_docker_app` com base no `Dockerfile`.

***

## Como executar o contêiner

Para rodar a aplicação em um contêiner Docker e mapear a porta 3000 para sua máquina, use:

```bash
docker run -p 3000:3000 node_docker_app
```

O servidor estará disponível no endereço `http://localhost:3000`.

***

## Como testar a aplicação

1. Abra o navegador e acesse `http://localhost:3000`.
2. Você verá uma resposta JSON com o campo `timedate` contendo a data e hora atual.
3. O arquivo `data.json` será criado/atualizado dentro do contêiner com essa informação.

Para verificar o conteúdo do arquivo dentro do container:

- Obtenha o ID do contêiner em execução:

```bash
docker ps
```

- Acesse o terminal do contêiner:

```bash
docker exec -it <container_id> sh
```

- Visualize o arquivo `data.json`:

```bash
cat data.json
```


***

## Estrutura esperada do arquivo data.json

```json
{
  "timedate": "2025-11-05T10:43:00-03:00"
}
```


***

## Observações

- Certifique-se de ter o Docker instalado e ativo.
- O arquivo `.dockerignore` está configurado para não incluir arquivos desnecessários no build.
- O código do servidor está no arquivo `app.js`.

***

## Licença

Este projeto é destinado para fins acadêmicos e de aprendizado.

***

**Este README oferece as informações básicas para qualquer usuário clonar, construir, executar e testar sua aplicação containerizada com Docker.**
<span style="display:none">[^1][^10][^2][^3][^4][^5][^6][^7][^8][^9]</span>

<div align="center">⁂</div>

[^1]: https://github.com/nodeshift/docker

[^2]: https://docs.docker.com/guides/nodejs/containerize/

[^3]: https://www.docker.com/blog/readmeai-an-ai-powered-readme-generator-for-developers/

[^4]: https://www.freecodecamp.org/news/how-to-structure-your-readme-file/

[^5]: https://dev.to/zand/a-comprehensive-and-user-friendly-project-readmemd-template-2ei8

[^6]: https://git.coopdevs.org/to-be-continuous/node/-/blob/3.11.0/README.md

[^7]: https://www.dio.me/articles/como-criar-um-bom-readmemd

[^8]: https://gitlab.ippon.fr/to-be-continuous/node/-/blob/4.1.1/README.md

[^9]: https://docs.docker.com/guides/nodejs/develop/

[^10]: https://nodered.org/docs/getting-started/docker
