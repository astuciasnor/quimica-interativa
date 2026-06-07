# Química Interativa

Coleção de simulações interativas de química para treino e estudo, feita para a turma de **Engenharia de Pesca — FEPESCA/IECOS/UFPA, Campus Bragança**.

Cada simulação é uma página HTML autossuficiente (HTML + CSS + JS num único arquivo), que abre direto no navegador de qualquer celular, sem instalar nada e sem etapa de compilação. Depois de aberta uma vez, funciona até offline.

## Simulações incluídas

- **Algarismos Significativos & Notação Científica** — sliders de mantissa e expoente, com modos Explorar, Treinar e Construir.
- **Conversão de Unidades** — análise dimensional com cancelamento de unidades passo a passo.
- **Diluição e Concentração** — relação C₁V₁ = C₂V₂, molaridade e ppm, com béqueres visuais.
- **pH, pOH e Escala Logarítmica** — relação entre [H⁺] e pH numa escala logarítmica colorida.
- **Balanceamento de Equações** — ajuste de coeficientes com contagem de átomos em tempo real.

## Como publicar no GitHub Pages

1. Crie um repositório no GitHub (por exemplo, em `github.com/astuciasnor/quimica-interativa`).
2. Envie todos os arquivos desta pasta para o repositório. Pelo site: **Add file → Upload files**, arraste tudo, e confirme (*Commit changes*).
3. No repositório, vá em **Settings → Pages**.
4. Em **Source**, escolha **Deploy from a branch**, selecione a branch `main` e a pasta `/ (root)`. Salve.
5. Aguarde cerca de um minuto. O GitHub mostrará o link público, no formato:

   ```
   https://astuciasnor.github.io/quimica-interativa/
   ```

6. Esse é o link que você manda no WhatsApp da turma. Ele abre a página inicial com todas as simulações.

> O arquivo `.nojekyll` já está incluído — ele garante que o GitHub Pages sirva as pastas corretamente. Não o apague.

## Estrutura do projeto

```
quimica-interativa/
├── index.html              ← página inicial (lista os apps em cartões)
├── .nojekyll               ← necessário para o GitHub Pages
├── README.md
├── assets/
│   ├── theme.css           ← tema visual compartilhado (cores, sliders, fontes)
│   └── apps.js             ← lista de simulações que a página inicial exibe
└── apps/
    ├── algarismos/index.html
    ├── conversao/index.html
    ├── diluicao/index.html
    ├── ph/index.html
    ├── balanceamento/index.html
    └── _modelo/index.html  ← modelo para criar novas simulações
```

## Como adicionar uma nova simulação

1. Copie a pasta `apps/_modelo` para `apps/<nome-curto>` (ex.: `apps/gases`).
2. Edite o `index.html` dela com o conteúdo da nova simulação.
3. Abra `assets/apps.js` e acrescente um item à lista, com o mesmo `slug` da pasta:

   ```js
   {
     slug: "gases",
     titulo: "Lei dos Gases Ideais",
     descricao: "Sliders de P, V e T mostrando PV = nRT.",
     emoji: "🎈",
     tags: ["gases", "termodinâmica"],
   },
   ```

4. Envie os arquivos novos para o GitHub. O cartão aparece sozinho na página inicial.

## Licença de uso

Material didático de uso livre para fins educacionais.
