const mongoose = require('mongoose');

const DisciplinaSchema = new mongoose.Schema({
    codigo: String,
    nome: String,
    professor: String
});

const Aluno = mongoose.model('Aluno', {
    ra: String,
    nome: String,
    disciplinas: [DisciplinaSchema]
}, "alunos");
module.exports = Aluno;
