# Barber Connect Visual: antes e depois

Estudo de caso de produto de um aplicativo web novo (MVP, feito após o pivô de modelo de negócio) que conecta clientes surdos a barbearias com atendimento em Libras, e clientes ouvintes a barbeiros surdos. O texto mostra o ponto de partida (09/12/2026), onde o projeto chegou (17/12/2026), as decisões de produto no caminho e o que ainda falta.

- Site: https://barberconnectv2.vercel.app
- Código: https://github.com/alamohf/barber-connect-visual
- Painel de andamento do time: https://alamohf.github.io/barber-connect-visual/

> Este é um MVP de demonstração: login, cobrança do plano Pro e os números do painel do barbeiro são simulados, e os cadastros de barbearias e os WhatsApp são fictícios. Ainda não houve usuários reais.

## 1. O problema

- Clientes surdos têm dificuldade para achar barbearias que atendam em Libras ou que tenham barbeiros surdos, e para combinar o corte na cadeira.
- O modelo de negócio anterior cobrava comissão por corte agendado. Na prática, cliente e barbeiro combinavam os cortes seguintes por fora (WhatsApp ou Pix), a comissão deixava de ser recebida e a plataforma perdia o vínculo. O atendimento também servia só a um lado.

## 2. A virada de produto

O projeto trocou a comissão por assinatura mensal das barbearias.

| | Antes | Depois |
|---|---|---|
| Receita | Comissão sobre cada corte | Assinatura mensal da barbearia (Free ou Pro) |
| Cliente | Envolvido na taxa | Busca no mapa gratuita |
| Alcance | Um lado | Dois lados: surdos acham barbearias com Libras; ouvintes acham barbeiros surdos |
| Plano Pro | só como regra no código, sem tela | Topo da busca, contato por WhatsApp e Bancada Visual |

## 3. Antes e depois, nas telas

**Antes (09/12/2026).** A tela inicial era um menu genérico de corte e barba, herdado do gerador de protótipos. A única parte pronta do novo produto era a Bancada Visual, a tela que o cliente usa na cadeira para escolher o corte tocando em fotos. Não havia mapa, filtros, perfil, agendamento nem planos nas telas; só existiam os contratos de dados (agenda e assinatura) no código.

<table>
<tr>
<td align="center"><img src="antes-e-depois/antes-1-inicio.jpg" width="220"><br><sub>Tela inicial</sub></td>
<td align="center"><img src="antes-e-depois/antes-2-bancada.jpg" width="220"><br><sub>Bancada Visual</sub></td>
</tr>
</table>

**Depois (17/12/2026).** A tela inicial passou a ser o mapa bilateral, com filtros, pins por tipo de perfil, perfil da barbearia em janela, agendamento e planos.

<table>
<tr>
<td align="center"><img src="antes-e-depois/depois-1-mapa.jpg" width="190"><br><sub>Mapa e busca</sub></td>
<td align="center"><img src="antes-e-depois/depois-2-filtro.jpg" width="190"><br><sub>Filtro Barbeiro Surdo</sub></td>
<td align="center"><img src="antes-e-depois/depois-3-perfil.jpg" width="190"><br><sub>Perfil e agendamento</sub></td>
</tr>
<tr>
<td align="center"><img src="antes-e-depois/depois-4-bancada.jpg" width="190"><br><sub>Bancada Visual</sub></td>
<td align="center"><img src="antes-e-depois/depois-5-bloqueio-free.jpg" width="190"><br><sub>Bancada bloqueada no plano Free</sub></td>
<td align="center"><img src="antes-e-depois/depois-6-painel-pro.jpg" width="190"><br><sub>Painel do barbeiro (Pro)</sub></td>
</tr>
</table>

## 4. O que o produto faz

| Capacidade | Antes | Depois |
|---|---|---|
| Listar barbearias no raio, com distância | não | sim (5, 10 e 20 km) |
| Filtros: Barbeiro Surdo, Libras e Bancada Visual | não | sim |
| Pins diferentes por perfil | não | sim |
| Perfil com endereço, barbeiro e selos de acessibilidade | não | sim |
| Agendar, recusar horário repetido e cancelar liberando o horário | não | sim |
| Pro primeiro na busca, depois distância | só como regra no código | sim, com teste |
| Bancada Visual com trava do plano Pro | tela aberta a todos | sim |
| Planos Free e Pro, WhatsApp só no Pro | não | sim (cobrança simulada) |
| Site publicado com banco de dados | não | sim (Vercel e Neon) |

## 5. Números

Medidos nos dois pontos com as mesmas ferramentas. Os que pioraram estão na tabela de propósito.

