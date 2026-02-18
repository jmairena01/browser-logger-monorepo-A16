import { Component } from '@angular/core';
import { BrowserLoggerService } from 'browser-logger';

@Component({
  selector: 'app-root',
  template: `
    <div>
      <div>Logging Demo</div>
      <div class="log-buttons">
        <div class="log-col">
          <button class="btn info" (click)="logInfo()">info</button>
        </div>
        <div class="log-col">
          <button class="btn log" (click)="logLog()">log</button>
        </div>
        <div class="log-col">
          <button class="btn warn" (click)="logWarn()">warn</button>
        </div>
        <div class="log-col">
          <button class="btn error" (click)="logError()">error</button>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .log-buttons {
        display: grid;
        grid-template-columns: 80px 80px 80px 80px;
        grid-gap: 2px 2px;
      }
      .log-col {
        padding: 4px;
      }
      .btn {
        width: 60px;
        color: #fff;
        cursor: pointer;
        border: none;
        border-radius: 8px;
        font-weight: 500;
      }
     /*  INFO */
      .info {
        background-color: #38a3d8;
      }

      /* LOG (neutral) */
      .log {
        background-color: #616161;
      }

      /* WARN */
      .warn {
        background-color: #f57c00;
      }

      /* ERROR */
      .error {
        background-color: #d32f2f;
      }
    `,
  ],
})
export class AppComponent {

  constructor(private browserLogger: BrowserLoggerService) { }

  logInfo() {
    this.browserLogger.info('clic en info!');
  }
  logLog() {
    this.browserLogger.log('clic en log!');
  }
  logError() {
    this.browserLogger.error('clic en error!');
  }
  logWarn() {
    this.browserLogger.warn('clic en warn!');
  }
}
