import { CreateProductUseCase } from '@/application/products/create-product/create-product.usecase';
import { GetProductByIdUseCase } from '@/application/products/get-product-by-id/get-product-by-id.usecase';
import { GetProductListUseCase } from '@/application/products/get-product-list/get-product-list.usecase';
import { GetProductsPaginatedUseCase } from '@/application/products/get-products-paginated/get-products-paginated.usecase';
import { UpdateProductUseCase } from '@/application/products/update-product/update-product.usecase';
import { CategoryRepository } from '@/persistence/repositories/categories/category/category.repository';
import { ProductRepository } from '@/persistence/repositories/products/product/product.repository';
import { ProductsController } from './products.controller';

const productRepository = new ProductRepository();
const categoryRepository = new CategoryRepository();

const getProductListUseCase = new GetProductListUseCase(productRepository);
const getProductsPaginatedUseCase = new GetProductsPaginatedUseCase(productRepository);
const getProductByIdUseCase = new GetProductByIdUseCase(productRepository);
const createProductUseCase = new CreateProductUseCase(productRepository, categoryRepository);
const updateProductUseCase = new UpdateProductUseCase(productRepository, categoryRepository);

export const productsController = new ProductsController(
  getProductListUseCase,
  getProductsPaginatedUseCase,
  getProductByIdUseCase,
  createProductUseCase,
  updateProductUseCase,
);
