export interface School {
  id: number;
  name: string;
  city: string;
  state: string;
  board: "CBSE" | "ICSE" | "IB" | "State Board";
  rating: number;
  fees: number;
  classes: string;
  image: string;
  website: string;
  description: string;
  established: number;
  students: number;
  qrLink: string;
}