import express from 'express';

const app = express();

const alunos = [
    { id: 1, nome: 'Victor', media: 9.5 },
    { id: 2, nome: 'Bruno', media: 9.3 },
    { id: 3, nome: 'Guielihan', media: 9.7 },
    { id: 4, nome: 'Marco', media: 9.8 },
    { id: 5, nome: 'Alicia', media: 9.4 }
];

app.get('/', (req, res) => {
    res.json({mensagem: 'Guielihan!'})
})

app.get('/alunos', (req, res) => {
    res.json(alunos);
})

app.get('/alunos/:nome', (req, res) => {
    const nomeAluno = req.params.nome;
    const aluno = alunos.find(a => a.nome.toLowerCase() === nomeAluno.toLowerCase());
    
    if (aluno) {
        res.json(aluno);
    } else {
        res.status(404).json({erro: 'Aluno não encontrado'});
    }
})

app.get('/alunos/id/:id', (req, res) => {
    const idAluno = parseInt(req.params.id);
    const aluno = alunos.find(a => a.id === idAluno);
    
    if (aluno) {
        res.json(aluno);
    } else {
        res.status(404).json({erro: 'aluno não encontrado'});
    }
})

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000 http://localhost:3000')
});