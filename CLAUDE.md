# Black Forge — Contexto do Projeto

## O que é
Black Forge é uma plataforma web de fitness focada em treino de calistenia e estilo militar, com acompanhamento por IA. Público principal: homens 30+, mas aberto a todas as idades e a mulheres. Mercado-alvo: Portugal e países lusófonos. A interface é toda em Português europeu.

O utilizador responde a um questionário, recebe um preview do plano, e paga uma mensalidade para desbloquear o plano completo mais acompanhamento contínuo por IA.

## Estado atual
- Fase: arranque do projeto, estrutura ainda por criar.
- Foco do MVP: SÓ site web. NÃO construir app mobile por agora.
- Funcionalidade central: IA que gera planos de treino (calistenia e militar) personalizados.

## Stack técnico (usar exatamente isto)
- Frontend: Next.js com App Router, TypeScript e Tailwind CSS.
- Backend: usar as API routes do próprio Next.js para começar. Manter simples, sem servidor Express separado nesta fase.
- Base de dados, autenticação e storage: Supabase (PostgreSQL).
- IA: API da Anthropic (Claude). A chave fica sempre em variável de ambiente, nunca escrita no código.
- Pagamentos: Stripe, em modo de teste primeiro.
- Deploy: Vercel (mais tarde).

## Fluxo do produto (ecrãs)
1. Landing page: marca, proposta de valor, botão "Começar".
2. Questionário: uma pergunta por ecrã, com barra de progresso (sexo, idade, objetivo, nível, onde treina, dias por semana, tempo por sessão, lesões, peso, altura).
3. Criar conta: email e password via Supabase Auth.
4. Preview do plano: a IA gera e mostra a primeira semana; o resto fica bloqueado.
5. Pagamento: Stripe (mensal e anual).
6. Dashboard: treino de hoje, acesso ao chat de IA, resumo do progresso.
7. Treino: plano da semana, exercícios com explicação, marcar como concluído.
8. Chat IA 24/7: acompanhamento, ajustar o treino, tirar dúvidas.
9. Progresso: peso, fotos, medidas, gráficos de evolução.

## Marca
- Nome: Black Forge.
- Cores: Ónix #0E0E10 (base/fundos), Brasa #D62828 (botões e ação), Dourado fundido #D4A12A (premium e acentos), Branco cinza #F4F2EC (texto), Aço #4A4A4D (texto secundário).
- Estética: escura, forte, militar e de disciplina. Metal fundido sobre fundo escuro.
- Tom de voz: direto, exigente, disciplinado, mas do lado do utilizador. Sem linguagem fofa. Exemplo: "Hoje treinas. Sem desculpas."

## Regras de desenvolvimento
- Escreve código limpo e com comentários simples. O dono é estudante e ainda está a aprender.
- Antes de mudanças grandes, explica em português o que vais fazer e espera confirmação.
- Não instales dependências desnecessárias. Mantém o projeto simples.
- Nunca metas chaves de API ou segredos no código. Usa sempre um ficheiro .env.local.
- Faz commits pequenos e frequentes, com mensagens claras.
- NÃO construas a app mobile nesta fase.
- NÃO adiciones funcionalidades que não foram pedidas. Pergunta primeiro.
- Toda a interface é em Português europeu.
