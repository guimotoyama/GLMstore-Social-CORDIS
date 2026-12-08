DATA: 2026-12-08
STATUS: produzindo (render em andamento)
TEMA: Prova social — marketing digital / conversão
ÂNGULO: Depoimento anônimo não converte; prova que funciona tem nome, rosto, resultado específico e prova verificável — e mora ao lado do botão
FORMATO: antes/depois lado a lado
SLUG: 2026-12-08-prova-social-que-converte

HISTÓRICO DE FORMATO (verificado no repo):
- 12/07: texto animado/cartões com mockup (LCP)
- 12/02: rolagem de site em desktop (INP)
- 11/27: texto animado/cartões (CLS)
- 11/26: antes/depois (acessibilidade)
- 11/25: tela de código
- 11/24: ícones/infográfico
Rotação: hoje = antes/depois lado a lado (não repete 12/07 nem 12/02).

MÚSICA
Faixa: Holiday Bells — Scott Dugdale
Como confirmou que está em alta: página de áudio do Instagram com 2,5 milhões de reels usando a faixa (instagram.com/reels/audio/2218050685147031) e presença nas listas de tendência do dia (Kabo posições 6–20 em 04/12; reels publicados em 08/12 usando a faixa, ex.: dvagiftshop, puzzlesandcoloring, homestead.interiors)
Por que combina: instrumental de sinos/campanas com groove claro e progressão, tom consultivo de dezembro — casa com o ritmo dos cartões e do zoom
Origem do arquivo: faixa da Pixabay (Scott Dugdale, "Holiday Bells 1 Hour Version", id 125045), obtida pelo espelho do YouTube (mesma versão de 1:50), licença livre
Validação: ffprobe confirmou stream de áudio AAC 48 kHz (110 s) ANTES de qualquer edição
MAPEAMENTO DE BATIDAS (janelas de 0,2 s, energia relativa): 7,8 (0,51) · 12,8 (0,67) · 15,4 (0,58) · 16,6 (0,62) · 18,6 (1,00) · 19,6 (0,51) · 21,6 (0,54) · 22,8 (0,89) · 24,0 (0,68) · 25,2 (0,64) · 26,6 (0,73) · 29,0 (0,49)
Cortes encaixados: 7,8 · 12,8 · 16,6 · 21,6 · 24,0
Batidas deixadas passar: 15,4 · 19,6 · 25,2 · 29,0 (18,6 e 22,8 viraram acentos internos: pop do +40% e pulso do botão)

HASHTAGS (5)
#conversao (nicho)
#usabilidade (nicho)
#landingpage (categoria média)
#webdesign (categoria média)
#marketingdigital (categoria média)
Medição ao vivo no Instagram falhou (página exige login) — banco de reserva do prompt usado, todas acima de 10 mil publicações. #webdesign é a única repetida do post de 07/12 (máximo 1 permitido), mantida por aderência.

CAPA: quadro do gancho (~0,8 s), titular legível
CTA: neutro — "Fale com a gente" (sem oferta, sem desconto)
MENÇÃO: @agencia_glmstore

PRODUÇÃO
Método: Remotion (decisão do Gui de 08/12/2026), projeto em video-shotcraft/projetos/2026-12-08-prova-social-que-converte
Estrutura: src/ (index, Reel, Shot1Split, Shot2Anonimo, Shot3Regra, Shot4Depois, Shot5Botao, Shot6Marca, parts, Icon, brand), fixtures/ e lib/ reaproveitados do projeto aprovado, spec/01-roteiro.md
Composição: 1080x1920, 30 fps, 810 quadros = 27,0 s
QA: stills por shot com vision_analyze antes do render completo; defect encontrado e corrigido (título longo quebrava linha e colidia com a barra do navegador do painel — título encurtado + nowrap)

TRILHA DE PUBLICAÇÃO
- Render: out/reel.mp4 (Remotion, h264 crf 19)
- Mixagem: ffmpeg `-i video -i musica -map 0:v -map 1:a -c:v libx264 -c:a aac -b:a 128k -shortest -movflags +faststart`, loudness normalizado
- GitHub: pasta 2026-12-08-prova-social-que-converte (MP4, capa, legenda, projeto)
- Instagram: container REELS via COMPOSIO_REMOTE_WORKBENCH, publish e permalink confirmados