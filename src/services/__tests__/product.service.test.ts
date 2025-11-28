import { ProductService } from "../product.service"; 
import { BrandTier, BuildQuality, Condition, DefectLevel, FabricTier, Product, ProductState, Status } from "@prisma/client";

describe("ProductService", () => {
  let prismaMock: any;
  let service: ProductService;

  beforeEach(() => {
    prismaMock = {
      product: {
        create: jest.fn(),
        findUnique: jest.fn(),
      },
    };

    service = new ProductService(prismaMock); // inject mock prisma
  });

  describe("createProduct", () => {
    it("should call prisma.product.create with the right data and return the product", async () => {
      const input = {
        licensePlate: "test123",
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
        buildQuality: BuildQuality.GOOD,
        fabricTier: FabricTier.TIER_1,
        brandTier: BrandTier.A,
        productState: ProductState.GRADED,
      };

      const createdProduct: Partial<Product> = {
        licensePlate: input.licensePlate,
        name: input.name,
      };

      prismaMock.product.create.mockResolvedValue(createdProduct);

      const result = await service.postProduct(input);

      expect(prismaMock.product.create).toHaveBeenCalledWith({
        data: { ...input },
      });

      expect(result).toEqual(createdProduct);
    });
  });

  describe("getProductById", () => {
    it("should call prisma.product.findUnique with the licensePlate and return the product", async () => {
      const id = "test123";

      const product: Partial<Product> = {
        licensePlate: id,
        name: "Existing Product",
      };

      prismaMock.product.findUnique.mockResolvedValue(product);

      const result = await service.getProductById(id);

      expect(prismaMock.product.findUnique).toHaveBeenCalledWith({
        where: { licensePlate: id },
      });

      expect(result).toEqual(product);
    });

    it("should return null if no product is found", async () => {
      const id = "does-not-exist";

      prismaMock.product.findUnique.mockResolvedValue(null);

      const result = await service.getProductById(id);

      expect(prismaMock.product.findUnique).toHaveBeenCalledWith({
        where: { licensePlate: id },
      });

      expect(result).toBeNull();
    });
  });
});
