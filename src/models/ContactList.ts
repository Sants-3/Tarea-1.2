import { Contact } from "./Contact";

// exportamos la clase ContactList
export class ContactList {

    constructor(private contactos: Contact[] = []) {}
    // metodo que devuelve el array completo de contactos
    public getContacts(): Contact[] {
        return this.contactos;
    }
    // metodo para generar Ids secuenciales + 1
    public generateId(): string {
        return (this.contactos.length + 1).toString();
    }
    // metodo que crea un nuevo contacto con un ID único, lo agrega a la lista y lo devuelve
    public addContact(nombre: string, email: string, telefono: string) {
        const nuevoContacto = new Contact(
            this.generateId(),
            nombre,
            email,
            telefono
        );
        this.contactos.push(nuevoContacto);
        return nuevoContacto;
    }
    // metodo que busca un contacto por su id y, si lo encuentra, lo elimina de la lista. devuelve un valor booleano
    public deleteContact(id: string): boolean {
        const indice = this.contactos.findIndex(contacto => contacto.id === id);
        if (indice !== -1) {
            this.contactos.splice(indice, 1);
            return true;
        }
        return false;
    }
}