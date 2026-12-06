export interface UserPayload {
  name: string; email: string; password: string; title: string;
  birth_date: string; birth_month: string; birth_year: string;
  firstname: string; lastname: string; company: string;
  address1: string; address2: string; country: string;
  zipcode: string; state: string; city: string; mobile_number: string;
}

export function newUser(): UserPayload {
  const id = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
  return {
    name: `qa_${id}`,
    email: `qa_${id}@example.com`,
    password: 'Test@1234',
    title: 'Mr',
    birth_date: '10', birth_month: 'May', birth_year: '1995',
    firstname: 'Udayraj', lastname: 'Sawant', company: 'QA Labs',
    address1: 'Baner Road', address2: 'Near Park', country: 'India',
    zipcode: '411045', state: 'Maharashtra', city: 'Pune',
    mobile_number: '9876543210',
  };
}