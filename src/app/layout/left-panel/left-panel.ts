import { Component, inject, Injector, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { TabsModule } from 'primeng/tabs';

@Component({
  selector: 'app-left-panel',
  imports: [TabsModule, RouterOutlet],
  templateUrl: './left-panel.html',
  styleUrl: './left-panel.css',
})
export class LeftPanel {
  router = inject(Router);
  activeTab = 'driver';

  ngOnInit() {
    this.activeTab = this.router.url.replace('/', '') || 'driver';
  }

  onTabChange(tab: string | number | undefined) {
    if (typeof tab === 'string') {
      this.activeTab = tab;
      this.router.navigate([tab]);
    }
  }
}
