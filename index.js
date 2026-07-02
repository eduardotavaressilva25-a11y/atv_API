import express from 'express';
import estudantes from './estudantes.js';



let proximoId = 0;
const router = express();
const PORT = 3000;


router.use(express.json());

router.get('/', (req, res) => {
    res.status(200).send({ 
        mensagem: 'Bem-vindo à API de Estudantes!' });
});

router.post('/estudantes/criar', (req, res) => {
    const { nome, matricula, curso, ano } = req.body;

 
    if (!nome || !matricula || !curso || !ano) {
        return res.status(400).send({ 
            erro: 'Todos os campos (nome, matricula, curso, ano) são obrigatórios' 
        });
    }
    if (estudantes.length === 0) {
        proximoId = 1;
    } else {
        proximoId = estudantes[estudantes.length - 1].id + 1;
    }

    estudantes.push({id: proximoId, nome, matricula, curso, ano});

    res.status(201).send({menssagem: 'Estudante criado com sucesso', estudante: {id: proximoId, nome, matricula, curso, ano}});
});



router.put('/estudantes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { nome, matricula, curso, ano } = req.body;

    const index = estudantes.findIndex(est => est.id === id);

    if (index === -1) {
        return res.status(404).json({ 
            erro: 'Estudante não encontrado' 
        });
    }

    estudantes[index] = {
        ...estudantes[index],
        nome: nome !== undefined ? nome : estudantes[index].nome,
        matricula: matricula !== undefined ? matricula : estudantes[index].matricula,
        curso: curso !== undefined ? curso : estudantes[index].curso,
        ano: ano !== undefined ? Number(ano) : estudantes[index].ano
    };

    res.status(200).json(estudantes[index]);
});

router.delete('/estudantes/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const index = estudantes.findIndex(est => est.id === id);
Marquinhos
    if (index === -1) {
        return res.status(404).json({ 
            erro: 'Estudante não encontrado' 
        });
    }

    estudantes.splice(index, 1);

    res.status(200).json({ 
        mensagem: 'Estudante removido com sucesso' 
    });
});


router.get('/estudantes/busca', (req, res) => {
    let resultados = [...estudantes];

    const { nome, matricula, curso } = req.query;

    if (nome) {
        const termoBusca = nome.toLowerCase();
        resultados = resultados.filter(est => 
            est.nome.toLowerCase().includes(termoBusca)
        );
    }

    if (matricula) {
        resultados = resultados.filter(est => 
            est.matricula.includes(matricula)
        );
    }


    if (curso) {
        const termoBusca = curso.toLowerCase();
        resultados = resultados.filter(est => 
            est.curso.toLowerCase().includes(termoBusca)
        );
    }

    res.status(200).json(resultados);
});


router.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
    console.log(`📋 Teste as rotas:`);
    console.log(`   POST  http://localhost:${PORT}/estudantes/criar`);
    console.log(`   GET   http://localhost:${PORT}/estudantes`);
    console.log(`   PUT   http://localhost:${PORT}/estudantes/:id`);
    console.log(`   DELETE http://localhost:${PORT}/estudantes/:id`);
    console.log(`   GET   http://localhost:${PORT}/estudantes/busca?nome=ana`);
});