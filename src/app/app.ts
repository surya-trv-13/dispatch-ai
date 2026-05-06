import { Component, signal } from '@angular/core';
import { Dashboard } from './pages/dashboard/dashboard';
import { Header } from './layout/header/header';
import { LeftPanel } from './layout/left-panel/left-panel';
import { ToastModule } from 'primeng/toast';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ConfirmDialogModule } from 'primeng/confirmdialog';

@Component({
  selector: 'app-root',
  imports: [Dashboard, Header, LeftPanel, ToastModule, ConfirmDialogModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
  providers: [MessageService, ConfirmationService],
})
export class App {
  protected readonly title = signal('dispatcher-ai');
}
