import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AppComponent } from './app.component';

const routes: Routes = [
  {
    path: '',
    component: AppComponent
  },
  {
    path: 'packages',
    component: AppComponent // Can be expanded to dedicated page
  },
  {
    path: 'gallery',
    component: AppComponent
  },
  {
    path: 'about',
    component: AppComponent
  },
  {
    path: 'contact',
    component: AppComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
