import MoviesModel from '../model/ProductsModel.js'
import Product from '../types/ProductInterface.js'
import Observer from '../types/Observer.js'
import ProductsModel from '../model/ProductsModel.js'


export default class ProductsView extends Observer<MoviesModel> {
  
  constructor(subject: ProductsModel) {
    super(subject);
  }

  public init(): void {
    this.listeners();
    this.modalListener();
  }

  public override update(): void {
    this.render();
  }

  public async render(): Promise<void> {
    this.renderProducts((this.subject as ProductsModel).getProduct());
  }

  private renderProducts = ( products: Product[] ) => {

    const idField = document.getElementById("id") as HTMLInputElement;
    const titleField = document.getElementById("title") as HTMLInputElement;
    const amountField = document.getElementById("amount") as HTMLInputElement;
    const priceField = document.getElementById("price") as HTMLInputElement;
    const discount = document.getElementById("discount") as HTMLSelectElement;
    const discountPerField = document.getElementById("discountper") as HTMLInputElement ;
    const discountUniField = document.getElementById("discountuni") as HTMLInputElement;
    const proImg = document.getElementById("proImg") as HTMLImageElement;
    const descriptionField = document.getElementById("description") as HTMLTextAreaElement;

    if(products.length > 0 ) {

      idField.value = products[0]?.id.toString() ?? ""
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
      } else {
        // Si no hay descuento, hacer los campos de descuento no editables
        discountPerField.readOnly = true;
        discountUniField.readOnly = true;

        discountPerField.value = "";
        discountUniField.value = "";
    }

    }
  }    

  private listeners = () => {

    // Debo cambiar esto  y dejarlo en la clase 

    const next = document.querySelector(`#next`) as HTMLButtonElement
    const prev = document.querySelector(`#prev`) as HTMLButtonElement
    const del = document.querySelector(`#del`) as HTMLButtonElement
    const buttonCreate = document.querySelector(`#create`) as HTMLButtonElement
    const sendNew = document.querySelector(`#save`) as HTMLButtonElement
    const update = document.querySelector(`#update`) as HTMLButtonElement
    const discount = document.getElementById("discount") as HTMLSelectElement;

    next.addEventListener(`click`,()=>{
      (this.subject as ProductsModel).nextPage()
      sendNew.classList.add('visually-hidden')
    })

    prev.addEventListener(`click`,()=>{
      (this.subject as ProductsModel).previousPage()
      sendNew.classList.add('visually-hidden')
    })

    del.addEventListener(`click`,()=>{
      (this.subject as ProductsModel).deleteProduct()
    })
    
    buttonCreate.addEventListener(`click`, () => {
      sendNew.classList.remove('visually-hidden')
      this.emptySpaces();
    })

    sendNew.addEventListener(`click`, () => {
      const product = this.getProductFull();
      (this.subject as ProductsModel).registerProduct(product);
      sendNew.classList.add('visually-hidden')
    });

    update.addEventListener(`click`,()=>{
      const product = this.getProductFull();
      (this.subject as ProductsModel).updateProduct(product);
    })

    discount.addEventListener(`click`,()=>{

      const discountPerField = document.getElementById("discountper") as HTMLInputElement;
      const discountUniField = document.getElementById("discountuni") as HTMLInputElement;
      if (discount.value === "true") {
        discountPerField.readOnly = false;
        discountUniField.readOnly = false;
      } else {
        discountPerField.readOnly = true;
        discountUniField.readOnly = true;
      }
    })
  }

  private getProductFull = (): Product => {
    const idField = document.getElementById("id") as HTMLInputElement;
    const titleField = document.getElementById("title") as HTMLInputElement;
    const amountField = document.getElementById("amount") as HTMLInputElement;
    const priceField = document.getElementById("price") as HTMLInputElement;
    const descriptionField = document.getElementById("description") as HTMLTextAreaElement;
    const discountPerField = document.getElementById("discountper") as HTMLInputElement;
    const discountUniField = document.getElementById("discountuni") as HTMLInputElement;
    const proImg = document.getElementById("proImg") as HTMLImageElement;
    
    return {
      id: parseInt(idField.value),
      title: titleField.value,
      amount: amountField.value,
      price: parseFloat(priceField.value),
      description: descriptionField.value,
      discountPer: parseFloat(discountPerField.value),
      discountUni: discountUniField.value,
      imageDir: proImg.src,
      favorite: (this.subject as ProductsModel).getProduct()[0]?.favorite ?? false,
      discount: (this.subject as ProductsModel).getProduct()[0]?.discount ?? false
    };
  };

  private emptySpaces = ()=>{
    const idField = document.getElementById("id") as HTMLInputElement;
    const titleField = document.getElementById("title") as HTMLInputElement;
    const amountField = document.getElementById("amount") as HTMLInputElement;
    const priceField = document.getElementById("price") as HTMLInputElement;
    const descriptionField = document.getElementById("description") as HTMLTextAreaElement
    const discountPerField = document.getElementById("discountper") as HTMLInputElement;
    const discountUniField = document.getElementById("discountuni") as HTMLInputElement;
    const proImg = document.getElementById("proImg") as HTMLImageElement;
    
    idField.value = ""
    idField.readOnly = true
    titleField.value = ""
    amountField.value = ""
    priceField.value = ""
    descriptionField.value = ""
    discountPerField.value = ""
    discountUniField.value = ""
    proImg.src = ""
  }

  // <--- Modal Component ----->

  private modalListener = () => {
    const closeModalBtn = document.querySelector(".btn-close") as HTMLElement;
    const closeButton = document.querySelector(".btn.btn-secondary") as HTMLElement;

    closeModalBtn.addEventListener("click", this.closeModal);
    closeButton.addEventListener("click", this.closeModal);

      // Ejemplo: Mostrando el modal cuando no hay más registros
      document.getElementById("next")?.addEventListener("click", () => {
        if((this.subject as ProductsModel).isLimit()){
          this.renderModal();
        }
      });
  }

  private renderModal = () => {
    const modal = document.getElementById("modal") as HTMLElement;
    modal.style.display = "block";
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
  }

  private closeModal = () => {
    const modal = document.getElementById("modal") as HTMLElement;
    modal.style.display = "none";
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
  }

}
