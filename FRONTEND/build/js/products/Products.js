import MoviesController from './controller/ProductsController.js';
import MoviesModel from './model/ProductsModel.js';
import MoviesView from './view/ProductsView.js';
export default class Products {
    static create() {
        const model = new MoviesModel();
        const view = new MoviesView(model);
        const controller = new MoviesController(model, view);
        return controller;
    }
}
