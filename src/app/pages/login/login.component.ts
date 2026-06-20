import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent implements OnInit {
  loginObj: any = {
    password: '',
    username: '',
  };
  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {}
  onLogin() {
    this.http
      .post('https://api.freeapi.app/api/v1/users/login', this.loginObj)
      .subscribe({
        next: (res: any) => {
          if (res.success) {
            //    alert('Success');
            localStorage.setItem('loginToken', res.data.accessToken);
            debugger;
            this.router.navigateByUrl('/dashboard');
          } else {
            console.log('wrong validation message', res.message);
          }
        },
        error: (err: any) => {
          console.error('HTTP Error:', err);
          alert('Login failed: ' + err.statusText);
        },
      });
  }
}
