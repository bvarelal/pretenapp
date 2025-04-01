import { Routes } from "@angular/router";
import BasicFormComponent from "./basic-form/basic-form.component";
import SwitchesFormComponent from "./switches-form/switches-form.component";
import ButtonFormComponent from "./button-form/button-form.component";
import { DatepickerFormComponent } from "./datepicker-form/datepicker-form.component";
import { TableComponent } from "../uikit/pages/table/table.component";

const formsRoutes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'basic',
        title: 'Básicos',
        component: BasicFormComponent,
      },
      {
        path: 'switches',
        title: 'Switches',
        component: SwitchesFormComponent,
      },
      {
        path: 'buttons',
        title: 'Botones',
        component: ButtonFormComponent,
      },
      {
        path: 'datepicker',
        title: 'Fechas',
        component: DatepickerFormComponent,
      },
      {
        path: 'table',
        title: 'Tabla',
        component: TableComponent
      },
      {
        path: '**',
        redirectTo: 'basic',
      },
    ]
  }
]

export default formsRoutes;

