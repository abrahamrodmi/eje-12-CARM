import { Injectable } from '@angular/core';
import { ProductoModel } from '../models/productos.model';
import { categoria } from '../components/productos/enum';


@Injectable({
  providedIn: 'root',
})
export class ProductoService {

  productos: ProductoModel[] = [];
  idContador: number = 0; // Para asignar IDs únicos a los productos
  categorias = Object.values(categoria); 
  // ['Electrónica', 'Ferretería', 'Hogar']
  
  categoriaSeleccionada: string = '';


  constructor() {
    //inicializar con algunas productos de ejemplo
    this.productos = [
      { id: 1, nombre: 'Tornillo 3/8"', precio: 45, categoria: categoria.FERRETERIA },
      { id: 2, nombre: 'Pinzas electricista', precio: 550, categoria: categoria.FERRETERIA },
      { id: 3, nombre: 'Martillo Trupper', precio: 650, categoria: categoria.FERRETERIA },
      { id: 4, nombre: 'Clavos 2"', precio: 35, categoria: categoria.FERRETERIA },
    ];
    this.idContador = this.productos.length + 1; // Iniciar el contador de ID
  }

  save(producto: ProductoModel): void {
    if(producto.nombre.length < 3 || producto.precio <= 0) {
      alert('Por favor, complete todos los campos correctamente.');
      return;
    }else {
      producto.id = this.idContador++;
      this.productos.push(producto);
    }
  }

  findbyId(id: number): ProductoModel | undefined {
    return this.productos.find(p => p.id === id);
  }
  findAll(): ProductoModel[] {
    return this.productos;
  }


  update(updatedProducto: ProductoModel) {
    const index = this.productos.findIndex((producto) => producto.id === updatedProducto.id);
    if (index === -1) {
      return;
    }
    this.productos[index] = { ...this.productos[index], ...updatedProducto };
  }

    delete(id: number) {
        const producto = this.findbyId(id);
        const confirmado = confirm(`¿Está seguro de eliminar ${producto?.nombre}?`);
        if (confirmado) {
             this.productos = this.productos.filter((producto) => producto.id !== id);
        }
       
    }
    
  }