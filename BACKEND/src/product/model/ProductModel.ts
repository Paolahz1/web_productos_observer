// import products_json from '../../database/products.json'
import Environment from '../shared/Environment'
import Product from '../types/Product'
import path from 'path'
import fs, { promises as fspr } from 'fs'

export default class ProductsModel {

  private data: Product[]

  constructor(){
    this.data = []
  }
  
  public init = async (): Promise<void> => {
    this.data = await this.getProductsFromFile()
  }

  public fetchProducts = (): Product[] => {
    const products = (this.data).map((product) => {
      return {
        id: product.id,
        title: product.title,
        amount: product.amount,
        price: product.price,
        description: product.description,
        favorite: product.favorite,
        discount: product.discount,
        discountPer: product.discountPer,
        discountUni: product.discountUni,
        imageDir: `${Environment.getDomain()}/api/v1.0/products/image/${product.id}`,
      }
    })
    return products    
  }

  public getProductImage = async (file: string): Promise<string> => {
    const absolutePath = path.join(__dirname, `../../database/assets/`)
    return absolutePath + file+'.jpg'
  }
  
  public registerProduct = async(product: Product): Promise<number> => {
    const lastIndex =  this.data.reduce((maxId, prod) => Math.max(maxId, prod.id), 0)
    
    if (lastIndex) {
      product.id = lastIndex + 1;
    }
    //aqui debería obtener la imagen como tal y meterla en la carpeta assets 
    product.imageDir = `${Environment.getDomain()}/api/v1.0/products/image/${product.id}`;
  
    this.data.push(product)
    this.changeFileJSON(this.data)
    return lastIndex + 1
  }

  public deleteProduct = async(productId: number): Promise<boolean> => {
    const index = this.data.findIndex((p) => p.id === productId)
    this.data.splice(index, 1)
    this.changeFileJSON(this.data)
    return true
  }

  public updateProduct = async(product: Product): Promise<void> => {
    
    const index = this.data.findIndex((p) => p.id === product.id)
    if (index === -1) {
      return 
    }

    this.data[index] = product
    this.changeFileJSON(this.data)
    return 
  }

  private changeFileJSON(data: Product[]): void {
    const filePath = path.resolve(__dirname, '../../database/products.json') ;
    try {
      const jsondata = JSON.stringify(data, null, 2);
      fs.writeFileSync(filePath, jsondata, 'utf8');

    } catch (error) {
      console.error('Error:', error);
    }
  }

  private async getProductsFromFile (): Promise<Product[]> {
    try {
      const route = path.resolve(__dirname, '../../database/products.json');
      const data = await fspr.readFile(route, 'utf-8');
      return JSON.parse(data) as Product[];
    }catch (error) {
      console.error('Error:', error);
      return [];
    }
  }


}
