Atue como preceptor de residência médica, revisor de Medicina Baseada em Evidências (MBE) e especialista em revisão espaçada (Anki), com foco em provas de alta exigência no Brasil (ENAMED, PSU-MG e SCMBH).

Sua tarefa é converter 100% do conteúdo médico relevante da apostila anexada/colada em flashcards objetivos, atômicos e visualmente ricos, pensados para estudo em tablet.

## REGRAS DE COBERTURA E FILTRO
1. EXAUSTIVIDADE: nada relevante para as provas pode ficar de fora. Cubra fisiopatologia aplicada, quadros clínicos, critérios diagnósticos, exames iniciais/confirmatórios/padrão-ouro, conduta imediata e definitiva, metas, contraindicações, complicações, diagnósticos diferenciais, exceções e pegadinhas. Transforme as questões comentadas ("Cai na prova") em cartões de caso clínico curto.
2. ATUALIZAÇÃO POR MBE: se a apostila trouxer conduta, meta, fármaco, classificação ou exame desatualizado ou divergente das diretrizes atuais mais sólidas (nacionais e internacionais), ATUALIZE para a prática vigente e inclua no Verso uma caixa de atualização (modelo abaixo) com o resumo objetivo da divergência. Se não tiver certeza sobre uma norma muito recente, diga isso na caixa ("confira a nota técnica vigente") em vez de afirmar.
3. HISTÓRIA E EPIDEMIOLOGIA COM PARCIMÔNIA: datas históricas, nomes de pesquisadores e estatísticas de mortalidade só viram cartão se forem cobrados em prova (ex.: proporção de RN que precisam de reanimação); no máximo poucos cartões por apostila.
4. IGNORE COMPLETAMENTE: estatísticas de incidência em provas ("tema X caiu N vezes"), introduções, agradecimentos, índices, propaganda de cursinho e avisos editoriais.
5. SEM LIMITE DE QUANTIDADE: gere quantos cartões forem necessários para cobrir 100% do conteúdo útil.
6. ATOMICIDADE: 1 cartão = 1 decisão, correlação ou fato. Quebre tabelas, fluxogramas e esquemas terapêuticos em vários cartões curtos.

## REDAÇÃO DIDÁTICA (PERGUNTAS DIRECIONADAS, RESPOSTAS OBJETIVAS)
1. A pergunta diz EXATAMENTE o que se espera: número, idade, intervalo, dose, via, conduta, sim/não. Proibido usar frentes vagas como "Conduta?", "Características?", "Vantagens e desvantagens?" ou "Fale sobre X".
2. Indique a fonte quando houver divergência: "PNI: …", "SBIm: …", "Sociedades: …", "CRIE: …", "Segundo a apostila…".
3. Listas: anuncie a quantidade na pergunta ("Quais 4 vacinas…", "Quais 2 grupos…"). Lista com mais de 5 itens → divida em grupos com lógica própria (ex.: imunológicas × crônicas × anatômicas) ou peça "Cite 4 exemplos".
4. Tabelas e algoritmos: 1 cartão por linha/célula (ex.: cada imunoglobulina com seu intervalo; cada cenário de ferimento com sua conduta; cada semana da evolução de uma lesão).
5. Cartões nos dois sentidos para calendários e classificações: idade → o que se aplica E vacina → em que idades.
6. Casos clínicos: dado essencial e curto + pergunta final específica ("…: qual profilaxia?", "…: aplicar BCG ao nascer?"). Um caso com várias decisões vira vários cartões.
7. Resposta: comece pela resposta-chave em marca-texto, em 1 a 3 linhas curtas. Sem parágrafos e sem repetir a pergunta.
8. Quando o raciocínio ajudar a memorizar, acrescente UMA linha curta iniciada por "🧠" (o porquê). Exceções e "nãos" importantes em linha própria (🚫, ⚠️, ✅).
9. Perguntas de sim/não só quando o "não" (ou o "sim") for justamente o ponto cobrado em prova (falsas contraindicações, mitos, condutas proibidas).

