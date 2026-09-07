# Contagem Fuvest

Aplicativo web para acompanhar um cronograma de estudos até a 1ª fase da Fuvest.

- **Blocos do dia**, tirados de um ciclo semanal fixo
- **Metas da semana** que mudam sozinhas conforme a fase do plano
- **Dívida**: bloco não fechado na semana volta valendo um e meio
- **Contagem regressiva** para a prova
- **Funciona offline** depois da primeira abertura
- **Instalável** pela tela inicial do celular

## Privacidade

Não há servidor, conta ou coleta. **Tudo o que é marcado fica no `localStorage` do próprio
aparelho**, e nada sai dele. Trocar de celular ou limpar os dados do navegador apaga o progresso.

## Como instalar

- **Android:** abra no Chrome, toque no menu e em "Adicionar à tela inicial".
- **iPhone:** abra no Safari, toque em Compartilhar e em "Adicionar à Tela de Início".

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | o app inteiro: interface, lógica e estilo |
| `manifest.json` | o que faz o navegador oferecer a instalação |
| `sw.js` | service worker, é ele que faz abrir sem internet |
| `icone-192.png`, `icone-512.png` | ícone da tela inicial |
