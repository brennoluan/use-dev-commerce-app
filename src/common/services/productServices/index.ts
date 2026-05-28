import { IProductService } from "../../interfaces/productService.interface";
import { IHttp } from "../../interfaces/http.interface";
import { Product } from "../../types/product";
import { PRODUCTS_BASE_URL } from "../../constants/endpoints";

const ProductService = (http: IHttp): IProductService => {
  return {
    fetchProducts: async () => {
      try {
        const response = await http.get<{ products: Product[] }>(
          PRODUCTS_BASE_URL,
        );
        return response.products;
      } catch {
        throw new Error("Erro ao carregar os produtos.");
      }
    },
  };
};

export default ProductService;
