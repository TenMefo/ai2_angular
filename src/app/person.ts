export interface Person {
  firstName: string;
  lastName: string;
  age: number | null;
  address: {
    city: string;
    street: string;
    postCode: string;
  };
}
