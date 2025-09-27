import { Router } from "express";
import ProductController from "../controller/ProductController";

export default class ProductView {
    router: Router

    constructor (
        private readonly productController: ProductController
    ){
        this.router = Router()
        this.routes()
    }

    public routes = (): void => {
        this.router.get(
            '/',
            this.productController.getProducts.bind(this.productController)
        )
    
        this.router.get(
            '/image/:id',
            this.productController.getProductImage.bind(this.productController)
        )

        this.router.put(
            '/update',
            this.productController.updateProduct.bind(this.productController)
        )

        this.router.delete(
            '/delete/:id',
            this.productController.deleteProduct.bind(this.productController)
        )

        this.router.post(
            '/register',
            this.productController.postProduct.bind(this.productController)
        )
        
    }

}