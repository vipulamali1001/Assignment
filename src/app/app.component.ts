import { Component, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
  role: string;
}

const ELEMENT_DATA: PeriodicElement[] = [
  {position: 1, name: 'Hydrogen', weight: 1.0079, symbol: 'H',role: 'Admin'},
  {position: 2, name: 'Helium', weight: 4.0026, symbol: 'He',role: 'Admin'},
  {position: 3, name: 'Lithium', weight: 6.941, symbol: 'Li',role: 'User'},
  {position: 4, name: 'Beryllium', weight: 9.0122, symbol: 'Be',role: 'User'},
  {position: 5, name: 'Boron', weight: 10.811, symbol: 'B',role: 'User'},
  {position: 6, name: 'Carbon', weight: 12.0107, symbol: 'C',role: 'Admin'},
  {position: 7, name: 'Nitrogen', weight: 14.0067, symbol: 'N',role: 'User'},
  {position: 8, name: 'Oxygen', weight: 15.9994, symbol: 'O',role: 'User'},
  {position: 9, name: 'Fluorine', weight: 18.9984, symbol: 'F',role: 'Admin'},
  {position: 10, name: 'Neon', weight: 20.1797, symbol: 'Ne',role: 'User'},
  {position: 11, name: 'Sodium', weight: 22.9897, symbol: 'Na',role: 'Admin'},
  {position: 12, name: 'Magnesium', weight: 24.305, symbol: 'Mg',role: 'User'},
  {position: 13, name: 'Aluminum', weight: 26.9815, symbol: 'Al',role: 'Admin'},
  {position: 14, name: 'Silicon', weight: 28.0855, symbol: 'Si',role: 'User'},
  {position: 15, name: 'Phosphorus', weight: 30.9738, symbol: 'P',role: 'User'},
  {position: 16, name: 'Sulfur', weight: 32.065, symbol: 'S',role: 'User'},
  {position: 17, name: 'Chlorine', weight: 35.453, symbol: 'Cl',role: 'Admin'},
  {position: 18, name: 'Argon', weight: 39.948, symbol: 'Ar',role: 'User'},
  {position: 19, name: 'Potassium', weight: 39.0983, symbol: 'K',role: 'User'},
  {position: 20, name: 'Calcium', weight: 40.078, symbol: 'Ca',role: 'User'},
];

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
 displayedColumns: string[] = ['position', 'name', 'weight', 'symbol','role'];
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);

  @ViewChild(MatPaginator)
  paginator!: MatPaginator;

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }
}
