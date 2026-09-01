# Documento 06 — Checklist de Compliance Ético (CFM / CODAME)
## Auditoria obrigatória antes da publicação e a cada alteração de conteúdo

> ⚠️ **Escopo deste documento.** Este é um checklist operacional de redação e design, elaborado a partir dos princípios consolidados da publicidade médica brasileira. **Não substitui a análise jurídica.** Antes do lançamento, submeter o site à revisão do Dr. Daniel Lerario e, se a clínica assim entender, à consulta prévia da **CODAME/CREMESP** (Comissão de Divulgação de Assuntos Médicos), que emite orientação sobre peças publicitárias. As resoluções do CFM são periodicamente atualizadas — **confirmar o texto vigente antes da publicação**.

**Marco normativo de referência**
- Código de Ética Médica — Resolução CFM nº 2.217/2018 e alterações (Capítulo XIII: Publicidade Médica)
- Resolução CFM nº 1.974/2011 e alterações posteriores (incl. Resolução CFM nº 2.336/2023)
- Manual da Comissão de Divulgação de Assuntos Médicos (CODAME) — CREMESP
- Lei nº 13.709/2018 (LGPD) — dado de saúde como dado pessoal sensível
- Código de Defesa do Consumidor — publicidade enganosa

---

## 1. Identificação Profissional Obrigatória

| # | Item | Onde | Status |
|---|---|---|---|
| 1.1 | Nome completo do médico | Rodapé de **todas** as páginas | ☐ |
| 1.2 | Número do CRM com a UF (`CRM-SP 00000`) | Rodapé de **todas** as páginas | ☐ |
| 1.3 | Especialidade anunciada + **RQE** correspondente | Rodapé de todas as páginas e abaixo do H1 em `/sobre` | ☐ |
| 1.4 | Um RQE para **cada** especialidade divulgada (Endocrinologia e Metabologia; Clínica Médica) | Rodapé e `/sobre` | ☐ |
| 1.5 | Diretor Técnico Médico identificado, **se** a clínica for registrada como estabelecimento de saúde no CRM | Rodapé | ☐ |
| 1.6 | Confirmação de que só são anunciadas especialidades com título registrado no CRM | Auditoria de todo o copy | ☐ |

> **Regra prática:** anunciar especialidade sem RQE registrado é infração ética. Se apenas uma das duas especialidades tiver RQE ativo, **somente essa** pode ser divulgada como especialidade — a outra pode constar como titulação no currículo, sem ser anunciada como especialidade de atuação.

---

## 2. Vedações — Varredura de Texto

Executar busca literal por cada termo abaixo em **todo** o conteúdo do site (copy, meta tags, `alt`, JSON-LD, legendas de redes sociais vinculadas):

| # | Termo/padrão proibido | Motivo | Status |
|---|---|---|---|
| 2.1 | "cura", "curar", "definitivo", "permanente" | Promessa de resultado | ☐ |
| 2.2 | "garantido", "garantia", "100%", "sem falhas" | Garantia de resultado | ☐ |
| 2.3 | "melhor", "o maior", "número 1", "referência absoluta", "único" | Autopromoção e concorrência desleal | ☐ |
| 2.4 | "emagreça X kg", "em X dias/semanas/meses", "resultado rápido" | Promessa de resultado e prazo | ☐ |
| 2.5 | "milagroso", "revolucionário", "exclusivo", "inovador" | Sensacionalismo | ☐ |
| 2.6 | "promoção", "desconto", "pacote", "a partir de R$", qualquer valor | Mercantilização da medicina | ☐ |
| 2.7 | "sem dor", "sem riscos", "sem efeitos colaterais" | Minimização indevida de risco | ☐ |
| 2.8 | "aprovado por", "recomendado por" (instituição) | Sugestão de chancela institucional | ☐ |
| 2.9 | "formado em Harvard / Mayo Clinic / Johns Hopkins" | Informação inverídica — foram mini-fellowships e visitas observacionais | ☐ |
| 2.10 | Superlativos aplicados ao próprio serviço | Autopromoção | ☐ |

---

## 3. Vedações — Elementos Visuais e Componentes

