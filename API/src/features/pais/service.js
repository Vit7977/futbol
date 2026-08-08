import PaisRepository from "./repository.js";

const PaisService = {
    async getAll(){
        return await PaisRepository.getAll();
    },
    async getById(id){
        return await PaisRepository.getById(id);
    }
}

export default PaisService;