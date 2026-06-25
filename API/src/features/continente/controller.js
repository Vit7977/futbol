import ContinenteService from "./service.js";
import * as response from "../../utils/responses.js";

const ContinenteController = {
  async getAll(req, res) {
    try {
      const data = await ContinenteService.getAll();

      return response.success(res, {
        message: "Continentes consultados com sucesso!",
        data,
      });
    } catch (error) {
      return response.error(res, {
        message: error.message,
      });
    }
  },

  async getById(req, res) {
    try {
      const { id } = req.params;

      const data = await ContinenteService.getById(id);

      if (!data) {
        return response.notFound(res, {
          message: "Continente não encontrado!",
        });
      }

      return response.success(res, {
        message: "Continente consultado com sucesso!",
        data,
      });
    } catch (error) {
      return response.error(res, {
        message: error.message,
      });
    }
  },
};

export default ContinenteController;
