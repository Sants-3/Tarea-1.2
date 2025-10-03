import { ContactList } from "../models/ContactList";
import { ContactView } from "../views/ContactView";

// exportamos la clase ContactController
export class ContactController {
    private contactView: ContactView;
    private contactList: ContactList;
    // el contructor recibe instancias de ContactList(modelo) y ContactView(vista)
    constructor() {
        this.contactView = new ContactView();
        this.contactList = new ContactList();
    }
    // metodo add
    public add(nombre: string, email: string, telefono: string): void {
        this.contactList.addContact(nombre, email, telefono);
        this.contactView.displayMessage("Se agregó el contacto exitosamente.");
    }
    // metodo remove
    public remove(id: string): void {
        const eliminado = this.contactList.deleteContact(id);
        if (eliminado) {
            this.contactView.displayMessage("El contacto fue eliminado con éxito.");
        } else {
            this.contactView.displayMessage("No se encontró el contacto, verifique los datos ingresados e intente nuevamente.");
        }
    }
    // metodo showContacts
    public showContacts(): void {
        this.contactView.displayContacts(this.contactList.getContacts());
    }
}