| Métrica | 09/12 | 17/12 | Leitura |
|---|---|---|---|
| Testes automatizados | 33 | 80 | melhorou |
| Cobertura de linhas | 21% | 25,95% | melhorou, ainda baixa |
| Erros de lint | 3 | 0 | melhorou |
| Vulnerabilidades em produção (críticas) | 15 (1) | 5 (0), após o PR #45 | melhorou |
| Linhas de código em `src` | 7.786 | 11.788 | cresceu com as funcionalidades |
| Pacote JavaScript | 1.076 kB | 1.313 kB | piorou |

O pacote cresceu porque um componente antigo importa todos os ícones da biblioteca (40% do código-fonte do pacote). A correção está no plano abaixo.

## 6. Decisões de produto e trade-offs

- **Assinatura em vez de comissão.** Resolve a evasão, que era o problema central do modelo anterior. Em troca, a receita depende de convencer a barbearia de que o plano Pro vale a mensalidade.
- **O que é Pro.** Prioridade na busca, WhatsApp e Bancada Visual. O cliente não paga nada, para não afastar quem busca.
- **Barbeiro surdo com agenda.** O modelo de dados começou com duas tabelas (barbearia e profissional), e só a barbearia tinha agenda. Isso impedia reservar com um barbeiro surdo, o público central do produto. O barbeiro e o indicador de surdez passaram a ser campos da barbearia, que tem agenda.
- **Seguir o protótipo em todos os aspectos.** Deu consistência visual e rapidez. Em troca, os recursos de acessibilidade detalhados da versão anterior (como cadeira de rodas) saíram da tela de perfil, porque o protótipo não tem esses dados.
- **Reserva sem login.** Menos atrito para o cliente. Em troca, só quem reservou cancela, e no mesmo aparelho; a barbearia ainda não gerencia a própria agenda.
- **Simular o que não é essencial para validar.** Login, cobrança e métricas do painel são simulados para testar a proposta antes de construir a parte cara.
- **Privacidade.** Os números de WhatsApp dos cadastros de demonstração são fictícios, para o botão nunca abrir conversa com uma pessoa real.

## 7. Como o trabalho foi organizado

- Cinco pessoas, cada uma com a sua pasta: back-end e banco, Bancada Visual, mapa, e perfil com planos. Contratos compartilhados em `src/domain` evitam que uma funcionalidade dependa da outra.
- Todo pull request vai para a `develop`. As branches protegidas exigem 1 aprovação de code owner e integração contínua verde (lint, tipos, testes e build). A `main` recebe só a promoção da `develop`.
- Um painel público de andamento, atualizado sozinho a partir das issues e dos pull requests, deixa atrasos e pendências visíveis. Em 17/12 estava em 33 de 33 itens.
- 30 pull requests integrados entre 09 e 17/12, com cópia de segurança do banco e tags de retorno antes das integrações maiores.
- Parte da implementação recente foi feita com apoio do Claude Code; esses commits trazem `Co-Authored-By`.

## 8. Erros e aprendizados

- Uma carga de dados no banco apagou um agendamento de teste que existia. Passou a valer a regra de conferir o que há antes de qualquer carga e avisar.
- Um pull request foi integrado antes dos últimos commits, que precisaram de outro PR. Passou a valer conferir o estado do PR imediatamente antes do merge.
- Os WhatsApp copiados do protótipo tinham formato de número real. Foram trocados por um número fictício inválido.
- Os commits de uma pessoa do time usaram um e-mail local e não aparecem como contribuição no GitHub. A recomendação é configurar o e-mail verificado da conta no `git`.

## 9. Próximos passos (em ordem)

1. Dividir o pacote por rota, para nenhum bloco passar de 500 kB.
2. Privacidade (LGPD): aviso ao lado do campo de nome da reserva, página de privacidade e prazo para apagar reservas antigas. Hoje o nome é gravado sem aviso.
3. Trocar o `react-router` para a versão 7 e atualizar `vite` e `vitest` (vulnerabilidades que sobram).
4. Remover o código herdado do sistema anterior (6 páginas e 6 rotas, sem ligação com o app novo) e o componente de ícones dinâmico: deixa o repositório só com o MVP e deve reduzir o pacote em cerca de 35%, a confirmar.
5. Segurança da API: limite de requisições nas rotas de escrita e cabeçalhos de segurança; hoje a rota pública de reservas não tem limite.
6. Autenticação real do barbeiro e uma tela para a barbearia gerenciar a própria agenda.
7. Cobrança real do plano Pro.
8. Perguntar a cada barbearia quais recursos de acessibilidade oferece, e voltar a exibi-los no perfil.
9. Medir a busca (meta: 95% em até 1,5 s com 200 usuários) e ativar políticas de segurança por linha no banco.

## Créditos

Álamo (liderança, integração e back-end), Samuel (banco de dados e API), Maria Clara (Bancada Visual), Carlos (mapa e filtros) e Kauan (perfil, agenda e planos).
