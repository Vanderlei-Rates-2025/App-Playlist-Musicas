Markdown

# App de Playlist de Músicas

Um aplicativo web para gerenciar playlists de músicas, com integração à API TheAudioDB 
para busca de músicas populares e por artista.

## Funcionalidades- 

**Autenticação de Usuários**  
- Login com validação de email e senha  
- Rotas protegidas para usuários   autenticados  
- Persistência de sessão com   sessionStorage- 

**Gerenciamento de Playlists**  
- Criar, editar e excluir playlists  
- Adicionar e remover músicas das   playlists  
- Persistência de dados com   localStorage  
- Playlists específicas por usuário-

**Busca e Filtro de Músicas**  
 
- Busca de músicas por artista 
- Filtros por nome, artista e gênero  
- Exibição de músicas populares na   página inicial  
- Integração com a API TheAudioDB## Tecnologias Utilizadas- 

**Frontend**  
- React  
- TypeScript  
- Redux Toolkit para gerenciamento de estado  
- React Router para navegação 
- Vite como bundler e servidor de desenvolvimento- 
 
 **Armazenamento**  
 - localStorage para persistência de  playlists  
 - sessionStorage para persistência de sessão- 
 
 **API**  
 - Integração com TheAudioDB para busca  de músicas
 
 ## Como Executar
 1. Instale as dependências:

npm install


2. Inicie o servidor de desenvolvimento:
   npm run dev

3. Acesse o aplicativo em:

http://localhost:3000


## Credenciais de Acesso

Para fins de demonstração, use as seguintes credenciais:- 

**Email**: vanderlei@gmail.com- 
**Senha**: 123456

## Estrutura do Projeto-

 `/src/componentes` - Componentes reutilizáveis- 
 `/src/paginas` - Páginas da aplicação- 
 `/src/servicos` - Serviços de API e localStorage- 
 `/src/store` - Configuração do Redux e slices- 
 `/src/tipos` - Tipos TypeScript- 
 `/src/utils` - Utilitários e constantes

 ## Rotas Disponíveis- 
 `/` - Página inicial com músicas populares- 
 `/login` - Página de login- 
 `/playlists` - Gerenciamento de playlists-
 `/musicas` - Busca e filtro de músicas


Para executar o aplicativo, lembre-se de usar o CMD (Prompt de Comando) em vez do PowerShell:

1.Abra o CMD
2.Navegue até a pasta do projeto: cd c:\Users\nicol\OneDrive\Documentos\app-playlist-musicas
3.Execute: npm run dev

O aplicativo implementado e pronto para uso assim que o servidor estiver rodando.