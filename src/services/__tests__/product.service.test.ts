// src/services/__tests__/product.service.test.ts
import { ProductService } from "../product.service";
import { ProductRepository } from "../../repositories/product.repository";
import {
  BrandTier,
  Condition,
  DefectLevel,
  FabricTier,
  Product,
  ProductState,
  Status,
} from "@prisma/client";

describe("ProductService", () => {
  let productRepositoryMock: jest.Mocked<ProductRepository>;
  let service: ProductService;

  beforeEach(() => {
    productRepositoryMock = {
      postProduct: jest.fn(),
      getProductById: jest.fn(),
    } as unknown as jest.Mocked<ProductRepository>;

    service = new ProductService(productRepositoryMock);
  });

  describe("postProduct", () => {
    it("should call repository.postProduct with the right data and return the product", async () => {
      const input = {
        name: "Test Product",
        description: "A test product",
        brand: "Nike",
        gender: "Unisex",
        size: "M",
        gradeDate: new Date("2025-01-01T12:00:00.000Z"),
        gradedBy: "1",
        price: 50,
        state: ProductState.GRADED,
        pictures: ["https://example.com/img.jpg"],
        category: "Jackets",
        color: "Black",
        points: 40,
        grade: "A",
        address: "123 Main St",
        broughtBy: "Tester",
        gradedOn: "2025-01-01T12:05:00.000Z",
        status: Status.IN_STOCK,
        condition: Condition.USED,
        defectLevel: DefectLevel.NONE,
        fabricTier: FabricTier.TIER_1,
        brandTier: BrandTier.TIER_0,
        productState: ProductState.GRADED,
      };

      const createdProduct: Partial<Product> = {
        name: input.name,
      };

      productRepositoryMock.create.mockResolvedValue(
        createdProduct as Product
      );

      const result = await service.postProduct(input as any);

      expect(productRepositoryMock.create).toHaveBeenCalledTimes(1);
      expect(productRepositoryMock.create).toHaveBeenCalledWith(input);

      expect(result).toEqual(createdProduct);
    });
  });

  describe("getProductById", () => {
    it("should call repository.getProductById with the licensePlate and return the product", async () => {
      const id = "test123";

      const product: Partial<Product> = {
        licensePlate: id,
        name: "Existing Product",
      };

      productRepositoryMock.getProductById.mockResolvedValue(
        product as Product
      );

      const result = await service.getProductById(id);

      expect(productRepositoryMock.getProductById).toHaveBeenCalledTimes(1);
      expect(productRepositoryMock.getProductById).toHaveBeenCalledWith(id);

      expect(result).toEqual(product);
    });

    it("should return null if no product is found", async () => {
      const id = "does-not-exist";

      productRepositoryMock.getProductById.mockResolvedValue(null);

      const result = await service.getProductById(id);

      expect(productRepositoryMock.getProductById).toHaveBeenCalledTimes(1);
      expect(productRepositoryMock.getProductById).toHaveBeenCalledWith(id);

      expect(result).toBeNull();
    });
  });
});
