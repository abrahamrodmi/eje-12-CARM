import { Component, OnInit } from '@angular/core';
import { ProductoModel } from '../../models/productos.model';
import { ProductoService } from '../../services/producto.service';
import { form } from '@angular/forms/signals';
import { FormsModule } from '@angular/forms';
import { categoria } from './enum';   


@Component({
  selector: 'app-productos',
  imports: [FormsModule, FormsModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos implements OnInit {

  productos: ProductoModel[] = [];
  categorias: string[] = [];

  producto: ProductoModel = {
    id: 0,
    nombre: '',
    precio: 0,
    categoria: categoria.FERRETERIA
  };

  enEdicion = false; // Para controlar si estamos editando o creando un nuevo producto

  constructor(private productoService: ProductoService) { }

  ngOnInit(): void {
    this.categorias = this.productoService.categorias;
    this.listarProductos();
  }

  listarProductos(): void {
    this.productos = this.productoService.findAll();
  }

  guardarProducto():void { 
    //Objeto nuevo
    //Directamente pasarle el parametro
    //Operador ...
    if (this.enEdicion) {
      // actualizar la producto existente
      this.productoService.update(this.producto);
      this.enEdicion = false;
      this.limpiar();
      this.listarProductos();
    } else {
      this.productoService.save(this.producto);
      this.limpiar();
      this.listarProductos();
    }
  }

  actualizarProducto(productoActualizar: ProductoModel){ {
    //mostrar datos en el formulario
    this.producto={...productoActualizar}
    this.enEdicion=true
  }}

  limpiar(){
    this.producto={  
      id:0,
      nombre:'',
      precio: 0,
      categoria: categoria.FERRETERIA}    
  }

  eliminarProducto(id: number){
    this.productoService.delete(id);
    this.listarProductos ();
  }
}
