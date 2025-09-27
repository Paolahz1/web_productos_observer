import ProductController from "./controller/ProductController"
import ProductModel from "./model/ProductModel"
import ProductView from "./view/ProductView"

export default class Products {
  public static readonly createView = (): ProductView => {
    const model = new ProductModel()
    model.init()
    const controller = new ProductController(model)
    return new ProductView(controller)  
  }
}
