import Products from '../../products/Products.js';
export default class IndexController {
    indexModel;
    indexView;
    products;
    constructor(indexModel, indexView) {
        this.indexModel = indexModel;
        this.indexView = indexView;
        this.products = Products.create();
    }
    init = async () => {
        this.indexModel.init();
        this.loadMain(this.indexView.getPageFromMeta());
    };
    loadMain = async (component) => {
        this.indexView.renderMain(component ?? 'products');
        switch (component) {
            case 'products':
                this.loadProducts();
                break;
            default:
                this.loadProducts();
        }
    };
    loadProducts = async () => {
        this.products.init();
    };
}
