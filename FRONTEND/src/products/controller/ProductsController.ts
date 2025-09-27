import ProductsModel from "../model/ProductsModel.js"
import ProductsView from "../view/ProductsView.js"


export default class ProductsController {
  private model: ProductsModel
  private view: ProductsView

  constructor(model: ProductsModel, view: ProductsView) {
    this.model = model
    this.view = view
  }

  public init(): void {
    this.model.init()
    this.view.init()
  }

}