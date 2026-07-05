declare module '../firebase-config' {
  export const submissionsCollection: any;
  export function addDoc(collectionRef: any, data: Record<string, unknown>): Promise<any>;
  export function getDocs(queryRef: any): Promise<any>;
  export function query(collectionRef: any, ...args: any[]): any;
  export function orderBy(field: string, direction?: string): any;
}
