import { Routes } from '@angular/router';
import { LayoutComponent } from './layout.component';

const layoutRoutes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: 'dashboard',
        loadChildren: () => import('../dashboard/dashboard.routes')
      },
      {
        path: 'forms',
        loadChildren: () => import('../forms/forms.routes')
      },
      {
        path: 'components',
        loadChildren: () => import('../uikit/uikit.routes')
      },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: '**', redirectTo: 'errors/404' }
    ]
  }
];

export default layoutRoutes;
