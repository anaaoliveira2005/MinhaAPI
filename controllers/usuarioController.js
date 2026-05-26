const UserModel = require('../models/Usuario');

exports.obterTodos = async (req, res) => {
    try {
        const usuarios = await UserModel.find();
        return res.json(usuarios);
    } catch (error) {
        return res.status(400).json({
            "menssagem": "Erro ao obter usuários",
            "error": error.message
        });
    }
}

exports.inserir = async (req, res) => {
    const usuario = req.body;
    try {
        const usuarioCriado = await UserModel.create(usuario);
        return res.status(201).json(usuarioCriado);
    } catch (error) {
        return res.status(500).json({ "menssagem": "Erro ao criar usuário" });
    }
}