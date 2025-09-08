import { Routes } from '@angular/router';
import { ViewProductComponent } from './view-product/view-product.component';
import { AddProductComponent } from './add-product/add-product.component';
import { EditProductComponent } from './edit-product/edit-product.component';

export const routes: Routes = [
    {path:'',redirectTo:'view',pathMatch:'full'},
    {path:'view',component:ViewProductComponent},
    {path:'add',component:AddProductComponent},
    {path:'edit/:id',component:EditProductComponent},
];
