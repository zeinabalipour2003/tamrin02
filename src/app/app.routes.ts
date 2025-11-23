import { Routes } from '@angular/router';
import { PublicTemplate } from './+pages/public/public-template/public-template';
import { Homepage } from './+pages/public/homepage/homepage';
import { Aboutepage } from './+pages/public/aboutepage/aboutepage';
import { Productspage } from './+pages/public/productspage/productspage';
import * as privatepage from './+pages/private/productspage/productspage';
import { Contactpage } from './+pages/public/contactpage/contactpage';
import { Loginpage } from './+pages/public/loginpage/loginpage';
import { PrivateTemplate } from './+pages/private/private-template/private-template';
import { Dashboardpage } from './+pages/private/dashboardpage/dashboardpage';
import { Userspage } from './+pages/private/userspage/userspage';
import { Orderspage } from './+pages/private/orderspage/orderspage';

export const routes: Routes = [
    {path: 'public',component:PublicTemplate,children:[
        {path:'home', component:Homepage},
        {path:'about', component:Aboutepage},
        {path:'products', component:Productspage},
        {path:'contact', component:Contactpage},
        {path:'login', component:Loginpage},
        {path:'',redirectTo:'home',pathMatch:'prefix'},
        {path:'**',redirectTo:'home'}
    ]},
    {path: 'private',component:PrivateTemplate,children:[
        {path:'dashboard',component:Dashboardpage},
        {path:'users', component:Userspage},
        {path:'products',component:privatepage.Productspage},
        {path:'orders', component:Orderspage},
        {path:'',redirectTo:'dashboard',pathMatch:'prefix'},
        {path:'**',redirectTo:'dashboard'}

]},
{path:'',redirectTo:'public',pathMatch:'full'},
{path:'**',redirectTo:'public'}
];
