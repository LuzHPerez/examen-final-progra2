const model = require('../models/vehiculo02');

const create = (req, res) => {
    res.render('vehiculo02/create02');
};

const store = async (req, res) => {
    const { marca, modelo, precio, cantidad } = req.body;
    try {
        const result = await model.store(marca, modelo, precio, cantidad);
        res.render('vehiculo02/create02', { mensaje: 'Vehiculo creado con exito!.', vehiculoId: result.insertId });
    } catch (error) {
        res.render('vehiculo02/create02', { error: 'Error al crear el vehiculo' });
    }
};

const index = async (req, res) => {
    try {
        const vehiculos = await model.findAll();
        res.render('vehiculo02/index02', { vehiculos });
    } catch (error) {
        res.render('vehiculo02/index02', { error: 'Error al obtener los vehiculos' });
    }
};

const show = async (req, res) => {
    const { id } = req.params;
    try {
        const vehiculo = await model.findById(id);
        res.render('vehiculo02/show02', { vehiculo });
    } catch (error) {
        res.render('vehiculo02/show02', { error: 'Error al obtener el vehiculo' });
    }
};

const edit = async (req, res) => {
    const { id } = req.params;
    try {
        const vehiculo = await model.findById(id);
        res.render('vehiculo02/edit02', { vehiculo });
    } catch (error) {
        res.render('vehiculo02/edit02', { error: 'Error al cargar el formulario de edición' });
    }
};

const update = async (req, res) => {
    const { id } = req.params;
    const { marca, modelo, precio, cantidad } = req.body;
    try {
        await model.update(id, marca, modelo, precio, cantidad);
        res.redirect('/vehiculo02');
    } catch (error) {
        res.render('vehiculo02/edit02', { error: 'Error al actualizar el vehiculo' });
    }
};

const destroy = async (req, res) => {
    const { id } = req.params;
    try {
        await model.destroy(id);
        res.redirect('/vehiculo02');
    } catch (error) {
        res.render('vehiculo02/index02', { error: 'Error al eliminar el vehiculo' });
    }
};

module.exports = {
    create,
    store,
    index,
    show,
    edit,
    update,
    destroy
};