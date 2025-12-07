import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ReponseData } from "../app/shared/types/reponseData";
import { BlogItem, Productitem } from "../app/shared/types/productitem";

@Injectable({
  providedIn: 'root'
})
export class BlogServices {
  constructor(private http: HttpClient) {}
  getBlogs(): Observable<ReponseData<Productitem[]>> {
    return this.http.get<any>('https://ninedev-api.vercel.app/blogs');
  }
  detailBlog(id: number): Observable<ReponseData<Productitem>> {
    return this.http.get<any>(`https://ninedev-api.vercel.app/blogs/${id}`);
  }

  postBlog(blogItem: BlogItem): Observable<ReponseData<Productitem>> {
    return this.http.post<any>('https://ninedev-api.vercel.app/blogs', blogItem);
  }
    
  deleteBlog(id: number): Observable<ReponseData<number>> {
    return this.http.delete<any>(`https://ninedev-api.vercel.app/blogs/${id}`);
  } 
}