import { bootstrapApplication } from '@angular/platform-browser';
import { configuracao } from './app/configuracao';
import { Aplicacao } from './app/componentes/aplicacao/aplicacao';

bootstrapApplication(Aplicacao, configuracao)
  .catch((err) => console.error(err));
