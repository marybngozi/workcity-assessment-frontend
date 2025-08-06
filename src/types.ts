export interface Client {
  _id: string;
  name: string;
  contactEmail: string;
  contactPerson: string;
}

export interface Project {
  _id: string;
  name: string;
  status: string;
  client: Client; // This will be the client's name or ID
}
