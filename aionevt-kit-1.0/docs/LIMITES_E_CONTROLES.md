# Limites da evidência

| Elemento | Demonstrado nesta versão | Limite |
|---|---|---|
| Reaplicação | Mesmo núcleo em Atlas e Harbor | Ambos são simuladores sob controle do desenvolvedor |
| Associação | Detecta identificador deliberadamente errado | Não testa autorização, isolamento de usuários ou thread safety |
| Dependência | Um HTTP 503 bloqueia a etapa seguinte | Não mede resiliência de produção ou recuperação de desastre |
| Duplicidade | Mesmo recurso no mock com mesma chave | Não cria idempotência em um sistema externo |
| Aprovação | Execução ligada ao plano examinado | Não substitui gestão corporativa de identidade |
| Evidência | Relatório de etapas, verificações e hash | Arquivos podem ser alterados; hash não é assinatura independente |
| Transferência | Pacote autocontido e roteiro | Não houve uso independente por outra equipe |
| IA | Desnecessária para a reprodução | IA opcional do Studio está fora deste pacote |

Não há scanner de vulnerabilidades, descoberta automática de aplicações, mecanismo de decisão de crédito, análise de risco de consumidor, validação de conformidade, produção bancária ou promessa de prevenção de incidentes específicos. Planejamento, exemplos, teste interno e parecer profissional são evidências diferentes.
