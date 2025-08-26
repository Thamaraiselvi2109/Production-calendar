export type Status = "COMPLETED" | "IN_PROGRESS" | "CANCELLED" | "PLANNED";

export interface Order {
  id: string;    
  shortCode: string;     
  color: string;         
  status: Status;
  start: string;       
  end: string;        
  area: "A1"|"A2"|"A3"|"A4"|"B1"|"B2"; 
  assigneeId: string;
  progress: number;   
}

export interface Assignee {
  id: string;
  name: string;
}