| # | Item | Regra | Status |
|---|---|---|---|
| 3.1 | Fotos "antes e depois" | ❌ Não utilizar — mesmo com autorização, o uso com apelo comercial é vedado e o risco reputacional é desproporcional ao ganho | ☐ |
| 3.2 | Imagens de pacientes | ❌ Não utilizar, ainda que de banco de imagens simulando resultado | ☐ |
| 3.3 | Depoimentos e avaliações de pacientes | ❌ Não publicar no site; **não solicitar nem incentivar** avaliações em plataformas externas | ☐ |
| 3.4 | Logotipos de instituições (Einstein, UNIFESP, Harvard, Mayo Clinic, Johns Hopkins, sociedades) | ❌ Não utilizar — sugerem chancela ou patrocínio e dependem de autorização de uso de marca. Substituir por **menção textual** com vínculo e período | ☐ |
| 3.5 | Contadores de pacientes atendidos / cirurgias / resultados | ❌ Não utilizar — configura comparação e mercantilização | ☐ |
| 3.6 | Selos de "prêmio", "top" ou ranking comercial | ❌ Não utilizar | ☐ |
| 3.7 | Gatilhos de escassez ("últimas vagas", "restam X horários") | ❌ Não utilizar — mercantilização | ☐ |
| 3.8 | Divulgação de equipamento ou técnica como diferencial exclusivo | ❌ Não utilizar | ☐ |

---

## 4. Elementos Obrigatórios de Confiabilidade

| # | Item | Status |
|---|---|---|
| 4.1 | Aviso médico visível: *"Este conteúdo tem finalidade informativa e educativa e não substitui a consulta, o diagnóstico ou o tratamento médico individualizado."* | ☐ |
| 4.2 | Ressalva de variabilidade: *"Resultados de tratamento variam conforme as características clínicas de cada paciente."* nas páginas de serviço | ☐ |
| 4.3 | Autoria e revisão médica identificadas em todo conteúdo educativo (nome, CRM, RQE) | ☐ |
| 4.4 | Data de publicação e de última revisão visíveis em artigos e páginas clínicas | ☐ |
| 4.5 | Referências às diretrizes utilizadas (SBEM, SBD, ABESO e demais fontes) em conteúdo técnico | ☐ |
| 4.6 | Página `/aviso-medico` com o escopo e os limites do conteúdo do site | ☐ |
| 4.7 | Página `/politica-de-privacidade` conforme a LGPD | ☐ |
| 4.8 | Canal de contato do encarregado de dados (DPO) | ☐ |

---

## 5. Proteção de Dados (LGPD) — Dado de Saúde é Dado Sensível

| # | Item | Regra | Status |
|---|---|---|---|
| 5.1 | Formulário de contato | Coletar **apenas** nome, telefone/e-mail e intenção de agendamento. ❌ Nenhum campo de sintoma, diagnóstico, peso, medicação ou histórico clínico | ☐ |
| 5.2 | Consentimento explícito | Checkbox **não pré-marcado**, com link para a política de privacidade | ☐ |
| 5.3 | Mensagem pré-preenchida do WhatsApp | Sem qualquer conteúdo clínico | ☐ |
| 5.4 | Cookies | Bloqueio de não essenciais antes do consentimento; Consent Mode v2 no GA4 | ☐ |
| 5.5 | Pixels de rede social | Não instalar pixel de remarketing que crie audiência com base em interesse em condição de saúde | ☐ |
| 5.6 | Analytics | Anonimização de IP; nenhum identificador pessoal enviado ao GA4 | ☐ |
| 5.7 | Transmissão e armazenamento | HTTPS obrigatório; e-mails de lead em caixa de acesso restrito | ☐ |
| 5.8 | Resposta a avaliações públicas | **Jamais** confirmar, negar ou comentar que a pessoa é paciente — o sigilo médico se aplica também a plataformas públicas | ☐ |

---

## 6. Auditoria de Precisão Curricular

Cada afirmação curricular do site deve ser conferida **item a item** contra o documento comprobatório correspondente.

