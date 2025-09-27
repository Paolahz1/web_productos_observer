
import ProductsController from '../../products/controller/ProductsController.js'
import Products from '../../products/Products.js'
import IndexModel from '../model/IndexModel.js'
import IndexView from '../view/IndexView.js'

export default class IndexController {
  private readonly products: ProductsController

  constructor(
    private readonly indexModel: IndexModel,
    private readonly indexView: IndexView,
  ) {
    this.products = Products.create()
  }

  public init = async (): Promise<void> => {
    this.indexModel.init()
    this.loadMain(this.indexView.getPageFromMeta())
  }

  public loadMain = async (component: string): Promise<void> => {
    this.indexView.renderMain(component ?? 'products')
    switch (component) {
      case 'products':
        this.loadProducts()
        break
      default: 
        this.loadProducts()
    }
  }

  public loadProducts = async (): Promise<void> => {
    this.products.init()
  }
}   
