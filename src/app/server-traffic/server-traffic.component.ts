import { Component, Input } from '@angular/core';
import { ServerTrafficModel } from './server-traffic.model';

@Component({
  selector: 'app-server-traffic',
  standalone: true,
  imports: [],
  templateUrl: './server-traffic.component.html',
  styleUrl: './server-traffic.component.css'
})
export class ServerTrafficComponent {
  @Input({required: true}) serverTraffic?: ServerTrafficModel[]

  getMaxServerTraffic() {
    return Math.max(...this.serverTraffic!.map((data) => data.value));
  }  
}
