import { createServer, Model, Response, Registry } from 'miragejs'
import { Usuario, Playlist, Musica } from '@/tipos'
import './mocks/server'
/**
 * Tipos para os modelos do MirageJS
 */
type AppRegistry = Registry<
  {
    usuario: typeof Model
    playlist: typeof Model
    musica: typeof Model
  },
  {}
>

/**
 * Servidor Mock para simular API REST
 * Fornece dados fictícios para desenvolvimento e testes
 */
export function makeServer({ environment = 'development' } = {}) {
  return createServer({
    environment,

    // Modelos de dados
    models: {
      usuario: Model,
      playlist: Model,
      musica: Model,
    },

    // Dados iniciais
    seeds(server) {
      // Usuário padrão
      server.create('usuario', {
        id: '1',
        email: 'usuario@email.com',
        nome: 'Usuário Demo',
        senha: '123456'
      } as Usuario)

      // Músicas populares
      const musicasPopulares: Musica[] = [
        {
          id: '1',
          nome: 'Blinding Lights',
          artista: 'The Weeknd',
          genero: 'Pop',
          ano: '2019',
          popularidade: 95
        },
        {
          id: '2',
          nome: 'Shape of You',
          artista: 'Ed Sheeran',
          genero: 'Pop',
          ano: '2017',
          popularidade: 92
        },
        {
          id: '3',
          nome: 'Dance Monkey',
          artista: 'Tones and I',
          genero: 'Pop',
          ano: '2019',
          popularidade: 90
        },
        {
          id: '4',
          nome: 'Someone You Loved',
          artista: 'Lewis Capaldi',
          genero: 'Pop',
          ano: '2019',
          popularidade: 88
        },
        {
          id: '5',
          nome: 'Bad Guy',
          artista: 'Billie Eilish',
          genero: 'Pop',
          ano: '2019',
          popularidade: 87
        },
      ]

      // Adiciona músicas populares
      musicasPopulares.forEach(musica => {
        server.create('musica', musica)
      })

      // Playlists iniciais
      server.create('playlist', {
        id: '1',
        nome: 'Rock Clássico',
        usuarioId: '1',
        musicas: [
          {
            id: '101',
            nome: 'Bohemian Rhapsody',
            artista: 'Queen',
            genero: 'Rock',
            ano: '1975'
          }
        ]
      } as Playlist)

      server.create('playlist', {
        id: '2',
        nome: 'Pop Hits 2020',
        usuarioId: '1',
        musicas: [
          {
            id: '102',
            nome: 'Blinding Lights',
            artista: 'The Weeknd',
            genero: 'Pop',
            ano: '2019'
          }
        ]
      } as Playlist)

      // Músicas adicionais para busca
      const generos = ['Pop', 'Rock', 'Hip Hop', 'Eletrônica', 'R&B', 'Country']
      const artistas = [
        'The Weeknd', 'Ed Sheeran', 'Billie Eilish', 'Taylor Swift', 
        'Drake', 'Post Malone', 'Ariana Grande', 'Bruno Mars'
      ]

      for (let i = 6; i <= 50; i++) {
        server.create('musica', {
          id: i.toString(),
          nome: `Música Exemplo ${i}`,
          artista: artistas[i % artistas.length],
          genero: generos[i % generos.length],
          ano: (2015 + (i % 8)).toString(),
          popularidade: 70 + (i % 30)
        } as Musica)
      }
    },

    routes() {
      // Configura o namespace para todas as rotas
      this.namespace = 'api'

      // ===== ROTAS DE AUTENTICAÇÃO ======
      
      /**
       * Login do usuário
       * POST /api/login
       */
      this.post('/login', (schema: AppRegistry, request) => {
        const { email, senha } = JSON.parse(request.requestBody)
        
        // Busca usuário pelo email
        const usuario = schema.db.usuarios.findBy({ email })
        
        if (!usuario) {
          return new Response(401, {}, { 
            erro: 'Usuário não encontrado' 
          })
        }

        if (usuario.senha !== senha) {
          return new Response(401, {}, { 
            erro: 'Senha incorreta' 
          })
        }

        // Retorna usuário sem a senha por segurança
        const { senha: _, ...usuarioSemSenha } = usuario
        return {
          usuario: usuarioSemSenha,
          token: 'token-jwt-simulado-12345'
        }
      })

      // ==== ROTAS DE PLAYLISTS =======
      
      /**
       * Listar todas as playlists do usuário
       * GET /api/playlists
       */
      this.get('/playlists', (schema: AppRegistry, request) => {
        const usuarioId = request.queryParams.usuarioId || '1'
        const playlists = schema.db.playlists.where({ usuarioId })
        
        return playlists
      })

      /**
       * Buscar playlist por ID
       * GET /api/playlists/:id
       */
      this.get('/playlists/:id', (schema: AppRegistry, request) => {
        const id = request.params.id
        return schema.db.playlists.find(id)
      })

      /**
       * Criar nova playlist
       * POST /api/playlists
       */
      this.post('/playlists', (schema: AppRegistry, request) => {
        const attrs = JSON.parse(request.requestBody)
        attrs.id = Date.now().toString()
        attrs.musicas = attrs.musicas || []
        attrs.dataCriacao = new Date().toISOString()
        
        return schema.db.playlists.insert(attrs)
      })

      /**
       * Atualizar playlist
       * PUT /api/playlists/:id
       */
      this.put('/playlists/:id', (schema: AppRegistry, request) => {
        const id = request.params.id
        const attrs = JSON.parse(request.requestBody)
        attrs.dataAtualizacao = new Date().toISOString()
        
        return schema.db.playlists.update(id, attrs)
      })

      /**
       * Deletar playlist
       * DELETE /api/playlists/:id
       */
      this.delete('/playlists/:id', (schema: AppRegistry, request) => {
        const id = request.params.id
        schema.db.playlists.remove(id)
        
        return { mensagem: 'Playlist deletada com sucesso' }
      })

      /**
       * Adicionar música à playlist
       * POST /api/playlists/:id/musicas
       */
      this.post('/playlists/:id/musicas', (schema: AppRegistry, request) => {
        const playlist = schema.db.playlists.find(request.params.id)
        const musica = JSON.parse(request.requestBody)
        
        if (!playlist) {
          return new Response(404, {}, { erro: 'Playlist não encontrada' })
        }

        const musicaExistente = playlist.musicas.find((m: Musica) => m.id === musica.id)
        if (musicaExistente) {
          return new Response(400, {}, { 
            erro: 'Música já está na playlist' 
          })
        }
        
        const musicasAtualizadas = [...playlist.musicas, musica]
        schema.db.playlists.update(request.params.id, {
          musicas: musicasAtualizadas,
          dataAtualizacao: new Date().toISOString()
        })
        
        return schema.db.playlists.find(request.params.id)
      })

      /**
       * Remover música da playlist
       * DELETE /api/playlists/:playlistId/musicas/:musicaId
       */
      this.delete('/playlists/:playlistId/musicas/:musicaId', (schema: AppRegistry, request) => {
        const playlist = schema.db.playlists.find(request.params.playlistId)
        const musicaId = request.params.musicaId
        
        if (!playlist) {
          return new Response(404, {}, { erro: 'Playlist não encontrada' })
        }
        
        const musicasAtualizadas = playlist.musicas.filter((m: Musica) => m.id !== musicaId)
        schema.db.playlists.update(request.params.playlistId, {
          musicas: musicasAtualizadas,
          dataAtualizacao: new Date().toISOString()
        })
        
        return schema.db.playlists.find(request.params.playlistId)
      })

      // == ROTAS DE MÚSICAS ==
      
      /**
       * Listar músicas populares
       * GET /api/musicas/populares
       */
      this.get('/musicas/populares', (schema: AppRegistry) => {
        const musicas = schema.db.musicas
          .sort((a: Musica, b: Musica) => (b.popularidade || 0) - (a.popularidade || 0))
        
        return musicas.slice(0, 10)
      })

      /**
       * Buscar músicas com filtros
       * GET /api/musicas
       */
      this.get('/musicas', (schema: AppRegistry, request) => {
        const { genero, artista, ano, nome } = request.queryParams
        let musicas = schema.db.musicas as Musica[]

        // Aplicar filtros
        if (genero) {
          musicas = musicas.filter(m => 
            m.genero.toLowerCase().includes(genero.toLowerCase())
          )
        }

        if (artista) {
          musicas = musicas.filter(m => 
            m.artista.toLowerCase().includes(artista.toLowerCase())
          )
        }

        if (ano) {
          musicas = musicas.filter(m => m.ano === ano)
        }

        if (nome) {
          musicas = musicas.filter(m => 
            m.nome.toLowerCase().includes(nome.toLowerCase())
          )
        }

        return musicas
      })

      /**
       * Buscar música por ID
       * GET /api/musicas/:id
       */
      this.get('/musicas/:id', (schema: AppRegistry, request) => {
        const id = request.params.id
        return schema.db.musicas.find(id)
      })

      // Reseta o namespace para não interferir com outras APIs
      this.namespace = ''
      
      // Passa através de requisições não tratadas
      this.passthrough()
    },
  })
}