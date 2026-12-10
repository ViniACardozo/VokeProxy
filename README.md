# VokeProxy — deploy mirror

Este repositório é o espelho público de deploy do VokeProxy. O Render usa este repositório para construir o serviço `https://vokeproxy.onrender.com`; o código-fonte e o histórico ficam no repositório privado `ViniACardozo/VokeProxy-private`.

- Nenhum `data/`, chave de API, conta de farm ou credencial é publicado aqui.
- A branch `relay-state` contém apenas a URL efêmera do túnel de saída usado pelo serviço.
- O runtime lê os segredos (Gist, Gmail, state secret) das variáveis de ambiente do Render.
