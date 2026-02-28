import {
  Component,
  OnInit,
  AfterViewInit,
  Inject,
  PLATFORM_ID
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SuspectService } from '../../common/services/suspect.service';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-suspect-details',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './suspect-details.component.html',
  styleUrls: ['./suspect-details.component.scss']
})
export class SuspectDetailsComponent implements OnInit, AfterViewInit {

  suspectId!: number;
  suspect: any;
  map!: any;

  selectedDay: any = 'all';
  availableDays: any[] = [];
  filteredDays: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private suspectService: SuspectService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    this.suspectId = Number(this.route.snapshot.paramMap.get('id'));
    this.suspect = this.suspectService.getTravelData(this.suspectId);

    if (this.suspect?.days) {
      this.availableDays = Object.keys(this.suspect.days);
      this.filteredDays = this.availableDays;
    }
  }

  async ngAfterViewInit(): Promise<void> {

    if (!isPlatformBrowser(this.platformId)) return;

    const L = await import('leaflet');

    setTimeout(() => {

      this.map = L.map('map', {
        zoomControl: true
      }).setView([22.9734, 78.6569], 5);

      L.tileLayer(
        'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
        {
          maxZoom: 18,
          attribution: '© OpenStreetMap'
        }
      ).addTo(this.map);

      this.loadRoutes(L);

      // 🔥 MOBILE FIX
      setTimeout(() => {
        this.map.invalidateSize();
      }, 500);

    }, 300); // important for mobile rendering
  }

  onDayChange() {

    if (this.selectedDay === 'all') {
      this.filteredDays = this.availableDays;
    } else {
      this.filteredDays = [this.selectedDay];
    }

    if (this.map) {
      this.map.eachLayer((layer: any) => {
        if (layer instanceof (window as any).L.Marker ||
            layer instanceof (window as any).L.Polyline) {
          this.map.removeLayer(layer);
        }
      });

      import('leaflet').then(L => {
        this.loadRoutes(L);
      });
    }
  }

  loadRoutes(L: any) {

    if (!this.suspect?.days) return;

    const travel = this.suspect.days;
    const routeColors = ['#dc2626', '#2563eb', '#16a34a'];

    let allPoints: any[] = [];

    const greenIcon = L.icon({
      iconUrl: '../../../../assets/icons/green-marker.png',
      shadowUrl: 'assets/icons/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41]
    });

    const yellowIcon = L.icon({
      iconUrl: '../../../../assets/icons/yellow-marker.png',
      shadowUrl: 'assets/icons/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41]
    });

    const blackIcon = L.icon({
      iconUrl: '../../../../assets/icons/black-marker.png',
      shadowUrl: 'assets/icons/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41]
    });

    const redIcon = L.icon({
      iconUrl: '../../../../assets/icons/red-marker.png',
      shadowUrl: 'assets/icons/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41]
    });

    const blueIcon = L.icon({
      iconUrl: 'assets/icons/blue-marker.png',
      shadowUrl: 'assets/icons/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41]
    });

    const daysToRender =
      this.selectedDay === 'all'
        ? Object.keys(travel)
        : [this.selectedDay];

    daysToRender.forEach((day: any, index: number) => {

      const points = travel[day].map((p: any) => [p.lat, p.lng]);

      L.polyline(points, {
        color: routeColors[index % 3],
        weight: 4
      }).addTo(this.map);

      travel[day].forEach((location: any) => {

        let selectedIcon = blueIcon;
        const place = location.place.toLowerCase();

        if (place.includes('home')) selectedIcon = greenIcon;
        else if (place.includes('atm')) selectedIcon = yellowIcon;
        else if (place.includes('warehouse') || place.includes('industrial') || place.includes('storage'))
          selectedIcon = blackIcon;
        else if (place.includes('suspicious') || place.includes('finance') || place.includes('meeting'))
          selectedIcon = redIcon;

        L.marker([location.lat, location.lng], { icon: selectedIcon })
          .addTo(this.map)
          .bindPopup(`
            <div style="font-size:13px">
              <b>Suspect:</b> ${this.suspect.name}<br/>
              <b>Day:</b> ${day}<br/>
              <b>Location:</b> ${location.place}<br/>
              <b>Time:</b> ${location.time}
            </div>
          `);
      });

      allPoints = [...allPoints, ...points];
    });

    if (allPoints.length) {
      const bounds = L.latLngBounds(allPoints);
      this.map.fitBounds(bounds, { padding: [40, 40] });
    }
  }
}