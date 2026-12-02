# LAST-post — 2026-12-02

- **Data do post:** 2026-12-02
- **Slug/pasta:** 2026-12-02-inp-click-que-demora
- **Formato:** rolagem de site em DESKTOP (viewport 1440×900, monitor desenhado em código) — rotação obrigatória respeitada: anterior (27/11) foi texto animado/cartões; 26/11 antes/depois; 25/11 tela de código; 24/11 ícones/infográfico.
- **Site usado:** LP Ricardo Alencar Advogados — https://guimotoyama.github.io/LP-Advogados/ (cliente, entregue pela GLMstore; não repetido de posts anteriores).
- **Tema:** INP (Interaction to Next Paint) — Core Web Vitals.
- **Ângulo:** "Parece rápido. Trava quando clica." — site pode tirar verde no Lighthouse e ainda responder tarde ao clique; acima de 200 ms o visitante já sente travamento.
- **Roteiro (cenas):** 0–2,0 s gancho com dolly-out do monitor; 1,98 s cartão 1 (o que é INP); 5,91 s cartão 2 (limite de 200 ms); 12,81 s cartão 3 (causa: JavaScript na thread principal); 17,65 s cartão 4 (resposta medida, não chute); 22,84 s cartão final (GLMstore + tagline + CTA neutro). Rolagem contínua do site durante todo o vídeo (ease de aceleração no meio).
- **Duração:** 25 s, 1080×1920, 25 fps, H.264 yuv420p +faststart.
- **Movimento:** 68,3% dos frames em movimento (amostra a cada 2 frames; gate ≥ 50%). Nenhuma janela de 3 s abaixo de 0,6 — sem zonas mortas relevantes; gancho é movimento de câmera proposital.
- **Música:** "Christmas Jazz" — Diego Nava (Mixkit, uso comercial livre). Em alta confirmada ao vivo em 02/12 (ver musica.txt): semana 02–10/12/2026 tem o jazz natalino como som de marca nº 1; faixa nº 1 exata não é baixável como arquivo, por isso a faixa embutida é royalty-free da mesma família. Mapa de batidas e cortes em musica.txt (5 cortes em batidas marcadas).
- **Hashtags (5):** #usabilidade #mobilefirst #webdesign #desenvolvimentoweb #marketingdigital — medição ao vivo FALHOU em 02/12/2026 (pesquisa de hashtags do Instagram exige login; sem sessão disponível). Usado o banco de reserva do cron (todas acima de 10 mil publicações), composição 2 nicho (#usabilidade, #mobilefirst) + 3 categoria média (#webdesign, #desenvolvimentoweb, #marketingdigital). Nenhuma repetição em relação ao post de 27/11 (#corewebvitals #cls #desempenho #webperformance #seo).
- **Legenda:** 5 blocos (gancho, curiosidade técnica, autoridade, CTA duplo salve + contato neutro, assinatura) em texto puro, menção @agencia_glmstore.
- **Publicação:** 100% pelo cron (POST_IG_USER_MEDIA → PUBLISH → GET_IG_MEDIA). Sem Notion, sem Calendar, sem tarefa para o Gui.
- **Entrega no Telegram:** permalink + faixa + hashtags + link raw.
- **Caminhos:** reels e artefatos em cache/scratch/instagram/pending/final/2026-12-02-inp-click-que-demora/ (master CRF 18 + versão de upload CRF 28 + capa + HTML); cópia durável no repositório GLMstore-Social-CORDIS.