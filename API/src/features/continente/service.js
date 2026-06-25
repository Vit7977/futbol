import ContinenteRepository from "./repository.js";

const ContinenteService = {
  async getAll() {
    return await ContinenteRepository.getAll();
  },
  async getById(id) {
    return await ContinenteRepository.getById(id);
  },
};

export default ContinenteService;
