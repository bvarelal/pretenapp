import { Routes } from "@angular/router";
import { DashboardComponent } from "./dashboard.component";
import { NftComponent } from "./pages/nft/nft.component";

const dashboardRoutes: Routes = [
  {
    path: '',
    component: DashboardComponent,
    children: [
      {
        path: 'inicio',
        component: NftComponent,
      },
      {
        path: '**',
        redirectTo: 'inicio'
      }
    ]
  }
];

export default dashboardRoutes;
