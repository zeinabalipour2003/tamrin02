import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-loginpage',
  imports: [FormsModule],
  templateUrl:'./loginpage.html',
  styleUrl:'./loginpage.scss',
})
export class Loginpage {
  username:string='';
  password:string='';
  remember:boolean=false;
  message:string=' ';
  router=inject(Router);
  test(){
    if (this.username=='zeinab' && this.password=='8282') {
      this.router.navigateByUrl('/private/dashboard')
    }else {
    this.message='نام کاربری یا رمز عبور اشتباه است';      
    }
  }
}
