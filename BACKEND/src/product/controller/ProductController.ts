import { Request, Response } from 'express'
import ProductModel from '../model/ProductModel'


export default class ProductController {
  constructor(private readonly productModel: ProductModel) {}

  public getProducts = (_req: Request, res: Response) => {
    const products = this.productModel.fetchProducts()
    console.log("getProducts", products)
    res.status(200).json(products)
  }

  public getProductImage = async (req: Request, res: Response) => {
    const id = req.params['id']
    console.log("getProductImage", id)
    res.status(200).sendFile(
      await this.productModel.getProductImage(id ?? '')
    )
  }

  public updateProduct = async (req: Request, res: Response) => {
    const product  = req.body
    await this.productModel.updateProduct(product) 
    res.status(200).json({message: 'Product updated successfully'})
  }

  public deleteProduct = (req: Request, res: Response) => {
    const id = req.params['id']
    this.productModel.deleteProduct(Number(id))
    console.log("Product deleted ->" + id )
    res.status(200).json({ message: 'Product deleted successfully' })
  }

  public postProduct = async (req: Request, res: Response) => {
    const product = req.body
    res.status(200).json(
      await this.productModel.registerProduct(product)
    )
  }
    // public getNext = (_req: Request, res: Response) => {
  //   const nextProd = this.productModel.next()
  //   // console.log("getNext", nextProd)
  //   res.status(200).json(nextProd)
  // }

  // public getPrev = (_req: Request, res: Response) => {
  //   const prevProd = this.productModel.fetchMovies()  //OJO AQUI, CAMBIARLO PORQUE ESTABA CON EL OTRO DE 
  //   // console.log("getPrev", prevProd)
  //   res.status(200).json(prevProd)
  // }
}
