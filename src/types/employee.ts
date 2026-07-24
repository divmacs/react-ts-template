
export interface EmployeeData {
  id: number;
  name: string;
  username: string;
  email: string;
  website: string;
  company: {
    name: string;
  };
  phone: string;
  address: {
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
}


