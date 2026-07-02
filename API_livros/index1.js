
const express = require('express');
const app = express();
const PORT = 3000;


app.use(express.json());


let livros = [];


let proximoId = 1;

app.post('/livros/criar', (req, res) => {
    const { id, titulo, autor, ano, genero } = req.body;

 
    if (!titulo || !autor || !ano || !genero) {
        return res.status(400).json({ 
            erro: 'Todos os campos (titulo,autor,ano,genero) são obrigatórios' 
        });
    }

  
    const novoLivro = {
        id: proximoId++,
        titulo,
        autor,
        ano: Number(ano),
        genero
    };
    
    livros.push(novoLivro);

  
    res.status(201).json(novoLivro);
});


app.get('/livros', (req, res) => {
    res.status(200).json(livros);
});

app.put('/livros/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { nome, data, escritor } = req.body;

    const index = livros.findIndex(liv => liv.id === id);

    if (index === -1) {
        return res.status(404).json({ 
            erro: 'Livro não encontrado' 
        });
    }

    livros[index] = {
        ...livros[index],
        titulo: titulo !== undefined ? titulo : livros[index].titulo,
        autor: autor !== undefined ? autor : livros[index].autor,
        ano: ano !== undefined ? Number(ano) : livros[index].ano,
        genero: genero !== undefined ? genero : livros[index].genero
    };

    res.status(200).json(livros[index]);
});

app.delete('/livros/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const index = livros.findIndex(liv => liv.id === id);

    if (index === -1) {
        return res.status(404).json({ 
            erro: 'Livro não encontrado' 
        });
    }

    livros.splice(index, 1);

    res.status(200).json({ 
        mensagem: 'Livro removido com sucesso' 
    });
});


app.get('/livros/busca', (req, res) => {
    let resultados = [...livros];

    const { titulo, autor, ano, genero } = req.query;

    if (titulo) {
        const termoBusca = titulo.toLowerCase();
        resultados = resultados.filter(liv => 
            liv.titulo.toLowerCase().includes(termoBusca)
        );
    }

    if (autor) {
        const termoBusca = autor.toLowerCase();
        resultados = resultados.filter(liv => 
            liv.autor.toLowerCase().includes(termoBusca)
        );
    }

    if (ano) {
        resultados = resultados.filter(liv => 
            liv.ano === Number(ano)
        );
    }


    if (genero) {
        const termoBusca = genero.toLowerCase();
        resultados = resultados.filter(liv => 
            liv.genero.toLowerCase().includes(termoBusca)
        );
    }

    res.status(200).json(resultados);
});


app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
    console.log(`📋 Teste as rotas:`);
    console.log(`   POST  http://localhost:${PORT}/livros/criar`);
    console.log(`   GET   http://localhost:${PORT}/livros`);
    console.log(`   PUT   http://localhost:${PORT}/livros/:id`);
    console.log(`   DELETE http://localhost:${PORT}/livros/:id`);
    console.log(`   GET   http://localhost:${PORT}/livros/busca?titulo=O Hobbit`);
});