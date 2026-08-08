import pool from "../../config/pool.js";

const PaisRepository = {
    async getAll(){
        const [paises] = await pool.execute(`SELECT * FROM pais;`)
        return paises;
    },
    async getById(id){
        const [pais] = await pool.execute(`SELECT * FROM pais WHERE id = ?;`, [id])
        return pais[0];
    }
}

export default PaisRepository;