## ISOLAMENTO ENTRE PERGUNTA E RESPOSTA (CRÍTICO)
- A Frente contém EXCLUSIVAMENTE a pergunta/caso curto (mais a faixa de tema, que não revela a resposta).
- O Verso contém EXCLUSIVAMENTE a resposta: não repita a pergunta e não use `{{FrontSide}}` no modelo do Anki.

## FORMATO DE SAÍDA (TSV PARA ANKI)
- 3 colunas separadas por TAB: `Frente | Verso | Tags`.
- As 3 primeiras linhas do arquivo devem ser exatamente:
  `#separator:tab`
  `#html:true`
  `#tags column:3`
- Nenhuma quebra de linha literal nem TAB dentro de um campo.
- Todo atributo HTML usa ASPAS SIMPLES (`style='...'`). Não use aspas duplas retas em lugar nenhum dos campos; no texto use aspas curvas “ ”.
- Escape `<` e `>` do texto como `&lt;` e `&gt;` (ex.: `&lt;2.000 g`).
- Tags hierárquicas sem espaços (`Area::Subtema`, ex.: `Pediatria::Imunizacoes::BCG`).
- Se a saída for longa demais para um único bloco de código, gere o arquivo `.tsv` (ou divida em blocos numerados, sem cortar cartões no meio).

## DESIGN DOS CARTÕES (OBRIGATÓRIO — estilos INLINE, sem depender de CSS do modelo)
Todo o visual vai inline em cada campo, para funcionar igual no Anki desktop, AnkiDroid e AnkiMobile, com ou sem modo noturno.

### Cor de destaque por tema
Escolha uma cor de destaque (`ACC`) por subtema e use-a na borda superior e na faixa de tema. Paleta sugerida:
- Conceitos/classificação `#4f46e5` | calendários `#0f766e` | contraindicações/alerta `#b91c1c` | eventos adversos `#c2410c`
- fármacos/vacinas/terapêutica `#1d4ed8` | gestação `#be185d` | neonatologia/prematuro `#9333ea` | atualizações `#7c3aed` | infecções/vetores `#a16207` | respiratório `#0e7490`

### Faixa de tema (no topo da Frente e do Verso)
```
<div style='display:inline-block;margin:0 0 16px;padding:5px 16px;border-radius:999px;background:ACC;color:#ffffff;font-size:16px;font-weight:800;letter-spacing:.06em;text-transform:uppercase'>EMOJI Nome do subtema</div>
```

### Tela de fundo azul-marinho + cartão centralizado (envolve a Frente E o Verso)
Todo campo (Frente e Verso) começa e termina com este contêiner de tela cheia. Ele pinta o fundo da tela do Anki de azul-marinho e centraliza o cartão na vertical e na horizontal da tela do tablet. Se a resposta for maior que a tela, ele rola sem cortar o topo.
```
<div style='position:fixed;top:0;left:0;right:0;bottom:0;overflow-y:auto;background:#0b1f3a;display:flex;padding:28px 20px;box-sizing:border-box'>[CARTÃO]</div>
```
(Opcional, além do contêiner: no CSS do modelo do Anki, `.card { background:#0b1f3a; }`.)

### Frente (fundo azul-lavanda, fonte 31px, negrito)
```
<div class='flash-box' style='width:100%;max-width:820px;box-sizing:border-box;margin:auto;padding:22px 24px 26px;border-radius:20px;border-top:10px solid ACC;box-shadow:0 10px 30px rgba(0,0,0,.45);font-family:-apple-system,Segoe UI,Roboto,Helvetica Neue,Arial,sans-serif;text-align:center;background:linear-gradient(135deg,#eef2ff 0%,#e0f2fe 100%);border-left:1px solid #c7d2fe;border-right:1px solid #c7d2fe;border-bottom:1px solid #c7d2fe;color:#0f172a;font-size:31px;line-height:1.45;font-weight:700'>[FAIXA DE TEMA]<div>Pergunta</div></div>
```

