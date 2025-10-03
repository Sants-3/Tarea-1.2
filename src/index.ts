// importamos las clases del modelo, vista y controlador
import { Contact } from './models/Contact';
import { ContactList } from './models/ContactList';
import { ContactController } from './controllers/ContactController';
import { ContactView } from './views/ContactView';

// Instancias de los 3 componentes principales
const listaDeContactos = new ContactList();
const vistaDeContactos = new ContactView();
const controladorDeContactos = new ContactController();

// Mostrar la lista inicial (vacía)
controladorDeContactos.showContacts();

// Agregar dos (2) nuevos contactos
controladorDeContactos.add("Carlos Martin", "carlos.martin@email.com", "1514131211");
controladorDeContactos.add("Pedro Sanchez", "pedro.sanchez@email.com", "1009080706");

// Mostrar la lista actualizada
controladorDeContactos.showContacts();

//  Eliminar uno de los contactos previamente agregados utilizando su ID
controladorDeContactos.remove("1");

// Intentar eliminar un contacto con un ID que no exista
controladorDeContactos.remove("5");

// Mostrar la lista final de contactos
controladorDeContactos.showContacts();