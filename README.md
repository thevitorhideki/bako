# 🎯 CTF Challenge - Bako

Um desafio Capture The Flag (CTF) simples criado com Next.js e TypeScript.

## 🚀 Como Jogar

1. **Acesse a página inicial** - Você verá um carrossel com imagens
2. **Encontre a flag escondida** - Passe o mouse sobre as imagens para revelar letras ocultas
3. **Digite a flag** - Combine as letras encontradas para formar a palavra correta
4. **Verifique** - Se a flag estiver correta, você será redirecionado para `/bako`
5. **Veja seu IP** - Na página `/bako`, você verá seu endereço IP

## 🎮 Mecânica do Jogo

- **Flag correta**: `BAKO`
- **Como encontrar**: Passe o mouse sobre cada imagem do carrossel
- **Dica**: As letras aparecem apenas no hover, tornando o desafio mais interessante

## 🛠️ Tecnologias Utilizadas

- **Next.js 14** - Framework React
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **Radix UI** - Componentes acessíveis
- **API ipify.org** - Para obter o IP do usuário

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── page.tsx          # Página inicial com CTF
│   ├── bako/
│   │   └── page.tsx      # Página que mostra o IP
│   └── layout.tsx        # Layout principal
├── components/
│   └── ui/               # Componentes UI
└── lib/
    └── utils.ts          # Utilitários
```

## 🚀 Como Executar

```bash
# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev

# Acesse http://localhost:3000
```

## 🎯 Objetivo do CTF

O objetivo é testar a atenção do usuário e sua capacidade de observar detalhes. A flag está escondida de forma sutil, exigindo interação (hover) para ser descoberta.

## 🔍 Dicas para Solucionadores

1. **Observe atentamente** - Nem tudo é o que parece
2. **Interaja** - Passe o mouse sobre os elementos
3. **Combine** - As letras formam uma palavra
4. **Tente** - Não há penalidade por tentativas incorretas

---

**Divirta-se resolvendo o desafio! 🎉**
