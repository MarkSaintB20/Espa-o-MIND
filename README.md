# Espaço MIND

## Briefing de campanha de convite para evento

`briefing-campanha-evento.html` — formulário interativo de página única com as 80 perguntas
do briefing de campanha automatizada de convite para evento via base de leads.

**Como usar:** abra o arquivo no navegador ou hospede em qualquer servidor estático
(GitHub Pages, Vercel, Netlify) e envie o link para o cliente.

### O que a página faz

- 12 blocos temáticos + declaração final, com navegação por etapas e barra de progresso
- Perguntas condicionais (endereço só aparece em evento presencial, valores só em evento pago etc.)
- Campo "especifique" automático nas opções do tipo "Outro"
- Validação das perguntas obrigatórias antes de avançar e antes do envio
- Rascunho salvo automaticamente no navegador (`localStorage`), retomado ao reabrir a página
- Tela de revisão com todas as respostas e contadores de preenchimento
- **Envio:** gera o PDF do briefing, baixa no dispositivo e abre o WhatsApp (11) 99865-0424
  com um resumo executivo da campanha
- Botões extras: baixar somente o PDF e copiar o briefing completo em texto

### Detalhes técnicos

- Arquivo único, sem build e sem servidor: HTML + CSS + JavaScript puro
- PDF gerado no próprio navegador com [jsPDF](https://github.com/parallax/jsPDF) via CDN;
  sem conexão, o briefing é baixado em `.txt` como alternativa
- Nenhum dado sai do dispositivo antes do envio pelo WhatsApp
- Responsivo de 360px a 1440px+ e pronto para impressão
