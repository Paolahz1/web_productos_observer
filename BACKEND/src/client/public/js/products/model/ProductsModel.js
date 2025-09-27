import Environment from '../../shared/Environment.js';
import Subject from '../types/Subject.js';
export default class ProductsModel extends Subject {
    product;
    data;
    page;
    constructor() {
        super();
        this.product = [];
        this.data = [];
        this.page = 1;
    }
    init = async () => {
        this.product = await this.getProductsFromFile();
        this.data = this.product;
        this.setProductsByPage(this.page);
    };
    getProduct = () => {
        return this.data;
    };
    getPage = () => {
        return this.page;
    };
    getTotalPages = () => {
        return this.product.length;
    };
    getProductsFromFile = async () => {
        const response = await fetch(await Environment.getEndpointProducts());
        if (response.status !== 200) {
            return [];
        }
        return await response.json();
    };
    setProductsByPage = (page) => {
        const start = (page - 1);
        this.data = this.product.slice(start, start + 1);
        this.notifyAllObservers();
    };
    nextPage = () => {
        if (this.page < this.product.length) {
            this.page++;
            this.setProductsByPage(this.page);
        }
    };
    previousPage = () => {
        if (this.page > 1) {
            this.page--;
            this.setProductsByPage(this.page);
        }
    };
    registerProduct = async (product) => {
        fetch(await Environment.getEndpointRegisterProduct(), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(product)
        });
        this.init();
        this.notifyAllObservers();
    };
    deleteProduct = async () => {
        const product = this.getProduct();
        const del = product[0]?.id;
        if (del) {
            fetch(await Environment.getEndpointDeleteProduct(del.toString()), {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            this.init();
            this.notifyAllObservers();
        }
    };
    updateProduct = async (product) => {
        const response = await fetch(await Environment.getEndpointUpdateProduct(), {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(product)
        });
        this.init();
        this.notifyAllObservers();
        if (response.ok) {
            const index = this.product.findIndex(p => p.id === product.id);
            if (index !== -1) {
                this.product[index] = product; // Actualiza el producto en la lista
                this.setProductsByPage(this.page);
            }
        }
    };
    isLimit() {
        return this.page === this.getTotalPages();
    }
}
