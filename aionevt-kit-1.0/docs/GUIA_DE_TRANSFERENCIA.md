# Transferência e adaptação

## Exercício que outra equipe pode repetir

Leia um plano de Atlas; identifique os dois pré-requisitos paralelos e a etapa que espera sua conclusão. Execute os casos e localize no relatório a associação errada, a chamada 503 e a ausência da operação dependente. Troque somente o arquivo de cenário para Harbor: caminhos e identificador mudam; o núcleo e o esquema de evidência permanecem comuns. Compare os dois planos para identificar o que é configuração e o que é comportamento compartilhado.

Critério de transferência proposto: o destinatário reproduz a execução, interpreta os casos negativos e identifica a mudança de contrato com o guia. Deve registrar ajuda necessária e dúvidas no modelo de avaliação. A execução pelo próprio desenvolvedor não comprova que uma equipe externa conseguiu fazê-lo.

## Adaptação para uma aplicação autorizada

1. Identificar responsável, ambiente de homologação, operações permitidas, dados fictícios e política de acesso. Nunca usar credenciais em arquivos de cenário.
2. Mapear endpoints, autenticação, campos, pré-requisitos e resultados esperados. Separar exigências de negócio das características do simulador.
3. Implementar e revisar um adaptador. A versão distribuída só conhece atlas e harbor: adicionar um nome no JSON não cria integração real.
4. Construir referência independente dos resultados esperados; incluir falhas representativas do ambiente e testes que detectem falsos positivos.
5. Definir política de logs, retenção, acesso e eliminação; substituir os arquivos locais quando o risco exigir repositório apropriado.
6. Repetir critérios de aceite, treinar destinatários e versionar a alteração. Não reutilizar segredo, regra confidencial ou código de outro cliente.

## Atualização e manutenção

Registrar versão do núcleo, do adaptador, da configuração e dos critérios. Executar os cenários de referência antes e depois de uma atualização. Investigar mudanças de resultado; não alterar o esperado apenas para obter aprovação. Manter a versão anterior para retorno controlado quando aplicável ao ambiente. A manutenção contratada deverá separar correções do núcleo, mudança de APIs e novos cenários.

## Por que o procedimento pode permanecer depois do contrato

O destinatário recebe configuração, resultados esperados, instruções e exercício de manutenção. O modelo comercial proposto permitirá repetir a versão entregue e adaptar os procedimentos dentro do uso contratado. O núcleo genérico poderá ser licenciado a outras instituições sem transferir seus adaptadores confidenciais. Esses termos ainda dependem de contrato; o pacote atual é uma demonstração de avaliação.
