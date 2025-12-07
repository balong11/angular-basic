import { Component, OnInit, } from '@angular/core';
import { ActivatedRoute, RouterOutlet,  } from '@angular/router';
import { Productitem } from '../shared/types/productitem';
import { BlogServices } from '../../services/BlogServices';


@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class DetailComponent implements OnInit {
  id = '';
  productItem: Productitem = {
    id: 0,
    image: '',
    name: '',
    price: 0,
    
  }
  

  constructor(private router: ActivatedRoute, private blogServices: BlogServices) {
    this.id = router.snapshot.params['id'];
  }
  ngOnInit(): void {
    this.blogServices.detailBlog(+this.id).subscribe(({ data }: any) => {
      this.productItem.id = data.id;
      this.productItem.image = 'assets/images/aa.jpg';
      this.productItem.name = data.title;
      this.productItem.price = data.body;
    });
  }
  
}
