import { categoria } from "../components/productos/enum";
export interface ProductoModel {
    id: number;
    nombre: string;
    precio: number;
    categoria: categoria;
}