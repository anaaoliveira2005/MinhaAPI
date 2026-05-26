const AlunoModel = require('../models/aluno');

exports.obterTodos = async (req, res) => {
    try {
        const alunos = await AlunoModel.find();
        res.json(alunos);

    } catch (error) {
        res.status(400).json({
            "menssagem": "Erro ao obter alunos",
            "error": error.message
        });
    }
};

exports.obterPorRa = async (req, res) => {

    const { ra } = req.params;

    try {
        const alunos = await AlunoModel.findOne({ ra });

        if (!alunos) {
            return res.status(404).json({"menssagem": "Aluno não encontrado"});
        }
        res.json(alunos);

    } catch (error) {
        res.status(400).json({
            "menssagem": "Erro ao buscar aluno",
            "error": error.message
        });
    }
};

exports.obterDisciplinas = async (req, res) => {
    const { ra } = req.params;
    try {
        const alunos = await AlunoModel.findOne({ ra });

        if (!alunos) {
            return res.status(404).json({"menssagem": "Aluno não encontrado"});
        }
        res.json(alunos.disciplinas);

    } catch (error) {
        res.status(400).json({
            "menssagem": "Erro ao obter disciplinas",
            "error": error.message
        });
    }
};

exports.atualizar = async (req, res) => {

    const { ra } = req.params;
    const alunos = req.body;

    try {
        const resultado = await AlunoModel.findOneAndUpdate(
            { ra },
            alunos
        );

        if (!resultado) {
            return res.status(404).json({"menssagem": "Aluno não encontrado"});
        }
        res.json({"menssagem": "Aluno atualizado com sucesso"});

    } catch (error) {
        res.status(400).json({
            "menssagem": "Erro ao atualizar aluno",
            "error": error.message
        });
    }
};
