const pool = require('./mysql');

const store=async (marca, modelo, precio, cantidad) => {
    const sql = 'INSERT INTO vehiculo(MARCA_02, MODELO_02, PRECIO_02, CANTIDAD_02) VALUES (?, ?, ?, ?)';
    try {
        const [result] = await pool.query(sql, [marca, modelo, precio, cantidad]);
        return result;
    } catch (error) {  
        console.error('Error al ingresar el vehiculo:', error); 
        throw error;
    }
};
const findAll = async () => {

    const sql = 'SELECT * FROM vehiculo';
    try {
        const [rows] = await pool.query(sql);
        return rows;
    } catch (error) {
        console.error('Error al obtener los vehiculos:', error);
        throw error;
    }
};
const findById = async (id) => {
    const sql = 'SELECT * FROM vehiculo WHERE ID_VEHICULO_02 = ?';
    try {
        const [rows] = await pool.query(sql, [id]);
        return rows[0];
    } catch (error) {
        console.error('Error al obtener el vehiculo por ID:', error);
        throw error;
    }
};
const update=async (id, marca, modelo, precio, cantidad) => {
    const sql = 'UPDATE vehiculo SET marca = ?, modelo = ?, precio = ?, cantidad = ? WHERE ID_VEHICULO_02 = ?';
    try {
        const [result] = await pool.query(sql, [marca, modelo, precio, cantidad, id]);
        return result;
    } catch (error) {
        console.error('Error al actualizar el vehiculo:', error);
        throw error;
    }
};

const destroy=async (id) => {
    const sql = 'DELETE FROM vehiculo WHERE ID_VEHICULO_02 = ?';
    try {
        const [result] = await pool.query(sql, [id]);
        return result;
    }
    catch (error) {
        console.error('Error al eliminar el vehiculo:', error);
        throw error;
    }
};
module.exports = {
    store,
    findAll,
    findById,
    update,
    destroy
}; 