| # | Afirmação publicada | Redação correta | Status |
|---|---|---|---|
| 6.1 | Graduação | Faculdade de Medicina do ABC, 1993 | ☐ |
| 6.2 | Residência em Clínica Médica | EPM/UNIFESP, 1994 | ☐ |
| 6.3 | Residência em Endocrinologia e Metabologia | EPM/UNIFESP, 1995–1996 | ☐ |
| 6.4 | Mestrado | EPM/UNIFESP, 1999 | ☐ |
| 6.5 | Doutorado | EPM/UNIFESP, 2000 | ☐ |
| 6.6 | Docência | Ex-professor de Endocrinologia da FMABC, 2000–2003 (usar **"ex-"**) | ☐ |
| 6.7 | Check-up Executivo Einstein Jardins | Ex-médico responsável, 2001–2006 (usar **"ex-"**) | ☐ |
| 6.8 | Curso de Obesidade do Einstein | Coordenador — **vínculo vigente**; confirmar antes de cada revisão do site | ☐ |
| 6.9 | Editoria do Suplemento de Obesidade | Ex-editor, Revista de Obesidade do Hospital Albert Einstein | ☐ |
| 6.10 | Ambulatório de Obesidade | Fundador, EPM/Hospital São Paulo | ☐ |
| 6.11 | Chefia de plantão | PS de Clínica Médica do Hospital São Paulo, 1996–1999 | ☐ |
| 6.12 | Setor de Endocrinologia do Serviço de Saúde Discente | Responsável, EPM/UNIFESP | ☐ |
| 6.13 | **Joslin/Harvard, Mayo Clinic, Johns Hopkins, Steno, IDC** | **"Programas de atualização, mini-fellowships e visitas observacionais"** — ❌ nunca "formação", "residência", "especialização" ou "fellowship" | ☐ |
| 6.14 | Títulos de especialista | SBEM e SBCM, cada um com o RQE correspondente | ☐ |
| 6.15 | Associações | SBEM, SBD, ABESO — confirmar filiação ativa | ☐ |

> **Regra de tempo verbal:** vínculos encerrados usam **"ex-"** ou o período entre parênteses. Vínculos vigentes usam o presente. Descrever vínculo encerrado no presente é informação inverídica.

---

## 7. Auditoria de Precisão Clínica

| # | Item | Status |
|---|---|---|
| 7.1 | Todo valor de referência laboratorial conferido contra a diretriz vigente citada, com a fonte registrada | ☐ |
| 7.2 | Critérios diagnósticos de síndrome metabólica: definido e declarado na página **qual** conjunto de critérios é adotado como referência editorial | ☐ |
| 7.3 | Indicações de cirurgia bariátrica: conferidas contra a resolução do CFM vigente | ☐ |
| 7.4 | Nenhuma menção a medicamento por nome comercial | ☐ |
| 7.5 | Nenhuma indicação terapêutica apresentada como aplicável a todos os pacientes | ☐ |
| 7.6 | Distinção **remissão × cura** preservada em todo o conteúdo sobre diabetes | ☐ |
| 7.7 | Todo termo técnico explicado em linguagem comum na primeira ocorrência | ☐ |
| 7.8 | Revisão e aprovação final do conteúdo clínico pelo Dr. Daniel Lerario, com data registrada | ☐ |

---

## 8. Rotina de Manutenção

| Frequência | Ação |
|---|---|
| **A cada publicação** | Rodar as Seções 2, 3 e 4 deste checklist na peça nova |
| **Trimestral** | Revisar vínculos vigentes (Seção 6) e conferir se algum se encerrou |
| **Semestral** | Reconferir valores de referência e critérios diagnósticos contra as diretrizes (Seção 7) |
| **Anual** | Revisar as resoluções do CFM em vigor e reauditar o site por inteiro |
| **A cada nova resolução do CFM sobre publicidade** | Auditoria integral extraordinária |

---

## 9. Responsabilidade Final

O responsável ético por todo o conteúdo publicado é o **médico**, não a agência, o desenvolvedor ou o redator. Nenhuma peça deve ir ao ar sem **aprovação documentada** do Dr. Daniel Lerario.

**Registro de aprovação sugerido (arquivar):**

| Campo | Valor |
|---|---|
| Peça / URL | |
| Versão do conteúdo | |
| Data da revisão médica | |
| Revisor | Dr. Daniel Lerario — `[CRM-SP]` · `[RQE]` |
| Checklist aplicado | Documento 06, versão `[x.y]` |
| Observações | |
