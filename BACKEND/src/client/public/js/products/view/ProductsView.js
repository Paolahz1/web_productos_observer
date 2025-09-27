import Observer from '../types/Observer.js';
export default class ProductsView extends Observer {
    constructor(subject) {
        super(subject);
    }
    init() {
        this.listeners();
        this.modalListener();
    }
    update() {
        this.render();
    }
    async render() {
        this.renderProducts(this.subject.getProduct());
    }
    renderProducts = (products) => {
        const idField = document.getElementById("id");
        const titleField = document.getElementById("title");
        const amountField = document.getElementById("amount");
        const priceField = document.getElementById("price");
        const discount = document.getElementById("discount");
        const discountPerField = document.getElementById("discountper");
        const discountUniField = document.getElementById("discountuni");
        const proImg = document.getElementById("proImg");
        const descriptionField = document.getElementById("description");
        if (products.length > 0) {
            idField.value = products[0]?.id.toString() ?? "";
            titleField.value = products[0]?.title ?? "";
            amountField.value = products[0]?.amount ?? "";
            priceField.value = products[0]?.price.toString() ?? "";
            discount.value = products[0]?.discount ?? false ? "true" : "false";
            descriptionField.value = products[0]?.description ?? "";
            proImg.src = products[0]?.imageDir ?? "";
            if (discount.value === "true") {
                discountPerField.readOnly = false;
                discountUniField.readOnly = false;
                discountPerField.value = products[0]?.discountPer.toString() ?? "";
                discountUniField.value = products[0]?.discountUni ?? "";
            }
            else {
                // Si no hay descuento, hacer los campos de descuento no editables
                discountPerField.readOnly = true;
                discountUniField.readOnly = true;
                discountPerField.value = "";
                discountUniField.value = "";
            }
        }
    };
    listeners = () => {
        // Debo cambiar esto  y dejarlo en la clase 
        const next = document.querySelector(`#next`);
        const prev = document.querySelector(`#prev`);
        const del = document.querySelector(`#del`);
        const buttonCreate = document.querySelector(`#create`);
        const sendNew = document.querySelector(`#save`);
        const update = document.querySelector(`#update`);
        const discount = document.getElementById("discount");
        next.addEventListener(`click`, () => {
            this.subject.nextPage();
            sendNew.classList.add('visually-hidden');
        });
        prev.addEventListener(`click`, () => {
            this.subject.previousPage();
            sendNew.classList.add('visually-hidden');
        });
        del.addEventListener(`click`, () => {
            this.subject.deleteProduct();
        });
        buttonCreate.addEventListener(`click`, () => {
            sendNew.classList.remove('visually-hidden');
            this.emptySpaces();
        });
        sendNew.addEventListener(`click`, () => {
            const product = this.getProductFull();
            this.subject.registerProduct(product);
            sendNew.classList.add('visually-hidden');
        });
        update.addEventListener(`click`, () => {
            const product = this.getProductFull();
            this.subject.updateProduct(product);
        });
        discount.addEventListener(`click`, () => {
            const discountPerField = document.getElementById("discountper");
            const discountUniField = document.getElementById("discountuni");
            if (discount.value === "true") {
                discountPerField.readOnly = false;
                discountUniField.readOnly = false;
            }
            else {
                discountPerField.readOnly = true;
                discountUniField.readOnly = true;
            }
        });
    };
    getProductFull = () => {
        const idField = document.getElementById("id");
        const titleField = document.getElementById("title");
        const amountField = document.getElementById("amount");
        const priceField = document.getElementById("price");
        const descriptionField = document.getElementById("description");
        const discountPerField = document.getElementById("discountper");
        const discountUniField = document.getElementById("discountuni");
        const proImg = document.getElementById("proImg");
        return {
            id: parseInt(idField.value),
            title: titleField.value,
            amount: amountField.value,
            price: parseFloat(priceField.value),
            description: descriptionField.value,
            discountPer: parseFloat(discountPerField.value),
            discountUni: discountUniField.value,
            imageDir: proImg.src,
            favorite: this.subject.getProduct()[0]?.favorite ?? false,
            discount: this.subject.getProduct()[0]?.discount ?? false
        };
    };
    emptySpaces = () => {
        const idField = document.getElementById("id");
        const titleField = document.getElementById("title");
        const amountField = document.getElementById("amount");
        const priceField = document.getElementById("price");
        const descriptionField = document.getElementById("description");
        const discountPerField = document.getElementById("discountper");
        const discountUniField = document.getElementById("discountuni");
        const proImg = document.getElementById("proImg");
        idField.value = "";
        idField.readOnly = true;
        titleField.value = "";
        amountField.value = "";
        priceField.value = "";
        descriptionField.value = "";
        discountPerField.value = "";
        discountUniField.value = "";
        proImg.src = "";
    };
    // <--- Modal Component ----->
    modalListener = () => {
        const closeModalBtn = document.querySelector(".btn-close");
        const closeButton = document.querySelector(".btn-secondary");
        closeModalBtn.addEventListener("click", this.closeModal);
        closeButton.addEventListener("click", this.closeModal);
        // Ejemplo: Mostrando el modal cuando no hay más registros
        document.getElementById("next")?.addEventListener("click", () => {
            if (this.subject.isLimit()) {
                this.renderModal();
            }
        });
    };
    renderModal = () => {
        const modal = document.getElementById("modal");
        modal.style.display = "block";
        modal.classList.add("show");
        modal.setAttribute("aria-hidden", "false");
    };
    closeModal = () => {
        const modal = document.getElementById("modal");
        modal.style.display = "none";
        modal.classList.remove("show");
        modal.setAttribute("aria-hidden", "true");
    };
}
