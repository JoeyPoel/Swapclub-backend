import { NextFunction, Request, Response } from "express";
import { ProductService } from "../services/product.service";
import { Condition, Category, Gender, Size, Brand, SubCategory, Color, Status} from "@prisma/client";

export class ProductController {
  private productService: ProductService;

  constructor(productService: ProductService) {
    this.productService = productService;
  }

  public getAll = async (req: Request, res: Response): Promise<void> => {
    try {
      const category: Category = req.query.category as Category;
      const gender: Gender = req.query.gender as Gender;
      const size: Size = req.query.size as Size;
      const condition: Condition = req.query.condition as Condition;
      const pointsMin: number | undefined = req.query.pointsMin ? Number(req.query.pointsMin) : undefined;
      const pointsMax: number | undefined = req.query.pointsMax ? Number(req.query.pointsMax) : undefined;
      const keyword: string = req.query.keyword as string;
      const brand: Brand[] = req.query.brand as Brand[];
      const subcategory: SubCategory[] = req.query.subcategory as SubCategory[];
      const color: Color[] = req.query.color as Color[];
      const sortBy: string | undefined = req.query.sortBy as string;
      const sortOrder: 'asc' | 'desc' | undefined = (req.query.sortOrder === 'asc' || req.query.sortOrder === 'desc')
        ? req.query.sortOrder
        : undefined;

      const items = await this.productService.getAllProducts(category, gender, size, condition, brand, subcategory, color, pointsMin, pointsMax, keyword, sortBy, sortOrder);
      res.status(200).json(items);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  }

  public getById = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const item = await this.productService.getProductById(id);
      if (!item) {
        res.status(404).json({ message: "Product not found" });
        return;
      }
      res.status(200).json(item);
    } catch (error) {
      console.error("Error fetching product:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  }

  public getProductCount = async (req: Request, res: Response) => {
    try {
      const count = await this.productService.getProductCount();  
      return res.status(200).json({ count });  
    } catch (error) {
      console.error("Error fetching product count:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
}

  /**
   * Create a product
   * @author Joris Mioulet
   * @param req 
   * @param res 
   * @param next
   * @returns 
   */
  public postProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = req.body;
      //call the db to post the product from the request body
      const product = await this.productService.postProduct(data);

      return res.status(201).json(product);

    } catch (error: any) {
      next(error);
    }
  };


  /**
   * @author Juup Straathof
   * @param req 
   * @param res 
   */
  public publishProduct = async (req: Request, res: Response): Promise<void> => {
    try {
      const productData = req.body;
      const newProduct = await this.productService.publishProduct(productData);
      res.status(201).json(newProduct);
    } catch (error) {
      console.error("Error publishing product:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  }
    public getProductsByWalletNumber = async (req: Request, res: Response): Promise<void> => {
        try {
          const { walletNumber, status } = req.query as { walletNumber: string; status?: Status };
          const products = await this.productService.getProductsByWalletNumber(walletNumber, status);
          res.status(200).json(products);
        } catch (error) {
            console.error("Error fetching products by wallet number:", error);
            res.status(500).json({ message: "Internal server error" });
        }
    }
    public getProductCountByWalletNumber = async (req: Request, res: Response): Promise<void> => {
        try {
            const { walletNumber, status } = req.query as { walletNumber: string; status?: Status };
            const count = await this.productService.getProductCountByWalletNumber(walletNumber, status);
            res.status(200).json(count); 
        } catch (error) {
            console.error("Error fetching product count by wallet number:", error);
            res.status(500).json({ message: "Internal server error" });
        }
    }
}
