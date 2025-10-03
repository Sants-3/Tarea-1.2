import { Contact } from "../models/Contact";
// exportamos la clase ContactView
export class ContactView {
    constructor() {}
    //  metodo que recibe un array de contactos y los muestra en la consola
    public displayContacts(contactos: Contact[]): void {
        if (contactos.length === 0) {
            console.log("La lista de contactos está vacía.");
            return;
        } else {
            contactos.forEach(contacto => {
                console.log(
                    `ID: ${contacto.id}, 
                    Nombre: ${contacto.nombre}, 
                    Email: ${contacto.email}, 
                    Teléfono: ${contacto.telefono}`);
            });
        }
    }
    // metodo para mostrar mensajes en la consola
    public displayMessage(message: string): void {
        console.log(message);
    }
}