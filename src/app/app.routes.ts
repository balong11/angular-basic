import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { DetailComponent } from './detail/detail';
import { CreateComponent } from './create/create';

export const routes: Routes = [
    // { path: '', component: HomeComponent },
    // { path: 'detail/:id', component: DetailComponent},
    // {path: 'create', component: CreateComponent},
    {path: '',
        loadComponent: () => import('./home/home').then(m => m.HomeComponent)
    },
    {path: 'detail/:id',
        loadComponent: () => import('./detail/detail').then(m => m.DetailComponent)
    },
    {path: 'create',
        loadComponent: () => import('./create/create').then(m => m.CreateComponent)
    },

];

