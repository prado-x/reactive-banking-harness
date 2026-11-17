# AIOneVT Kit Reutilizável de Validação 1.0

Edição pública de avaliação técnica, com núcleo 0.1.0, dois contratos fictícios (Atlas e Harbor) e oito cenários. O código próprio, os critérios e os registros podem ser examinados e reproduzidos localmente. Publicação não equivale a avaliação independente, adoção externa ou prontidão bancária.

## Executar

Use Node.js 24.x ou 26.x e consulte o resultado do CI. O registro interno bem-sucedido informa v24.22.1; a indicação anterior de que a execução havia usado 26.x era inconsistente com esse registro.

```sh
git clone https://github.com/prado-x/reactive-banking-harness.git
cd reactive-banking-harness/aionevt-kit-1.0
node --version
node scripts/verify-manifest.mjs
node src/cli.mjs plan --file scenarios/atlas-happy.json
node scripts/reproduce.mjs --approve-local
node --test tests/core.test.mjs
```

Não é necessário npm install, nuvem, IA paga ou acesso a banco. As chamadas usam apenas simuladores em 127.0.0.1; o ambiente precisa permitir portas locais.

## Interpretar

São quatro tipos de cenário em cada contrato: jornada normal (passed), vínculo incorreto detectado (failed), pré-requisito HTTP 503 com etapa dependente não executada (blocked) e reenvio com o mesmo recurso (passed). Atender aos oito critérios não significa oito operações de negócio bem-sucedidas.

A nova pasta evidence contém plano, execução JSON, relatório HTML e summary.json. O registro histórico separa a primeira tentativa 0/8, afetada por restrição de conexão local, da tentativa posterior 8/8. O registro dos onze testes é interno. Novos resultados de CI devem ser citados separadamente.

## Reutilizar e adaptar

O núcleo compartilha validação de entrada, planejamento por modelos fixos, coordenação de pré-requisitos e evidências. Os dois mapeamentos estão implementados no código. Trocar um nome no JSON não integra um terceiro sistema. Um conector real exige contrato de API, desenvolvimento, autorização, controles de acesso e validação próprios.

A licença MIT permite usar e adaptar os arquivos próprios desta pasta. Não cobre código ou dados de bancos. A equipe receptora deve repetir os cenários, interpretar as falhas e registrar a ajuda necessária no modelo de avaliação.

Nunca publicar código interno, telas bancárias, dados reais, segredos, endereços internos, documentos pessoais ou contatos privados. Os hashes verificam consistência, não autoria independente ou imutabilidade. O kit não executa cálculo de crédito, não mede resiliência de produção e não demonstra prevenção de incidentes históricos.

Leia README.md para a matriz completa, comandos, limites e estrutura. PROVENANCE.md registra as diferenças da edição pública sem alterar os resultados históricos.
