import PaisService from './service.js';
import * as response from '../../utils/responses.js';

const PaisController = {
    async getAll(_, res){
        try{
            const data = await PaisService.getAll();

            return response.success(res, {
                message: "Paises consultados com sucesso!",
                data
            })
        }catch(error){
            return response.error(res, {
                message: error.message,
            });
        }
    },
    async getById(req, res){
        try{
            const { id } = req.params;
            const data = await PaisService.getById(id);

            if (!data) {
                return response.notFound(res, {
                    message: "Pais não encontrado!",
                });
            }

            return response.success(res, {
                message: "Pais consultado com sucesso!",
                data
            })
        }catch(error){
            return response.error(res, {
                message: error.message,
            });
        }
        
    }
}

export default PaisController;