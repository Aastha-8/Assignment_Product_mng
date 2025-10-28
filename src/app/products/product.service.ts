import { Injectable } from "@angular/core";
import { Product } from "./product.model";
import { BehaviorSubject, Observable } from "rxjs";
@Injectable({
    providedIn: 'root'
})
export class ProductService{
    private initialProducts: Product[] = [{
        id: 1, name: 'Laptop', price: 100000, description: "a portable personal computer that is powered by a rechargeable battery"
    },
    { id: 2, name: 'Keyboard', price: 2000, description: "wireless bluetooth device"},
];

    private products$ = new BehaviorSubject<Product[]>(this.initialProducts);
    // private currentId = this.initialProducts.length + 1;
    constructor(){}
    getProducts(): Observable<Product[]>{
        return this.products$.asObservable();
    }
    addProducts(product: Product){
        const current= this.products$.value;
        const newProduct = {...product, id: current.length + 1};
        this.products$.next([...current, newProduct]);
    }
    updateProducts(updated: Product){
        const newList = 
        this.products$.value.map(p => p.id === updated.id ? updated : p);
        this.products$.next(newList);
    }
    deleteProduct(id: number){
        const filtered =
        this.products$.value.filter(p => p.id !== id);
        this.products$.next(filtered);
    }
}