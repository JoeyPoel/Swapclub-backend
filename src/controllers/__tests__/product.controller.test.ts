import { ProductController } from '../product.controller';
import { ProductService } from '../../services/product.service';
import { Request, Response } from 'express';
import { Category, Gender, Size, Condition } from '@prisma/client';

// Mock the ProductService
// D - Dependency Inversion Principle: ProductController depends on ProductService.
// We are injecting a mock of the service to test the controller in isolation.
jest.mock('../../services/product.service');

describe('ProductController', () => {
    let productController: ProductController;
    let mockProductService: jest.Mocked<ProductService>;
    let mockRequest: Partial<Request>;
    let mockResponse: Partial<Response>;
    let mockNext: jest.Mock;

    beforeEach(() => {
        // L - Liskov Substitution Principle: The mock service substitutes the real service.
        mockProductService = new ProductService({} as any) as jest.Mocked<ProductService>;
        productController = new ProductController(mockProductService);

        mockRequest = {
            query: {},
            params: {},
            body: {}
        };
        mockResponse = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        };
        mockNext = jest.fn();
    });

    // S - Single Responsibility Principle: Detailed tests for 'getAll' functionality
    describe('getAll', () => {
        it('should call service with query parameters and return items', async () => {
            const mockItems = [{ id: '1', name: 'Product 1' }];
            mockProductService.getAllProducts.mockResolvedValue(mockItems as any);
            mockRequest.query = {
                category: Category.CLOTHING,
                gender: Gender.FEMALE,
                size: Size.M,
                condition: Condition.NEW,
                pointsMin: '10',
                pointsMax: '100',
                keyword: 'test',
                brand: ['Brand1'] as any,
                subcategory: ['Sub1'] as any,
                color: ['Red'] as any
            };

            await productController.getAll(mockRequest as Request, mockResponse as Response);

            expect(mockProductService.getAllProducts).toHaveBeenCalledWith(
                Category.CLOTHING,
                Gender.FEMALE,
                Size.M,
                Condition.NEW,
                ['Brand1'],
                ['Sub1'],
                ['Red'],
                10,
                100,
                'test'
            );
            expect(mockResponse.status).toHaveBeenCalledWith(200);
            expect(mockResponse.json).toHaveBeenCalledWith(mockItems);
        });

        it('should handle errors and return 500', async () => {
            const error = new Error('Service error');
            mockProductService.getAllProducts.mockRejectedValue(error);
            const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => { });

            await productController.getAll(mockRequest as Request, mockResponse as Response);

            expect(mockResponse.status).toHaveBeenCalledWith(500);
            expect(mockResponse.json).toHaveBeenCalledWith({ message: "Internal server error" });
            consoleSpy.mockRestore();
        });
    });

    describe('getById', () => {
        it('should return product if found', async () => {
            const mockItem = { id: '1', name: 'Product 1' };
            mockProductService.getProductById.mockResolvedValue(mockItem as any);
            mockRequest.params = { id: '1' };

            await productController.getById(mockRequest as Request, mockResponse as Response);

            expect(mockProductService.getProductById).toHaveBeenCalledWith('1');
            expect(mockResponse.status).toHaveBeenCalledWith(200);
            expect(mockResponse.json).toHaveBeenCalledWith(mockItem);
        });

        it('should return 404 if product not found', async () => {
            mockProductService.getProductById.mockResolvedValue(null);
            mockRequest.params = { id: '1' };

            await productController.getById(mockRequest as Request, mockResponse as Response);

            expect(mockResponse.status).toHaveBeenCalledWith(404);
            expect(mockResponse.json).toHaveBeenCalledWith({ message: "Product not found" });
        });

        it('should handle errors and return 500', async () => {
            const error = new Error('Service error');
            mockProductService.getProductById.mockRejectedValue(error);
            const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => { });
            mockRequest.params = { id: '1' };

            await productController.getById(mockRequest as Request, mockResponse as Response);

            expect(mockResponse.status).toHaveBeenCalledWith(500);
            expect(mockResponse.json).toHaveBeenCalledWith({ message: "Internal server error" });
            consoleSpy.mockRestore();
        });
    });

    describe('postProduct', () => {
        it('should create product and return 201', async () => {
            const mockData = { name: 'New Product' };
            const mockCreatedProduct = { id: '1', ...mockData };
            mockProductService.postProduct.mockResolvedValue(mockCreatedProduct as any);
            mockRequest.body = mockData;

            await productController.postProduct(
                mockRequest as Request,
                mockResponse as Response,
                mockNext
            );

            expect(mockProductService.postProduct).toHaveBeenCalledWith(mockData);
            expect(mockResponse.status).toHaveBeenCalledWith(201);
            expect(mockResponse.json).toHaveBeenCalledWith(mockCreatedProduct);
        });

        it('should call next with error if creation fails', async () => {
            const error = new Error('Creation failed');
            mockProductService.postProduct.mockRejectedValue(error);
            mockRequest.body = { name: 'New Product' };

            await productController.postProduct(
                mockRequest as Request,
                mockResponse as Response,
                mockNext
            );

            expect(mockNext).toHaveBeenCalledWith(error);
        });
    });
});
