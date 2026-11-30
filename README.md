# Baralho do Fôlego

Um app de uma página só para reduzir o cigarro sem sofrimento de tudo ou nada. Toda manhã você tira uma carta, e ela diz quantos cigarros valem naquele dia. Cumprir o limite rende moedas, as moedas compram recompensas que você mesmo define, e cada semana boa queima a carta mais alta do baralho. Com o tempo, sobra só zero.

O app também traz uma missão de movimento e uma regra do celular por dia, porque cigarro, sedentarismo e tela costumam andar juntos.

## Como usar

Abra o `index.html` no navegador, no computador ou no celular. Não precisa instalar nada nem ter servidor. Se o GitHub Pages estiver ativo neste repositório, o app também abre pelo link do Pages.

Na primeira vez, o app pergunta quantos cigarros você fuma por dia, o preço do maço, seu tempo de tela e o ritmo da redução. Com isso ele monta o seu baralho.

## O dia a dia

1. **Ritual da manhã.** Você fecha o dia anterior (quantos cigarros, quanto tempo de tela, se cumpriu a regra do celular), diz como acordou e tira a carta do dia.
2. **Durante o dia.** O botão "Acendi um" conta os cigarros. A mesa mostra quantos restam, há quanto tempo foi o último e se você está no ritmo.
3. **Quando bate a vontade.** "Tive vontade e vou segurar" abre 5 minutos de respiração guiada com dicas. Se você tentar passar do limite, o app sugere esses 5 minutos antes de registrar, sem bronca.

## O baralho

São 50 cartas, tiradas sem reposição. Quando o monte acaba, tudo é embaralhado de novo.

| Carta | O que vale |
| --- | --- |
| Ás a 10 | O número de cigarros do dia. O 10 começa valendo seus cigarros por dia menos 2, e o Ás vale 9 a menos que o 10. |
| Valete | O limite de ontem menos 1. |
| Dama | Desafio opcional de metade da média do baralho. Se aceitar e não cumprir, vale o Ás e você não perde nada. |
| Rei (só um) | Dia livre, sem quebrar a sequência. Ficando abaixo da média, vira **Rei domado**. |
| Coringa | Desafio opcional do dia zero. Escorregou, vale o Ás. |

**Semana boa queima carta.** A cada 7 dias, se 5 ou mais ficaram dentro do limite, os números mais altos viram cinza: no ritmo leve o baralho inteiro desce 1 cigarro, no médio 2 e no forte 3. Com 4 dias ou mais acima do limite, uma carta volta.

## Moedas

| Conquista | Moedas |
| --- | --- |
| Dia dentro do limite | 20 |
| Cada cigarro abaixo do limite | 5 |
| Vontade vencida (até 12 por dia) | 5 |
| Missão de movimento: versão mínima / completa | 5 / 20 |
| Tempo de tela dentro da meta | 15 |
| Regra do celular cumprida | 10 |
| Desafio da Dama cumprido | 100 |
| Rei domado | 150 |
| Dia zero do Coringa | 300 |
| Carta queimada | 50 |
| Cada 7 dias seguidos no limite | 70 |

Um dia bom rende de 80 a 120 moedas. A loja já vem com recompensas de exemplo, e você troca pelas suas. O app também mostra quanto dinheiro deixou de ir para o cigarro, comparando com o consumo de antes.

## Movimento e celular

- **Missão de movimento:** uma por dia, sorteada (caminhada, alongamento, dança, agachamentos...). Toda missão tem uma versão mínima de cerca de 2 minutos, que já conta. Dá para trocar a missão uma vez por dia.
- **Celular:** uma regra sorteada por dia (sem celular na cama, refeições sem tela...) e uma meta de tempo de tela. A meta começa 30 minutos abaixo do seu tempo atual e cai 15 minutos a cada semana com 4 dias dentro dela. O tempo de tela você confere no próprio celular (Bem-estar digital no Android, Tempo de Uso no iPhone).

## Onde ficam os dados

- **Abrindo o `index.html` ou pelo GitHub Pages:** tudo fica salvo no navegador que você usa (`localStorage`). Outro navegador ou outro aparelho começa do zero, e limpar os dados do navegador apaga o histórico.
- **Publicado como artifact no Claude:** os dados ficam na conta Claude de quem usa e aparecem em todos os aparelhos.

Nada é enviado para servidor nenhum além disso.

## Como editar

O código-fonte é o `baralho-do-folego.html`: HTML, CSS e JavaScript num arquivo só, sem dependências além das fontes do Google Fonts. Ele não tem o cabeçalho `<html><head>` porque é o formato publicado no Claude.

Depois de editar, gere o `index.html` de novo (precisa do Node.js):

```bash
node gerar-index.mjs
```

As regras do jogo (moedas, missões, regras do celular, conquistas) ficam em constantes no começo do `<script>`: `M`, `MISSOES`, `REGRAS_CEL` e `CONQ`.

## Aviso

Este app é uma ferramenta de motivação, não um tratamento. Para parar de fumar de vez, o SUS oferece um programa gratuito em muitas Unidades Básicas de Saúde, com acompanhamento e medicação como o adesivo de nicotina. O baralho funciona bem junto com ele.

## Licença

[MIT](LICENSE). Pode usar, adaptar e distribuir, desde que mantenha o aviso de autoria.