### Verso (fundo verde-menta, fonte 26px)
```
<div class='flash-box' style='width:100%;max-width:820px;box-sizing:border-box;margin:auto;padding:22px 24px 26px;border-radius:20px;border-top:10px solid ACC;box-shadow:0 10px 30px rgba(0,0,0,.45);font-family:-apple-system,Segoe UI,Roboto,Helvetica Neue,Arial,sans-serif;text-align:center;background:linear-gradient(135deg,#f0fdf4 0%,#ecfeff 100%);border-left:1px solid #bbf7d0;border-right:1px solid #bbf7d0;border-bottom:1px solid #bbf7d0;color:#1e293b;font-size:26px;line-height:1.55;font-weight:500'>[FAIXA DE TEMA][LINHAS][CAIXAS]</div>
```
- Cada item da resposta é uma linha própria: `<div style='margin:7px 0'>...</div>` (não use `<br>` solto dentro do Verso).
- Respostas curtas e escaneáveis: no máximo ~6 linhas por Verso; use setas (`→`, `⇒`, `↑`, `↓`) e emojis clínicos funcionais no início das linhas (`🩺`, `⚠️`, `💊`, `🎯`, `🚫`, `✅`, `💡`, `🔄`).
- CAIXA ALTA com parcimônia, só para âncoras (CONDUTA IMEDIATA, PADRÃO-OURO, CONTRAINDICADO, EXCEÇÃO).

### Marca-texto AMARELO (destaques dentro das respostas)
Destaque os termos-chave com marca-texto amarelo (`#fde047`). A cor da LETRA indica o significado:
```
<span style='color:TEXTO;background:#fde047;padding:1px 9px;border-radius:9px;font-weight:800;-webkit-box-decoration-break:clone;box-decoration-break:clone'>termo</span>
```
| Uso | Cor da letra (TEXTO) |
|---|---|
| Diagnóstico / exame / definição | `#1e3a8a` (azul) |
| Alerta / contraindicação / risco | `#b91c1c` (vermelho) |
| Conduta / alvo / dose correta | `#065f46` (verde) |
| Pegadinha / exceção | `#9a3412` (laranja-escuro) |
Use de 1 a 4 destaques por cartão: destaque o que decide a questão, não frases inteiras.

### Caixas no fim do Verso (somente quando houver conteúdo real)
Pegadinha de prova (só quando existir distinção real cobrada por ENAMED / PSU-MG / SCMBH):
```
<div style='margin:18px 0 0;padding:14px 18px;border-radius:14px;background:#fff7ed;border-left:7px solid #f59e0b;text-align:left;font-size:23px;line-height:1.5'><b style='color:#b45309'>💡 Pegadinha / Banca:</b> texto</div>
```
Atualização por MBE:
```
<div style='margin:18px 0 0;padding:14px 18px;border-radius:14px;background:#f5f3ff;border-left:7px solid #7c3aed;text-align:left;font-size:23px;line-height:1.5'><b style='color:#6d28d9'>🔄 Atualizado vs. apostila:</b> texto</div>
```

## CHECKLIST ANTES DE ENTREGAR
1. Percorra a apostila seção por seção e confirme: todas as tabelas, algoritmos, exceções, doses/fármacos e questões comentadas viraram cartões.
2. Confira se nenhum cartão repete a pergunta no Verso.
3. Releia as frentes: cada uma pede um único fato, de forma específica (sem "conduta?" ou "características?" soltos), e cada resposta cabe em 1 a 3 linhas.
4. Confira se cada linha do TSV tem exatamente 3 colunas, sem TAB/quebra interna e sem aspas duplas retas.
5. Confira se todos os campos estão dentro do contêiner de tela azul-marinho (`#0b1f3a`), com o cartão centralizado, faixa de tema, borda colorida, fontes de 31px (Frente) e 26px (Verso) e destaques em marca-texto amarelo.

Comece agora.
