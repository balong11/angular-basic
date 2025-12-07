export type ReponseData<D> = {
  data: D[] | D;
  message: string;
  status: number;
}