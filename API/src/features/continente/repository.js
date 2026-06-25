import pool from "../../config/pool.js";

const ContinenteRepository = {
  async getAll() {
    const [continentes] = await pool.execute(`SELECT * FROM continente;`);
    return continentes;
  },
  async getById(id) {
    const [continente] = await pool.execute(
      `SELECT * FROM continente WHERE id=?;`,
      [id],
    );
    return continente[0];
  },
};

export default ContinenteRepository;
