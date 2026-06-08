const UsuarioModel = require('../models/usuarioModel');

const UsuarioController = {
    crear: async (req, res) => {
        try {
            const { rut, nombre, edad, direccion, estado } = req.body;
            if (!rut || !nombre || edad === undefined)
                return res.status(400).json({ mensaje: "El RUT, nombre y edad son obligatorios." });

            const usuarioExistente = await UsuarioModel.buscarPorRut(rut);
            if (usuarioExistente)
                return res.status(400).json({ mensaje: "Este usuario ya se encuentra registrado." });

            await UsuarioModel.crear(rut, nombre, edad, direccion, estado || 1);
            return res.status(201).json({ mensaje: "Usuario registrado exitosamente." });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al registrar el usuario." });
        }
    },

    buscarPorRut: async (req, res) => {
        try {
            const { rut } = req.params;
            const usuario = await UsuarioModel.buscarPorRut(rut);
            if (!usuario) return res.status(404).json({ mensaje: "Usuario no encontrado." });
            return res.status(200).json(usuario);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al buscar el usuario." });
        }
    },

    desactivar: async (req, res) => {
        try {
            const { id } = req.params;
            const usuario = await UsuarioModel.buscarPorId(id);
            if (!usuario) return res.status(404).json({ mensaje: "Usuario no encontrado." });
            await UsuarioModel.desactivar(id);
            return res.status(200).json({ mensaje: "Usuario desactivado exitosamente." });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al desactivar el usuario." });
        }
    },

    listarActivos: async (req, res) => {
        try {
            const usuarios = await UsuarioModel.listarActivos();
            return res.status(200).json(usuarios);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al listar usuarios activos." });
        }
    },

    listarTodos: async (req, res) => {
        try {
            const usuarios = await UsuarioModel.listarTodos();
            return res.status(200).json(usuarios);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al listar todos los usuarios." });
        }
    },

    listarConTransacciones: async (req, res) => {
        try {
            const usuarios = await UsuarioModel.listarConTransacciones();
            return res.status(200).json(usuarios);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al listar usuarios con transacciones." });
        }
    },

    listarUsuariosYBibliotecarias: async (req, res) => {
        try {
            const resultado = await UsuarioModel.listarUsuariosYBibliotecarias();
            return res.status(200).json(resultado);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al listar usuarios y bibliotecarias." });
        }
    }
};

module.exports = UsuarioController;