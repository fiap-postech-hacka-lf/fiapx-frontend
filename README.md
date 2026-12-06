# fiapx-frontend

Interface web do **FIAP X** (Hackathon SOAT Fase 5): React, Vite, TypeScript e Mantine.

> 🚧 Esqueleto: uma página inicial que prova o pipeline. As telas entram na fase do frontend.

## Como rodar

Node 22 ou mais novo.

```bash
npm ci
npm run dev            # http://localhost:5173
npm run lint
npm run test:coverage  # Vitest, mínimo de 80% de linhas
npm run build
```

## Qualidade

O CI (`ci / build`) roda lint, testes, build e a análise no SonarCloud com espera do Quality Gate.

## Licença

[MIT](LICENSE).
