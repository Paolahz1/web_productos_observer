import Environment from '../../shared/Environment.js'
import Product from '../types/ProductInterface.js'
import Subject from '../types/Subject.js'
import MoviesView from '../view/ProductsView.js'

export default class ProductsModel extends Subject<MoviesView> {
  private product: Product[]
  private data: Product[]
  private page: number

  constructor() {
    super()
    this.product = []
    this.data = []
    this.page = 1
  }

  public init = async (): Promise<void> => {
    this.product = await this.getProductsFromFile()
    this.data = this.product
    this.setProductsByPage(this.page)
  }

  public getProduct = (): Product[] => {
    return this.data
  }

  public getPage = (): number => {
    return this.page
  }

  public getTotalPages = (): number => {
    return this.product.length 
    
  }

  public getProductsFromFile = async (): Promise<Product[]> => {
    const response = await fetch(await Environment.getEndpointProducts())
    if (response.status !== 200) {
      return []
    }
    return await response.json()
  }
  

  public setProductsByPage = (page: number): void => {
    const start = (page - 1) 
    this.data = this.product.slice(start, start + 1)
    this.notifyAllObservers()
  }

  public nextPage = (): void => {
    if (this.page < this.product.length) {
      this.page++
      this.setProductsByPage(this.page)
    }
  }

  public previousPage = (): void => {
    if (this.page > 1) {
      this.page--
      this.setProductsByPage(this.page)
    }
  }

  public registerProduct = async (product: Product): Promise<void> => {
    fetch(await Environment.getEndpointRegisterProduct(),
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(product)
      })
      this.init()
      this.notifyAllObservers()
  }
  
  public deleteProduct = async (): Promise<void> => {
    const product = this.getProduct();
    const del  = product[0]?.id
    if (del) {
      fetch(await Environment.getEndpointDeleteProduct(del.toString()),
        {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json'
          }
    });
      this.init()
      this.notifyAllObservers()
    }
  }

  public updateProduct = async (product: Product): Promise<void> => {
  
    const response = await fetch(await Environment.getEndpointUpdateProduct(),
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(product)
      });
        this.init()
        this.notifyAllObservers()

        if(response.ok){
          const index = this.product.findIndex(p => p.id === product.id);
          if (index !== -1) {
            this.product[index] = product; // Actualiza el producto en la lista
            this.setProductsByPage(this.page);
          }
        }
  }

  public isLimit(): boolean {
    return this.page === this.getTotalPages()
  }
}
