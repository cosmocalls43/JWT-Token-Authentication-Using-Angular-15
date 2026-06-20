import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent implements OnInit {
  users: any;
  constructor(private http: HttpClient) {
    this.loadUsers();
  }
  loadUsers() {
    debugger;
    this.http
      .get('https://api.freeapi.app/api/v1/users/current-user')
      .subscribe((res: any) => {
        debugger;
        this.users = res.data;
      });
  }
  ngOnInit() {
    //  this.loadUsers();
  }
}
